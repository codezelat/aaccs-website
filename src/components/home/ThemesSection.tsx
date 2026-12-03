import React from "react";
import { ECOSYSTEM_TOPICS, SUMMIT_TRACKS } from "@/data/summit-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { SectionObserver } from "@/components/SectionObserver";

export function ThemesSection() {
  return (
    <SectionObserver
      sectionId="themes"
      ariaLabelledBy="themes-heading"
      className="border-y border-[#DCE5F0] bg-[#F2F6FC] py-[var(--section-space)]"
    >
      <div className="summit-container">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
            <span className="slash-mark" aria-hidden="true" />
            <span>02 / Summit Tracks</span>
          </p>
          <h2
            id="themes-heading"
            className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-[#0B1427] sm:text-[44px] lg:text-[54px]"
          >
            Intelligence. Infrastructure. Trust.
          </h2>
          <p className="mt-4 text-[18px] leading-[1.55] text-[#50627A] sm:text-[20px]">
            For the first time in Sri Lanka, three defining technology domains come together on one
            summit stage.
          </p>
        </div>

        {/* Three Clean, High-Impact Conference Track Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SUMMIT_TRACKS.map((track) => (
            <article
              key={track.id}
              className="flex flex-col overflow-hidden rounded-[16px] border border-[#DCE5F0] bg-white transition-colors duration-200 hover:border-[#1760BD]/50"
            >
              <ResponsivePicture
                slug={track.imageSlug}
                alt={track.imageAlt}
                widths={[480, 768, 1200]}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
                width={1200}
                height={896}
                className="rounded-none"
                imgClassName="aspect-[4/3] rounded-none"
              />

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="font-mono text-[12px] font-semibold tracking-[0.05em] text-[#1760BD]">
                    TRACK {track.index} · {track.label.toUpperCase()}
                  </p>
                  <h3 className="mt-2 font-display text-[25px] leading-[1.2] font-bold text-[#0B1427]">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.45] font-medium text-[#182438]">
                    {track.headline}
                  </p>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#50627A]">
                    {track.description}
                  </p>
                </div>

                {/* Crisp summit topic tags */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#DCE5F0]/80 pt-4">
                  {track.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[6px] bg-[#F2F6FC] px-2.5 py-1 text-[12.5px] font-medium text-[#0B1427]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Wider Ecosystem Strip */}
        <div className="mt-14 border-t border-[#DCE5F0] pt-12 lg:mt-16">
          <h3 className="font-display text-[22px] leading-[1.25] font-bold text-[#0B1427] sm:text-[26px]">
            Also featured across summit conversations
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ECOSYSTEM_TOPICS.map((item) => (
              <div
                key={item.id}
                className="rounded-[12px] border border-[#DCE5F0] bg-white p-5"
              >
                <h4 className="font-display text-[16.5px] font-bold text-[#0B1427]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#50627A]">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionObserver>
  );
}
