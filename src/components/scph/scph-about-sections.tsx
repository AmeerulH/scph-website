import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { IconCardGrid } from "@/components/sections/icon-card-grid";
import { SectionWrapper } from "@/components/shared/section-wrapper";
import { SCPH_ABOUT_STRATEGY_DEFAULTS } from "@/data/scph-page-bands-defaults";
import type { ScphFooterResolved } from "@/sanity/footer-types";
import type { ScphAboutContent } from "@/sanity/scph-about-content";
import { splitParagraphs, type mergeScphAboutPageBands } from "@/sanity/scph-page-bands-merge";
import { ScphImage } from "./scph-image";

type LegacyAbout = ReturnType<typeof mergeScphAboutPageBands>;

const subheading = "font-heading text-2xl font-semibold leading-tight text-scph-blue-dark wrap-anywhere md:text-3xl";
const textLink = "inline-flex min-h-11 items-center gap-2 font-semibold text-scph-blue-dark wrap-anywhere underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-scph-blue";

function Paragraphs({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="max-w-[72ch] space-y-4 leading-relaxed text-gray-700 wrap-anywhere">
      {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </div>
  );
}

export function ScphAboutJourney({
  content,
  journey,
}: {
  content: ScphAboutContent;
  journey: LegacyAbout["journey"];
}) {
  return (
    <SectionWrapper
      title={journey.sectionSubtitle}
      id="journey"
      className="scroll-mt-24"
      scrollReveal={false}
    >
      <div className="mb-8">
        <Link href="/#planetary-health" className={textLink}>
          What is Planetary Health? <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
        </Link>
      </div>
      <div className="space-y-12 md:space-y-16">
        {content.founders.length > 0 ? (
          <div>
            <h3 className={subheading}>Founders</h3>
            <ul className="mt-5 grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-3">
              {content.founders.map(({ key, name, title, photo }) => (
                <li key={key} className="min-w-0">
                  <ScphImage
                    src={photo.src}
                    blurDataURL={photo.blurDataURL}
                    alt=""
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 639px) 42vw, 290px"
                    className="h-auto w-full rounded-xl"
                  />
                  <p className="mt-3 font-heading font-semibold text-scph-blue-dark wrap-anywhere">{name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-gray-700 wrap-anywhere">{title}</p>
                  {photo.credit ? <p className="mt-1 text-xs text-gray-700 wrap-anywhere">{photo.credit}</p> : null}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {content.history.length > 0 ? (
          <div>
            <h3 className={`${subheading} mb-4`}>How It Started</h3>
            <Paragraphs paragraphs={content.history} />
          </div>
        ) : null}
        <div id="milestone" className="scroll-mt-24">
          <h3 className={subheading}>Our Milestone</h3>
          <p className="mt-3 text-gray-700 wrap-anywhere">{journey.sectionTitle}</p>
          <div className="mt-5 flex min-h-[280px] items-center justify-center rounded-2xl border-2 border-dashed border-scph-blue/15 bg-scph-blue/3 p-10 text-center wrap-anywhere">
            <div>
              <p className="text-base font-medium text-scph-blue/80">{journey.placeholderTitle}</p>
              <p className="mt-2 text-sm text-gray-600">{journey.placeholderBody}</p>
            </div>
          </div>
        </div>
        {content.whereNow.length > 0 ? (
          <div>
            <h3 className={`${subheading} mb-4`}>Where We Are Today</h3>
            <Paragraphs paragraphs={content.whereNow} />
          </div>
        ) : null}
      </div>
    </SectionWrapper>
  );
}

export function ScphAboutStrategy({
  strategy,
  goals2030,
  children,
}: {
  strategy: LegacyAbout["strategy"];
  goals2030: string[];
  children?: React.ReactNode;
}) {
  const legacyIntro = splitParagraphs(strategy.introBody);
  // The stock introduction lists the old priorities. Keep the rest verbatim after cutover.
  const mission = children && strategy.introBody === SCPH_ABOUT_STRATEGY_DEFAULTS.introBody
    ? [
        "Sunway Centre for Planetary Health is committed to research and advocacy that advances planetary health.",
        ...legacyIntro.slice(1),
      ]
    : legacyIntro;

  return (
    <SectionWrapper title="Mission & Vision" id="strategy" className="scroll-mt-24" background="muted" scrollReveal={false}>
      <div className="grid gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className={`${subheading} mb-4`}>Mission</h3>
          <Paragraphs paragraphs={mission} />
        </div>
        <div>
          <h3 className={`${subheading} mb-4`}>Vision</h3>
          <Paragraphs paragraphs={["A world where the health of humans and the planet thrive in harmony."]} />
        </div>
      </div>
      {goals2030.length > 0 ? (
        <div className="mt-12 md:mt-16">
          <h3 className={`${subheading} mb-4`}>Goals for 2030</h3>
          <Paragraphs paragraphs={goals2030} />
        </div>
      ) : null}
      <div className="mt-12 md:mt-16">
        {children ? (
          <>
            <h3 className={`${subheading} mb-6`}>Our Priorities</h3>
            {children}
          </>
        ) : (
          <>
            <p className="mb-2 text-sm font-semibold text-scph-dark-green">{strategy.sectionSubtitle}</p>
            <h3 className={`${subheading} mb-6`}>{strategy.sectionTitle}</h3>
            <IconCardGrid
              variant="scph-white-link"
              gridClassName="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              items={strategy.cards}
            />
          </>
        )}
      </div>
    </SectionWrapper>
  );
}

export function ScphAboutCentre({ content }: { content: ScphAboutContent }) {
  return (
    <SectionWrapper title="Our Centre" id="centre" className="scroll-mt-24" background="muted" scrollReveal={false}>
      <div className="grid items-start gap-8 md:grid-cols-2 md:items-center md:gap-12">
        <ScphImage
          src="/images/scph/group-photo-2.png"
          alt="Sunway Centre for Planetary Health team"
          width={2560}
          height={1920}
          sizes="(max-width: 767px) 88vw, 42vw"
          className="h-auto w-full rounded-2xl"
        />
        {content.centre.length > 0 ? <Paragraphs paragraphs={content.centre} /> : null}
      </div>
      {content.gallery.length > 0 ? (
        <ul className="mt-8 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.gallery.map(({ key, src, alt, width, height, blurDataURL, caption, credit }) => (
            <li key={key}>
              <figure>
                <ScphImage
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  blurDataURL={blurDataURL}
                  sizes="(max-width: 639px) 88vw, (max-width: 1023px) 42vw, 28vw"
                  className="h-auto w-full rounded-xl"
                />
                {caption || credit ? (
                  <figcaption className="mt-2 text-sm leading-relaxed text-gray-700 wrap-anywhere">
                    {caption ? <p>{caption}</p> : null}
                    {credit ? <p>{credit}</p> : null}
                  </figcaption>
                ) : null}
              </figure>
            </li>
          ))}
        </ul>
      ) : null}
    </SectionWrapper>
  );
}

export function ScphAboutContact({
  footer,
  mapEmbed,
}: {
  footer: ScphFooterResolved;
  mapEmbed: string | null;
}) {
  const mapQuery = footer.address.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).join(" ");
  const mapUrl = `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: mapQuery })}`;
  return (
    <SectionWrapper title="Contact Us" id="contact" className="scroll-mt-24" scrollReveal={false}>
      <div className={mapEmbed ? "grid items-start gap-8 md:grid-cols-2 md:gap-12" : undefined}>
        <address className="flex min-w-0 flex-col items-start gap-2 text-gray-700 not-italic">
          <div className="flex items-start gap-3">
            <MapPin size={20} className="mt-1 shrink-0 text-scph-dark-green" aria-hidden="true" />
            <p className="leading-relaxed wrap-anywhere whitespace-pre-line">{footer.address}</p>
          </div>
          <a className={textLink} href={`mailto:${footer.contactEmail}`}>
            <Mail size={20} className="shrink-0 text-scph-dark-green" aria-hidden="true" />
            <span className="min-w-0">{footer.contactEmail}</span>
          </a>
          <a className={textLink} href={`tel:${footer.phoneTel}`}>
            <Phone size={20} className="shrink-0 text-scph-dark-green" aria-hidden="true" />
            <span className="min-w-0">{footer.phoneDisplay}</span>
          </a>
          <a className={textLink} href={mapUrl}>
            Open address in Google Maps <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
          </a>
        </address>
        {mapEmbed ? (
          <iframe
            src={mapEmbed}
            title="Map of the Sunway Centre for Planetary Health"
            className="aspect-video w-full rounded-2xl border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : null}
      </div>
    </SectionWrapper>
  );
}
