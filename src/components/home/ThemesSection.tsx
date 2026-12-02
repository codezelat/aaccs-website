"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ECOSYSTEM_DISCIPLINES, FLAGSHIP_PILLARS, type FlagshipPillar } from "@/data/summit-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { SectionObserver } from "@/components/SectionObserver";
import { trackSummitEvent } from "@/lib/analytics";

export function ThemesSection() {
  const [selectedId, setSelectedId] = useState<FlagshipPillar["id"]>("ai");
  const activePillar =
    FLAGSHIP_PILLARS.find((pillar) => pillar.id === selectedId) ?? FLAGSHIP_PILLARS[0];

  const handleSelectPillar = (id: FlagshipPillar["id"]) => {
    setSelectedId(id);
    trackSummitEvent("theme_view", { section: "themes", theme_id: id });
  };

  return (
    <SectionObserver
      sectionId="themes"
      ariaLabelledBy="themes-heading"
      className="border-y border-[#DCE5F0] bg-[#F2F6FC] py-[var(--section-space)]"
    >
      <div className="summit-container">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
            <span className="slash-mark" aria-hidden="true" />
            <span>02 / Three Flagship Pillars</span>
          </p>
          <h2
            id="themes-heading"
            className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-[#0B1427] sm:text-[44px] lg:text-[54px]"
          >
            Intelligence. Infrastructure. Trust.
          </h2>
          <p className="mt-4 text-[18px] leading-[1.55] text-[#50627A] sm:text-[20px]">
            The technologies transforming industries, brought together in one accessible summit.
          </p>
        </div>

        {/* Three Flagship Editorial Feature Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {FLAGSHIP_PILLARS.map((pillar) => {
            const isSelected = pillar.id === selectedId;
            return (
              <article
                key={pillar.id}
                className={`flex flex-col overflow-hidden rounded-[14px] border bg-white transition-all duration-200 ${
                  isSelected
                    ? "border-[#1760BD] shadow-[0_8px_28px_rgba(23,96,189,0.09)]"
                    : "border-[#DCE5F0] hover:border-[#1760BD]/50"
                }`}
              >
                <ResponsivePicture
                  slug={pillar.imageSlug}
                  alt={pillar.imageAlt}
                  widths={[480, 768, 1200]}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
                  width={1200}
                  height={896}
                  className="rounded-none"
                  imgClassName="aspect-[4/3] rounded-none"
                />

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[13px] font-semibold text-[#1760BD]">
                        {pillar.index} / {pillar.tagline.toUpperCase()}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[24px] leading-[1.22] font-bold text-[#0B1427]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.62] text-[#50627A]">
                      {pillar.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#DCE5F0]/80 pt-4 text-[13px] text-[#182438]">
                      {pillar.keyTopics.slice(0, 3).map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1760BD]" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#DCE5F0]/70 pt-4">
                    <span className="text-[12px] text-[#50627A]">Illustrative scene</span>
                    <button
                      type="button"
                      onClick={() => handleSelectPillar(pillar.id)}
                      aria-pressed={isSelected}
                      className={`text-[13px] font-semibold transition-colors ${
                        isSelected
                          ? "text-[#1760BD]"
                          : "text-[#0B1427] underline decoration-[#DCE5F0] underline-offset-4 hover:text-[#1760BD]"
                      }`}
                    >
                      {isSelected ? "Inspecting syllabus ↓" : "Inspect syllabus ↓"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Pillar Syllabus & Career Pathways Panel */}
        <div className="mt-8 rounded-[16px] border border-[#DCE5F0] bg-white p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DCE5F0] pb-6 md:flex-row md:items-center">
            <div role="tablist" aria-label="Inspect flagship pillar curriculum" className="flex flex-wrap gap-2">
              {FLAGSHIP_PILLARS.map((pillar) => {
                const active = pillar.id === selectedId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectPillar(pillar.id)}
                    className={`rounded-[8px] px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                      active
                        ? "bg-[#0B1427] text-white"
                        : "bg-[#F2F6FC] text-[#182438] hover:bg-[#DCE5F0]/65"
                    }`}
                  >
                    <span className="mr-1.5 font-mono text-[12px] text-[#70B8FF]">
                      {pillar.index}
                    </span>
                    {pillar.title}
                  </button>
                );
              })}
            </div>

            <Link
              href="/programme/"
              className="text-[14px] font-semibold text-[#1760BD] hover:text-[#104A98] hover:underline"
            >
              Full programme &amp; track architecture →
            </Link>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[12px] font-semibold text-[#1760BD]">
                PILLAR {activePillar.index} · EDITORIAL SCOPE
              </p>
              <h4 className="mt-2 font-display text-[24px] leading-[1.2] font-bold text-[#0B1427]">
                {activePillar.title}
              </h4>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#50627A]">
                {activePillar.extendedSummary}
              </p>
              <div className="mt-5 rounded-[10px] border-l-[3px] border-[#1760BD] bg-[#F2F6FC] px-4 py-3 text-[13px] leading-[1.55] text-[#182438]">
                <strong className="font-semibold text-[#0B1427]">Practitioner focus: </strong>
                {activePillar.industryTakeaway}
              </div>
            </div>

            <div className="lg:col-span-4">
              <h5 className="text-[13px] font-semibold tracking-[0.04em] text-[#0B1427] uppercase">
                Planned Session Themes
              </h5>
              <ul className="mt-3 space-y-2.5 text-[14px] text-[#182438]">
                {activePillar.keyTopics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <span className="slash-mark mt-1 text-[#1760BD]" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h5 className="text-[13px] font-semibold tracking-[0.04em] text-[#0B1427] uppercase">
                Career Pathways Explored
              </h5>
              <div className="mt-3 flex flex-wrap gap-2">
                {activePillar.careerPathways.map((role) => (
                  <span
                    key={role}
                    className="rounded-[7px] border border-[#DCE5F0] bg-[#F2F6FC] px-3 py-1.5 text-[13px] font-medium text-[#0B1427]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Beyond the Flagship Themes — Supporting Ecosystem */}
        <div className="mt-14 lg:mt-16">
          <div className="max-w-2xl">
            <h3 className="font-display text-[24px] leading-[1.25] font-bold text-[#0B1427] sm:text-[28px]">
              Beyond the flagship themes
            </h3>
            <p className="mt-2 text-[16px] text-[#50627A]">
              Explore the wider ecosystem of modern technology and career development.
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ECOSYSTEM_DISCIPLINES.map((item) => (
              <div
                key={item.id}
                className="border-t-2 border-[#1760BD] pt-4"
              >
                <span className="font-mono text-[11px] font-medium text-[#50627A]">
                  {item.index} / ECOSYSTEM
                </span>
                <h4 className="mt-1 font-display text-[17px] font-bold text-[#0B1427]">
                  {item.title}
                </h4>
                <p className="mt-2 text-[13px] leading-[1.55] text-[#50627A]">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionObserver>
  );
}
