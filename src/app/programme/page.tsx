import type { Metadata } from "next";
import Link from "next/link";
import {
  AUDIENCE_GROUPS,
  ECOSYSTEM_TOPICS,
  PROGRAMME_FORMATS,
  SUMMIT_CONFIG,
  SUMMIT_TRACKS,
} from "@/data/summit-data";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { ResponsivePicture } from "@/components/ResponsivePicture";

export const metadata: Metadata = {
  title: "Summit Programme & Tracks",
  description:
    "Explore the three flagship tracks—Artificial Intelligence, Cloud & DevOps and Cybersecurity—stage formats and speaker applications for ASIA ACC Summit 2027.",
  alternates: {
    canonical: "/programme/",
  },
};

export default function ProgrammePage() {
  return (
    <>
      <section className="dark-surface bg-[#0B1427] py-16 text-white lg:py-24">
        <div className="summit-container">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
              <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
              <span>Summit Programme &amp; Tracks</span>
            </p>
            <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-bold text-white sm:text-[52px] lg:text-[62px]">
              Three technologies. One shared future.
            </h1>
            <p className="mt-5 max-w-[58ch] text-[18px] leading-[1.6] text-white/84">
              Taking place on {SUMMIT_CONFIG.event.dateDisplay} at the{" "}
              {SUMMIT_CONFIG.event.venueName}, Sri Lanka’s first AI, Cloud &amp; Cybersecurity
              Summit unites industry keynotes, applied engineering sessions and career discovery.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <EnquiryTriggerButton
                category="speaker"
                subjectKey="speaker"
                section="programme_hero"
                variant="primary"
              >
                Apply to speak
              </EnquiryTriggerButton>
              <a
                href={SUMMIT_CONFIG.event.calendarIcsPath}
                download="ASIA-ACC-Summit-2027.ics"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-white/35 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Add to calendar (.ics)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Summit Tracks */}
      <section className="border-b border-[#DCE5F0] bg-white py-[var(--section-space)]">
        <div className="summit-container space-y-16">
          {SUMMIT_TRACKS.map((track, index) => (
            <article
              key={track.id}
              id={`track-${track.id}`}
              className="grid items-center gap-10 border-b border-[#DCE5F0] pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14"
            >
              <div className={index % 2 === 1 ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}>
                <ResponsivePicture
                  slug={track.imageSlug}
                  alt={track.imageAlt}
                  widths={[480, 768, 1200]}
                  sizes="(max-width: 1024px) 100vw, 500px"
                  width={1200}
                  height={896}
                  imgClassName="aspect-[4/3]"
                />
              </div>

              <div className={index % 2 === 1 ? "lg:order-1 lg:col-span-7" : "lg:col-span-7"}>
                <span className="font-mono text-[13px] font-semibold text-[#1760BD]">
                  TRACK {track.index} · {track.label.toUpperCase()}
                </span>
                <h2 className="mt-2 font-display text-[32px] leading-[1.12] font-bold text-[#0B1427] sm:text-[40px]">
                  {track.title}
                </h2>
                <p className="mt-3 text-[18px] font-medium text-[#182438]">{track.headline}</p>
                <p className="mt-3 text-[16px] leading-[1.65] text-[#50627A]">
                  {track.extendedSummary}
                </p>

                <div className="mt-6">
                  <h3 className="text-[13px] font-semibold tracking-[0.04em] text-[#0B1427] uppercase">
                    On the Stage
                  </h3>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 text-[14px] text-[#182438]">
                    {track.stageHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="slash-mark mt-1 text-[#1760BD]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {track.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[6px] border border-[#DCE5F0] bg-[#F2F6FC] px-3 py-1 text-[13px] font-medium text-[#0B1427]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Session Formats & Ecosystem */}
      <section className="border-b border-[#DCE5F0] bg-[#F2F6FC] py-[var(--section-space)]">
        <div className="summit-container">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              Summit Format
            </p>
            <h2 className="mt-2 font-display text-[32px] font-bold text-[#0B1427] sm:text-[40px]">
              How the summit day unfolds
            </h2>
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

          <div className="mt-14">
            <h2 className="font-display text-[24px] font-bold text-[#0B1427]">
              Cross-track disciplines
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {ECOSYSTEM_TOPICS.map((disc) => (
                <div
                  key={disc.id}
                  className="rounded-[12px] border border-[#DCE5F0] bg-white p-5"
                >
                  <h3 className="font-display text-[17px] font-bold text-[#0B1427]">
                    {disc.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#50627A]">
                    {disc.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call for Speakers */}
      <section id="call-for-speakers" className="bg-white py-[var(--section-space)]">
        <div className="summit-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="rounded-[18px] bg-[#0B1427] p-8 text-white sm:p-10 lg:col-span-7">
              <span className="font-mono text-[12px] font-semibold text-[#9CC8FF]">
                CALL FOR SPEAKERS
              </span>
              <h2 className="mt-2 font-display text-[28px] leading-[1.15] font-bold text-white sm:text-[34px]">
                Share real engineering lessons on the main stage.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-white/82">
                We welcome talk and panel proposals from senior engineers, security specialists,
                cloud architects and technology leaders across Sri Lanka and Asia.
              </p>

              <ul className="mt-6 space-y-3 text-[14px] leading-[1.55] text-white/84">
                <li className="flex items-start gap-2.5">
                  <span className="slash-mark mt-1 text-[#70B8FF]" aria-hidden="true" />
                  <span>
                    <strong>Practical &amp; authentic:</strong> Share real system architectures,
                    production lessons and actionable takeaways rather than product pitches.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="slash-mark mt-1 text-[#70B8FF]" aria-hidden="true" />
                  <span>
                    <strong>Inspiring for emerging talent:</strong> Equip university delegates and
                    early-career engineers with clarity on modern engineering standards.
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
                  Apply to speak
                </EnquiryTriggerButton>
              </div>
            </div>

            <div className="rounded-[18px] border border-[#DCE5F0] bg-[#F2F6FC] p-8 sm:p-10 lg:col-span-5">
              <span className="font-mono text-[12px] font-semibold text-[#1760BD]">
                DELEGATE AUDIENCE
              </span>
              <h2 className="mt-2 font-display text-[24px] font-bold text-[#0B1427]">
                Who you will meet
              </h2>
              <div className="mt-5 space-y-4">
                {AUDIENCE_GROUPS.map((g) => (
                  <div key={g.id} className="border-b border-[#DCE5F0] pb-3.5 last:border-b-0">
                    <h3 className="font-display text-[16px] font-bold text-[#0B1427]">{g.title}</h3>
                    <p className="mt-0.5 text-[13.5px] text-[#50627A]">{g.description}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[13.5px] font-medium text-[#1760BD]">
                Free student admission · Tickets releasing soon
              </p>
              <div className="mt-4">
                <Link
                  href="/"
                  className="text-[14px] font-semibold text-[#0B1427] hover:text-[#1760BD] hover:underline"
                >
                  ← Back to summit home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
