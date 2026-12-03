import type { Metadata } from "next";
import Link from "next/link";
import { SUMMIT_CONFIG } from "@/data/summit-data";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Privacy notice and data protection practices for ASIA ACC Summit 2027, organised by SITC Campus.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="summit-container">
        <div className="mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
            <span className="slash-mark" aria-hidden="true" />
            <span>Policies · Privacy Notice</span>
          </p>
          <h1 className="mt-3 font-display text-[36px] leading-[1.1] font-bold text-[#0B1427] sm:text-[46px]">
            Privacy notice
          </h1>
          <p className="mt-3 text-[14px] text-[#50627A]">
            Effective: December 2026 · Applicable to{" "}
            <span className="font-mono text-[#0B1427]">{SUMMIT_CONFIG.event.domainLabel}</span>
          </p>

          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[#182438]">
            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                1. Summit organiser &amp; data controller
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                ASIA ACC Summit 2027 is organised by{" "}
                <strong className="text-[#0B1427]">
                  SITC Campus (Science and Information Technology City Campus)
                </strong>{" "}
                in partnership with{" "}
                <strong className="text-[#0B1427]">Codezela Career Accelerator</strong>. Personal
                information is handled responsibly in alignment with the Personal Data Protection
                Act, No. 9 of 2022 of Sri Lanka (PDPA).
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                2. Information processed via this website
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[#50627A]">
                <li>
                  <strong className="text-[#0B1427]">Direct enquiries:</strong> When you contact us
                  by phone (<span className="font-mono text-[#0B1427]">{SUMMIT_CONFIG.contacts.phoneDisplay}</span>) or email (
                  <span className="font-mono text-[#0B1427]">
                    {SUMMIT_CONFIG.contacts.verifiedEmail}
                  </span>
                  ), we process your contact details and correspondence solely to respond to your
                  enquiry. This website does not use server-side tracking forms or collect attendee
                  databases.
                </li>
                <li>
                  <strong className="text-[#0B1427]">Security &amp; performance telemetry:</strong>{" "}
                  Standard edge-network request logs are processed automatically for DDoS
                  protection, caching and uptime reliability. Interaction events never transmit
                  names, email addresses or message bodies.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                3. Data sharing &amp; delegate privacy
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                We never sell delegate or enquirer personal information. Any on-site booth or career
                enquiries during the summit take place strictly through voluntary, consent-based
                interactions initiated by the participant.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                4. Contact &amp; privacy rights
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                To request access to, correction of, or deletion of your correspondence, contact{" "}
                <a
                  href={`mailto:${SUMMIT_CONFIG.contacts.verifiedEmail}?subject=ACC%20Summit%202027%20—%20Privacy%20Request`}
                  className="font-medium text-[#1760BD] underline underline-offset-4"
                >
                  {SUMMIT_CONFIG.contacts.verifiedEmail}
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-12 border-t border-[#DCE5F0] pt-6">
            <Link href="/" className="text-[14px] font-semibold text-[#1760BD] hover:underline">
              ← Return to summit home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
