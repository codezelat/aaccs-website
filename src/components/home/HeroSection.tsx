import React from "react";
import Link from "next/link";
import { EVENT_FACTS, SUMMIT_CONFIG } from "@/data/summit-data";

export function HeroSection() {
  return (
    <>
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="dark-surface relative flex flex-col overflow-hidden bg-[#0B1427] text-white lg:block"
      >
        {/* Copy Column (first on mobile, right-aligned 50% on desktop) */}
        <div className="summit-container relative z-10 order-1 py-12 sm:py-16 lg:flex lg:min-h-[660px] lg:items-center lg:py-24">
          <div className="w-full lg:ml-auto lg:w-[50%] lg:pl-8">
            <p className="inline-flex flex-wrap items-center gap-2 text-[13px] font-semibold tracking-[0.02em] text-[#9CC8FF] sm:text-[14px]">
              <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
              <span>
                {SUMMIT_CONFIG.event.dateDisplay} · {SUMMIT_CONFIG.event.cityCountry}
              </span>
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-[40px] leading-[1.04] font-bold tracking-[-0.03em] text-white sm:text-[54px] lg:text-[68px] xl:text-[74px]"
            >
              Empowering people.
              <span className="block">Shaping the future.</span>
            </h1>

            <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-white/88 sm:text-[19px]">
              Sri Lanka’s first summit uniting Artificial Intelligence, Cloud &amp; DevOps and
              Cybersecurity on one stage—organised by SITC Campus in partnership with Codezela
              Career Accelerator.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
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
            </div>

            <p className="mt-6 text-[14px] font-medium text-[#9CC8FF]">
              Free student admission · Tickets releasing soon
            </p>
          </div>
        </div>

        {/* Single Real Speaker Hero Photograph — stacked uncropped on mobile, framed left stage on desktop */}
        <div className="relative order-2 border-t border-white/10 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-0 lg:w-[62%] lg:border-t-0">
          <picture>
            <source
              type="image/webp"
              srcSet="/media/real-hero-speaker-480.webp 480w, /media/real-hero-speaker-768.webp 768w, /media/real-hero-speaker-1200.webp 1200w, /media/real-hero-speaker-1600.webp 1600w"
              sizes="(max-width: 1024px) 100vw, 62vw"
            />
            <img
              src="/media/real-hero-speaker-1600.webp"
              alt="Speaker addressing delegates at an SITC Campus conference podium in Colombo."
              width={1600}
              height={1000}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="block aspect-[16/10] w-full object-cover object-[42%_38%] lg:h-full lg:aspect-auto"
            />
          </picture>
          <div
            aria-hidden="true"
            className="hidden lg:absolute lg:inset-0 lg:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(11,20,39,0.12) 0%, rgba(11,20,39,0.22) 52%, rgba(11,20,39,0.82) 80%, rgba(11,20,39,1) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="hidden lg:absolute lg:inset-x-0 lg:bottom-0 lg:block lg:h-20 lg:bg-gradient-to-t lg:from-[#0B1427]/75 lg:to-transparent"
          />
        </div>
      </section>

      {/* Inline 4-Column Event Facts Strip */}
      <section aria-label="Summit key facts" className="border-b border-[#DCE5F0] bg-white">
        <div className="summit-container py-7 sm:py-9">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4 lg:gap-8">
            {EVENT_FACTS.map((fact) => (
              <div key={fact.value} className="border-l-[2.5px] border-[#1760BD] pl-4 sm:pl-5">
                <dt className="font-display text-[24px] leading-[1.12] font-bold tracking-[-0.02em] text-[#0B1427] sm:text-[28px]">
                  {fact.value}
                </dt>
                <dd className="mt-1 text-[14px] font-medium text-[#182438]">{fact.label}</dd>
                <dd className="mt-0.5 text-[12.5px] text-[#50627A]">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
