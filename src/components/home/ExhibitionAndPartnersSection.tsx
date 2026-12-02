"use client";

import React from "react";
import Link from "next/link";
import {
  EXHIBITION_INDUSTRY_TAGS,
  EXHIBITION_SECTORS,
  PARTNERSHIP_TIERS,
  PARTNER_VALUE_PILLARS,
  buildMailto,
} from "@/data/summit-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { SectionObserver } from "@/components/SectionObserver";
import { useEnquiryDesk } from "@/components/EnquiryDeskProvider";
import { trackSummitEvent } from "@/lib/analytics";

export function ExhibitionAndPartnersSection() {
  const { openEnquiry } = useEnquiryDesk();
  const titleTier = PARTNERSHIP_TIERS[0];
  const supportingTiers = PARTNERSHIP_TIERS.slice(1);

  return (
    <>
      {/* 06 / PLANNED EXHIBITION — Clean White Multi-Industry Section */}
      <SectionObserver
        sectionId="exhibition"
        ariaLabelledBy="exhibition-heading"
        className="bg-white py-[var(--section-space)]"
      >
        <div className="summit-container">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <ResponsivePicture
                slug="expo-concourse"
                alt="Illustrative scene of Sri Lankan students speaking with engineering and brand exhibitors inside a sunlit modern concourse."
                widths={[480, 768, 1200, 1600]}
                sizes="(max-width: 1024px) 100vw, 600px"
                width={1600}
                height={893}
                imgClassName="aspect-[16/10]"
                caption="Illustrative scene of the planned summit exhibition concourse."
              />

              {/* 3 Experience Modes from Prospectus */}
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[10px] border border-[#DCE5F0] bg-[#F2F6FC]/65 p-4">
                  <p className="font-display text-[15px] font-bold text-[#0B1427]">Discover</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#50627A]">
                    Hands-on product trials and live technical demonstrations.
                  </p>
                </div>
                <div className="rounded-[10px] border border-[#DCE5F0] bg-[#F2F6FC]/65 p-4">
                  <p className="font-display text-[15px] font-bold text-[#0B1427]">Engage</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#50627A]">
                    Voluntary QR enquiries, career desks and mentoring conversations.
                  </p>
                </div>
                <div className="rounded-[10px] border border-[#DCE5F0] bg-[#F2F6FC]/65 p-4">
                  <p className="font-display text-[15px] font-bold text-[#0B1427]">Experience</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#50627A]">
                    Approved sampling, student offers and educational activations.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                <span className="slash-mark" aria-hidden="true" />
                <span>06 / Planned Exhibition</span>
              </p>

              <h2
                id="exhibition-heading"
                className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-[#0B1427] sm:text-[44px] lg:text-[50px]"
              >
                Discover brands.
                <span className="block">Experience innovation.</span>
              </h2>

              <p className="mt-4 text-[16px] leading-[1.65] text-[#50627A] sm:text-[17px]">
                We are planning a multi-industry exhibition where companies can demonstrate
                products, engage emerging talent and create meaningful experiences beyond the
                conference stage.
              </p>

              {/* 10 Industry Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {EXHIBITION_INDUSTRY_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[7px] border border-[#DCE5F0] bg-white px-3.5 py-2 text-[13px] font-medium text-[#0B1427]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-[13px] text-[#50627A]">
                Exhibition participation, stall allocations and on-site activations are subject to
                written venue approval and floor-plan confirmation.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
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
                <Link
                  href="/partners/#exhibition-sectors"
                  className="text-[14px] font-semibold text-[#182438] underline decoration-[#DCE5F0] underline-offset-4 hover:text-[#1760BD] hover:decoration-[#1760BD]"
                >
                  Explore sector activation ideas →
                </Link>
              </div>
            </div>
          </div>

          {/* Sector Opportunities Overview Grid */}
          <div className="mt-14 border-t border-[#DCE5F0] pt-12">
            <h3 className="font-display text-[22px] font-bold text-[#0B1427] sm:text-[26px]">
              A platform for brands across industries
            </h3>
            <p className="mt-1.5 text-[15px] text-[#50627A]">
              Tailor your presence around marketing discovery, graduate talent pipelines or youth
              education.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {EXHIBITION_SECTORS.map((sector) => (
                <div
                  key={sector.title}
                  className="rounded-[12px] border border-[#DCE5F0] bg-[#F2F6FC]/45 p-5"
                >
                  <h4 className="font-display text-[17px] font-bold text-[#0B1427]">
                    {sector.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#50627A]">{sector.focus}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5 text-[12px] font-medium text-[#1760BD]">
                    {sector.activations.map((act, idx) => (
                      <span key={act}>
                        {idx > 0 ? "· " : ""}
                        {act}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionObserver>

      {/* 07 / CORPORATE PARTNERSHIPS — Flagship Dark Ink Band */}
      <SectionObserver
        sectionId="partners"
        ariaLabelledBy="partners-heading"
        className="dark-surface bg-[#0B1427] py-[var(--section-space)] text-white"
      >
        <div className="summit-container">
          <div className="max-w-3xl">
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
            <p className="mt-4 text-[18px] leading-[1.55] text-white/80 sm:text-[20px]">
              Connect with emerging talent. Share expertise. Create lasting educational impact.
            </p>
          </div>

          {/* 4-Level Value Pillars */}
          <div className="mt-10 grid gap-5 border-y border-white/12 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {PARTNER_VALUE_PILLARS.map((item) => (
              <div key={item.index}>
                <span className="font-mono text-[12px] font-semibold text-[#70B8FF]">
                  {item.index} / OUTCOME
                </span>
                <h3 className="mt-1.5 font-display text-[18px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Title Partner Feature + Supporting Tiers Grid */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Exclusive Title Partner Card */}
            <article className="flex flex-col justify-between rounded-[18px] border border-[#70B8FF]/30 bg-[#111E38] p-7 sm:p-9 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold tracking-[0.08em] text-[#9CC8FF] uppercase">
                    {titleTier.badge}
                  </span>
                  <span className="rounded-full border border-[#70B8FF]/35 bg-[#1760BD]/25 px-3 py-0.5 text-[11px] font-semibold text-[#9CC8FF]">
                    {titleTier.availability}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-[30px] leading-[1.15] font-bold text-white sm:text-[36px]">
                  {titleTier.name}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.62] text-white/82">
                  {titleTier.summary}
                </p>

                {/* Proposed Co-Branding Lock-up Visual Preview (with clear separation per brand guideline) */}
                <div className="mt-6 rounded-[12px] border border-white/12 bg-[#0B1427]/80 p-4 sm:p-5">
                  <p className="text-[11px] font-medium tracking-[0.06em] text-white/55 uppercase">
                    Illustrative co-branding lock-up (subject to signed agreement)
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <img
                      src="/brand/logo-compact-reversed.svg"
                      alt="ASIA ACC Summit"
                      width={148}
                      height={35}
                      className="h-8 w-auto"
                    />
                    <span className="h-8 w-px bg-white/20" aria-hidden="true" />
                    <div className="leading-tight">
                      <span className="block text-[10px] font-semibold tracking-[0.1em] text-[#9CC8FF] uppercase">
                        Presented by
                      </span>
                      <span className="mt-0.5 inline-block rounded border border-dashed border-white/30 px-2.5 py-0.5 font-display text-[14px] font-semibold text-white/90">
                        Your Brand
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="mt-6 space-y-2.5 text-[13.5px] leading-[1.5] text-white/80">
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

            {/* 2x2 White Architectural Tier Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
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
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1760BD] hover:text-[#104A98] hover:underline"
                    >
                      <span>{tier.ctaLabel}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Prospectus CTA & Dedicated Partnership Guide Link */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-8 lg:flex-row lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={buildMailto("prospectus")}
                  onClick={(e) => {
                    e.preventDefault();
                    trackSummitEvent("prospectus_request_click", { section: "partners" });
                    openEnquiry("prospectus", "partners");
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-white/40 bg-white/[0.04] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Request partnership prospectus
                </a>
                <Link
                  href="/partners/"
                  className="text-[14px] font-semibold text-[#9CC8FF] underline decoration-[#9CC8FF]/40 underline-offset-4 hover:text-white"
                >
                  Compare entitlements &amp; post-event reporting →
                </Link>
              </div>
              <p className="mt-3 text-[13px] text-white/65">
                Partnership designations and benefits are subject to written agreement. Confirmed
                partners will be announced after approval.
              </p>
            </div>
          </div>
        </div>
      </SectionObserver>
    </>
  );
}
