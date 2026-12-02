"use client";

import React from "react";
import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import {
  AUDIENCE_GROUPS,
  PROGRAMME_FORMATS,
  SUMMIT_CONFIG,
  buildMailto,
} from "@/data/summit-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { SectionObserver } from "@/components/SectionObserver";
import { useEnquiryDesk } from "@/components/EnquiryDeskProvider";
import { trackSummitEvent } from "@/lib/analytics";

export function AudienceSpeakersProgrammeSection() {
  const { openEnquiry } = useEnquiryDesk();

  return (
    <>
      {/* 03 / WHO SHOULD ATTEND — Deep Ink Navy Band */}
      <section
        aria-labelledby="audience-heading"
        className="dark-surface architectural-grid-dark bg-[#0B1427] py-[var(--section-space)] text-white"
      >
        <div className="summit-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <ResponsivePicture
                slug="cca-convocation-hall"
                alt="Wide auditorium view of a Sri Lankan academic convocation hosted by SITC Campus and Codezela Career Accelerator."
                widths={[480, 768, 1200]}
                sizes="(max-width: 1024px) 100vw, 500px"
                width={1200}
                height={600}
                imgClassName="aspect-[4/3]"
                caption="Codezela Career Accelerator & SITC Campus auditorium gathering in Colombo (community context, not a past ACC Summit)."
                captionVariant="below-dark"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
                <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
                <span>03 / Who Should Attend</span>
              </p>

              <h2
                id="audience-heading"
                className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-white sm:text-[44px] lg:text-[52px]"
              >
                For the curious.
                <span className="block">For the ambitious.</span>
              </h2>

              <p className="mt-4 max-w-[56ch] text-[17px] leading-[1.6] text-white/80 sm:text-[18px]">
                Whether you are exploring your first technology career or building your next
                chapter, this is an opportunity to learn directly from the industry.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {AUDIENCE_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="border-t border-white/16 pt-5"
                  >
                    <h3 className="font-display text-[19px] font-bold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-[14px] font-medium text-[#9CC8FF]">{group.headline}</p>
                    <p className="mt-2 text-[14px] leading-[1.58] text-white/72">
                      {group.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 / SPEAKERS — Clean White Editorial Section */}
      <SectionObserver
        sectionId="speakers"
        ariaLabelledBy="speakers-heading"
        className="bg-white py-[var(--section-space)]"
      >
        <div className="summit-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                <span className="slash-mark" aria-hidden="true" />
                <span>04 / Industry Voices</span>
              </p>

              <h2
                id="speakers-heading"
                className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-[#0B1427] sm:text-[44px] lg:text-[50px]"
              >
                Learn from people building what comes next.
              </h2>

              <p className="mt-4 text-[19px] leading-[1.5] font-medium text-[#182438]">
                Practitioners, innovators and technology leaders.
              </p>

              <p className="mt-4 text-[16px] leading-[1.65] text-[#50627A]">
                We are curating a speaker line-up that connects real-world engineering, emerging
                technologies and meaningful career guidance. Every session is reviewed for
                educational clarity and practical value—confirmed speakers and session abstracts
                will be published here once approved.
              </p>

              <div className="mt-6 rounded-[12px] border border-[#DCE5F0] bg-[#F2F6FC]/70 p-4 text-[13px] leading-[1.55] text-[#182438]">
                <strong className="font-semibold text-[#0B1427]">Editorial standard: </strong>
                We prioritise working engineers, cloud/security architects and technical educators
                who can share authentic lessons from production rather than sales pitches.
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={buildMailto("speaker")}
                  onClick={(e) => {
                    e.preventDefault();
                    trackSummitEvent("speaker_enquiry_click", { section: "speakers" });
                    openEnquiry("speaker", "speakers");
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[#1760BD] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#104A98]"
                >
                  Speaker enquiries
                </a>
                <Link
                  href="/programme/#call-for-speakers"
                  className="text-[14px] font-semibold text-[#182438] underline decoration-[#DCE5F0] underline-offset-4 hover:text-[#1760BD] hover:decoration-[#1760BD]"
                >
                  Speaker submission criteria →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ResponsivePicture
                slug="summit-panel"
                alt="Illustrative stage discussion featuring four South Asian technology leaders on a minimalist auditorium panel."
                widths={[480, 768, 1200, 1600]}
                sizes="(max-width: 1024px) 100vw, 680px"
                width={1600}
                height={893}
                imgClassName="aspect-[16/10]"
                caption="Illustrative scene of the planned summit panel format."
              />
            </div>
          </div>
        </div>
      </SectionObserver>

      {/* 05 / PROGRAMME — Soft Surface Editorial Architecture */}
      <SectionObserver
        sectionId="programme"
        ariaLabelledBy="programme-heading"
        className="border-y border-[#DCE5F0] bg-[#F2F6FC] py-[var(--section-space)]"
      >
        <div className="summit-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                <span className="slash-mark" aria-hidden="true" />
                <span>05 / Summit Experience</span>
              </p>
              <h2
                id="programme-heading"
                className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-[#0B1427] sm:text-[44px] lg:text-[52px]"
              >
                A day of ideas, insight and discovery.
              </h2>
              <p className="mt-4 text-[17px] leading-[1.6] text-[#50627A] sm:text-[19px]">
                The programme is being developed around practical, accessible industry knowledge—combining
                main-stage learning with real-world career exploration.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SUMMIT_CONFIG.event.calendarIcsPath}
                download="ASIA-ACC-Summit-2027.ics"
                onClick={() =>
                  trackSummitEvent("calendar_download_click", { section: "programme" })
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#DCE5F0] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#0B1427] transition-colors hover:border-[#1760BD] hover:text-[#1760BD]"
              >
                <CalendarPlus className="h-4 w-4 text-[#1760BD]" aria-hidden="true" />
                <span>Add 23 Jan 2027 to calendar</span>
              </a>
              <Link
                href="/programme/"
                className="inline-flex min-h-[44px] items-center rounded-[8px] bg-[#0B1427] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#182438]"
              >
                Detailed programme guide →
              </Link>
            </div>
          </div>

          {/* 4 Architectural Format Rows */}
          <div className="mt-10 overflow-hidden rounded-[16px] border border-[#DCE5F0] bg-white">
            <div className="divide-y divide-[#DCE5F0]">
              {PROGRAMME_FORMATS.map((item) => (
                <div
                  key={item.code}
                  className="grid gap-4 p-6 transition-colors hover:bg-[#F2F6FC]/45 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  <div className="lg:col-span-2">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.05em] text-[#1760BD]">
                      {item.code}
                    </span>
                  </div>
                  <div className="lg:col-span-3">
                    <h3 className="font-display text-[22px] font-bold text-[#0B1427]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] font-medium text-[#1760BD]">{item.setting}</p>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-[15px] font-semibold text-[#182438]">{item.subtitle}</p>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#50627A]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Governance note */}
          <div className="mt-6 border-l-[3px] border-[#1760BD] pl-4 text-[14px] leading-[1.55] text-[#50627A]">
            Programme formats are indicative. Detailed session times (Asia/Colombo), confirmed
            speakers and exhibition arrangements will be announced once finalised.
          </div>
        </div>
      </SectionObserver>
    </>
  );
}
