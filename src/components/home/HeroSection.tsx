"use client";

import React from "react";
import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { EVENT_FACTS, SUMMIT_CONFIG } from "@/data/summit-data";
import { trackSummitEvent } from "@/lib/analytics";

export function HeroSection() {
  return (
    <>
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="dark-surface relative overflow-hidden bg-[#0B1427] text-white"
      >
        {/* Desktop full-bleed documentary keynote visual with right-side navy blend preserving faces on left */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
          <picture>
            <source
              type="image/webp"
              srcSet="/media/hero-auditorium-768.webp 768w, /media/hero-auditorium-1200.webp 1200w, /media/hero-auditorium-1600.webp 1600w"
              sizes="100vw"
            />
            <img
              src="/media/hero-auditorium-1600.webp"
              alt=""
              width={1600}
              height={893}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="h-full w-full object-cover object-[24%_center]"
            />
          </picture>
          {/* Progressive blend: left stage stays clear, right copy column receives high-contrast ink */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(11,20,39,0.16) 0%, rgba(11,20,39,0.34) 34%, rgba(11,20,39,0.88) 54%, rgba(11,20,39,0.97) 74%, rgba(11,20,39,0.99) 100%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1427]/80 to-transparent" />
        </div>

        {/* Content container */}
        <div className="summit-container relative z-10 py-12 sm:py-16 lg:flex lg:min-h-[680px] lg:items-center lg:py-24">
          <div className="w-full lg:ml-auto lg:w-[50%] lg:pl-6">
            {/* Eyebrow date & location */}
            <div className="inline-flex flex-wrap items-center gap-2 text-[13px] font-semibold tracking-[0.02em] text-[#9CC8FF] sm:text-[14px]">
              <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
              <span>
                {SUMMIT_CONFIG.event.dateDisplay} · {SUMMIT_CONFIG.event.cityCountry}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-[40px] leading-[1.04] font-bold tracking-[-0.03em] text-white sm:text-[54px] lg:text-[68px] xl:text-[74px]"
            >
              Empowering people.
              <span className="block">Shaping the future.</span>
            </h1>

            <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.6] text-white/86 sm:text-[19px]">
              ASIA ACC Summit 2027 brings together Artificial Intelligence, Cloud &amp; DevOps,
              Cybersecurity and the next generation of technology talent.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/#programme"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] bg-[#1760BD] px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#104A98]"
              >
                Explore the summit
              </Link>
              <Link
                href="/#partners"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white/35 bg-white/[0.04] px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-150 hover:border-white hover:bg-white/10"
              >
                Partner with us
              </Link>
              <a
                href={SUMMIT_CONFIG.event.calendarIcsPath}
                download="ASIA-ACC-Summit-2027.ics"
                onClick={() =>
                  trackSummitEvent("calendar_download_click", { section: "hero" })
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#9CC8FF] transition-colors hover:text-white sm:ml-1"
              >
                <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Save the date (.ics)</span>
              </a>
            </div>

            <p className="mt-6 text-[14px] leading-[1.5] text-white/72">
              Free student admission · Attendance arrangements to be announced
            </p>
          </div>
        </div>

        {/* Desktop provenance badge */}
        <div className="pointer-events-none absolute bottom-4 left-6 z-10 hidden rounded bg-[#0B1427]/80 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/75 backdrop-blur-xs lg:block">
          Illustrative summit scene
        </div>

        {/* Mobile / Tablet dedicated uncropped visual beneath solid navy copy block */}
        <div className="relative border-t border-white/10 lg:hidden">
          <picture>
            <source
              type="image/webp"
              srcSet="/media/hero-auditorium-480.webp 480w, /media/hero-auditorium-768.webp 768w, /media/hero-auditorium-1200.webp 1200w"
              sizes="100vw"
            />
            <img
              src="/media/hero-auditorium-768.webp"
              alt="Illustrative auditorium keynote scene showing a speaker addressing university students and young engineers."
              width={768}
              height={429}
              loading="eager"
              fetchPriority="high"
              className="block aspect-[16/10] w-full object-cover object-[28%_center]"
            />
          </picture>
          <span className="absolute bottom-3 left-3 rounded bg-[#0B1427]/85 px-2.5 py-1 text-[11px] font-medium text-white/80">
            Illustrative summit scene
          </span>
        </div>
      </section>

      {/* Inline 4-Column Event Facts Strip */}
      <section aria-label="Summit key facts" className="border-b border-[#DCE5F0] bg-white">
        <div className="summit-container py-7 sm:py-9">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4 lg:gap-8">
            {EVENT_FACTS.map((fact) => (
              <div
                key={fact.value}
                className="border-l-[2.5px] border-[#1760BD] pl-4 sm:pl-5"
              >
                <dt className="font-display text-[24px] leading-[1.12] font-bold tracking-[-0.02em] text-[#0B1427] sm:text-[28px]">
                  {fact.value}
                </dt>
                <dd className="mt-1 text-[14px] font-medium text-[#182438]">{fact.label}</dd>
                <dd className="mt-0.5 text-[12px] text-[#50627A]">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
