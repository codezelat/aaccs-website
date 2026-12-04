import React from "react";
import { ArrowUpRight } from "lucide-react";
import { INSTITUTIONAL_PARTNERS } from "@/data/summit-data";
import { AutoSlideGallery } from "@/components/AutoSlideGallery";
import { SectionObserver } from "@/components/SectionObserver";

const PURPOSE_LEARNING_SLIDES = [
  {
    slug: "sitc-lecture",
    alt: "Academic speaker presenting beside an interactive display to students at SITC Campus.",
  },
  {
    slug: "sitc-students",
    alt: "Sri Lankan students and emerging professionals seated attentively during an SITC Campus seminar.",
  },
  {
    slug: "sitc-interview",
    alt: "Student delegate sharing perspectives during a live Q&A conversation.",
  },
];

const CAMPUS_HERITAGE_LEFT_SLIDES = [
  {
    slug: "sitc-stage",
    alt: "SITC Campus main auditorium ceremony stage in Colombo.",
  },
  {
    slug: "sitc-flags",
    alt: "SITC Campus flags lining the conference venue boulevard in Colombo.",
  },
  {
    slug: "sitc-dignitaries",
    alt: "Academic faculty and dignitaries arriving in formal ceremonial procession.",
  },
];

const CAMPUS_HERITAGE_RIGHT_SLIDES = [
  {
    slug: "cca-convocation-graduates",
    alt: "Graduating students from SITC Campus and Codezela Career Accelerator celebrating together in Colombo.",
  },
  {
    slug: "sitc-procession",
    alt: "Grand outdoor academic procession arriving at the Colombo conference grounds.",
  },
  {
    slug: "sitc-ceremony",
    alt: "Academic faculty in ceremonial regalia on stage.",
  },
];

export function AboutEcosystemSection() {
  return (
    <SectionObserver
      sectionId="about"
      ariaLabelledBy="about-heading"
      className="bg-white py-[var(--section-space)]"
    >
      <div className="summit-container">
        {/* Purpose Split with Real Auto-Sliding SITC Learning Gallery */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              <span className="slash-mark" aria-hidden="true" />
              <span>01 / Our Purpose</span>
            </p>

            <h2
              id="about-heading"
              className="mt-3 font-display text-[34px] leading-[1.1] font-bold text-[#0B1427] sm:text-[44px] lg:text-[52px]"
            >
              The future is built by people.
            </h2>

            <p className="mt-4 text-[20px] leading-[1.45] font-medium text-[#182438] sm:text-[22px]">
              Opportunity changes everything.
            </p>

            <div className="mt-5 space-y-4 text-[16px] leading-[1.68] text-[#50627A] sm:text-[17px]">
              <p>
                Access to world-class technology insight should not depend on where you study or
                what you can afford. As Sri Lanka’s first dedicated AI, Cloud &amp; Cybersecurity
                Summit, ASIA ACC Summit 2027 connects emerging talent directly with engineering
                leaders, modern technology and real career perspectives.
              </p>
              <p>
                Led by{" "}
                <strong className="font-semibold text-[#182438]">SITC Campus</strong> in
                partnership with{" "}
                <strong className="font-semibold text-[#182438]">
                  Codezela Career Accelerator
                </strong>
                , the summit unites tertiary academic leadership with industry-ready mentorship—completely
                free of charge for students.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AutoSlideGallery
              slides={PURPOSE_LEARNING_SLIDES}
              aspectClassName="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 580px"
              width={1200}
              height={900}
              intervalMs={4200}
            />
          </div>
        </div>

        {/* Hosted by SITC Campus + Partner Codezela Career Accelerator */}
        <div
          id="organisers"
          className="mt-16 rounded-[20px] border border-[#DCE5F0] bg-[#F2F6FC]/75 p-6 sm:p-10 lg:mt-20 lg:p-12"
        >
          <div className="max-w-3xl">
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
              Academic Host &amp; Career Partner
            </p>
            <h3 className="mt-2 font-display text-[26px] leading-[1.18] font-bold text-[#0B1427] sm:text-[32px]">
              Presented by SITC Campus in collaboration with Codezela Career Accelerator.
            </h3>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#50627A] sm:text-[16px]">
              Backed by two decades of higher-education heritage in Sri Lanka alongside intensive
              industry career acceleration.
            </p>
          </div>

          {/* Two Clean Side-by-Side Institutional Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {INSTITUTIONAL_PARTNERS.map((org) => (
              <article
                key={org.name}
                className="flex flex-col justify-between rounded-[14px] border border-[#DCE5F0] bg-white p-6 sm:p-8 transition-colors hover:border-[#1760BD]/45"
              >
                <div>
                  <p className="text-[11.5px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                    {org.role}
                  </p>

                  <div className="mt-4 flex h-[76px] items-center rounded-[10px] border border-[#DCE5F0]/75 bg-white px-5">
                    {org.name === "Codezela Career Accelerator" ? (
                      <div className="flex items-center gap-3.5">
                        <img
                          src={org.logo}
                          alt={org.name}
                          width={44}
                          height={62}
                          loading="lazy"
                          className="h-12 w-auto object-contain"
                        />
                        <div className="leading-tight">
                          <span className="block font-display text-[18px] font-bold text-[#0B1427]">
                            Codezela
                          </span>
                          <span className="block text-[13px] font-medium text-[#50627A]">
                            Career Accelerator
                          </span>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={org.logo}
                        alt={org.name}
                        width={org.logoWidth}
                        height={org.logoHeight}
                        loading="lazy"
                        className="max-h-12 w-auto max-w-[220px] object-contain"
                      />
                    )}
                  </div>

                  <h4 className="mt-5 font-display text-[21px] font-bold text-[#0B1427]">
                    {org.name}
                  </h4>
                  <p className="mt-0.5 text-[13px] font-medium text-[#182438]">{org.subtitle}</p>
                  <p className="mt-3 text-[14.5px] leading-[1.62] text-[#50627A]">
                    {org.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#DCE5F0]/80 pt-4 text-[13px]">
                  <span className="text-[#50627A]">{org.location}</span>
                  <a
                    href={org.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1760BD] hover:text-[#104A98] hover:underline"
                  >
                    <span>{org.urlLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Dual Synchronized Auto-Sliding SITC Campus & Convocation Galleries */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <AutoSlideGallery
              slides={CAMPUS_HERITAGE_LEFT_SLIDES}
              aspectClassName="aspect-[16/10]"
              sizes="(max-width: 768px) 100vw, 580px"
              width={1200}
              height={750}
              intervalMs={4600}
            />
            <AutoSlideGallery
              slides={CAMPUS_HERITAGE_RIGHT_SLIDES}
              aspectClassName="aspect-[16/10]"
              sizes="(max-width: 768px) 100vw, 580px"
              width={1200}
              height={750}
              intervalMs={5200}
            />
          </div>
        </div>
      </div>
    </SectionObserver>
  );
}
