import type { Metadata } from "next";
import Link from "next/link";
import { SUMMIT_CONFIG } from "@/data/summit-data";

export const metadata: Metadata = {
  title: "Event & Website Terms",
  description:
    "Website usage terms, programme basis and commercial enquiry terms for ASIA ACC Summit 2027.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="summit-container">
        <div className="mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
            <span className="slash-mark" aria-hidden="true" />
            <span>Governance · Event &amp; Website Terms</span>
          </p>
          <h1 className="mt-3 font-display text-[36px] leading-[1.1] font-bold text-[#0B1427] sm:text-[46px]">
            Event &amp; website terms
          </h1>
          <p className="mt-3 text-[14px] text-[#50627A]">
            Last updated: 3 December 2026 · Organised by Codezela Career Accelerator
          </p>

          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[#182438]">
            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                1. Informational nature of this website
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Content on <span className="font-mono">{SUMMIT_CONFIG.event.domainLabel}</span> is
                published to introduce {SUMMIT_CONFIG.event.displayName} (
                {SUMMIT_CONFIG.event.fullName}), scheduled for {SUMMIT_CONFIG.event.dateDisplay} at{" "}
                {SUMMIT_CONFIG.event.venueFull}. Programme themes, formats, target participation
                figures (500+ students) and planned exhibition descriptions represent current
                planning and are subject to refinement and confirmation.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                2. Student admission &amp; attendance
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Student admission is intended to be free of charge. Because auditorium seating is
                finite, entry on event day will be governed by the official attendance confirmation
                process announced by Codezela Career Accelerator and applicable venue safety and
                capacity rules. Viewing this website does not constitute a confirmed seat
                reservation.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                3. Partnerships, exhibition &amp; editorial independence
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Partnership tiers, Title Partner rights, category designations and exhibition stall
                allocations are subject to availability, written venue approval and a formally
                executed written agreement with the organiser. Speaker slots and programme content
                remain subject to editorial review by the programme committee.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                4. Venue &amp; third-party trademarks
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Reference to the Main Auditorium, UCFM Tower, Faculty of Medicine, University of
                Colombo identifies the planned event venue only and does not imply institutional
                endorsement or co-organisation by the University of Colombo. All organiser and
                partner marks remain the property of their respective owners.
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
