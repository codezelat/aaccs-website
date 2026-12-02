import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INSTITUTIONAL_ECOSYSTEM } from "@/data/summit-data";
import { ResponsivePicture } from "@/components/ResponsivePicture";
import { SectionObserver } from "@/components/SectionObserver";

export function AboutEcosystemSection() {
  return (
    <SectionObserver
      sectionId="about"
      ariaLabelledBy="about-heading"
      className="bg-white py-[var(--section-space)]"
    >
      <div className="summit-container">
        {/* Top Purpose Split */}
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
                We believe access to industry knowledge should not depend on where you study or
                what you can afford. ASIA ACC Summit connects emerging talent with technology,
                expertise and practical career perspectives.
              </p>
              <p>
                Organised by{" "}
                <strong className="font-semibold text-[#182438]">
                  Codezela Career Accelerator
                </strong>
                , the summit is designed to make meaningful learning and industry engagement
                accessible to Sri Lanka’s next generation of technology professionals—free of
                charge for students.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/#themes"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1760BD] underline decoration-[#1760BD]/40 underline-offset-4 transition-colors hover:text-[#104A98] hover:decoration-[#104A98]"
              >
                <span>Discover the three flagship themes</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ResponsivePicture
              slug="workshop-mentoring"
              alt="Illustrative scene of an engineering mentor reviewing system architecture and code with Sri Lankan university students."
              widths={[480, 768, 1200]}
              sizes="(max-width: 1024px) 100vw, 580px"
              width={1200}
              height={896}
              imgClassName="aspect-[4/3]"
              caption="Illustrative scene of the planned summit learning and mentoring atmosphere."
            />
          </div>
        </div>

        {/* Grounded Real Institutional Ecosystem & Verified Logos */}
        <div
          id="organisers"
          className="mt-16 rounded-[20px] border border-[#DCE5F0] bg-[#F2F6FC]/75 p-6 sm:p-10 lg:mt-24 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                Institutional Foundation · Verified Ecosystem
              </p>
              <h3 className="mt-2 font-display text-[26px] leading-[1.18] font-bold text-[#0B1427] sm:text-[32px]">
                Backed by active Sri Lankan engineering and higher-education institutions.
              </h3>
              <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.65] text-[#50627A] sm:text-[16px]">
                ASIA ACC Summit 2027 grows out of an established ecosystem linking commercial
                software delivery, intensive career acceleration and tertiary academic pathways in
                Colombo.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <span className="inline-flex items-center gap-2 rounded-[8px] border border-[#DCE5F0] bg-white px-3.5 py-2 text-[12px] font-medium text-[#182438]">
                <span className="h-2 w-2 rounded-full bg-[#13744A]" aria-hidden="true" />
                <span>Colombo, Sri Lanka &amp; London, UK</span>
              </span>
            </div>
          </div>

          {/* Three Real Institutional Cards with Official Logos */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {INSTITUTIONAL_ECOSYSTEM.map((org) => (
              <article
                key={org.name}
                className="flex flex-col justify-between rounded-[14px] border border-[#DCE5F0] bg-white p-6 transition-colors hover:border-[#1760BD]/45"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                    {org.role}
                  </p>

                  {/* Neutral crisp white logo stage with consistent optical scale */}
                  <div className="mt-4 flex h-[72px] items-center rounded-[10px] border border-[#DCE5F0]/70 bg-[#FFFFFF] px-4">
                    {org.shortName === "CCA" ? (
                      <div className="flex items-center gap-3">
                        <img
                          src={org.logo}
                          alt={org.name}
                          width={42}
                          height={59}
                          loading="lazy"
                          className="h-12 w-auto object-contain"
                        />
                        <div className="leading-tight">
                          <span className="block font-display text-[17px] font-bold text-[#0B1427]">
                            CodeZela
                          </span>
                          <span className="block text-[12px] font-medium text-[#50627A]">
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
                        className="max-h-11 w-auto max-w-[200px] object-contain"
                      />
                    )}
                  </div>

                  <h4 className="mt-5 font-display text-[19px] font-bold text-[#0B1427]">
                    {org.name}
                  </h4>
                  <p className="mt-0.5 text-[12px] font-medium text-[#50627A]">{org.location}</p>
                  <p className="mt-3 text-[14px] leading-[1.6] text-[#50627A]">
                    {org.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#DCE5F0]/80 pt-4">
                  <a
                    href={org.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1760BD] hover:text-[#104A98] hover:underline"
                  >
                    <span>Visit {org.urlLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Real CCA × SITC Colombo Community Photograph */}
          <div className="mt-8 grid items-center gap-6 rounded-[14px] border border-[#DCE5F0] bg-white p-5 sm:p-7 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <ResponsivePicture
                slug="cca-convocation-graduates"
                alt="Codezela Career Accelerator graduates holding SITC Campus convocation programmes in Colombo."
                widths={[480, 768, 1200]}
                sizes="(max-width: 1024px) 100vw, 460px"
                width={1200}
                height={690}
                imgClassName="aspect-[16/10]"
              />
            </div>
            <div className="lg:col-span-7">
              <span className="inline-block rounded bg-[#F2F6FC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1760BD]">
                COMMUNITY PROVENANCE · CCA × SITC CAMPUS
              </span>
              <h4 className="mt-2.5 font-display text-[21px] leading-[1.25] font-bold text-[#0B1427] sm:text-[24px]">
                Grounded in real student outcomes across Sri Lanka
              </h4>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#50627A] sm:text-[15px]">
                Through five specialised career faculties—spanning AI &amp; Data Science, Software
                &amp; Development, Systems Engineering, Creative Media and Business—Codezela Career
                Accelerator and academic partner SITC Campus already mentor learners from classroom
                foundations to convocation milestones. ASIA ACC Summit 2027 opens that industry
                network to the wider Sri Lankan student community for one focused day.
              </p>
              <p className="mt-3 text-[12px] text-[#50627A]/85">
                Photograph: Codezela Career Accelerator graduating cohort at the SITC General
                Convocation 2026 in Colombo (prior CCA community milestone, not a past ACC Summit).
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionObserver>
  );
}
