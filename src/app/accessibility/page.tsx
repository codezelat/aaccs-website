import type { Metadata } from "next";
import Link from "next/link";
import { SUMMIT_CONFIG } from "@/data/summit-data";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Digital accessibility (WCAG 2.2 AA) and venue access support for ASIA ACC Summit 2027.",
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
            <span>Policies · Accessibility</span>
          </p>
          <h1 className="mt-3 font-display text-[36px] leading-[1.1] font-bold text-[#0B1427] sm:text-[46px]">
            Accessibility statement
          </h1>
          <p className="mt-3 text-[15px] text-[#50627A]">
            Inclusive access is central to ASIA ACC Summit 2027—both online and in Colombo.
          </p>

          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[#182438]">
            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                Digital accessibility (WCAG 2.2 AA)
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                <span className="font-mono">{SUMMIT_CONFIG.event.domainLabel}</span> is built
                around Web Content Accessibility Guidelines (WCAG) 2.2 Level AA standards:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[#50627A]">
                <li>Semantic landmarks, sequential heading hierarchy and keyboard skip links.</li>
                <li>High-contrast typography across light editorial surfaces and dark ink sections.</li>
                <li>Full keyboard support for menus, FAQs and the Enquiry Desk dialog.</li>
                <li>400% browser zoom reflow and automatic respect for reduced-motion preferences.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                On-site venue assistance
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Delegates, speakers or guests with mobility, seating or sensory access requirements
                are invited to contact our team at{" "}
                <span className="font-semibold text-[#0B1427]">
                  {SUMMIT_CONFIG.contacts.verifiedEmail}
                </span>{" "}
                so our volunteers can support a smooth arrival at UCFM Tower.
              </p>
              <div className="mt-6">
                <EnquiryTriggerButton
                  category="general"
                  subjectKey="accessibility"
                  section="accessibility_page"
                  variant="primary"
                >
                  Request venue accessibility support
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
