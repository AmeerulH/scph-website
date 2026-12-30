import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "@/components/scph/coast.module.css";
import { ScphImage } from "@/components/scph/scph-image";

const photos = {
  forest: "/images/gtp/forest-bg.webp",
  river: "/images/gtp/conference/river.webp",
  solar: "/images/gtp/conference/solar.webp",
  team: "/images/scph/group-photo-2.png",
  leaves: "/images/gtp/conference/leaves.webp",
  flags: "/images/gtp/conference/flags.webp",
};

export type ScphPageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  photo?: keyof typeof photos;
};

export function ScphPageHero({
  eyebrow,
  title,
  lede,
  photo = "river",
}: ScphPageHeroProps) {
  return (
    <div className={`${styles.frame} ${styles.lead}`}>
      <div className="min-w-0 md:pr-6">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium hover:underline xl:[@media(hover:hover)]:hidden"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Home
        </Link>
        <p className={styles.label}>{eyebrow}</p>
        <h1>{title}</h1>
        {lede && <p className={styles.copy}>{lede}</p>}
      </div>
      <div className={styles.landscape}>
        <ScphImage
          src={photos[photo]}
          alt=""
          preload
          fetchPriority="high"
          fill
          sizes="(max-width: 768px) 88vw, (max-width: 1527px) 42vw, 632px"
          style={{ objectFit: "cover" }}
        />
      </div>
    </div>
  );
}
