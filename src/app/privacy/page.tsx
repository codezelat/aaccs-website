import type { Metadata } from "next";
import Link from "next/link";
import { SUMMIT_CONFIG } from "@/data/summit-data";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Privacy notice and personal data governance for ASIA ACC Summit 2027, organised by Codezela Career Accelerator.",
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
            <span>Governance · Privacy Notice</span>
          </p>
          <h1 className="mt-3 font-display text-[36px] leading-[1.1] font-bold text-[#0B1427] sm:text-[46px]">
            Privacy notice
          </h1>
          <p className="mt-3 text-[14px] text-[#50627A]">
            Last updated: 3 December 2026 · Applicable to{" "}
            <span className="font-mono text-[#0B1427]">{SUMMIT_CONFIG.event.domainLabel}</span>
          </p>

          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[#182438]">
            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                1. Organiser &amp; data controller
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                ASIA ACC Summit 2027 is organised by{" "}
                <strong className="text-[#0B1427]">Codezela Career Accelerator</strong>, an
                educational initiative of{" "}
                <strong className="text-[#0B1427]">Codezela Technologies</strong>. We handle
                personal information responsibly and in alignment with the principles of the
                Personal Data Protection Act, No. 9 of 2022 of Sri Lanka (PDPA).
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                2. Information collected on this website
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                This website is an informational and enquiry portal and does{" "}
                <strong className="text-[#0B1427]">not</strong> operate attendee registration
                databases, user accounts or payment checkouts.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[#50627A]">
                <li>
                  <strong className="text-[#0B1427]">Direct email enquiries:</strong> When you send
                  an email to{" "}
                  <span className="font-mono text-[#0B1427]">
                    {SUMMIT_CONFIG.contacts.verifiedEmail}
                  </span>{" "}
                  (including via our client-side Enquiry Desk composer, which prepares a draft in
                  your own email client without storing inputs on a web server), we receive your
                  email address, name, organisation and message content solely to respond to your
                  enquiry.
                </li>
                <li>
                  <strong className="text-[#0B1427]">Technical &amp; aggregate telemetry:</strong>{" "}
                  Standard web hosting logs (such as IP address and browser user-agent) may be
                  processed briefly for security and availability. Any interaction analytics are
                  consent-aware and configured never to capture names, email addresses or message
                  text.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                3. How we use and protect enquiry data
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                We use enquiry correspondence solely to coordinate speaker proposals, corporate
                partnerships, exhibitor discussions, accessibility requests and general summit
                communications. We do <strong className="text-[#0B1427]">not</strong> sell or
                automatically transfer attendee or enquirer personal data to third-party sponsors.
                Any on-site QR or partner lead enquiries at the summit will operate strictly on a
                voluntary, informed opt-in basis.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                4. Retention &amp; your rights
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Enquiry correspondence is retained only as long as necessary to administer ASIA ACC
                Summit 2027 and fulfil agreed contractual or legal obligations. You may request
                access to, correction of, or deletion of your enquiry correspondence by emailing{" "}
                <a
                  href={`mailto:${SUMMIT_CONFIG.contacts.verifiedEmail}?subject=ACC%20Summit%20Privacy%20Request`}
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
