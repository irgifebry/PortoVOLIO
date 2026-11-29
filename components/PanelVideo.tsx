"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  alt: string;
};

/**
 * Only the panel nearest the middle of the viewport plays. The source is
 * attached lazily on approach so the page never downloads all six clips at
 * once, and reduced-motion visitors keep the poster frame.
 */
export default function PanelVideo({ src, poster, alt }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [attached, setAttached] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAttached(true);
          loader.disconnect();
        }
      },
      { rootMargin: "60% 0px" },
    );
    loader.observe(el);

    const player = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          void el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );
    player.observe(el);

    const onVisibility = () => {
      if (document.hidden) el.pause();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      loader.disconnect();
      player.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      el.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      tabIndex={-1}
    >
      {attached && <source src={src} type="video/mp4" />}
    </video>
  );
}
