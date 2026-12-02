"use client";

import { useEffect, useRef } from "react";
import { trackSummitEvent } from "@/lib/analytics";

interface SectionObserverProps {
  sectionId: string;
  children: React.ReactNode;
  className?: string;
  as?: "section" | "div";
  ariaLabelledBy?: string;
}

export function SectionObserver({
  sectionId,
  children,
  className = "",
  as = "section",
  ariaLabelledBy,
}: SectionObserverProps) {
  const ref = useRef<HTMLElement | null>(null);
  const firedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || firedRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35 && !firedRef.current) {
            firedRef.current = true;
            trackSummitEvent("section_view", { section_id: sectionId });
            observer.disconnect();
          }
        }
      },
      { threshold: [0.35, 0.5] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionId]);

  const Component = as;

  return (
    <Component
      ref={ref as React.RefObject< HTMLDivElement & HTMLElement >}
      id={sectionId}
      aria-labelledby={ariaLabelledBy}
      className={className}
    >
      {children}
    </Component>
  );
}
