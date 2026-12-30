import Image from "next/image";
import Link from "next/link";
import type {
  ScphHomePartnerLogoEntry,
  ScphHomePartnersBandResolved,
} from "@/sanity/scph-home-partners";
import { ScphHomeLogoRail } from "./scph-home-logo-rail";
import coastStyles from "./coast.module.css";
import styles from "./scph-home.module.css";

function PartnerLogoCell({ entry }: { entry: ScphHomePartnerLogoEntry }) {
  const mark = (
    <Image
      src={entry.logoUrl}
      alt={entry.name}
      width={136}
      height={64}
      className="h-16 w-full object-contain"
      unoptimized={entry.logoUrl.endsWith(".svg")}
    />
  );
  const href = entry.href;
  return (
    <li>
      {!href ? (
        <div className={styles.logoCell}>{mark}</div>
      ) : /^https?:\/\//i.test(href) ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.logoCell}
          aria-label={`${entry.name} (opens in new tab)`}
        >
          {mark}
        </a>
      ) : (
        <Link href={href} className={styles.logoCell}>
          {mark}
        </Link>
      )}
    </li>
  );
}

export function ScphHomePartnersSection({
  band,
}: {
  band: ScphHomePartnersBandResolved;
}) {
  if (!band.showBand || (!band.funderLogos.length && !band.partnerLogos.length)) {
    return null;
  }

  return (
    <div className={`${coastStyles.frame} ${styles.logoBand}`}>
      {band.funderLogos.length > 0 && (
        <section aria-labelledby="scph-home-funders-heading">
          <h2 id="scph-home-funders-heading" className="font-heading text-xl font-semibold">
            Funded By
          </h2>
          <ul className={styles.logoList} aria-labelledby="scph-home-funders-heading">
            {band.funderLogos.map((entry, i) => (
              <PartnerLogoCell key={`${entry.logoUrl}-${i}`} entry={entry} />
            ))}
          </ul>
        </section>
      )}
      {band.partnerLogos.length > 0 && (
        <section aria-labelledby="scph-home-partners-heading">
          <ScphHomeLogoRail
            heading={
              <div>
                <h2 id="scph-home-partners-heading" className="font-heading text-xl font-semibold">
                  {band.subtitle}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{band.title}</p>
              </div>
            }
          >
            {band.partnerLogos.map((entry, i) => (
              <PartnerLogoCell key={`${entry.logoUrl}-${i}`} entry={entry} />
            ))}
          </ScphHomeLogoRail>
        </section>
      )}
    </div>
  );
}
