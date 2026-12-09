"use client";

import { useReducedMotion } from "motion/react";

/**
 * Intro media for the White Label Coffee and White Label Powdered Drinks
 * pages (each page's introBlock). Dec 2026 (Zoe): client-supplied footage
 * replaces the earlier stand-in (a loop cut from the company story video)
 * - the coffee roaster clip for the coffee page and the powdered drinks
 * clip for the powdered page. See public/PHOTO-CREDITS.md.
 *
 * Same aspect/overflow wrapper as ImageFrame so it drops into the same
 * two-column layout, and the same reduced-motion fallback pattern as
 * capabilities-video-panel.tsx (static poster frame, no animation).
 */
export function IntroClipMedia({
  name,
  alt,
  aspect = "aspect-[4/3]",
}: {
  /** Base name of the files in /public: clip-<name>.webm/.mp4 and photo-video-still-<name>.jpg */
  name: string;
  alt: string;
  aspect?: string;
}) {
  const reduce = useReducedMotion();
  const poster = `/photo-video-still-${name}.jpg`;
  return (
    <div className={`relative overflow-hidden ${aspect}`}>
      {reduce ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
          aria-label={alt}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={`/clip-${name}.webm`} type="video/webm" />
          <source src={`/clip-${name}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
