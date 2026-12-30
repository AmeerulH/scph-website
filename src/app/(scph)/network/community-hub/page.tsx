import { ScphPageHero } from "@/components/sections/heroes";
import type { Metadata } from "next";
import { SCPH_COMMUNITY_HUB_PLACEHOLDER_DESCRIPTION } from "@/data/scph-placeholder-pages-defaults";

export const metadata: Metadata = {
  title: "Community hub",
  description:
    "A new Sunway Centre for Planetary Health community page is on the way.",
  alternates: { canonical: "/network/community-hub" },
  openGraph: {
    title: "Community hub | Sunway Centre for Planetary Health",
    description:
      "A new Sunway Centre for Planetary Health community page is on the way.",
    url: "/network/community-hub",
  },
};

export const dynamic = "force-dynamic";

export default function CommunityHubPage() {
  return (
    <>
      <ScphPageHero
        title="Community hub"
        lede={SCPH_COMMUNITY_HUB_PLACEHOLDER_DESCRIPTION}
        eyebrow="Coming soon"
        photo="team"
      />
    </>
  );
}
