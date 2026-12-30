"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./scph-home.module.css";

export function ScphHomeLogoRail({
  heading,
  children,
}: {
  heading: ReactNode;
  children: ReactNode;
}) {
  const railRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ previous: false, next: false });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    function update() {
      if (!rail) return;
      const previous = rail.scrollLeft > 1;
      const next = rail.scrollWidth - rail.clientWidth - rail.scrollLeft > 1;
      setEdges((current) =>
        current.previous === previous && current.next === next ? current : { previous, next },
      );
    }

    update();
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    rail.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const rail = railRef.current;
    if (rail) rail.scrollBy({ left: direction * rail.clientWidth });
  }

  const scrollable = edges.previous || edges.next;

  return (
    <>
      <div className={styles.logoHeader}>
        {heading}
        <div className={`${styles.controls} ${scrollable ? "" : "invisible"}`}>
          <button
            type="button"
            className={styles.control}
            aria-label="Scroll partners left"
            aria-controls="scph-home-partner-logos"
            aria-disabled={!edges.previous}
            onClick={() => edges.previous && move(-1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.control}
            aria-label="Scroll partners right"
            aria-controls="scph-home-partner-logos"
            aria-disabled={!edges.next}
            onClick={() => edges.next && move(1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul
        ref={railRef}
        id="scph-home-partner-logos"
        aria-labelledby="scph-home-partners-heading"
        tabIndex={scrollable ? 0 : undefined}
        className={styles.logoTrack}
      >
        {children}
      </ul>
    </>
  );
}
