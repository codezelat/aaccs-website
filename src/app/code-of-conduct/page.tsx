import type { Metadata } from "next";
import Link from "next/link";
import { SUMMIT_CONFIG } from "@/data/summit-data";

export const metadata: Metadata = {
  title: "Summit Code of Conduct",
  description:
    "Community standards for a welcoming, respectful and harassment-free summit at ASIA ACC Summit 2027.",
  alternates: {
    canonical: "/code-of-conduct/",
  },
};

export default function CodeOfConductPage() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="summit-container">
        <div className="mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
            <span className="slash-mark" aria-hidden="true" />
            <span>Policies · Community Standards</span>
          </p>
          <h1 className="mt-3 font-display text-[36px] leading-[1.1] font-bold text-[#0B1427] sm:text-[46px]">
            Code of conduct
          </h1>
          <p className="mt-3 text-[15px] text-[#50627A]">
            Applies to all students, delegates, speakers, partners, exhibitors and staff at ASIA
            ACC Summit 2027.
          </p>

          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[#182438]">
            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                Our standard
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Hosted by SITC Campus in partnership with Codezela Career Accelerator, ASIA ACC
                Summit 2027 provides an inclusive, professional and harassment-free environment for
                every participant—regardless of gender, institution, background, language or career
                stage.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                Expected conduct
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[#50627A]">
                <li>Engage respectfully and constructively with fellow delegates, speakers and exhibitors.</li>
                <li>Respect auditorium facilities, staff instructions and campus guidelines.</li>
                <li>Uphold responsible cybersecurity ethics—unauthorised testing or disruption of venue, exhibitor or attendee systems is strictly prohibited.</li>
                <li>Collect contact information at booths only with clear participant consent.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                Reporting
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                If you experience or witness conduct that falls short of these standards, speak
                with any summit organiser on site or email{" "}
                <a
                  href={`mailto:${SUMMIT_CONFIG.contacts.verifiedEmail}?subject=ACC%20Summit%202027%20—%20Conduct%20Report`}
                  className="font-medium text-[#1760BD] underline underline-offset-4"
                >
                  {SUMMIT_CONFIG.contacts.verifiedEmail}
                </a>
                .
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
