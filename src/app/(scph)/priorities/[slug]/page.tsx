import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  SCPH_PRIORITY_COLOURS,
  ScphPriorityArtwork,
} from "@/components/scph/scph-priority-cards";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SCPH_RELATED_WORK_CATEGORIES } from "@/lib/scph-priority-related-work";
import { getScphPriority, scphPriorityHref, type ScphPriorityRelatedWork } from "@/sanity/scph-priorities";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const priority = await getScphPriority((await params).slug);
  if (!priority) notFound();

  return {
    title: priority.name,
    description: priority.summary,
    alternates: { canonical: scphPriorityHref(priority.slug) },
  };
}

function RelatedWork({ items }: { items: ScphPriorityRelatedWork[] }) {
  if (!items.length) return null;

  const linkClass = "inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-scph-blue-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <section aria-labelledby="related-work" className="mt-12 border-t border-slate-200 pt-8">
      <h2 id="related-work" className="font-heading text-2xl font-semibold text-scph-blue-dark">
        Related work
      </h2>
      {SCPH_RELATED_WORK_CATEGORIES.map(({ value, heading }) => {
        const group = items.filter(({ category }) => category === value);
        if (!group.length) return null;

        return (
          <div key={value} className="mt-6">
            <h3 className="font-heading text-lg font-semibold text-scph-blue-dark">{heading}</h3>
            <ul className="mt-2 divide-y divide-slate-200">
              {group.map(({ key, title, description, href, thumbnail }) => (
                <li key={key} className="flex flex-col items-start gap-3 py-4 sm:flex-row sm:gap-5">
                  {thumbnail && (
                    <div className="w-full max-w-36 shrink-0">
                      <ScphPriorityArtwork icon={thumbnail} />
                    </div>
                  )}
                  <div className="min-w-0 max-w-[65ch] [overflow-wrap:anywhere]">
                    {href.startsWith("/") ? (
                      <Link href={href} prefetch={false} className={linkClass}>
                        {title}
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                      </Link>
                    ) : (
                      <a href={href} className={linkClass}>
                        {title}
                        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                      </a>
                    )}
                    {description && <p className="leading-relaxed text-gray-700">{description}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}

export default async function ScphPriorityPage({ params }: Props) {
  const priority = await getScphPriority((await params).slug);
  if (!priority) notFound();

  return (
    <SectionWrapper theme="scph" scrollReveal={false}>
      <article className="mx-auto max-w-5xl">
        <Link
          href="/#priorities"
          className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-scph-blue-dark underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
          All priorities
        </Link>
        <header
          className="mt-6 grid items-start gap-6 border-t-[6px] pt-8 md:grid-cols-[minmax(0,1fr)_12rem] md:gap-10 md:pt-12"
          style={{ borderTopColor: SCPH_PRIORITY_COLOURS[priority.slot] }}
        >
          <div className="min-w-0">
            <h1 className="font-heading text-4xl leading-tight font-semibold tracking-tight text-scph-blue-dark [overflow-wrap:anywhere] md:text-5xl">
              {priority.name}
            </h1>
            <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-gray-700 [overflow-wrap:anywhere]">
              {priority.summary}
            </p>
          </div>
          <ScphPriorityArtwork icon={priority.icon} large />
        </header>
        {priority.body && (
          <div className="mt-8 max-w-[68ch] space-y-4 leading-relaxed whitespace-pre-line text-gray-700 [overflow-wrap:anywhere]">
            {priority.body.split(/\r?\n\s*\r?\n/).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}

        <RelatedWork items={priority.relatedWork} />
      </article>
    </SectionWrapper>
  );
}
