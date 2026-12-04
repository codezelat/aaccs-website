import type { Metadata } from "next";
import Link from "next/link";
import {
  EXHIBITION_SECTORS,
  PARTNER_VALUE_PILLARS,
  SPECIALISED_CATEGORIES,
  SUMMIT_CONFIG,
} from "@/data/summit-data";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { AutoSlideGallery } from "@/components/AutoSlideGallery";

const PARTNER_PAGE_SLIDES = [
  {
    slug: "corporate-partnership",
    alt: "Executive corporate partnership discussion in Colombo.",
    widths: [480, 768, 1200, 1600],
  },
  {
    slug: "corporate-roundtable",
    alt: "Corporate and academic leaders in a roundtable session.",
    widths: [480, 768, 1200, 1600],
  },
  {
    slug: "corporate-leaders",
    alt: "Industry leaders collaborating during a corporate briefing.",
    widths: [480, 768, 1200, 1600],
  },
];

export const metadata: Metadata = {
  title: "Corporate Partnerships & Exhibition",
  description:
    "Explore Title, Strategic, Industry, Category and Exhibitor partnership opportunities at ASIA ACC Summit 2027 in Colombo, organised by SITC Campus.",
  alternates: {
    canonical: "/partners/",
  },
};

const ENTITLEMENT_MATRIX = [
  {
    feature: "Availability",
    title: "1 organisation (Exclusive)",
    strategic: "Up to 3 organisations",
    industry: "Up to 4 organisations",
  },
  {
    feature: "Presenting rights & brand priority",
    title: "“Presented by” co-branding · Highest",
    strategic: "Premium tier priority",
    industry: "Standard partner tier",
  },
  {
    feature: "Main stage & auditorium entrance branding",
    title: "Priority placement",
    strategic: "Premium placement",
    industry: "Standard placement",
  },
  {
    feature: "Dedicated campaign announcements",
    title: "3 dedicated posts",
    strategic: "2 dedicated posts",
    industry: "1 dedicated post",
  },
  {
    feature: "Website partner profile & official backlink",
    title: "Featured profile & link",
    strategic: "Included",
    industry: "Included",
  },
  {
    feature: "Digital programme feature",
    title: "Full page · Priority position",
    strategic: "Full page",
    industry: "Half page",
  },
  {
    feature: "Main auditorium video playback",
    title: "3 × 45 sec spots",
    strategic: "2 × 45 sec spots",
    industry: "1 × 30 sec spot",
  },
  {
    feature: "Main-stage contribution",
    title: "Executive welcome or keynote slot",
    strategic: "Expert speaker nomination",
    industry: "—",
  },
  {
    feature: "Exhibition booth space",
    title: "Flagship premium space included",
    strategic: "Standard space included",
    industry: "Optional booth add-on",
  },
  {
    feature: "Corporate delegate passes",
    title: "10 delegate places",
    strategic: "6 delegate places",
    industry: "3 delegate places",
  },
  {
    feature: "Career & student offer showcase",
    title: "Included",
    strategic: "Included",
    industry: "Included",
  },
  {
    feature: "Post-summit impact & delivery report",
    title: "Comprehensive impact report",
    strategic: "Detailed report",
    industry: "Executive summary",
  },
];

