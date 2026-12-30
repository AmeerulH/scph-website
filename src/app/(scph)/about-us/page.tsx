import type { Metadata } from "next";
import { Suspense } from "react";
import { ScphAboutFragmentScroll } from "@/components/scph/scph-about-fragment-scroll";
import {
  ScphAboutCentre,
  ScphAboutContact,
  ScphAboutJourney,
  ScphAboutStrategy,
} from "@/components/scph/scph-about-sections";
import { ScphAboutTeam } from "@/components/scph/scph-about-team";
import { ScphPriorityCards } from "@/components/scph/scph-priority-cards";
import { ScphPageHero } from "@/components/sections/heroes";
import { RenderSectionBlocks } from "@/components/sections/render-section-block";
import { getMergedScphFooter } from "@/sanity/footer";
import { getTeamMembers } from "@/sanity/queries";
import { resolveScphAboutContent } from "@/sanity/scph-about-content";
import { mergeScphAboutPageBands } from "@/sanity/scph-page-bands-merge";
import { getScphAboutPage, getScphMeetTheTeamPage } from "@/sanity/scph-pages";
import { getScphPriorities } from "@/sanity/scph-priorities";
import { sectionBlocksMayRender } from "@/sanity/section-block-types";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sunway Centre for Planetary Health—our mission, team, and how we advance planetary health through research and advocacy in Malaysia and the region.",
  alternates: { canonical: "/about-us" },
  openGraph: {
    title: "About Us | Sunway Centre for Planetary Health",
    description:
      "Mission, leadership, and planetary health impact at Sunway Centre for Planetary Health.",
    url: "/about-us",
  },
};

/** Refetch team (and page) from Sanity on every request — avoids stale Meet the Team data. */
export const dynamic = "force-dynamic";

async function AboutSections() {
  const [sanityMembers, aboutCms, meetCms, priorities, footer] = await Promise.all([
    getTeamMembers().catch(() => []),
    getScphAboutPage().catch(() => null),
    getScphMeetTheTeamPage().catch(() => null),
    getScphPriorities(),
    getMergedScphFooter(),
  ]);
  const about = resolveScphAboutContent(aboutCms);
  const legacy = mergeScphAboutPageBands(aboutCms);

  return (
    <>
      <ScphAboutJourney content={about} journey={legacy.journey} />
      <ScphAboutStrategy strategy={legacy.strategy} goals2030={about.goals2030}>
        {priorities.length === 6 ? <ScphPriorityCards priorities={priorities} /> : null}
      </ScphAboutStrategy>
      <ScphAboutTeam sanityMembers={sanityMembers} meetChrome={meetCms} />
      {sectionBlocksMayRender(legacy.sections) ? <RenderSectionBlocks blocks={legacy.sections} /> : null}
      <ScphAboutCentre content={about} />
      <ScphAboutContact footer={footer} mapEmbed={about.contactMapEmbedUrl} />
      <ScphAboutFragmentScroll />
    </>
  );
}

export default function AboutUsPage() {
  return (
    <>
      <ScphPageHero
        photo="forest"
        eyebrow="About Us"
        title="About Sunway Centre for Planetary Health"
      />
      <div id="foundation" className="scroll-mt-24">
        <Suspense fallback={null}>
          <AboutSections />
        </Suspense>
      </div>
    </>
  );
}
