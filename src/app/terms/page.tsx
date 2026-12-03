import type { Metadata } from "next";
import Link from "next/link";
import { SUMMIT_CONFIG } from "@/data/summit-data";

export const metadata: Metadata = {
  title: "Event Terms",
  description:
    "Event and website terms for ASIA ACC Summit 2027, organised by SITC Campus.",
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
            <span>Policies · Event Terms</span>
          </p>
          <h1 className="mt-3 font-display text-[36px] leading-[1.1] font-bold text-[#0B1427] sm:text-[46px]">
            Event &amp; website terms
          </h1>
          <p className="mt-3 text-[14px] text-[#50627A]">
            Organised by SITC Campus in partnership with Codezela Career Accelerator
          </p>

          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[#182438]">
            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                1. Summit overview
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                {SUMMIT_CONFIG.event.displayName} ({SUMMIT_CONFIG.event.fullName}) is scheduled for{" "}
                {SUMMIT_CONFIG.event.dateDisplay} at {SUMMIT_CONFIG.event.venueFull}. Updates to
                session schedules, speakers and delegate instructions are published on{" "}
                <span className="font-mono">{SUMMIT_CONFIG.event.domainLabel}</span>.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                2. Student passes &amp; venue entry
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Student admission is free of charge. Entry to the Main Auditorium and exhibition
                spaces requires a confirmed summit pass issued during official ticket releases and
                adherence to venue safety and conduct guidelines.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                3. Partnerships &amp; intellectual property
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Corporate sponsorship tiers, category designations and exhibitor booths are
                governed by written partnership agreements executed with the organising team. All
                ASIA ACC Summit brand assets, SITC Campus marks and partner logos remain the
                intellectual property of their respective owners.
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
