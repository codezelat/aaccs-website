"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { FAQ_ITEMS, SUMMIT_CONFIG, buildMailto } from "@/data/summit-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { SectionObserver } from "@/components/SectionObserver";
import { useEnquiryDesk } from "@/components/EnquiryDeskProvider";
import { trackSummitEvent } from "@/lib/analytics";

export function VenueFaqContactSection() {
  const { openEnquiry } = useEnquiryDesk();

  return (
    <>
      {/* 08 / THE VENUE — Soft Surface Colombo Section */}
      <SectionObserver
        sectionId="venue"
        ariaLabelledBy="venue-heading"
        className="border-b border-[#DCE5F0] bg-[#F2F6FC] py-[var(--section-space)]"
      >
        <div className="summit-container">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                <span className="slash-mark" aria-hidden="true" />
                <span>08 / The Venue</span>
              </p>

              <h2
                id="venue-heading"
                className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-[#0B1427] sm:text-[44px] lg:text-[52px]"
              >
                Meet us in Colombo.
              </h2>

              <p className="mt-4 text-[18px] font-semibold text-[#182438]">
                {SUMMIT_CONFIG.event.dateDisplay}
              </p>

              <p className="mt-2 text-[17px] leading-[1.55] text-[#182438]">
                {SUMMIT_CONFIG.event.venueFull}.
              </p>

              <p className="mt-4 text-[15px] leading-[1.65] text-[#50627A]">
                Located along Maradana Road in Colombo 08, the UCFM Tower Main Auditorium provides
                a modern institutional setting listed for up to 700 guests, equipped with
                professional projection, sound reinforcement and conference staging. Arrival
                details, accessibility guidance and the confirmed schedule will be shared through
                official summit channels.
              </p>

              {/* Venue Quick Specs */}
              <dl className="mt-6 grid grid-cols-2 gap-4 rounded-[12px] border border-[#DCE5F0] bg-white p-5">
                <div>
                  <dt className="text-[12px] font-medium text-[#50627A]">Main Auditorium</dt>
                  <dd className="mt-0.5 font-display text-[18px] font-bold text-[#0B1427]">
                    Up to 700 capacity
                  </dd>
                  <dd className="text-[11px] text-[#50627A]">Official venue figure</dd>
                </div>
                <div>
                  <dt className="text-[12px] font-medium text-[#50627A]">District &amp; Timezone</dt>
                  <dd className="mt-0.5 font-display text-[18px] font-bold text-[#0B1427]">
                    Colombo 08 · +05:30
                  </dd>
                  <dd className="text-[11px] text-[#50627A]">Maradana Road corridor</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={SUMMIT_CONFIG.event.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackSummitEvent("directions_click", { section: "venue" })
                  }
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[#1760BD] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#104A98]"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Get directions</span>
                  <ArrowUpRight className="h-4 w-4 opacity-85" aria-hidden="true" />
                </a>

                <a
                  href={SUMMIT_CONFIG.event.officialVenueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-[8px] border border-[#DCE5F0] bg-white px-5 py-3 text-[15px] font-semibold text-[#0B1427] transition-colors hover:border-[#1760BD] hover:text-[#1760BD]"
                >
                  <span>Official venue details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <Link
                  href="/venue/"
                  className="px-2 py-2 text-[14px] font-semibold text-[#1760BD] underline decoration-[#1760BD]/40 underline-offset-4 hover:text-[#104A98]"
                >
                  Travel &amp; venue guide →
                </Link>
              </div>
            </div>

            {/* Right Location Card + Colombo Editorial Visual */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[16px] border border-[#DCE5F0] bg-white">
                <ResponsivePicture
                  slug="colombo-venue"
                  alt="Editorial twilight view of Colombo, Sri Lanka looking past tropical urban greenery toward contemporary campus architecture and the Colombo skyline."
                  widths={[480, 768, 1200, 1600]}
                  sizes="(max-width: 1024px) 100vw, 600px"
                  width={1600}
                  height={893}
                  className="rounded-none"
                  imgClassName="aspect-[16/10] rounded-none"
                  caption="Colombo architectural skyline illustration"
                  captionVariant="overlay"
                />
                <div className="p-6 sm:p-8">
                  <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                    Location
                  </p>
                  <h3 className="mt-1.5 font-display text-[24px] font-bold text-[#0B1427]">
                    UCFM Tower
                  </h3>
                  <address className="mt-2 not-italic text-[15px] leading-[1.6] text-[#50627A]">
                    {SUMMIT_CONFIG.event.addressLine1}
                    <br />
                    {SUMMIT_CONFIG.event.addressLine2}
                  </address>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE5F0] pt-4">
                    <a
                      href={SUMMIT_CONFIG.event.officialVenueGalleryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1760BD] underline decoration-[#1760BD]/40 underline-offset-4 hover:text-[#104A98]"
                    >
                      <span>View the official venue gallery</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <span className="text-[12px] text-[#50627A]">
                      University of Colombo venue portal
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionObserver>

      {/* 09 / FAQ — Accessible Native Accordion */}
      <SectionObserver
        sectionId="faq"
        ariaLabelledBy="faq-heading"
        className="bg-white py-[var(--section-space)]"
      >
        <div className="summit-container">
          <div className="mx-auto max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              <span className="slash-mark" aria-hidden="true" />
              <span>09 / Helpful Information</span>
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-[#0B1427] sm:text-[44px] lg:text-[50px]"
            >
              Your questions, answered.
            </h2>

            <div className="mt-8 divide-y divide-[#DCE5F0] border-y border-[#DCE5F0]">
              {FAQ_ITEMS.map((faq) => (
                <details
                  key={faq.id}
                  className="group py-1"
                  onToggle={(e) => {
                    if ((e.currentTarget as HTMLDetailsElement).open) {
                      trackSummitEvent("faq_open", { question_id: faq.id });
                    }
                  }}
                >
                  <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 py-3.5 text-left font-display text-[18px] leading-[1.35] font-semibold text-[#0B1427] transition-colors hover:text-[#1760BD] sm:text-[19px]">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-[#1760BD] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pb-5 pr-8 text-[15px] leading-[1.68] text-[#50627A] sm:text-[16px]">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </SectionObserver>

      {/* 10 / FINAL INVITATION — Deep Navy to Brand Blue Band */}
      <SectionObserver
        sectionId="contact"
        ariaLabelledBy="contact-heading"
        className="dark-surface relative overflow-hidden bg-[#0B1427] py-20 text-white lg:py-24"
      >
        {/* Restrained secondary blue-wave texture */}
        <div className="pointer-events-none absolute inset-0 opacity-45" aria-hidden="true">
          <picture>
            <source
              type="image/webp"
              srcSet="/media/blue-wave-768.webp 768w, /media/blue-wave-1200.webp 1200w, /media/blue-wave-1600.webp 1600w"
              sizes="100vw"
            />
            <img
              src="/media/blue-wave-1600.webp"
              alt=""
              width={1600}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </picture>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(11,20,39,0.92) 0%, rgba(16,74,152,0.72) 58%, rgba(11,20,39,0.88) 100%)",
            }}
          />
        </div>

        <div className="summit-container relative z-10">
          <div className="mx-auto max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
              <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
              <span>ASIA ACC Summit 2027 · Colombo</span>
            </p>

            <h2
              id="contact-heading"
              className="mt-3 font-display text-[36px] leading-[1.08] font-bold text-white sm:text-[46px] lg:text-[56px]"
            >
              Be part of what comes next.
            </h2>

            <p className="mt-4 max-w-[54ch] text-[17px] leading-[1.6] text-white/86 sm:text-[19px]">
              Whether you want to learn, speak, exhibit or partner with us, we would love to hear
              from you.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={buildMailto("general")}
                onClick={(e) => {
                  e.preventDefault();
                  trackSummitEvent("general_enquiry_click", { section: "contact" });
                  openEnquiry("general", "contact");
                }}
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] bg-white px-6 py-3 text-[15px] font-semibold text-[#0B1427] transition-colors hover:bg-[#F2F6FC]"
              >
                Contact the summit team
              </a>

              <a
                href={buildMailto("partner")}
                onClick={(e) => {
                  e.preventDefault();
                  trackSummitEvent("partner_enquiry_click", {
                    section: "contact",
                    cta_label: "Become a partner",
                  });
                  openEnquiry("prospectus", "contact");
                }}
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white/50 bg-white/[0.06] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/14"
              >
                Become a partner
              </a>
            </div>

            {/* Direct Email Subject Shortcuts */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/16 pt-6 text-[13px] text-white/75">
              <span className="font-medium text-white/90">Direct routes:</span>
              <a
                href={buildMailto("general")}
                className="underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                General Enquiry
              </a>
              <a
                href={buildMailto("speaker")}
                className="underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                Speaker Enquiry
              </a>
              <a
                href={buildMailto("partner")}
                className="underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                Partnership Enquiry
              </a>
              <a
                href={buildMailto("exhibitor")}
                className="underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                Exhibitor Enquiry
              </a>
            </div>
          </div>
        </div>
      </SectionObserver>
    </>
  );
}
