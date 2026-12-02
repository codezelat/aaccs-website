import type { Metadata } from "next";
import Link from "next/link";
import {
  EXHIBITION_SECTORS,
  PARTNER_VALUE_PILLARS,
  SPECIALISED_CATEGORIES,
  SUMMIT_CONFIG,
} from "@/data/summit-data";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { ResponsivePicture } from "@/components/ResponsivePicture";

export const metadata: Metadata = {
  title: "Corporate Partnerships & Exhibition Guide",
  description:
    "Explore Title, Strategic, Industry, Category and Exhibitor opportunities at ASIA ACC Summit 2027 in Colombo on 23 January 2027.",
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
    feature: "Main stage & venue entrance branding*",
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
    feature: "Website profile & official backlink",
    title: "Featured profile & link",
    strategic: "Included",
    industry: "Included",
  },
  {
    feature: "Digital programme advertisement",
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
    feature: "On-stage programme consideration*",
    title: "Executive welcome or expert slot",
    strategic: "Expert speaker nomination",
    industry: "Not included",
  },
  {
    feature: "Exhibition space allocation*",
    title: "Priority premium space included",
    strategic: "Standard space included",
    industry: "Optional exhibitor add-on",
  },
  {
    feature: "Corporate delegate passes",
    title: "10 delegate places",
    strategic: "6 delegate places",
    industry: "3 delegate places",
  },
  {
    feature: "Career / student offer promotion*",
    title: "Included",
    strategic: "Included",
    industry: "Included",
  },
  {
    feature: "Post-event impact & delivery report",
    title: "Enhanced impact report",
    strategic: "Detailed report",
    industry: "Standard summary",
  },
];