export default function PartnersPage() {
  return (
    <>
      <section className="dark-surface bg-[#0B1427] py-16 text-white lg:py-24">
        <div className="summit-container">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
              <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
              <span>Corporate Partnerships &amp; Exhibition</span>
            </p>
            <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-bold text-white sm:text-[52px] lg:text-[62px]">
              Invest in the minds that will build tomorrow.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[18px] leading-[1.6] text-white/84">
              Partner with Sri Lanka’s first summit uniting Artificial Intelligence, Cloud &amp;
              DevOps and Cybersecurity—taking place on {SUMMIT_CONFIG.event.dateDisplay} at the{" "}
              {SUMMIT_CONFIG.event.venueName}, Colombo.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <EnquiryTriggerButton
                category="prospectus"
                subjectKey="prospectus"
                section="partners_hero"
                variant="primary"
              >
                Request partnership prospectus
              </EnquiryTriggerButton>
              <EnquiryTriggerButton
                category="titlePartner"
                subjectKey="titlePartner"
                section="partners_hero"
                variant="secondary-dark"
              >
                Discuss Title Partnership
              </EnquiryTriggerButton>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Level Value Proposition */}
      <section className="border-b border-[#DCE5F0] bg-white py-[var(--section-space)]">
        <div className="summit-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                01 / Partner Outcomes
              </p>
              <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[40px]">
                Make your investment work on four levels.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#50627A]">
                Align your sponsorship with clear marketing, engineering talent, thought-leadership
                and educational impact goals.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {PARTNER_VALUE_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="border-l-2 border-[#1760BD] pl-4">
                    <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                      {pillar.index}
                    </span>
                    <h3 className="mt-1 font-display text-[18px] font-bold text-[#0B1427]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.58] text-[#50627A]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <AutoSlideGallery
                slides={PARTNER_PAGE_SLIDES}
                aspectClassName="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 580px"
                width={1600}
                height={1000}
                intervalMs={4400}
              />
            </div>
          </div>

          {/* 3-Stage Outreach Architecture */}
          <div className="mt-16 rounded-[16px] border border-[#DCE5F0] bg-[#F2F6FC] p-7 sm:p-10">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              Audience Reach
            </p>
            <h2 className="mt-2 font-display text-[26px] font-bold text-[#0B1427]">
              Connecting your brand with 1500+ emerging technologists
            </h2>
            <div className="mt-7 grid gap-6 md:grid-cols-3">
              <div className="rounded-[12px] border border-[#DCE5F0] bg-white p-6">
                <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                  01 / REACH
                </span>
                <h3 className="mt-1.5 font-display text-[19px] font-bold text-[#0B1427]">
                  Campus &amp; community channels
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] text-[#50627A]">
                  <li>· SITC Campus &amp; Career Accelerator student cohorts</li>
                  <li>· Island-wide university computing societies</li>
                  <li>· Sri Lankan developer &amp; security communities</li>
                  <li>· Targeted digital student campaigns</li>
                </ul>
              </div>
              <div className="rounded-[12px] border border-[#DCE5F0] bg-white p-6">
                <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                  02 / ENGAGE
                </span>
                <h3 className="mt-1.5 font-display text-[19px] font-bold text-[#0B1427]">
                  High-intent delegate attendance
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] text-[#50627A]">
                  <li>· Speaker-led track announcements</li>
                  <li>· Free student pass allocation</li>
                  <li>· Direct reminders &amp; arrival coordination</li>
                  <li>· Dedicated auditorium &amp; concourse flow</li>
                </ul>
              </div>
              <div className="rounded-[12px] border border-[#DCE5F0] bg-white p-6">
                <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                  03 / CONNECT
                </span>
                <h3 className="mt-1.5 font-display text-[19px] font-bold text-[#0B1427]">
                  Memorable on-day encounters
                </h3>
                <ul className="mt-3 space-y-2 text-[14px] text-[#50627A]">
                  <li>· Live product demos &amp; device trials</li>
                  <li>· Graduate &amp; internship talent desks</li>
                  <li>· Opt-in QR brand &amp; career enquiries</li>
                  <li>· Post-summit impact &amp; visibility reporting</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Entitlement Comparison Table */}
      <section className="border-b border-[#DCE5F0] bg-[#F2F6FC] py-[var(--section-space)]">
        <div className="summit-container">
          <div className="max-w-3xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              02 / Sponsorship Tiers
            </p>
            <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[42px]">
              Choose the level of involvement that fits.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#50627A]">
              Compare core entitlements across Title, Strategic and Industry partnerships. Request
              the Partnership Prospectus via{" "}
              <span className="font-semibold text-[#0B1427]">
                {SUMMIT_CONFIG.contacts.verifiedEmail}
              </span>{" "}
              for full package schedules.
            </p>
          </div>

          <div className="mt-9 overflow-x-auto rounded-[16px] border border-[#DCE5F0] bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DCE5F0] bg-[#0B1427] text-white">
                  <th className="px-6 py-4 font-display text-[14px] font-semibold">Entitlement</th>
                  <th className="bg-[#1760BD] px-6 py-4 font-display text-[15px] font-bold">
                    Title Partner
                    <span className="block text-[11px] font-normal text-white/85">
                      Exclusive · 1 slot
                    </span>
                  </th>
                  <th className="px-6 py-4 font-display text-[15px] font-bold">
                    Strategic Partner
                    <span className="block text-[11px] font-normal text-[#9CC8FF]">
                      Up to 3 slots
                    </span>
                  </th>
                  <th className="px-6 py-4 font-display text-[15px] font-bold">
                    Industry Partner
                    <span className="block text-[11px] font-normal text-white/70">
                      Up to 4 slots
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE5F0] text-[14px]">
                {ENTITLEMENT_MATRIX.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F2F6FC]/55">
                    <td className="px-6 py-3.5 font-medium text-[#0B1427]">{row.feature}</td>
                    <td className="bg-[#F2F6FC]/70 px-6 py-3.5 font-semibold text-[#0B1427]">
                      {row.title}
                    </td>
                    <td className="px-6 py-3.5 text-[#182438]">{row.strategic}</td>
                    <td className="px-6 py-3.5 text-[#50627A]">{row.industry}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Standalone Exhibition & Category Designations */}
          <div id="exhibition-sectors" className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="rounded-[16px] border border-[#DCE5F0] bg-white p-7 lg:col-span-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                STANDALONE EXHIBITION
              </span>
              <h3 className="mt-2 font-display text-[24px] font-bold text-[#0B1427]">
                Exhibit on the summit concourse
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#50627A]">
                Ideal for product launches, hardware/software demos, recruitment desks and student
                brand experiences.
              </p>

              <div className="mt-5 space-y-4">
                <div className="rounded-[10px] border border-[#DCE5F0] bg-[#F2F6FC]/60 p-4">
                  <h4 className="font-display text-[17px] font-bold text-[#0B1427]">
                    Premium Exhibitor (3m × 2m)
                  </h4>
                  <p className="mt-1 text-[13.5px] text-[#50627A]">
                    Priority concourse placement, enhanced exhibitor profile, dedicated social
                    announcement and 4 exhibitor passes.
                  </p>
                </div>
                <div className="rounded-[10px] border border-[#DCE5F0] bg-[#F2F6FC]/60 p-4">
                  <h4 className="font-display text-[17px] font-bold text-[#0B1427]">
                    Standard Exhibitor (2m × 2m)
                  </h4>
                  <p className="mt-1 text-[13.5px] text-[#50627A]">
                    Dedicated product display and demo booth, website directory listing and 2
                    exhibitor passes.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <EnquiryTriggerButton
                  category="exhibitor"
                  subjectKey="exhibitor"
                  section="partners_standalone_expo"
                  variant="primary"
                  className="w-full"
                >
                  Book an exhibition booth
                </EnquiryTriggerButton>
              </div>
            </div>

            <div className="rounded-[16px] border border-[#DCE5F0] bg-white p-7 lg:col-span-7">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                OFFICIAL CATEGORY PARTNERSHIPS
              </span>
              <h3 className="mt-2 font-display text-[24px] font-bold text-[#0B1427]">
                Build a partnership around what you do best
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#50627A]">
                Tailored category designations structured in cash, in kind or a combined brand
                activation.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {SPECIALISED_CATEGORIES.map((cat) => (
                  <div key={cat.title} className="rounded-[10px] border border-[#DCE5F0] p-4">
                    <h4 className="font-display text-[15px] font-bold text-[#0B1427]">
                      {cat.title}
                    </h4>
                    <p className="mt-1 text-[13px] leading-[1.5] text-[#50627A]">{cat.scope}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Lifecycle & Closing */}
      <section className="bg-white py-[var(--section-space)]">
        <div className="summit-container">
          <div className="max-w-3xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              03 / Campaign Visibility &amp; Reporting
            </p>
            <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[40px]">
              Visibility before, during and after summit day.
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="border-t-[3px] border-[#1760BD] pt-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                PHASE 01 · PRE-SUMMIT
              </span>
              <h3 className="mt-1 font-display text-[21px] font-bold text-[#0B1427]">
                Build anticipation
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#50627A]">
                Official partner announcements, website profile and backlink, digital campaign
                recognition and speaker or booth previews.
              </p>
            </div>
            <div className="border-t-[3px] border-[#1760BD] pt-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                PHASE 02 · SUMMIT DAY (23 JAN 2027)
              </span>
              <h3 className="mt-1 font-display text-[21px] font-bold text-[#0B1427]">
                Create live engagement
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#50627A]">
                Main-stage and concourse branding, live product or talent activations, programme
                features, video spots and corporate delegate access.
              </p>
            </div>
            <div className="border-t-[3px] border-[#1760BD] pt-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                PHASE 03 · POST-SUMMIT
              </span>
              <h3 className="mt-1 font-display text-[21px] font-bold text-[#0B1427]">
                Measure real impact
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#50627A]">
                Curated summit photography, partner highlights and a comprehensive Post-Event
                Impact &amp; Delivery Report by February 2027 for marketing, HR and CSR teams.
              </p>
            </div>
          </div>

          <div className="mt-14 rounded-[16px] border border-[#DCE5F0] bg-[#F2F6FC] p-7 sm:p-9">
            <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
              Industry activation opportunities
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {EXHIBITION_SECTORS.map((s) => (
                <div key={s.title} className="rounded-[10px] border border-[#DCE5F0] bg-white p-5">
                  <h3 className="font-display text-[16px] font-bold text-[#0B1427]">{s.title}</h3>
                  <p className="mt-1.5 text-[13.5px] text-[#50627A]">{s.focus}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[18px] bg-[#0B1427] p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-[26px] font-bold text-white sm:text-[30px]">
                Let’s build the future together.
              </h2>
              <p className="mt-2 text-[15px] text-white/80">
                Request the Partnership Prospectus or connect with the SITC Campus summit team at{" "}
                <span className="font-semibold text-white">
                  {SUMMIT_CONFIG.contacts.verifiedEmail}
                </span>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <EnquiryTriggerButton
                category="prospectus"
                subjectKey="prospectus"
                section="partners_footer_cta"
                variant="white"
              >
                Request prospectus
              </EnquiryTriggerButton>
              <Link
                href="/"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-white/35 px-5 py-3 text-[14px] font-semibold text-white hover:bg-white/10"
              >
                Back to overview
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
