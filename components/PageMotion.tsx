"use client";

import { useEffect } from "react";

/**
 * One-shot section reveals. No rAF, no scroll hijacking, no GSAP.
 * The `motion` class is set by a blocking script in layout.tsx, so with JS
 * disabled (or reduced motion) nothing is ever hidden.
 */
export default function PageMotion() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;

    const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!groups.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    groups.forEach((group) => io.observe(group));

    // If a trigger never fires, reveal everything rather than leaving content
    // invisible. The class is one-way, so nothing can replay on scroll.
    const failsafe = window.setTimeout(() => {
      groups.forEach((group) => group.classList.add("is-in"));
    }, 4000);

    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return null;
}
