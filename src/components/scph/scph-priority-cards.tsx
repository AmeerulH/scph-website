import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { scphPriorityHref, type ScphPriority } from "@/sanity/scph-priorities";
import { cn } from "@/lib/utils";

export const SCPH_PRIORITY_COLOURS = {
  1: "#E5243B",
  2: "#4C9F38",
  3: "#FCC30B",
  4: "#FD6925",
  5: "#DD1367",
  6: "#0A97D9",
} as const;

export function ScphPriorityArtwork({
  icon,
  large = false,
}: {
  icon: ScphPriority["icon"];
  large?: boolean;
}) {
  return (
    <figure>
      <div className={cn("relative", large ? "h-40 w-full max-w-48" : "size-16")}>
        <Image
          src={icon.src}
          alt={icon.alt}
          fill
          sizes={large ? "192px" : "64px"}
          className="object-contain object-left"
        />
      </div>
      {icon.credit && (
        <figcaption className="mt-2 text-xs leading-relaxed text-gray-700 [overflow-wrap:anywhere]">
          {icon.credit}
        </figcaption>
      )}
    </figure>
  );
}

export function ScphPriorityCards({ priorities }: { priorities: readonly ScphPriority[] }) {
  if (!priorities.length) return null;

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {priorities.map((priority) => (
        <li
          key={priority.id}
          data-coast-item
          className="min-w-0 rounded-2xl border border-slate-200 border-t-[6px] bg-white"
          style={{ borderTopColor: SCPH_PRIORITY_COLOURS[priority.slot] }}
        >
          <div className="flex h-full flex-col items-start p-5 sm:p-6">
            <ScphPriorityArtwork icon={priority.icon} />
            <h3 className="mt-5 font-heading text-xl leading-snug font-semibold text-scph-blue-dark [overflow-wrap:anywhere]">
              <Link
                href={scphPriorityHref(priority.slug)}
                prefetch={false}
                className="inline-flex items-baseline gap-2 rounded-sm underline decoration-transparent underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {priority.name}
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 self-center" />
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-700 [overflow-wrap:anywhere]">
              {priority.summary}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
