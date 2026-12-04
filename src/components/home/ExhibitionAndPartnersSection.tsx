"use client";

import React from "react";
import Link from "next/link";
import {
  EXHIBITION_INDUSTRY_TAGS,
  PARTNERSHIP_TIERS,
  buildMailto,
} from "@/data/summit-data";
import { AutoSlideGallery } from "@/components/AutoSlideGallery";
import { SectionObserver } from "@/components/SectionObserver";
import { useEnquiryDesk } from "@/components/EnquiryDeskProvider";
import { trackSummitEvent } from "@/lib/analytics";

const CORPORATE_ENGAGEMENT_SLIDES = [
  {
    slug: "corporate-roundtable",
    alt: "Corporate and academic leaders in a roundtable partnership discussion.",
    widths: [480, 768, 1200, 1600],
  },
  {
    slug: "corporate-partnership",
    alt: "Executive partnership meeting overlooking Colombo.",
    widths: [480, 768, 1200, 1600],
  },
  {
    slug: "corporate-leaders",
    alt: "Industry directors collaborating during an executive session.",
    widths: [480, 768, 1200, 1600],
  },
];

export function ExhibitionAndPartnersSection() {
  const { openEnquiry } = useEnquiryDesk();
  const titleTier = PARTNERSHIP_TIERS[0];
  const supportingTiers = PARTNERSHIP_TIERS.slice(1);

  return (
    <>
      {/* 06 / EXHIBITION — Clean, Breathable 2-Column Split */}
      <SectionObserver
        sectionId="exhibition"
        ariaLabelledBy="exhibition-heading"
        className="bg-white py-[var(--section-space)]"
      >
        <div className="summit-container">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <AutoSlideGallery
                slides={CORPORATE_ENGAGEMENT_SLIDES}
                aspectClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 600px"
                width={1600}
                height={1000}
                intervalMs={4500}
              />
            </div>

            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                <span className="slash-mark" aria-hidden="true" />
                <span>06 / Summit Exhibition</span>
              </p>

              <h2
                id="exhibition-heading"
                className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-[#0B1427] sm:text-[44px] lg:text-[50px]"
              >
                Discover brands.
                <span className="block">Experience innovation.</span>
              </h2>

              <p className="mt-4 text-[16px] leading-[1.65] text-[#50627A] sm:text-[17px]">
                Alongside the main auditorium stage, our multi-industry exhibition concourse brings
                leading companies face to face with emerging talent through live product demos,
                career desks and interactive brand showcases.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {EXHIBITION_INDUSTRY_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[7px] border border-[#DCE5F0] bg-[#F2F6FC]/65 px-3.5 py-1.5 text-[13px] font-medium text-[#0B1427]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href={buildMailto("exhibitor")}
                  onClick={(e) => {
                    e.preventDefault();
                    trackSummitEvent("exhibitor_enquiry_click", {
                      section: "exhibition",
                      cta_label: "Enquire about exhibiting",
                    });
                    openEnquiry("exhibitor", "exhibition");
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[#1760BD] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#104A98]"
                >
                  Enquire about exhibiting
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionObserver>

      {/* 07 / CORPORATE PARTNERSHIPS — Clean, Focused Dark Ink Band */}
      <SectionObserver
        sectionId="partners"
        ariaLabelledBy="partners-heading"
        className="dark-surface bg-[#0B1427] py-[var(--section-space)] text-white"
      >
        <div className="summit-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
                <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
                <span>07 / Corporate Partnerships</span>
              </p>
              <h2
                id="partners-heading"
                className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-white sm:text-[46px] lg:text-[54px]"
              >
                Invest in the minds that will build tomorrow.
              </h2>
              <p className="mt-4 text-[17px] leading-[1.6] text-white/80 sm:text-[19px]">
                Connect with 1500+ emerging technologists, share engineering expertise and create
                lasting educational impact.
              </p>
            </div>

            <div>
              <Link
                href="/partners/"
                className="inline-flex min-h-[46px] items-center rounded-[8px] border border-white/30 bg-white/[0.04] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                View partnership packages
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Exclusive Title Partner */}
            <article className="flex flex-col justify-between rounded-[18px] border border-[#70B8FF]/30 bg-[#111E38] p-7 sm:p-9 lg:col-span-5">
              <div>
                <span className="inline-block rounded-full border border-[#70B8FF]/35 bg-[#1760BD]/25 px-3 py-1 text-[11.5px] font-semibold text-[#9CC8FF]">
                  {titleTier.availability}
                </span>

                <h3 className="mt-4 font-display text-[30px] leading-[1.15] font-bold text-white sm:text-[34px]">
                  {titleTier.name}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.62] text-white/82">
                  {titleTier.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/12 pt-5 text-[13.5px] leading-[1.52] text-white/82">
                  {titleTier.highlights.slice(0, 4).map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="slash-mark mt-1 text-[#70B8FF]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={buildMailto("titlePartner")}
                  onClick={(e) => {
                    e.preventDefault();
                    trackSummitEvent("partner_enquiry_click", {
                      section: "partners",
                      partner_type: "title",
                      cta_label: "Discuss title partnership",
                    });
                    openEnquiry("titlePartner", "partners");
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-white px-6 py-3 text-[15px] font-semibold text-[#0B1427] transition-colors hover:bg-[#F2F6FC]"
                >
                  Discuss title partnership
                </a>
              </div>
            </article>

            {/* Supporting Tier Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {supportingTiers.map((tier) => (
                <article
                  key={tier.id}
                  className="flex flex-col justify-between rounded-[14px] bg-white p-6 text-[#0B1427]"
                >
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                      {tier.availability}
                    </span>
                    <h3 className="mt-1.5 font-display text-[21px] font-bold text-[#0B1427]">
                      {tier.name}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.58] text-[#50627A]">
                      {tier.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#DCE5F0] pt-3.5">
                    <a
                      href={buildMailto(tier.subjectLine as "partner" | "exhibitor")}
                      onClick={(e) => {
                        e.preventDefault();
                        openEnquiry(
                          tier.id === "exhibitor" ? "exhibitor" : "partner",
                          "partners_tier_card"
                        );
                      }}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1760BD] hover:text-[#104A98] hover:underline"
                    >
                      <span>{tier.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </SectionObserver>
    </>
  );
}
