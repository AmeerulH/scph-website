import { DEFAULT_SCPH_HOME_PARTNERS_COPY } from "@/data/scph-home-partners-defaults";

export type ScphHomePartnerLogoEntry = {
  name: string;
  logoUrl: string;
  href?: string;
};

export type ScphHomePartnersBandResolved = {
  showBand: boolean;
  title: string;
  subtitle: string;
  funderLogos: ScphHomePartnerLogoEntry[];
  partnerLogos: ScphHomePartnerLogoEntry[];
};

type ScphHomeLogoRaw = {
  name?: string | null;
  href?: string | null;
  logoUrl?: string | null;
};

export type ScphHomePartnersBandRaw = {
  showBand?: boolean | null;
  title?: string | null;
  subtitle?: string | null;
  funders?: ScphHomeLogoRaw[] | null;
  partners?: ScphHomeLogoRaw[] | null;
} | null;

function s(v: string | null | undefined, fallback: string): string {
  const t = v?.trim();
  return t ? t : fallback;
}

function mergePartnerLogo(
  raw: ScphHomeLogoRaw,
): ScphHomePartnerLogoEntry | null {
  const logoUrl = raw.logoUrl?.trim();
  const name = raw.name?.trim();
  if (!logoUrl || !name) return null;
  const href = raw.href?.trim();
  const entry: ScphHomePartnerLogoEntry = { name, logoUrl };
  if (href && /^(?:https?:\/\/|\/(?!\/)|#)/i.test(href)) entry.href = href;
  return entry;
}

function resolveLogos(rows: ScphHomeLogoRaw[] | null | undefined) {
  return (rows ?? [])
    .map(mergePartnerLogo)
    .filter((entry): entry is ScphHomePartnerLogoEntry => entry !== null);
}

export function mergeScphHomePartnersBand(
  raw: ScphHomePartnersBandRaw | undefined,
): ScphHomePartnersBandResolved {
  const d = DEFAULT_SCPH_HOME_PARTNERS_COPY;
  return {
    showBand: raw?.showBand !== false,
    title: s(raw?.title, d.title),
    subtitle: s(raw?.subtitle, d.subtitle),
    funderLogos: resolveLogos(raw?.funders),
    partnerLogos: resolveLogos(raw?.partners),
  };
}
