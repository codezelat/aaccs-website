"use client";

import React, { useEffect, useState } from "react";

export interface SlideImage {
  slug: string;
  alt: string;
  widths?: number[];
}

interface AutoSlideGalleryProps {
  slides: SlideImage[];
  aspectClassName?: string;
  sizes?: string;
  width?: number;
  height?: number;
  intervalMs?: number;
  className?: string;
}

export function AutoSlideGallery({
  slides,
  aspectClassName = "aspect-[16/10]",
  sizes = "(max-width: 1024px) 100vw, 580px",
  width = 1200,
  height = 750,
  intervalMs = 4200,
  className = "",
}: AutoSlideGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs, paused]);

  return (
    <div
      className={`relative overflow-hidden rounded-[14px] bg-[#0B1427]/8 ${aspectClassName} ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, idx) => {
        const widths = slide.widths ?? [480, 768, 1200];
        const srcSet = widths.map((w) => `/media/${slide.slug}-${w}.webp ${w}w`).join(", ");
        const fallbackW = widths[widths.length - 1];
        const isActive = idx === activeIndex;

        return (
          <picture
            key={slide.slug}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <source type="image/webp" srcSet={srcSet} sizes={sizes} />
            <img
              src={`/media/${slide.slug}-${fallbackW}.webp`}
              alt={slide.alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </picture>
        );
      })}

      {slides.length > 1 && (
        <div
          className="absolute right-3.5 bottom-3.5 z-20 flex items-center rounded-full bg-[#0B1427]/55 px-1 py-0.5 backdrop-blur-xs"
          aria-label="Gallery slide indicators"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.slug}
                type="button"
                aria-label={`Show photo ${idx + 1} of ${slides.length}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setActiveIndex(idx)}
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
