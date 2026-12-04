"use client";

import React from "react";
import Link from "next/link";
import { AUDIENCE_GROUPS, PROGRAMME_FORMATS, buildMailto } from "@/data/summit-data";
import { AutoSlideGallery } from "@/components/AutoSlideGallery";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { SectionObserver } from "@/components/SectionObserver";
import { useEnquiryDesk } from "@/components/EnquiryDeskProvider";
import { trackSummitEvent } from "@/lib/analytics";

const AUDIENCE_GALLERY_SLIDES = [
  {
    slug: "cca-convocation-hall",
    alt: "Packed auditorium audience attending an SITC Campus academic gathering in Colombo.",
  },
  {
    slug: "sitc-students",
    alt: "Sri Lankan students and emerging professionals seated attentively during an SITC Campus seminar.",
  },
  {
    slug: "sitc-interview",
    alt: "Student delegate sharing perspectives with a microphone during an academic event.",
  },
];

export function AudienceSpeakersProgrammeSection() {
  const { openEnquiry } = useEnquiryDesk();

  return (
    <>
      {/* 03 / WHO SHOULD ATTEND */}
      <section
        aria-labelledby="audience-heading"
        className="dark-surface architectural-grid-dark bg-[#0B1427] py-[var(--section-space)] text-white"
      >
        <div className="summit-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <AutoSlideGallery
                slides={AUDIENCE_GALLERY_SLIDES}
                aspectClassName="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 500px"
                width={1200}
                height={900}
                intervalMs={4400}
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
                chapter, this is your opportunity to learn directly from industry practitioners.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {AUDIENCE_GROUPS.map((group) => (
                  <div key={group.id} className="border-t border-white/16 pt-5">
                    <h3 className="font-display text-[19px] font-bold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-[14px] font-medium text-[#9CC8FF]">{group.headline}</p>
                    <p className="mt-2 text-[14px] leading-[1.58] text-white/74">
                      {group.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 / SPEAKERS */}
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
                Our stage brings together senior engineers, cloud architects, security specialists
                and academic leaders sharing real lessons from production systems—focused on genuine
                insight rather than sales pitches. Speaker line-up releases soon.
              </p>

              <div className="mt-7">
                <a
                  href={buildMailto("speaker")}
                  onClick={(e) => {
                    e.preventDefault();
                    trackSummitEvent("speaker_enquiry_click", { section: "speakers" });
                    openEnquiry("speaker", "speakers");
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[#1760BD] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#104A98]"
                >
                  Apply to speak
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ResponsivePicture
                slug="summit-panel"
                alt="Four South Asian technology leaders speaking on a conference auditorium panel."
                widths={[480, 768, 1200, 1600]}
                sizes="(max-width: 1024px) 100vw, 680px"
                width={1600}
                height={893}
                imgClassName="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </SectionObserver>

      {/* 05 / PROGRAMME */}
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
                Four complementary experiences connecting main-stage learning with real-world
                industry engagement.
              </p>
            </div>

            <div>
              <Link
                href="/programme/"
                className="inline-flex min-h-[46px] items-center rounded-[8px] border border-[#DCE5F0] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0B1427] transition-colors hover:border-[#1760BD] hover:text-[#1760BD]"
              >
                Explore full programme
              </Link>
            </div>
          </div>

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
        </div>
      </SectionObserver>
    </>
  );
}
