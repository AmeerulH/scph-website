import { ArrowUpRight } from "lucide-react";
import type { ArticleCardItem } from "@/components/sections/article-card-grid";

export function ArticleList({
  items,
  readLabel,
}: {
  items: ArticleCardItem[];
  readLabel: string;
}) {
  return (
    <ul className="divide-y divide-scph-dark-green/20 border-y border-scph-dark-green/20">
      {items.map(({ _key, title, tag, excerpt, href }, index) => {
        const external = /^https?:\/\//i.test(href);
        return (
          <li data-coast-item key={_key ?? index}>
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group grid gap-3 py-6 wrap-anywhere text-scph-blue-dark hover:text-scph-dark-green md:grid-cols-[1fr_3fr_auto] md:gap-8"
            >
              <span className="pt-1 text-sm font-semibold text-scph-dark-green">
                {tag}
              </span>
              <div>
                <h3 className="font-heading text-xl leading-tight font-semibold tracking-tight group-hover:underline md:text-2xl">
                  {title}
                </h3>
                {excerpt && (
                  <p className="mt-2 max-w-prose leading-relaxed text-slate-600">
                    {excerpt}
                  </p>
                )}
              </div>
              <span className="flex items-center gap-2 self-start pt-1 text-sm font-medium">
                <span className="md:sr-only">{readLabel}</span>
                <ArrowUpRight size={20} />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
