"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./coast.module.css";

const CoastContext = createContext(false);

export function CoastMotion({ children }: { children: ReactNode }) {
  return <CoastContext.Provider value={true}>{children}</CoastContext.Provider>;
}

/** Reveal direct children once. Composite blocks can nominate individual rows instead. */
export function CoastReveal({
  children,
  className,
  fallbackAmount,
}: {
  children: ReactNode;
  className?: string;
  /** Preserve the original reveal when a shared CMS block renders outside SCPH. */
  fallbackAmount?: number;
}) {
  const coast = useContext(CoastContext);
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const group = root.current;
    if (!group || !coast || reduced || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const item = entry.target as HTMLElement;
          observer.unobserve(item);
          if (!item.classList.contains(styles.waiting)) continue;
          item.style.setProperty(
            "--coast-delay",
            Math.min(order++, 3) * 55 + "ms",
          );
          item.classList.replace(styles.waiting, styles.enter);
        }
      },
      // Use a viewport inset rather than a percentage of the target: tall
      // CMS blocks should reveal at the same depth as compact rows.
      { rootMargin: "0px 0px -72px 0px" },
    );

    const targets: HTMLElement[] = [];
    for (const child of group.children) {
      if (
        !(child instanceof HTMLElement) ||
        child.hasAttribute("data-stagger-reveal")
      )
        continue;
      const rows = child.querySelectorAll<HTMLElement>("[data-coast-item]");
      if (rows.length) targets.push(...rows);
      else targets.push(child);
    }
    // Never hide content that has already painted or was restored by back navigation.
    const belowFold = targets.filter(
      (item) => item.getBoundingClientRect().top >= window.innerHeight,
    );
    for (const item of belowFold) {
      item.classList.add(styles.waiting);
      observer.observe(item);
    }
    return () => {
      observer.disconnect();
      for (const item of belowFold) {
        item.classList.remove(styles.waiting, styles.enter);
        item.style.removeProperty("--coast-delay");
      }
    };
  }, [coast, reduced]);

  if (!coast) {
    if (fallbackAmount !== undefined) {
      return (
        <ScrollReveal className={className} amount={fallbackAmount}>
          {children}
        </ScrollReveal>
      );
    }
    return className ? <div className={className}>{children}</div> : children;
  }

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
