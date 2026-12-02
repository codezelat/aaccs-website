import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SUMMIT_CONFIG } from "@/data/summit-data";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { ResponsivePicture } from "@/components/ResponsivePicture";

export const metadata: Metadata = {
  title: "Venue & Colombo Travel Guide — UCFM Tower",
  description:
    "Location, hall specifications, transit directions and visitor guidance for ASIA ACC Summit 2027 at Main Auditorium, UCFM Tower, University of Colombo.",
  alternates: {
    canonical: "/venue/",
  },
};

export default function VenuePage() {
  return (
    <>
      {/* Hero */}
      <section className="dark-surface bg-[#0B1427] py-16 text-white lg:py-24">
        <div className="summit-container">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
              <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
              <span>Venue &amp; Colombo 08 Visitor Guide</span>
            </p>
            <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-bold text-white sm:text-[52px] lg:text-[62px]">
              Main Auditorium, UCFM Tower.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[18px] leading-[1.6] text-white/82">
              {SUMMIT_CONFIG.event.venueInstitution} · {SUMMIT_CONFIG.event.fullAddress}. Scheduled
              for {SUMMIT_CONFIG.event.dateDisplay}.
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
                <span>Official University Venue Page</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Venue Overview & Hall Facts */}
      <section className="border-b border-[#DCE5F0] bg-white py-[var(--section-space)]">
        <div className="summit-container">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                01 / Auditorium Setting
              </p>
              <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[40px]">
                A credible academic and conference environment in central Colombo.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.68] text-[#50627A]">
                Situated within the Faculty of Medicine complex on Maradana Road (Colombo 08), the
                UCFM Tower Main Auditorium is one of Colombo’s modern university-affiliated
                conference auditoriums, designed for academic symposia, keynote lectures and
                institutional gatherings.
              </p>

              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[12px] border border-[#DCE5F0] bg-[#F2F6FC]/65 p-5">
                  <dt className="text-[12px] font-semibold text-[#1760BD] uppercase">
                    Main Auditorium
                  </dt>
                  <dd className="mt-1 font-display text-[22px] font-bold text-[#0B1427]">
                    Up to 700 seats
                  </dd>
                  <dd className="mt-1 text-[13px] text-[#50627A]">
                    Listed venue capacity with tiered seating, stage podium and multimedia
                    projection.
                  </dd>
                </div>
                <div className="rounded-[12px] border border-[#DCE5F0] bg-[#F2F6FC]/65 p-5">
                  <dt className="text-[12px] font-semibold text-[#1760BD] uppercase">
                    Planned Exhibition Area
                  </dt>
                  <dd className="mt-1 font-display text-[22px] font-bold text-[#0B1427]">
                    Subject to approval
                  </dd>
                  <dd className="mt-1 text-[13px] text-[#50627A]">
                    Separate venue exhibition space listed; stall layout and visitor flow subject to
                    written venue approval.
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-[13px] leading-[1.55] text-[#50627A]">
                Note: Venue capacity figures reflect published University of Colombo venue
                specifications. ASIA ACC Summit 2027 is independently organised by Codezela Career
                Accelerator; no university endorsement is implied.
              </p>
            </div>

            <div className="lg:col-span-6">
              <ResponsivePicture
                slug="colombo-venue"
                alt="Editorial architectural view of Colombo greenery, Maradana-Colombo urban corridor and skyline at dusk."
                widths={[480, 768, 1200, 1600]}
                sizes="(max-width: 1024px) 100vw, 580px"
                width={1600}
                height={893}
                imgClassName="aspect-[16/10]"
                caption="Illustrative architectural view of the Colombo 08 urban campus corridor."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Getting There & Accessibility */}
      <section className="bg-[#F2F6FC] py-[var(--section-space)]">
        <div className="summit-container">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-[14px] border border-[#DCE5F0] bg-white p-6 sm:p-7">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                01 / ADDRESS &amp; CORRIDOR
              </span>
              <h3 className="mt-2 font-display text-[20px] font-bold text-[#0B1427]">
                Colombo 08 (Borella – Maradana)
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#50627A]">
                UCFM Tower sits at <strong>No. 952, Maradana Road, Colombo 08</strong>, directly
                along the main Maradana–Borella arterial corridor adjacent to the Faculty of
                Medicine, University of Colombo.
              </p>
            </div>

            <div className="rounded-[14px] border border-[#DCE5F0] bg-white p-6 sm:p-7">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                02 / PUBLIC TRANSIT ACCESS
              </span>
              <h3 className="mt-2 font-display text-[20px] font-bold text-[#0B1427]">
                Rail, Bus &amp; Ride-Hailing
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#50627A]">
                Accessible from Maradana Railway Station and Borella Bus Stand for outstation and
                suburban students. Final gate entry instructions, drop-off guidance and check-in
                windows will be shared prior to event day.
              </p>
            </div>

            <div className="rounded-[14px] border border-[#DCE5F0] bg-white p-6 sm:p-7">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                03 / ACCESSIBILITY &amp; SUPPORT
              </span>
              <h3 className="mt-2 font-display text-[20px] font-bold text-[#0B1427]">
                Advance Access Coordination
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.6] text-[#50627A]">
                If you require step-free routing, reserved seating or specific access support,
                please contact the organising team in advance so arrangements can be confirmed with
                UCFM Tower administration.
              </p>
              <div className="mt-4">
                <EnquiryTriggerButton
                  category="general"
                  subjectKey="accessibility"
                  section="venue_accessibility"
                  variant="secondary-light"
                  className="w-full text-[14px]"
                >
                  Contact team on accessibility
                </EnquiryTriggerButton>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/"
              className="text-[14px] font-semibold text-[#1760BD] hover:underline"
            >
              ← Return to ASIA ACC Summit 2027 home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
