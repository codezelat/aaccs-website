import type { Metadata } from "next";
import Link from "next/link";
import { SUMMIT_CONFIG } from "@/data/summit-data";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Digital accessibility (WCAG 2.2 AA) and venue access coordination for ASIA ACC Summit 2027.",
  alternates: {
    canonical: "/accessibility/",
  },
};

export default function AccessibilityPage() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="summit-container">
        <div className="mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
            <span className="slash-mark" aria-hidden="true" />
            <span>Governance · Accessibility</span>
          </p>
          <h1 className="mt-3 font-display text-[36px] leading-[1.1] font-bold text-[#0B1427] sm:text-[46px]">
            Accessibility statement
          </h1>
          <p className="mt-3 text-[15px] text-[#50627A]">
            Access is central to the mission of ASIA ACC Summit 2027—online and at the venue.
          </p>

          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[#182438]">
            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                Digital accessibility (WCAG 2.2 AA target)
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                We have engineered <span className="font-mono">{SUMMIT_CONFIG.event.domainLabel}</span>{" "}
                against Web Content Accessibility Guidelines (WCAG) 2.2 Level AA principles:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[#50627A]">
                <li>Semantic HTML5 landmarks, logical heading hierarchy and a keyboard skip link.</li>
                <li>High-contrast colour pairings across light editorial surfaces and dark ink bands.</li>
                <li>Full keyboard operability for navigation menus, accordions, tabs and modals.</li>
                <li>Support for 400% browser zoom without horizontal content loss, plus respect for <code className="rounded bg-[#F2F6FC] px-1.5 py-0.5 text-[13px] text-[#0B1427]">prefers-reduced-motion</code>.</li>
                <li>Descriptive alternative text and clear distinction between illustrative and documentary visuals.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                Physical venue accessibility in Colombo
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Because specific lift routes, step-free auditorium seating and drop-off permissions
                at UCFM Tower are coordinated with venue administration prior to event day, we
                encourage any participant, speaker or guest with access requirements to contact us
                early so we can confirm arrangements accurately.
              </p>
              <div className="mt-6">
                <EnquiryTriggerButton
                  category="general"
                  subjectKey="accessibility"
                  section="accessibility_page"
                  variant="primary"
                >
                  Contact team about access requirements
                </EnquiryTriggerButton>
              </div>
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
