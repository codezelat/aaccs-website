import type { Metadata } from "next";
import Link from "next/link";
import {
  AUDIENCE_GROUPS,
  ECOSYSTEM_DISCIPLINES,
  FLAGSHIP_PILLARS,
  PROGRAMME_FORMATS,
  SUMMIT_CONFIG,
} from "@/data/summit-data";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { ResponsivePicture } from "@/components/ResponsivePicture";

export const metadata: Metadata = {
  title: "Programme, Technical Pillars & Call for Speakers",
  description:
    "Explore the three flagship pillars—Artificial Intelligence, Cloud & DevOps and Cybersecurity—session formats and speaker guidelines for ASIA ACC Summit 2027.",
  alternates: {
    canonical: "/programme/",
  },
};

export default function ProgrammePage() {
  return (
    <>
      {/* Hero */}
      <section className="dark-surface bg-[#0B1427] py-16 text-white lg:py-24">
        <div className="summit-container">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
              <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
              <span>Summit Programme &amp; Curriculum Architecture</span>
            </p>
            <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-bold text-white sm:text-[52px] lg:text-[62px]">
              Three technologies. One shared future.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[18px] leading-[1.6] text-white/82">
              Designed for {SUMMIT_CONFIG.event.dateDisplay} at the {SUMMIT_CONFIG.event.venueName},
              the programme focuses on practical engineering understanding, real industry workflows
              and actionable career guidance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <EnquiryTriggerButton
                category="speaker"
                subjectKey="speaker"
                section="programme_hero"
                variant="primary"
              >
                Propose a talk or panel insight
              </EnquiryTriggerButton>
              <a
                href={SUMMIT_CONFIG.event.calendarIcsPath}
                download="ASIA-ACC-Summit-2027.ics"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-white/35 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Save the date (.ics)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Flagship Pillars */}
      <section className="border-b border-[#DCE5F0] bg-white py-[var(--section-space)]">
        <div className="summit-container space-y-16">
          {FLAGSHIP_PILLARS.map((pillar, index) => (
            <article
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className="grid items-center gap-10 border-b border-[#DCE5F0] pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14"
            >
              <div className={index % 2 === 1 ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}>
                <ResponsivePicture
                  slug={pillar.imageSlug}
                  alt={pillar.imageAlt}
                  widths={[480, 768, 1200]}
                  sizes="(max-width: 1024px) 100vw, 500px"
                  width={1200}
                  height={896}
                  imgClassName="aspect-[4/3]"
                  caption="Illustrative technical session context."
                />
              </div>

              <div className={index % 2 === 1 ? "lg:order-1 lg:col-span-7" : "lg:col-span-7"}>
                <span className="font-mono text-[13px] font-semibold text-[#1760BD]">
                  FLAGSHIP PILLAR {pillar.index} · {pillar.tagline.toUpperCase()}
                </span>
                <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[40px]">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-[16.5px] leading-[1.65] text-[#50627A]">
                  {pillar.extendedSummary}
                </p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-[13px] font-semibold tracking-[0.04em] text-[#0B1427] uppercase">
                      Indicative Topics
                    </h3>
                    <ul className="mt-3 space-y-2 text-[14px] text-[#182438]">
                      {pillar.keyTopics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <span className="slash-mark mt-1 text-[#1760BD]" aria-hidden="true" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[13px] font-semibold tracking-[0.04em] text-[#0B1427] uppercase">
                      Relevant Roles
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {pillar.careerPathways.map((role) => (
                        <span
                          key={role}
                          className="rounded-[7px] border border-[#DCE5F0] bg-[#F2F6FC] px-3 py-1.5 text-[13px] font-medium text-[#0B1427]"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 rounded-[8px] bg-[#F2F6FC] p-3.5 text-[13px] leading-[1.55] text-[#182438]">
                      <strong>Takeaway:</strong> {pillar.industryTakeaway}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Session Formats & Supporting Disciplines */}
      <section className="border-b border-[#DCE5F0] bg-[#F2F6FC] py-[var(--section-space)]">
        <div className="summit-container">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              Summit Structure
            </p>
            <h2 className="mt-2 font-display text-[32px] font-bold text-[#0B1427] sm:text-[40px]">
              Planned session formats
            </h2>
            <p className="mt-3 text-[16px] text-[#50627A]">
              Exact start and end times (Asia/Colombo) will be published once all speakers and
              venue operational timings are confirmed.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {PROGRAMME_FORMATS.map((fmt) => (
              <div
                key={fmt.code}
                className="rounded-[14px] border border-[#DCE5F0] bg-white p-6 sm:p-7"
              >
                <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                  {fmt.code}
                </span>
                <h3 className="mt-1.5 font-display text-[22px] font-bold text-[#0B1427]">
                  {fmt.title}
                </h3>
                <p className="mt-1 text-[14px] font-semibold text-[#182438]">{fmt.subtitle}</p>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#50627A]">
                  {fmt.description}
                </p>
                <p className="mt-4 text-[12px] font-medium text-[#1760BD]">{fmt.setting}</p>
              </div>
            ))}
          </div>

          {/* Wider Ecosystem */}
          <div className="mt-14">
            <h3 className="font-display text-[24px] font-bold text-[#0B1427]">
              Supporting technology &amp; career disciplines
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {ECOSYSTEM_DISCIPLINES.map((disc) => (
                <div
                  key={disc.id}
                  className="rounded-[12px] border border-[#DCE5F0] bg-white p-5"
                >
                  <h4 className="font-display text-[17px] font-bold text-[#0B1427]">
                    {disc.title}
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#50627A]">
                    {disc.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call for Speakers & Audience Preparation */}
      <section id="call-for-speakers" className="bg-white py-[var(--section-space)]">
        <div className="summit-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="rounded-[18px] bg-[#0B1427] p-8 text-white sm:p-10 lg:col-span-7">
              <span className="font-mono text-[12px] font-semibold text-[#9CC8FF]">
                EDITORIAL CALL FOR SPEAKERS
              </span>
              <h2 className="mt-2 font-display text-[28px] leading-[1.15] font-bold text-white sm:text-[34px]">
                Share practical engineering wisdom—not a sales deck.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-white/80">
                We welcome proposals from senior engineers, security practitioners, cloud
                architects, engineering managers and technical founders in Sri Lanka and across the
                region.
              </p>

              <ul className="mt-6 space-y-3 text-[14px] leading-[1.55] text-white/82">
                <li className="flex items-start gap-2.5">
                  <span className="slash-mark mt-1 text-[#70B8FF]" aria-hidden="true" />
                  <span>
                    <strong>Educational first:</strong> Sessions must teach transferable architectural
                    principles, real debugging/security lessons or honest career insights.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="slash-mark mt-1 text-[#70B8FF]" aria-hidden="true" />
                  <span>
                    <strong>Accessible depth:</strong> Frame advanced topics so ambitious
                    undergraduates and early-career engineers can follow and apply them.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="slash-mark mt-1 text-[#70B8FF]" aria-hidden="true" />
                  <span>
                    <strong>Editorial independence:</strong> All talks—including corporate partner
                    nominations—undergo programme review for suitability and quality.
                  </span>
                </li>
              </ul>

              <div className="mt-8">
                <EnquiryTriggerButton
                  category="speaker"
                  subjectKey="speaker"
                  section="programme_cfs"
                  variant="white"
                >
                  Submit speaker enquiry
                </EnquiryTriggerButton>
              </div>
            </div>

            <div className="rounded-[18px] border border-[#DCE5F0] bg-[#F2F6FC] p-8 sm:p-10 lg:col-span-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                FOR STUDENTS &amp; ATTENDEES
              </span>
              <h3 className="mt-2 font-display text-[24px] font-bold text-[#0B1427]">
                Who benefits most
              </h3>
              <div className="mt-5 space-y-4">
                {AUDIENCE_GROUPS.map((g) => (
                  <div key={g.id} className="border-b border-[#DCE5F0] pb-3.5 last:border-b-0">
                    <p className="font-display text-[16px] font-bold text-[#0B1427]">{g.title}</p>
                    <p className="mt-0.5 text-[13.5px] text-[#50627A]">{g.outcomes[0]}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[13px] leading-[1.55] text-[#50627A]">
                Student admission is free. Official attendance instructions will be released via
                Codezela Career Accelerator channels—no registration is required on this page today.
              </p>
              <div className="mt-5">
                <Link
                  href="/#faq"
                  className="text-[14px] font-semibold text-[#1760BD] hover:underline"
                >
                  Read attendance FAQs →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
