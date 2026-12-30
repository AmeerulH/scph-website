import { CoastReveal } from "@/components/scph/coast-reveal";
import { ScphImage } from "@/components/scph/scph-image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type {
  ScphHomeHeroCopy,
  ScphHomeHighlightedEventItem,
} from "@/data/scph-home-hero-defaults";
import styles from "./coast.module.css";

export function ScphHero({
  hero,
  workHref,
}: {
  hero: ScphHomeHeroCopy;
  workHref: string;
}) {
  return (
    <>
      <section className={`${styles.frame} ${styles.home}`}>
        <div className="relative z-10">
          <p className={styles.label}>{hero.tagline}</p>
          <h1>
            <span className={styles.prefix}>{hero.headlinePrefix}</span>{" "}
            <span className={`${styles.accent} block text-scph-dark-green`}>
              {hero.headlineAccent}
            </span>
          </h1>
          <p className={styles.copy}>{hero.body}</p>
          <div
            className={`${styles.actions} mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold lg:gap-x-8 lg:text-base`}
          >
            <Link
              className="inline-flex items-center gap-3 rounded-full bg-scph-blue px-5 py-4 text-white hover:bg-scph-blue-dark lg:gap-6 lg:px-6"
              href={workHref}
            >
              Explore our work <ArrowRight size={18} />
            </Link>
            <Link
              className="py-3 underline-offset-4 hover:underline"
              href="/about-us"
            >
              About the centre
            </Link>
          </div>
        </div>
        <figure className={styles.coast}>
          <ScphImage
            src="/images/gtp/carousel/pexels-pok-rie-33563-2049422.jpg"
            alt="Waves breaking on a rocky coastline"
            fill
            preload
            sizes="(max-width: 768px) 94vw, (max-width: 1848px) 45vw, 832px"
            style={{ objectFit: "cover" }}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 650 600"
            fill="none"
            preserveAspectRatio="none"
          >
            <g transform="rotate(-29 345 310)" stroke="var(--color-scph-green)">
              <ellipse cx="345" cy="310" rx="371" ry="214" />
              <ellipse cx="345" cy="310" rx="389" ry="236" opacity=".55" />
              <circle
                cx="-26"
                cy="310"
                r="7"
                fill="var(--color-scph-dark-green)"
                stroke="white"
                strokeWidth="3"
              />
            </g>
          </svg>
          <figcaption className="absolute right-4 bottom-3 bg-scph-blue-dark/90 px-2 py-1 text-xs text-white">
            Pok Rie / Pexels
          </figcaption>
        </figure>
      </section>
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
            Explore the data <ArrowUpRight size={19} />
          </span>
        </Link>
      </CoastReveal>
    </>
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
