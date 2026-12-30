"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const aboutFragments = new Set(["journey", "milestone", "strategy", "team", "centre", "contact"]);

export function ScphAboutFragmentScroll() {
  const router = useRouter();

  useEffect(() => {
    const fragment = window.location.hash.slice(1);
    if (fragment === "foundation") {
      router.replace("/#planetary-health");
      return;
    }
    if (!aboutFragments.has(fragment) || window.scrollY > 0) return;

    // On a direct load, the browser can resolve the fragment before Next streams this section.
    document.getElementById(fragment)?.scrollIntoView({ behavior: "instant" });
  }, [router]);

  return null;
}
