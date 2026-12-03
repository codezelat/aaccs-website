import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SUMMIT_CONFIG } from "@/data/summit-data";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { ResponsivePicture } from "@/components/ResponsivePicture";

export const metadata: Metadata = {
  title: "Venue & Colombo Guide — UCFM Tower",
  description:
    "Venue specifications, Colombo 08 location details and arrival guidance for ASIA ACC Summit 2027 at Main Auditorium, UCFM Tower.",
  alternates: {
    canonical: "/venue/",
  },
};

export default function VenuePage() {
  return (
    <>
      <section className="dark-surface bg-[#0B1427] py-16 text-white lg:py-24">
        <div className="summit-container">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
              <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
              <span>Venue &amp; Colombo 08 Guide</span>
            </p>
            <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-bold text-white sm:text-[52px] lg:text-[62px]">
              Main Auditorium, UCFM Tower.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[18px] leading-[1.6] text-white/84">
              {SUMMIT_CONFIG.event.venueInstitution} · {SUMMIT_CONFIG.event.fullAddress}. Taking
              place on {SUMMIT_CONFIG.event.dateDisplay}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={SUMMIT_CONFIG.event.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] bg-[#1760BD] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#104A98]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SUMMIT_CONFIG.event.officialVenueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-[8px] border border-white/35 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <span>Venue specifications</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#DCE5F0] bg-white py-[var(--section-space)]">
        <div className="summit-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                01 / Main Auditorium
              </p>
              <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[40px]">
                A flagship 700-seat conference auditorium in central Colombo.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.68] text-[#50627A]">
                Located on Maradana Road in Colombo 08, UCFM Tower features a modern tiered
                auditorium engineered for major academic symposia and international conferences,
                with wide-format projection, precision sound reinforcement and adjoining concourse
                areas.
              </p>

              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[12px] border border-[#DCE5F0] bg-[#F2F6FC]/65 p-5">
                  <dt className="text-[12px] font-semibold text-[#1760BD] uppercase">
                    Main Auditorium
                  </dt>
                  <dd className="mt-1 font-display text-[22px] font-bold text-[#0B1427]">
                    700 Seats
                  </dd>
                  <dd className="mt-1 text-[13px] text-[#50627A]">
                    Tiered conference seating, wide stage &amp; AV suite.
                  </dd>
                </div>
                <div className="rounded-[12px] border border-[#DCE5F0] bg-[#F2F6FC]/65 p-5">
                  <dt className="text-[12px] font-semibold text-[#1760BD] uppercase">
                    Exhibition Concourse
                  </dt>
                  <dd className="mt-1 font-display text-[22px] font-bold text-[#0B1427]">
                    Brand Showcases
                  </dd>
                  <dd className="mt-1 text-[13px] text-[#50627A]">
                    Dedicated space for live demos, career desks &amp; networking.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <ResponsivePicture
                slug="ucfm-auditorium"
                alt="Main Auditorium interior at UCFM Tower, Colombo 08."
                widths={[480, 768, 1024]}
                sizes="(max-width: 1024px) 100vw, 580px"
                width={1024}
                height={576}
                imgClassName="aspect-[16/10]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F2F6FC] py-[var(--section-space)]">
        <div className="summit-container">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[14px] border border-[#DCE5F0] bg-white p-6 sm:p-7">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                01 / ADDRESS
              </span>
              <h2 className="mt-2 font-display text-[20px] font-bold text-[#0B1427]">
                Colombo 08 Corridor
              </h2>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#50627A]">
                <strong>No. 952, Maradana Road, Colombo 08</strong>—centrally positioned along the
                main Borella–Maradana arterial route.
              </p>
            </div>

            <div className="rounded-[14px] border border-[#DCE5F0] bg-white p-6 sm:p-7">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                02 / TRANSIT &amp; ARRIVAL
              </span>
              <h2 className="mt-2 font-display text-[20px] font-bold text-[#0B1427]">
                Rail, Bus &amp; Ride-Hail
              </h2>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#50627A]">
                Minutes from Maradana Railway Station and Borella bus routes, providing convenient
                island-wide access for university students and delegates.
              </p>
            </div>

            <div className="rounded-[14px] border border-[#DCE5F0] bg-white p-6 sm:p-7">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                03 / ACCESSIBILITY
              </span>
              <h2 className="mt-2 font-display text-[20px] font-bold text-[#0B1427]">
                Assisted Arrival Support
              </h2>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#50627A]">
                Guests requiring step-free routing or reserved auditorium seating can reach our
                organising desk in advance for dedicated assistance.
              </p>
              <div className="mt-4">
                <EnquiryTriggerButton
                  category="general"
                  subjectKey="accessibility"
                  section="venue_accessibility"
                  variant="secondary-light"
                  className="w-full text-[14px]"
                >
                  Request accessibility assistance
                </EnquiryTriggerButton>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link href="/" className="text-[14px] font-semibold text-[#1760BD] hover:underline">
              ← Return to ASIA ACC Summit 2027 home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
