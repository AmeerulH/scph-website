import { ScphPageHero } from "@/components/sections/heroes";
import type { Metadata } from "next";
import { RenderSectionBlocks } from "@/components/sections/render-section-block";
import { SCPH_PROGRAMMES_PLACEHOLDER_DESCRIPTION } from "@/data/scph-placeholder-pages-defaults";
import { getScphProgrammesPage } from "@/sanity/scph-pages";
import { sectionBlocksMayRender } from "@/sanity/section-block-types";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Programmes and initiatives from Sunway Centre for Planetary Health—education, research, and action for planetary health.",
  alternates: { canonical: "/programmes" },
  openGraph: {
    title: "Programmes | Sunway Centre for Planetary Health",
    description:
      "SCPH programmes advancing planetary health in Malaysia and the region.",
    url: "/programmes",
  },
};

export const dynamic = "force-dynamic";

export default async function ProgrammesPage() {
  const cms = await getScphProgrammesPage().catch(() => null);
  const title = cms?.pageTitle?.trim() || "Programmes";
  const sections = cms?.sections ?? null;

  if (sectionBlocksMayRender(sections)) {
    return (
      <>
        <ScphPageHero title={title} eyebrow="Our work" photo="solar" />
        <RenderSectionBlocks blocks={sections} />
      </>
    );
  }

  const description =
    cms?.placeholderDescription?.trim() ||
    SCPH_PROGRAMMES_PLACEHOLDER_DESCRIPTION;

  return (
    <ScphPageHero
      title={title}
      lede={description}
      eyebrow="Coming soon"
      photo="solar"
    />
  );
}
