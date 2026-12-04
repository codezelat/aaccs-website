"use client";

import React, { useEffect, useState } from "react";

export interface HeroSlide {
  slug: string;
  alt: string;
  widths: number[];
  /** Intrinsic dimensions of the fallback (largest) file, for correct aspect hints. */
  width: number;
  height: number;
  /** object-position crop focus, e.g. "42% 38%". */
  objectPosition?: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
  sizes?: string;
  intervalMs?: number;
  className?: string;
}

interface SlidePhase {
  active: number;
  /** Index of the slide animating out, or -1 on first paint. */
  exiting: number;
}

/**
 * Auto-advancing hero image carousel with a sliding (translateX) motion.
 *
 * Performance contract: only the first slide is `fetchPriority="high"` so it
 * stays the LCP element; later slides load eagerly at low priority so the
 * first auto-advance never reveals an unloaded (dark) frame.
 *
 * The stacked-slide technique keeps every transition identical to a rigid
 * track — the active slide slides in from the right while the previous slide
 * exits left — without clone slides or wrap-around edge cases.
 */
export function HeroCarousel({
  slides,
  sizes = "(max-width: 1024px) 100vw, 62vw",
  intervalMs = 6500,
  className = "",
}: HeroCarouselProps) {
  const [{ active, exiting }, setPhase] = useState<SlidePhase>({
    active: 0,
    exiting: -1,
  });
  const [paused, setPaused] = useState(false);
  const [autoplayOff, setAutoplayOff] = useState(false);

  // Respect prefers-reduced-motion: no auto-advance, instant slide swaps.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAutoplayOff(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Auto-advance; depending on `active` resets the dwell timer after every
  // change, including manual dot jumps.
  useEffect(() => {
    if (paused || autoplayOff || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setPhase((phase) => ({
        active: (phase.active + 1) % slides.length,
        exiting: phase.active,
      }));
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [active, paused, autoplayOff, slides.length, intervalMs]);

  const goTo = (target: number) => {
    setPhase((phase) =>
      phase.active === target
        ? phase
        : { active: target, exiting: phase.active },
    );
  };

  const total = slides.length;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Summit photography"
      className={`relative isolate overflow-hidden bg-[#0B1427] ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {slides.map((slide, idx) => {
        const isActive = idx === active;
        const isExiting = idx === exiting;
        const isWaiting = !isActive && !isExiting;

        // Active slide slides in from the right while the previous one exits
        // left; waiting slides rest just off-screen right, invisible, and
        // reposition instantly (no transition) so they never cross the stage.
        const transform = isWaiting
          ? "translateX(100%)"
          : isExiting
            ? "translateX(-100%)"
            : "translateX(0%)";
        const zIndex = isActive ? "z-20" : isExiting ? "z-10" : "z-0";
        const opacity = isWaiting ? "opacity-0" : "opacity-100";
        const transition = isWaiting
          ? ""
          : "transition-transform duration-700 ease-out motion-reduce:transition-none";

        const srcSet = slide.widths
          .map((w) => `/media/${slide.slug}-${w}.webp ${w}w`)
          .join(", ");
        const fallbackWidth = slide.widths[slide.widths.length - 1];
        const priority = idx === 0;

        return (
          <div
            key={slide.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`Photo ${idx + 1} of ${total}`}
            aria-hidden={isWaiting || isExiting || undefined}
            style={{ transform }}
            className={`absolute inset-0 ${zIndex} ${opacity} ${transition}`}
          >
            <picture>
              <source type="image/webp" srcSet={srcSet} sizes={sizes} />
              <img
                src={`/media/${slide.slug}-${fallbackWidth}.webp`}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                loading="eager"
                fetchPriority={priority ? "high" : "low"}
                decoding={priority ? "sync" : "async"}
                className="block h-full w-full object-cover"
                style={{ objectPosition: slide.objectPosition ?? "50% 50%" }}
              />
            </picture>
          </div>
        );
      })}

      {total > 1 && (
        <div
          className="absolute bottom-3.5 left-1/2 z-30 flex -translate-x-1/2 items-center rounded-full bg-[#0B1427]/55 px-1 py-0.5 backdrop-blur-xs"
          aria-label="Slide indicators"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={slide.slug}
                type="button"
                aria-label={`Show photo ${idx + 1} of ${total}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => goTo(idx)}
                className="group flex h-11 w-11 items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={`block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    isActive ? "w-5 bg-white" : "w-1.5 bg-white/45 group-hover:bg-white/75"
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
