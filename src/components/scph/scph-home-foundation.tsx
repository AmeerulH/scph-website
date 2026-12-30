import { SCPH_ABOUT_FOUNDATION_DEFAULTS } from "@/data/scph-page-bands-defaults";
import { splitParagraphs } from "@/sanity/scph-page-bands-merge";
import type { ScphHomeFoundationData, ScphHomeFoundationImage } from "@/sanity/queries";
import { ScphImage } from "./scph-image";
import coastStyles from "./coast.module.css";
import styles from "./scph-home.module.css";

type Diagram = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  credit?: string;
  source?: string;
  license?: string;
};

const planetaryHealthDiagram: Diagram = {
  src: "/images/scph/planetary-health-diagram-2024.webp",
  width: 1400,
  height: 993,
  alt: "The Centre’s planetary health model connects food systems, regenerative economics, climate and health, air quality, and biodiversity with education, research, governance, communications and advocacy.",
  credit: "Sunway Centre for Planetary Health",
  source: "https://sunwayuniversity.edu.my/research/planetaryhealth",
};

const weddingCakeDiagram: Diagram = {
  src: "/images/scph/sdgs-wedding-cake.png",
  width: 1620,
  height: 695,
  alt: "The UN Sustainable Development Goals are grouped into three tiers: the biosphere supports society, which in turn supports the economy. Goal 17, partnership, links all three.",
  credit: "Azote for Stockholm Resilience Centre, Stockholm University",
  source: "https://www.stockholmresilience.org/research/research-news/2016-06-14-the-sdgs-wedding-cake.html",
  license: "https://creativecommons.org/licenses/by-nd/3.0/",
};

function resolveDiagram(cms: ScphHomeFoundationImage | null | undefined, fallback: Diagram): Diagram {
  const src = cms?.src?.trim();
  if (!src?.startsWith("https://cdn.sanity.io/")) return fallback;

  return {
    src,
    alt: cms?.alt?.trim() || fallback.alt,
    caption: cms?.caption?.trim() || undefined,
    credit: cms?.credit?.trim() || undefined,
    width: cms?.width && cms.width > 0 ? cms.width : fallback.width,
    height: cms?.height && cms.height > 0 ? cms.height : fallback.height,
  };
}

function FoundationDiagram({ diagram }: { diagram: Diagram }) {
  return (
    <figure className="min-w-0">
      <ScphImage
        src={diagram.src}
        alt={diagram.alt}
        width={diagram.width}
        height={diagram.height}
        sizes="(max-width: 768px) 88vw, (max-width: 1528px) 44vw, 650px"
        className="h-auto max-h-[31rem] w-full bg-white object-contain"
      />
      {(diagram.caption || diagram.credit) && (
        <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">
          {diagram.caption && <p>{diagram.caption}</p>}
          {diagram.credit && (
            <p>
              {diagram.source ? (
                <a className="underline underline-offset-4" href={diagram.source}>{diagram.credit}</a>
              ) : diagram.credit}
              {diagram.license && (
                <>{" · "}<a className="underline underline-offset-4" href={diagram.license}>CC BY-ND 3.0</a></>
              )}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}

export function ScphHomeFoundation({ cms }: { cms: ScphHomeFoundationData | null }) {
  const heading = cms?.heading?.trim() || SCPH_ABOUT_FOUNDATION_DEFAULTS.heading;
  const body = cms?.body?.trim() || SCPH_ABOUT_FOUNDATION_DEFAULTS.body;
  const [opening, ...followUp] = splitParagraphs(body);
  const titleClass = "font-heading text-3xl leading-tight font-semibold tracking-tight text-balance md:text-4xl lg:text-5xl";
  const bodyClass = "mt-5 max-w-[65ch] space-y-4 text-base leading-relaxed text-slate-700 lg:text-lg";

  return (
    <>
      <section
        id="planetary-health"
        aria-labelledby="scph-planetary-health-heading"
        className={`${coastStyles.frame} ${styles.foundationRow} scroll-mt-24`}
      >
        <div>
          <h2 id="scph-planetary-health-heading" className={titleClass}>{heading}</h2>
          <div className={bodyClass}>
            <p>{opening}</p>
          </div>
        </div>
        <FoundationDiagram diagram={resolveDiagram(cms?.image1, planetaryHealthDiagram)} />
      </section>
      <section
        aria-labelledby="scph-wedding-cake-heading"
        className={`${coastStyles.frame} ${styles.foundationRow} ${styles.foundationReverse}`}
      >
        <div>
          <h2 id="scph-wedding-cake-heading" className={titleClass}>The SDGs Wedding Cake</h2>
          <div className={bodyClass}>
            {followUp.length ? followUp.map((paragraph, index) => <p key={index}>{paragraph}</p>) : (
              <p>
                The Wedding Cake model puts the biosphere at the base of the Sustainable Development
                Goals. A healthy biosphere supports societies, and economies are part of those
                societies. The model shows why the goals need to be pursued together.
              </p>
            )}
          </div>
        </div>
        <FoundationDiagram diagram={resolveDiagram(cms?.image2, weddingCakeDiagram)} />
      </section>
    </>
  );
}
