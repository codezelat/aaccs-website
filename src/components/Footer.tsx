import React from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { SUMMIT_CONFIG } from "@/data/summit-data";

function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M22 12.06C22 6.505 17.523 2 12 2S2 6.505 2 12.06c0 5.022 3.657 9.184 8.438 9.94v-7.03h-2.54V12.06h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.887h2.773l-.443 2.91h-2.33V22c4.78-.756 8.437-4.918 8.437-9.94Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="dark-surface border-t border-white/10 bg-[#0B1427] text-white">
      <div className="summit-container py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Column 1: Brand, Organisers & Clean Icon-Only Social Row */}
          <div className="lg:col-span-6">
            <Link href="/" aria-label="ASIA ACC Summit 2027 — Home" className="inline-block">
              <img
                src="/brand/logo-reversed.svg"
                alt="ASIA ACC Summit — AI, Cloud & Cybersecurity Summit 2027"
                width={224}
                height={70}
                loading="lazy"
                className="h-auto w-[198px] sm:w-[220px]"
              />
            </Link>

            <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-white/78">
              Sri Lanka’s first summit uniting Artificial Intelligence, Cloud &amp; DevOps and
              Cybersecurity in Colombo—organised by{" "}
              <a
                href={SUMMIT_CONFIG.socials.sitcWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-[#9CC8FF]"
              >
                SITC Campus
              </a>{" "}
              in partnership with{" "}
              <a
                href="https://cca.it.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-[#9CC8FF]"
              >
                Codezela Career Accelerator
              </a>
              .
            </p>

            {/* Organiser & Partner Marks */}
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <a
                href={SUMMIT_CONFIG.socials.sitcWebsite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SITC Campus"
                className="opacity-90 transition-opacity hover:opacity-100"
              >
                <img
                  src="/brand/sitc-logo-white.webp"
                  alt="SITC Campus"
                  width={132}
                  height={40}
                  loading="lazy"
                  className="h-8 w-auto object-contain"
                />
              </a>

              <span className="h-6 w-px bg-white/15" aria-hidden="true" />

              <a
                href="https://cca.it.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Codezela Career Accelerator"
                className="inline-flex items-center gap-2.5 opacity-90 transition-opacity hover:opacity-100"
              >
                <img
                  src="/brand/cca-logo-white.webp"
                  alt="Codezela Career Accelerator"
                  width={28}
                  height={40}
                  loading="lazy"
                  className="h-8 w-auto object-contain"
                />
                <span className="text-[12px] leading-tight font-semibold text-white/90">
                  Codezela
                  <span className="block font-normal text-white/65">Career Accelerator</span>
                </span>
              </a>
            </div>

            {/* Single Uncluttered Social Icon Row */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={SUMMIT_CONFIG.socials.sitcWebsite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SITC Campus Website"
                title="SITC Campus Website"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 bg-white/[0.04] text-white/85 transition-colors hover:border-[#9CC8FF] hover:bg-white/10 hover:text-white"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SUMMIT_CONFIG.socials.sitcFacebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SITC Campus on Facebook"
                title="SITC Campus on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 bg-white/[0.04] text-white/85 transition-colors hover:border-[#9CC8FF] hover:bg-white/10 hover:text-white"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={SUMMIT_CONFIG.socials.ccaFacebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Codezela Career Accelerator on Facebook"
                title="Codezela Career Accelerator on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 bg-white/[0.04] text-white/85 transition-colors hover:border-[#9CC8FF] hover:bg-white/10 hover:text-white"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={SUMMIT_CONFIG.socials.ccaLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Codezela Career Accelerator on LinkedIn"
                title="Codezela Career Accelerator on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-white/15 bg-white/[0.04] text-white/85 transition-colors hover:border-[#9CC8FF] hover:bg-white/10 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Summit Navigation */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h2 className="font-display text-[15px] font-semibold tracking-normal text-white">
              Summit
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
              <li>
                <Link href="/#about" className="transition-colors hover:text-[#9CC8FF]">
                  About
                </Link>
              </li>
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

          {/* Column 3: Direct Contact */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h2 className="font-display text-[15px] font-semibold tracking-normal text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/78">
              <li>
                <a
                  href={SUMMIT_CONFIG.contacts.phoneHref}
                  className="font-medium text-white transition-colors hover:text-[#9CC8FF]"
                >
                  {SUMMIT_CONFIG.contacts.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SUMMIT_CONFIG.contacts.verifiedEmail}`}
                  className="font-medium text-[#9CC8FF] transition-colors hover:underline"
                >
                  {SUMMIT_CONFIG.contacts.verifiedEmail}
                </a>
              </li>
              <li className="pt-1 text-[13.5px] leading-[1.6] text-white/65">
                <span className="block font-medium text-white/85">SITC Campus</span>
                <span className="mt-0.5 block">
                  World Trade Center, Level 26 East Tower, Colombo 01
                </span>
                <span className="mt-1 block">
                  {SUMMIT_CONFIG.contacts.officeAddressSecondary}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Two-Row Bottom Legal, Copyright & Attribution Bar */}
        <div className="mt-12 space-y-3.5 border-t border-white/12 pt-7 text-[13px] text-white/60">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p>© 2027 ASIA ACC Summit · SITC Campus &amp; Codezela Career Accelerator.</p>
            <p className="text-white/70">
              Made with <span aria-label="love">❤️</span> by{" "}
              <a
                href={SUMMIT_CONFIG.socials.sitcWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#9CC8FF] hover:decoration-[#9CC8FF]"
              >
                SITC Campus
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-white/55">
            <Link href="/privacy/" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms/" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link href="/accessibility/" className="transition-colors hover:text-white">
              Accessibility
            </Link>
            <Link href="/code-of-conduct/" className="transition-colors hover:text-white">
              Code of conduct
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
