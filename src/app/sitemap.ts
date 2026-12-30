import type { MetadataRoute } from "next";
import { ALL_PUBLIC_INDEXABLE_PATHS } from "@/lib/public-indexable-paths";
import { getSiteUrlString } from "@/lib/site-url";
import { getScphPriorities, scphPriorityHref } from "@/sanity/scph-priorities";

const PATHS: string[] = [...ALL_PUBLIC_INDEXABLE_PATHS];

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrlString();
  const lastModified = new Date();
  const priorities = await getScphPriorities();

  return [...PATHS, ...priorities.map(({ slug }) => scphPriorityHref(slug))].map((path) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "weekly",
    priority: path === "/" ? 1 : path.startsWith("/events/gtp-2026") ? 0.9 : 0.8,
  }));
}
