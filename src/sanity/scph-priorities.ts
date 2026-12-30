import { cache } from "react";
import {
  resolveScphRelatedWorkHref,
  SCPH_RELATED_WORK_CATEGORIES,
  type ScphRelatedWorkCategory,
} from "@/lib/scph-priority-related-work";
import { client } from "@/sanity/client";

export type ScphPrioritySlot = 1 | 2 | 3 | 4 | 5 | 6;

export type ScphPriorityRelatedWork = {
  key: string;
  category: ScphRelatedWorkCategory;
  title: string;
  description: string;
  href: string;
  thumbnail?: { src: string; alt: string; credit: string };
};

export type ScphPriority = {
  id: string;
  slot: ScphPrioritySlot;
  name: string;
  slug: string;
  summary: string;
  body: string;
  icon: { src: string; alt: string; credit: string };
  relatedWork: ScphPriorityRelatedWork[];
};

type ScphPriorityRelatedWorkRow = {
  _key: string | null;
  category: string | null;
  title: string | null;
  description: string | null;
  href: string | null;
  thumbnail: { src: string | null; alt: string | null; credit: string | null } | null;
};

type ScphPriorityRow = {
  _id: string;
  slot: number | null;
  name: string | null;
  slug: string | null;
  summary: string | null;
  body: string | null;
  iconSrc: string | null;
  iconAlt: string | null;
  iconCredit: string | null;
  relatedWork?: (ScphPriorityRelatedWorkRow | null)[] | null;
};

const prioritiesQuery = `*[_type == "scphPriority"] | order(slot asc) [0...7] {
  _id, slot, name, "slug": slug.current, summary, body,
  "iconSrc": icon.asset->url,
  "iconAlt": icon.alt,
  "iconCredit": icon.credit,
  slug.current == $detailSlug => {
    relatedWork[]{
      _key, category, title, description, href,
      thumbnail { "src": asset->url, alt, credit }
    }
  }
}`;

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const iconUrlPattern = /^https:\/\/cdn\.sanity\.io\/images\//;

function resolveRelatedWork(rows: ScphPriorityRow["relatedWork"]): ScphPriorityRelatedWork[] {
  const keys = new Set<string>();
  const items: ScphPriorityRelatedWork[] = [];

  for (const row of rows ?? []) {
    const key = row?._key;
    const category = SCPH_RELATED_WORK_CATEGORIES.find(({ value }) => value === row?.category)?.value;
    const title = row?.title?.trim();
    const href = resolveScphRelatedWorkHref(row?.href);
    if (!key || keys.has(key) || !category || !title || !href) continue;

    const src = row?.thumbnail?.src;
    const alt = row?.thumbnail?.alt?.trim();
    keys.add(key);
    items.push({
      key,
      category,
      title,
      href,
      description: row?.description?.trim() ?? "",
      thumbnail: src && iconUrlPattern.test(src) && alt
        ? { src, alt, credit: row?.thumbnail?.credit?.trim() ?? "" }
        : undefined,
    });
  }

  return items;
}

export function resolveScphPriorities(rows: ScphPriorityRow[]): ScphPriority[] {
  if (rows.length !== 6) return [];

  const priorities: ScphPriority[] = [];
  const slugs = new Set<string>();
  const slots = [1, 2, 3, 4, 5, 6] as const;
  const sorted = [...rows].sort((a, b) => (a.slot ?? 0) - (b.slot ?? 0));

  for (const [index, slot] of slots.entries()) {
    const row = sorted[index];
    const name = row.name?.trim();
    const slug = row.slug;
    const summary = row.summary?.trim();
    const src = row.iconSrc;

    if (
      row.slot !== slot || !name || !summary || !slug ||
      !slugPattern.test(slug) || slugs.has(slug) || !src || !iconUrlPattern.test(src)
    ) {
      return [];
    }

    slugs.add(slug);
    priorities.push({
      id: row._id,
      slot,
      name,
      slug,
      summary,
      body: row.body?.trim() ?? "",
      icon: { src, alt: row.iconAlt?.trim() ?? "", credit: row.iconCredit?.trim() ?? "" },
      relatedWork: resolveRelatedWork(row.relatedWork),
    });
  }

  return priorities;
}

const loadScphPriorities = cache(async (detailSlug: string | null): Promise<ScphPriority[]> => {
  try {
    const rows = await client.fetch<ScphPriorityRow[]>(prioritiesQuery, { detailSlug }, { perspective: "published" });
    return resolveScphPriorities(rows);
  } catch {
    return [];
  }
});

/** Empty until the complete, published set can replace the legacy priority cards. */
export const getScphPriorities = () => loadScphPriorities(null);

export const scphPriorityHref = (slug: string) => `/priorities/${slug}`;

export async function getScphPriority(slug: string): Promise<ScphPriority | undefined> {
  if (!slugPattern.test(slug)) return undefined;
  return (await loadScphPriorities(slug)).find((priority) => priority.slug === slug);
}