export default function PartnersPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="dark-surface bg-[#0B1427] py-16 text-white lg:py-24">
        <div className="summit-container">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
              <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
              <span>Corporate Partnership &amp; Exhibition Guide</span>
            </p>
            <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-bold text-white sm:text-[52px] lg:text-[62px]">
              Invest in the minds that will build tomorrow.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[18px] leading-[1.6] text-white/82">
              {SUMMIT_CONFIG.event.dateDisplay} · {SUMMIT_CONFIG.event.venueName}, University of
              Colombo. Align your brand with Artificial Intelligence, Cloud &amp; DevOps,
              Cybersecurity and 500+ targeted emerging technologists.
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
                Discuss exclusive Title Partnership
              </EnquiryTriggerButton>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Level Value Proposition + Outreach Architecture */}
      <section className="border-b border-[#DCE5F0] bg-white py-[var(--section-space)]">
        <div className="summit-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                01 / Strategic Partner Value
              </p>
              <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[40px]">
                Make your investment work on four levels.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#50627A]">
                Select the outcomes that matter to your marketing, engineering, HR and CSR
                leadership—then agree a practical activation and measurement schedule in writing.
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
              <ResponsivePicture
                slug="expo-concourse"
                alt="Illustrative brand engagement scene showing students interacting with exhibitors at modern demo counters."
                widths={[480, 768, 1200]}
                sizes="(max-width: 1024px) 100vw, 580px"
                width={1200}
                height={670}
                imgClassName="aspect-[16/10]"
                caption="Illustrative brand engagement and product demonstration environment."
              />
            </div>
          </div>

          {/* 3-Stage Audience Outreach Plan */}
          <div className="mt-16 rounded-[16px] border border-[#DCE5F0] bg-[#F2F6FC] p-7 sm:p-10">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              Audience Development Plan
            </p>
            <h3 className="mt-2 font-display text-[26px] font-bold text-[#0B1427]">
              A deliberate plan to reach the right people
            </h3>
            <div className="mt-7 grid gap-6 md:grid-cols-3">
              <div className="rounded-[12px] border border-[#DCE5F0] bg-white p-6">
                <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                  01 / REACH
                </span>
                <h4 className="mt-1.5 font-display text-[19px] font-bold text-[#0B1427]">
                  Find the right audience
                </h4>
                <ul className="mt-3 space-y-2 text-[14px] text-[#50627A]">
                  <li>· Codezela Career Accelerator &amp; SITC student networks</li>
                  <li>· University computing society &amp; institute outreach</li>
                  <li>· Sri Lankan developer &amp; security community channels</li>
                  <li>· Targeted digital student awareness campaigns</li>
                </ul>
              </div>
              <div className="rounded-[12px] border border-[#DCE5F0] bg-white p-6">
                <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                  02 / ENGAGE
                </span>
                <h4 className="mt-1.5 font-display text-[19px] font-bold text-[#0B1427]">
                  Turn interest into attendance
                </h4>
                <ul className="mt-3 space-y-2 text-[14px] text-[#50627A]">
                  <li>· Practitioner-led session announcements</li>
                  <li>· Clear free-student-admission positioning</li>
                  <li>· Seat confirmation &amp; pre-event reminders</li>
                  <li>· Responsible capacity &amp; waitlist management</li>
                </ul>
              </div>
              <div className="rounded-[12px] border border-[#DCE5F0] bg-white p-6">
                <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                  03 / CONNECT
                </span>
                <h4 className="mt-1.5 font-display text-[19px] font-bold text-[#0B1427]">
                  Create meaningful encounters
                </h4>
                <ul className="mt-3 space-y-2 text-[14px] text-[#50627A]">
                  <li>· Approved exhibition &amp; product discovery stalls</li>
                  <li>· Career pathway &amp; internship conversations</li>
                  <li>· Voluntary QR &amp; consent-based enquiries</li>
                  <li>· Post-summit feedback &amp; aggregate reporting</li>
                </ul>
              </div>
            </div>
            <p className="mt-4 text-[12px] text-[#50627A]">
              500+ student participation is a planned outreach target. Institutional participation,
              final attendance volumes and exhibition layouts are subject to confirmation.
            </p>
          </div>
        </div>
      </section>

      {/* Entitlement Comparison Table */}
      <section className="border-b border-[#DCE5F0] bg-[#F2F6FC] py-[var(--section-space)]">
        <div className="summit-container">
          <div className="max-w-3xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              02 / Core Sponsorship Packages
            </p>
            <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[42px]">
              Choose the level of involvement that fits.
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#50627A]">
              Compare proposed core entitlements across Title, Strategic and Industry tiers. Commercial
              investment schedules are shared directly via the official Partnership Prospectus.
            </p>
          </div>

          <div className="mt-9 overflow-x-auto rounded-[16px] border border-[#DCE5F0] bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DCE5F0] bg-[#0B1427] text-white">
                  <th className="px-6 py-4 font-display text-[14px] font-semibold">
                    Proposed Entitlement
                  </th>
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

          <p className="mt-4 text-[12.5px] text-[#50627A]">
            *On-stage contributions require editorial approval to preserve educational quality.
            Exhibition allocations and physical branding placements are conditional on written venue
            approval and signed partnership schedules.
          </p>

          {/* Standalone Exhibition & Flexible Category Designations */}
          <div id="exhibition-sectors" className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="rounded-[16px] border border-[#DCE5F0] bg-white p-7 lg:col-span-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                STANDALONE EXHIBITION
              </span>
              <h3 className="mt-2 font-display text-[24px] font-bold text-[#0B1427]">
                Exhibit without a full sponsorship tier
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#50627A]">
                Ideal for product launches, hardware/software demos, recruitment desks and approved
                student offers.
              </p>

              <div className="mt-5 space-y-4">
                <div className="rounded-[10px] border border-[#DCE5F0] bg-[#F2F6FC]/60 p-4">
                  <h4 className="font-display text-[17px] font-bold text-[#0B1427]">
                    Premium Exhibitor
                  </h4>
                  <p className="mt-1 text-[13.5px] text-[#50627A]">
                    Priority concourse location (indicative ~3m × 2m), enhanced website directory
                    profile, dedicated exhibitor social announcement and 4 exhibitor passes.
                  </p>
                </div>
                <div className="rounded-[10px] border border-[#DCE5F0] bg-[#F2F6FC]/60 p-4">
                  <h4 className="font-display text-[17px] font-bold text-[#0B1427]">
                    Standard Exhibitor
                  </h4>
                  <p className="mt-1 text-[13.5px] text-[#50627A]">
                    Approved display or demo space (indicative ~2m × 2m), website exhibitor
                    directory listing and 2 exhibitor passes.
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
                  Enquire about exhibition stalls
                </EnquiryTriggerButton>
              </div>
            </div>

            <div className="rounded-[16px] border border-[#DCE5F0] bg-white p-7 lg:col-span-7">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                FLEXIBLE &amp; IN-KIND DESIGNATIONS
              </span>
              <h3 className="mt-2 font-display text-[24px] font-bold text-[#0B1427]">
                Official Category Partnerships
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#50627A]">
                Build a partnership around your core capability—structured in cash, in kind or a
                combined activation.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {SPECIALISED_CATEGORIES.map((cat) => (
                  <div
                    key={cat.title}
                    className="rounded-[10px] border border-[#DCE5F0] p-4"
                  >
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

      {/* Campaign Lifecycle + Accountability Reporting + Sri Lankan Market Context */}
      <section className="bg-white py-[var(--section-space)]">
        <div className="summit-container">
          {/* Before / During / After */}
          <div className="max-w-3xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              03 / Campaign Visibility &amp; Accountability
            </p>
            <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[40px]">
              Visibility beyond a single day—measured with clarity.
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="border-t-[3px] border-[#1760BD] pt-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                PHASE 01 · BEFORE
              </span>
              <h3 className="mt-1 font-display text-[21px] font-bold text-[#0B1427]">
                Build anticipation
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#50627A]">
                Dedicated partner announcements, official website profile and backlink, digital
                campaign placements and approved speaker or activation previews.
              </p>
            </div>
            <div className="border-t-[3px] border-[#1760BD] pt-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                PHASE 02 · DURING (23 JAN 2027)
              </span>
              <h3 className="mt-1 font-display text-[21px] font-bold text-[#0B1427]">
                Create live engagement
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#50627A]">
                Stage and venue recognition, hands-on product or career activations, digital
                programme advertisement, video spots and corporate delegate participation.
              </p>
            </div>
            <div className="border-t-[3px] border-[#1760BD] pt-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                PHASE 03 · AFTER (BY FEB 2027)
              </span>
              <h3 className="mt-1 font-display text-[21px] font-bold text-[#0B1427]">
                Document real outcomes
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#50627A]">
                Partner appreciation highlights, curated event photography and a structured
                Post-Event Deliverable &amp; Engagement Report (targeted by 6 February 2027) for
                internal marketing, HR and CSR review.
              </p>
            </div>
          </div>

          {/* Sector Ideas Summary */}
          <div className="mt-14 rounded-[16px] border border-[#DCE5F0] bg-[#F2F6FC] p-7 sm:p-9">
            <h3 className="font-display text-[22px] font-bold text-[#0B1427]">
              Sector activation blueprints
            </h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {EXHIBITION_SECTORS.map((s) => (
                <div key={s.title} className="rounded-[10px] bg-white p-5 border border-[#DCE5F0]">
                  <h4 className="font-display text-[16px] font-bold text-[#0B1427]">{s.title}</h4>
                  <p className="mt-1.5 text-[13.5px] text-[#50627A]">{s.focus}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Closing CTA Card */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[18px] bg-[#0B1427] p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h3 className="font-display text-[26px] font-bold text-white sm:text-[30px]">
                Let’s build a partnership around your objectives.
              </h3>
              <p className="mt-2 text-[15px] text-white/78">
                Request the full Corporate Partnership &amp; Exhibition Prospectus or schedule an
                exploratory conversation with the Codezela Career Accelerator partnership team.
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
                ← Back to summit overview
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
