"use client";

import React from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { SUMMIT_CONFIG, buildMailto } from "@/data/summit-data";
import { useEnquiryDesk } from "@/components/EnquiryDeskProvider";
import { trackSummitEvent } from "@/lib/analytics";

function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 12.06C22 6.505 17.523 2 12 2S2 6.505 2 12.06c0 5.022 3.657 9.184 8.438 9.94v-7.03h-2.54V12.06h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.887h2.773l-.443 2.91h-2.33V22c4.78-.756 8.437-4.918 8.437-9.94Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function Footer() {
  const { openEnquiry } = useEnquiryDesk();

  return (
    <footer className="dark-surface border-t border-white/10 bg-[#0B1427] text-white">
      <div className="summit-container py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Summit Identity, Organiser & Social Channels */}
          <div className="lg:col-span-5">
            <Link href="/" aria-label="ASIA ACC Summit 2027 — Home" className="inline-block">
              <img
                src="/brand/logo-reversed.svg"
                alt="ASIA ACC Summit — AI, Cloud & Cybersecurity Summit 2027"
                width={232}
                height={72}
                loading="lazy"
                className="h-auto w-[202px] sm:w-[224px]"
              />
            </Link>

            <p className="mt-5 max-w-md text-[15px] leading-[1.65] text-white/80">
              Organised by{" "}
              <a
                href={SUMMIT_CONFIG.socials.sitcWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-[#9CC8FF] hover:decoration-[#9CC8FF]"
              >
                SITC Campus
              </a>{" "}
              in partnership with{" "}
              <a
                href="https://cca.it.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-[#9CC8FF] hover:decoration-[#9CC8FF]"
              >
                Codezela Career Accelerator
              </a>
              . Uniting Artificial Intelligence, Cloud &amp; DevOps and Cybersecurity in Colombo.
            </p>

            {/* Organiser (SITC Campus) + Partner (Career Accelerator) Logos */}
            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
              <a
                href={SUMMIT_CONFIG.socials.sitcWebsite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SITC Campus official website"
                className="opacity-90 transition-opacity hover:opacity-100"
              >
                <img
                  src="/brand/sitc-logo-white.webp"
                  alt="SITC Campus"
                  width={136}
                  height={42}
                  loading="lazy"
                  className="h-8 w-auto object-contain"
                />
              </a>

              <span className="h-7 w-px bg-white/16" aria-hidden="true" />

              <a
                href="https://cca.it.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Codezela Career Accelerator official website"
                className="inline-flex items-center gap-2.5 opacity-90 transition-opacity hover:opacity-100"
              >
                <img
                  src="/brand/cca-logo-white.webp"
                  alt="Codezela Career Accelerator"
                  width={30}
                  height={42}
                  loading="lazy"
                  className="h-8 w-auto object-contain"
                />
                <span className="text-[12px] leading-tight font-semibold text-white/90">
                  Codezela
                  <span className="block font-normal text-white/65">Career Accelerator</span>
                </span>
              </a>
            </div>

            {/* Requested Social Icons: SITC Campus (Website + Facebook) & Career Accelerator (Facebook + LinkedIn) */}
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-[11.5px] font-medium text-white/55">SITC Campus:</span>
                <a
                  href={SUMMIT_CONFIG.socials.sitcWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SITC Campus Website"
                  title="SITC Campus Website"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/14 bg-white/[0.04] text-white/85 transition-colors hover:border-[#9CC8FF] hover:bg-white/10 hover:text-white"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SUMMIT_CONFIG.socials.sitcFacebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SITC Campus on Facebook"
                  title="SITC Campus on Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/14 bg-white/[0.04] text-white/85 transition-colors hover:border-[#9CC8FF] hover:bg-white/10 hover:text-white"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11.5px] font-medium text-white/55">Career Accelerator:</span>
                <a
                  href={SUMMIT_CONFIG.socials.ccaFacebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Codezela Career Accelerator on Facebook"
                  title="Codezela Career Accelerator on Facebook"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/14 bg-white/[0.04] text-white/85 transition-colors hover:border-[#9CC8FF] hover:bg-white/10 hover:text-white"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href={SUMMIT_CONFIG.socials.ccaLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Codezela Career Accelerator on LinkedIn"
                  title="Codezela Career Accelerator on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/14 bg-white/[0.04] text-white/85 transition-colors hover:border-[#9CC8FF] hover:bg-white/10 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div className="sm:col-span-4 lg:col-span-2 lg:col-start-6">
            <h2 className="font-display text-[15px] font-semibold tracking-normal text-white">
              Explore
            </h2>
            <ul className="mt-4 space-y-3 text-[14px] text-white/75">
              <li>
                <Link href="/#themes" className="transition-colors hover:text-[#9CC8FF]">
                  Summit tracks
                </Link>
              </li>
              <li>
                <Link href="/programme/" className="transition-colors hover:text-[#9CC8FF]">
                  Programme
                </Link>
              </li>
              <li>
                <Link href="/#exhibition" className="transition-colors hover:text-[#9CC8FF]">
                  Exhibition
                </Link>
              </li>
              <li>
                <Link href="/partners/" className="transition-colors hover:text-[#9CC8FF]">
                  Partnerships
                </Link>
              </li>
              <li>
                <Link href="/venue/" className="transition-colors hover:text-[#9CC8FF]">
                  Venue
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition-colors hover:text-[#9CC8FF]">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Get Involved */}
          <div className="sm:col-span-4 lg:col-span-3">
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
                  Speaker applications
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
                  Corporate partnerships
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
                  Exhibition booths
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={`mailto:${SUMMIT_CONFIG.contacts.verifiedEmail}`}
                  className="font-mono text-[13.5px] font-medium text-[#9CC8FF] hover:underline"
                >
                  {SUMMIT_CONFIG.contacts.verifiedEmail}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h2 className="font-display text-[15px] font-semibold tracking-normal text-white">
              Policies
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
            </ul>
          </div>
        </div>

        {/* Clean Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-8 text-[13px] text-white/65 md:flex-row md:items-center">
          <p>
            © 2027 ASIA ACC Summit · Organised by SITC Campus in partnership with Codezela Career
            Accelerator.
          </p>
          <p className="font-mono text-white/60">
            {SUMMIT_CONFIG.event.dateDisplay} · {SUMMIT_CONFIG.event.cityCountry}
          </p>
        </div>
      </div>
    </footer>
  );
}
