"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { SUMMIT_CONFIG, buildMailto } from "@/data/summit-data";
import { useEnquiryDesk } from "@/components/EnquiryDeskProvider";
import { trackSummitEvent } from "@/lib/analytics";

export function Footer() {
  const { openEnquiry } = useEnquiryDesk();

  return (
    <footer className="dark-surface border-t border-white/10 bg-[#0B1427] text-white">
      <div className="summit-container py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Institutional Provenance */}
          <div className="lg:col-span-5">
            <Link href="/" aria-label="ASIA ACC Summit 2027 — Home" className="inline-block">
              <img
                src="/brand/logo-reversed.svg"
                alt="ASIA ACC Summit — AI, Cloud & Cybersecurity Summit 2027"
                width={235}
                height={73}
                className="h-auto w-[205px] sm:w-[228px]"
              />
            </Link>

            <p className="mt-5 max-w-md text-[15px] leading-[1.65] text-white/78">
              An initiative by{" "}
              <a
                href="https://cca.it.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:text-[#9CC8FF] hover:decoration-[#9CC8FF]"
              >
                Codezela Career Accelerator
              </a>
              , powered by{" "}
              <a
                href="https://codezela.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:text-[#9CC8FF] hover:decoration-[#9CC8FF]"
              >
                Codezela Technologies
              </a>
              . Connecting Sri Lanka’s emerging talent with Artificial Intelligence, Cloud &amp;
              DevOps and Cybersecurity.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[#9CC8FF]">
              <a
                href={SUMMIT_CONFIG.event.domain}
                className="font-mono font-medium hover:underline"
              >
                {SUMMIT_CONFIG.event.domainLabel}
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="text-white/75">{SUMMIT_CONFIG.event.dateDisplay}</span>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="text-white/75">{SUMMIT_CONFIG.event.cityCountry}</span>
            </div>

            {/* Subtle monochrome institutional marks strip */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-[11px] font-semibold tracking-[0.08em] text-white/50 uppercase">
                Organiser &amp; Ecosystem Network
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-6">
                <a
                  href="https://cca.it.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Codezela Career Accelerator (opens in new tab)"
                  className="inline-flex items-center gap-2.5 opacity-85 transition-opacity hover:opacity-100"
                >
                  <img
                    src="/brand/cca-logo-white.webp"
                    alt="Codezela Career Accelerator"
                    width={32}
                    height={45}
                    className="h-9 w-auto object-contain"
                  />
                  <span className="text-[12px] leading-tight font-semibold text-white/90">
                    Codezela
                    <span className="block font-normal text-white/65">Career Accelerator</span>
                  </span>
                </a>

                <span className="h-6 w-px bg-white/15" aria-hidden="true" />

                <a
                  href="https://codezela.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Codezela Technologies (opens in new tab)"
                  className="opacity-80 transition-opacity hover:opacity-100"
                >
                  <img
                    src="/brand/codezela-logo-white.webp"
                    alt="Codezela Technologies"
                    width={126}
                    height={29}
                    className="h-6 w-auto object-contain"
                  />
                </a>

                <span className="h-6 w-px bg-white/15" aria-hidden="true" />

                <a
                  href="https://sitc.lk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SITC Campus — Academic Ecosystem Partner (opens in new tab)"
                  className="opacity-80 transition-opacity hover:opacity-100"
                >
                  <img
                    src="/brand/sitc-logo-white.webp"
                    alt="SITC Campus"
                    width={118}
                    height={36}
                    className="h-7 w-auto object-contain"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Explore column */}
          <div className="sm:col-span-6 lg:col-span-2 lg:col-start-7">
            <h2 className="font-display text-[15px] font-semibold tracking-normal text-white">
              Explore
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] text-white/75">
              <li>
                <Link href="/#themes" className="transition-colors hover:text-[#9CC8FF]">
                  Conference themes
                </Link>
              </li>
              <li>
                <Link href="/programme/" className="transition-colors hover:text-[#9CC8FF]">
                  Programme &amp; tracks
                </Link>
              </li>
              <li>
                <Link href="/#exhibition" className="transition-colors hover:text-[#9CC8FF]">
                  Planned exhibition
                </Link>
              </li>
              <li>
                <Link href="/partners/" className="transition-colors hover:text-[#9CC8FF]">
                  Corporate partnerships
                </Link>
              </li>
              <li>
                <Link href="/venue/" className="transition-colors hover:text-[#9CC8FF]">
                  Venue &amp; Colombo guide
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition-colors hover:text-[#9CC8FF]">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved column */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h2 className="font-display text-[15px] font-semibold tracking-normal text-white">
              Get involved
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] text-white/75">
              <li>
                <a
                  href={buildMailto("general")}
                  onClick={(e) => {
                    e.preventDefault();
                    trackSummitEvent("general_enquiry_click", { section: "footer" });
                    openEnquiry("general", "footer");
                  }}
                  className="transition-colors hover:text-[#9CC8FF]"
                >
                  General enquiries
                </a>
              </li>
              <li>
                <a
                  href={buildMailto("speaker")}
                  onClick={(e) => {
                    e.preventDefault();
                    trackSummitEvent("speaker_enquiry_click", { section: "footer" });
                    openEnquiry("speaker", "footer");
                  }}
                  className="transition-colors hover:text-[#9CC8FF]"
                >
                  Speaker enquiries
                </a>
              </li>
              <li>
                <a
                  href={buildMailto("partner")}
                  onClick={(e) => {
                    e.preventDefault();
                    trackSummitEvent("partner_enquiry_click", { section: "footer" });
                    openEnquiry("prospectus", "footer");
                  }}
                  className="transition-colors hover:text-[#9CC8FF]"
                >
                  Partnership enquiries
                </a>
              </li>
              <li>
                <a
                  href={buildMailto("exhibitor")}
                  onClick={(e) => {
                    e.preventDefault();
                    trackSummitEvent("exhibitor_enquiry_click", { section: "footer" });
                    openEnquiry("exhibitor", "footer");
                  }}
                  className="transition-colors hover:text-[#9CC8FF]"
                >
                  Exhibitor enquiries
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={`mailto:${SUMMIT_CONFIG.contacts.verifiedEmail}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[#9CC8FF] hover:underline"
                >
                  <span>{SUMMIT_CONFIG.contacts.verifiedEmail}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Governance & Official Channels */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-[15px] font-semibold tracking-normal text-white">
              Governance
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] text-white/75">
              <li>
                <Link href="/privacy/" className="transition-colors hover:text-[#9CC8FF]">
                  Privacy notice
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="transition-colors hover:text-[#9CC8FF]">
                  Event terms
                </Link>
              </li>
              <li>
                <Link href="/accessibility/" className="transition-colors hover:text-[#9CC8FF]">
                  Accessibility
                </Link>
              </li>
              <li>
                <Link href="/code-of-conduct/" className="transition-colors hover:text-[#9CC8FF]">
                  Code of conduct
                </Link>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/codezelaca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#9CC8FF]"
                >
                  <span>CCA LinkedIn</span>
                  <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-8 text-[13px] text-white/60 md:flex-row md:items-center">
          <p>© 2027 ASIA ACC Summit · Organised by Codezela Career Accelerator. All rights reserved.</p>
          <p className="max-w-xl text-left md:text-right">
            Programme details, speaker line-up and exhibition arrangements are subject to final
            confirmation and written venue approval. No university endorsement is implied.
          </p>
        </div>
      </div>
    </footer>
  );
}
