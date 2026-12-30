import { CoastReveal } from "@/components/scph/coast-reveal";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type {
  ScphHomeHeroCopy,
  ScphHomeHighlightedEventItem,
} from "@/data/scph-home-hero-defaults";
import type { ScphHomeHeroPhoto } from "@/sanity/scph-home-resolvers";
import { ScphHomePhotoSlideshow } from "./scph-home-photo-slideshow";
import styles from "./coast.module.css";
import homeStyles from "./scph-home.module.css";

export function ScphHero({
  hero,
  photos,
  workHref,
}: {
  hero: ScphHomeHeroCopy;
  photos: ScphHomeHeroPhoto[];
  workHref: string;
}) {
  return (
    <section className={`${styles.frame} ${homeStyles.hero}`}>
      <div className="min-w-0">
        <p className={styles.label}>{hero.tagline}</p>
        <h1 className={`${homeStyles.heroTitle} font-heading font-semibold`}>
          <span>{hero.headlinePrefix}</span>{" "}
          <span className="block text-scph-dark-green">{hero.headlineAccent}</span>
        </h1>
        <p className={styles.copy}>{hero.body}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold lg:gap-x-8 lg:text-base">
          <Link
            className="inline-flex items-center gap-3 rounded-full bg-scph-blue px-5 py-4 text-white hover:bg-scph-blue-dark lg:gap-6 lg:px-6"
            href="/about-us"
          >
            Learn More <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link className="py-3 underline-offset-4 hover:underline" href={workHref}>
            Explore our work
          </Link>
        </div>
      </div>
      <ScphHomePhotoSlideshow photos={photos} />
    </section>
  );
}

export function ScphHomeAssessmentLink() {
  return (
    <CoastReveal className={`${styles.frame} bg-scph-blue-dark`}>
      <Link
        href="/planetary-health"
        className="group flex flex-wrap items-center gap-x-10 gap-y-2 py-7 text-white"
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-200">
          In focus
        </span>
        <strong className="font-heading text-xl font-semibold tracking-tight lg:text-2xl">
          Planetary Health Assessment
        </strong>
        <span className="flex items-center gap-3 underline-offset-4 group-hover:underline md:ml-auto">
          Explore the data <ArrowUpRight size={19} aria-hidden="true" />
        </span>
      </Link>
    </CoastReveal>
  );
}

export function HighlightedEvents({
  events,
}: {
  events: ScphHomeHighlightedEventItem[];
}) {
  return (
    <section
      aria-label="Highlighted events"
      className={`${styles.frame} border-y border-scph-green/30`}
    >
      <CoastReveal className="divide-y divide-scph-green/40">
        {events.map((event) => (
          <Link
            key={event.id}
            href={event.href}
            prefetch={false}
            target={event.external ? "_blank" : undefined}
            rel={event.external ? "noopener noreferrer" : undefined}
            className="group grid items-center gap-3 py-7 sm:grid-cols-[1fr_2fr_auto]"
          >
            <span className={styles.label}>{event.label || "Event"}</span>
            <div>
              <h2 className="font-heading text-xl font-semibold group-hover:underline">
                {event.title}
              </h2>
              <p>{event.subtitle}</p>
              {event.teaser && (
                <p className="mt-1 text-sm text-slate-600">{event.teaser}</p>
              )}
            </div>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </CoastReveal>
    </section>
  );
}
