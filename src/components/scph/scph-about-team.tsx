import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { Button } from "@/components/ui/button";
import { teamGroups, type TeamMember } from "@/data/scph-about-team-defaults";
import { splitParagraphs } from "@/sanity/scph-page-bands-merge";
import type { SanityTeamMember } from "@/sanity/queries";
import type { ScphMeetTheTeamPageData } from "@/sanity/scph-pages";
import { ScphImage } from "./scph-image";
import { ScphTeamProfile } from "./scph-team-profile";

type Member = {
  id: string;
  name: string;
  role?: string | null;
  image?: string | null;
  preview?: string | null;
  imageClassName?: string;
  initials?: string;
  email?: string | null;
  bio: string[];
};

const groups = [
  { value: "leadership", label: "Leadership" },
  { value: "policy-and-strategic-advocacy", label: "Policy & Strategic Advocacy" },
  { value: "knowledge-and-learning", label: "Knowledge & Learning" },
  { value: "programmes", label: "Programmes" },
  { value: "communications", label: "Communications" },
  { value: "other", label: "Other Team Members" },
];

function getInitials(name: string) {
  const graphemes = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  return name.split(/\s+/).slice(0, 2)
    .map((word) => graphemes.segment(word).containing(0)?.segment.toUpperCase())
    .join("");
}

function resolveGroups(published: SanityTeamMember[]) {
  const usable = published.flatMap((member) => {
    const name = member.name?.trim();
    return name ? [{ ...member, name }] : [];
  });
  if (!usable.length) {
    return teamGroups.map(({ groupLabel, members }) => ({
      label: groupLabel ?? "Leadership",
      members: members.map((member: TeamMember): Member => ({ id: member.name, ...member })),
    }));
  }

  const known = new Set(groups.map(({ value }) => value));
  return groups.map(({ value, label }) => ({
    label,
    members: usable
      .filter(({ group }) => (group && known.has(group) ? group : "other") === value)
      .map((member): Member => ({
        id: member._id,
        name: member.name,
        role: member.title?.trim(),
        email: member.email?.trim(),
        bio: splitParagraphs(member.bio ?? ""),
        image: member.imageUrl,
        preview: member.imagePreview,
      })),
  }));
}

export function ScphAboutTeam({
  sanityMembers,
  meetChrome,
}: {
  sanityMembers: SanityTeamMember[];
  meetChrome: ScphMeetTheTeamPageData | null;
}) {
  const introBlurb = meetChrome?.introBlurb?.trim();
  return (
    <SectionWrapper
      id="team"
      className="scroll-mt-24"
      title={meetChrome?.sectionTitle?.trim() || "Meet the Team"}
      subtitle={meetChrome?.sectionSubtitle?.trim()}
      scrollReveal={false}
    >
      {introBlurb ? (
        <p className="mb-10 max-w-3xl leading-relaxed text-gray-700 wrap-anywhere">{introBlurb}</p>
      ) : null}
      <div className="space-y-12 md:space-y-16">
        {resolveGroups(sanityMembers).filter(({ members }) => members.length > 0).map(({ label, members }) => (
          <div key={label}>
            <div className="mb-5 flex items-center gap-4">
              <h3 className="font-heading text-lg font-semibold text-scph-dark-green">{label}</h3>
              <div aria-hidden="true" className="h-px flex-1 bg-scph-green/20" />
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5 xl:grid-cols-6">
              {members.map(({ id, name, role, image, preview, imageClassName, initials, email, bio }) => (
                <li key={id} className="min-w-0">
                  <ScphTeamProfile
                    name={name}
                    role={role}
                    email={email}
                    bio={bio}
                    portrait={image ? (
                      <div className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-xl bg-scph-blue/5 sm:w-24">
                        <ScphImage
                          src={image}
                          blurDataURL={preview}
                          alt=""
                          fill
                          className="object-contain"
                          sizes="(max-width: 639px) 64px, 96px"
                        />
                      </div>
                    ) : null}
                  >
                    <span className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-scph-blue/8">
                      {image ? (
                        <ScphImage
                          src={image}
                          blurDataURL={preview}
                          alt=""
                          fill
                          className={imageClassName}
                          style={{ objectFit: "cover", ...(imageClassName ? {} : { objectPosition: "top" }) }}
                          sizes="(max-width: 639px) 42vw, (max-width: 1023px) 28vw, (max-width: 1279px) 17vw, 208px"
                        />
                      ) : (
                        <span aria-hidden="true" className="font-heading text-2xl font-semibold text-scph-blue">
                          {initials || getInitials(name)}
                        </span>
                      )}
                    </span>
                  </ScphTeamProfile>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {meetChrome?.showGetInvolvedCta !== false ? (
        <div className="mt-12">
          <Button variant="scphSecondary" size="lg" asChild>
            <Link href="/network">Get Involved <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      ) : null}
    </SectionWrapper>
  );
}
