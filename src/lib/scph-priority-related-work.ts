export const SCPH_RELATED_WORK_CATEGORIES = [
  { value: "event", title: "Event", heading: "Events" },
  { value: "publication", title: "Publication", heading: "Publications" },
  { value: "policyBrief", title: "Policy brief", heading: "Policy briefs" },
] as const;

export type ScphRelatedWorkCategory = (typeof SCPH_RELATED_WORK_CATEGORIES)[number]["value"];

const localOrigin = "https://local.invalid";

export function resolveScphRelatedWorkHref(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const href = value.trim();
  if (/\s|\\/u.test(href) || [...href].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)) {
    return undefined;
  }

  try {
    if (href.startsWith("/") && !href.startsWith("//")) {
      const url = new URL(href, localOrigin);
      if (url.origin === localOrigin && !url.pathname.startsWith("//")) return href;
    } else if (/^https?:\/\/[^/]/i.test(href)) {
      const url = new URL(href);
      if (url.hostname && !url.username && !url.password) return href;
    }
  } catch {
    return undefined;
  }
}
