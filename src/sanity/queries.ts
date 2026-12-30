import { client } from "./client";
import type {
  SectionBlock,
  SectionProseCtaBlock,
  SectionStatsRowBlock,
} from "./section-block-types";
import type {
  ScphHomeHeroSanity,
  ScphHomeHighlightedEventSanity,
} from "./scph-home-resolvers";
import type { ScphHomePartnersBandRaw } from "./scph-home-partners";

export type {
  GtpCarouselMeta,
  GtpFeaturedCarouselSession,
  GtpProgrammePageData,
  GtpProgrammeTab,
  GtpProgrammeTabId,
  GtpSessionModalHostedBy,
} from "./gtp-programme";
export { buildGtpCarouselSessions, getGtp2026Programme } from "./gtp-programme";

export interface SanityTeamMember {
  _id: string;
  name: string | null;
  title: string | null;
  email: string | null;
  bio: string | null;
  imageUrl: string | null;
  imagePreview: string | null;
  group: string | null;
}

const teamMembersQuery = `*[_type == "teamMember"] | order(order asc, name asc) {
  _id,
  name,
  title,
  email,
  bio,
  "imageUrl": image.asset->url,
  "imagePreview": image.asset->metadata.lqip,
  group
}`;

export async function getTeamMembers(): Promise<SanityTeamMember[]> {
  return client.fetch<SanityTeamMember[]>(teamMembersQuery, {}, { perspective: "published" });
}

export type ScphHomeAboutSectionData = {
  enabled?: boolean | null;
  eyebrow?: string | null;
  title?: string | null;
  body?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
} | null;

export type ScphHomePriorityCardData = {
  _key: string;
  title?: string | null;
  description?: string | null;
};

export type ScphHomePrioritiesSectionData = {
  enabled?: boolean | null;
  sectionTitle?: string | null;
  sectionSubtitle?: string | null;
  linkHref?: string | null;
  cards?: ScphHomePriorityCardData[] | null;
} | null;

export type ScphHomePageData = {
  hero: ScphHomeHeroSanity;
  highlightedEvents: ScphHomeHighlightedEventSanity[] | null;
  statsRow: SectionStatsRowBlock | null;
  introSections: SectionBlock[] | null;
  aboutSection: ScphHomeAboutSectionData;
  priorityAreasSection: ScphHomePrioritiesSectionData;
  roadmapSection: SectionProseCtaBlock | null;
  nphapSection: SectionProseCtaBlock | null;
  partnersBand: ScphHomePartnersBandRaw;
  showGtpSection: boolean | null;
  showGtpInquirySection: boolean | null;
};

const scphHomePageQuery = `*[_type == "scphHomePage"][0] {
  hero {
    headlinePrefix,
    headlineAccent,
    tagline,
    body,
    photos[] {
      _key,
      alt,
      credit,
      "src": asset->url,
      "preview": asset->metadata.lqip
    }
  },
  highlightedEvents,
  statsRow,
  introSections,
  aboutSection,
  priorityAreasSection,
  roadmapSection,
  nphapSection,
  partnersBand {
    showBand,
    title,
    subtitle,
    partners[] {
      name,
      href,
      "logoUrl": logo.asset->url
    },
    funders[] {
      name,
      href,
      "logoUrl": logo.asset->url
    }
  },
  showGtpSection,
  showGtpInquirySection
}`;

/** First `scphHomePage` document, or `null` if none / fetch error callers should handle. */
export async function getScphHomePage(): Promise<ScphHomePageData | null> {
  return client.fetch<ScphHomePageData | null>(scphHomePageQuery, {}, { perspective: "published" });
}

export type ScphHomeFoundationImage = {
  src?: string | null;
  alt?: string | null;
  credit?: string | null;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
};

export type ScphHomeFoundationData = {
  heading?: string | null;
  body?: string | null;
  image1?: ScphHomeFoundationImage | null;
  image2?: ScphHomeFoundationImage | null;
};

const foundationImageProjection = `{
  alt, caption, credit,
  "src": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
}`;

export async function getScphHomeFoundation() {
  return client.fetch<ScphHomeFoundationData | null>(
    `*[_type == "scphAboutPage"][0].foundation {
      heading,
      body,
      image1 ${foundationImageProjection},
      image2 ${foundationImageProjection}
    }`,
    {},
    { perspective: "published" },
  );
}
