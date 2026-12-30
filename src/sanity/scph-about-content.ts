import { sanitizeGoogleMapsEmbedUrl } from "@/lib/google-maps-embed";
import { splitParagraphs } from "./scph-page-bands-merge";

type AboutImageCms = {
  assetUrl?: string | null;
  preview?: string | null;
  alt?: string | null;
  caption?: string | null;
  credit?: string | null;
  dimensions?: { width: number; height: number } | null;
};

export type ScphAboutContentCms = {
  founders?: {
    _key: string;
    name?: string | null;
    title?: string | null;
    photo?: AboutImageCms | null;
  }[] | null;
  historyBody?: string | null;
  whereNowBody?: string | null;
  goals2030Body?: string | null;
  centreBody?: string | null;
  centreGallery?: (AboutImageCms & { _key: string })[] | null;
  contactMapEmbedUrl?: string | null;
};

const aboutImageProjection = `
  alt,
  caption,
  credit,
  "assetUrl": asset->url,
  "preview": asset->metadata.lqip,
  "dimensions": asset->metadata.dimensions { width, height }
`;

export const scphAboutContentProjection = `
  founders[] { _key, name, title, photo { ${aboutImageProjection} } },
  historyBody,
  whereNowBody,
  goals2030Body,
  centreBody,
  centreGallery[] { _key, ${aboutImageProjection} },
  contactMapEmbedUrl
`;

function contactMapEmbed(raw: ScphAboutContentCms["contactMapEmbedUrl"]) {
  const allowed = sanitizeGoogleMapsEmbedUrl(raw);
  if (!allowed) return null;
  const url = new URL(allowed);
  return (url.origin === "https://www.google.com" || url.origin === "https://google.com") &&
    !url.username && !url.password && url.pathname === "/maps/embed" && url.searchParams.get("pb")
    ? allowed
    : null;
}

function resolveImage(image?: AboutImageCms | null) {
  const src = image?.assetUrl?.trim();
  if (!src) return null;
  return {
    src,
    blurDataURL: image?.preview,
    alt: image?.alt?.trim() || "",
    caption: image?.caption?.trim(),
    credit: image?.credit?.trim(),
    width: image?.dimensions?.width || 4,
    height: image?.dimensions?.height || 3,
  };
}

export function resolveScphAboutContent(cms: ScphAboutContentCms | null) {
  return {
    founders: (cms?.founders ?? []).flatMap((entry) => {
      const name = entry.name?.trim();
      const title = entry.title?.trim();
      const photo = resolveImage(entry.photo);
      return name && title && photo ? [{ key: entry._key, name, title, photo }] : [];
    }),
    history: splitParagraphs(cms?.historyBody ?? ""),
    whereNow: splitParagraphs(cms?.whereNowBody ?? ""),
    goals2030: splitParagraphs(cms?.goals2030Body ?? ""),
    centre: splitParagraphs(cms?.centreBody ?? ""),
    gallery: (cms?.centreGallery ?? []).flatMap((entry) => {
      const image = resolveImage(entry);
      return image?.alt ? [{ key: entry._key, ...image }] : [];
    }),
    contactMapEmbedUrl: contactMapEmbed(cms?.contactMapEmbedUrl),
  };
}

export type ScphAboutContent = ReturnType<typeof resolveScphAboutContent>;
