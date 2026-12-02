import type { Metadata } from "next";
import Link from "next/link";
import { SUMMIT_CONFIG } from "@/data/summit-data";

export const metadata: Metadata = {
  title: "Summit Code of Conduct",
  description:
    "Community standards for a respectful, safe and harassment-free learning environment at ASIA ACC Summit 2027.",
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
            <span>Governance · Community Standards</span>
          </p>
          <h1 className="mt-3 font-display text-[36px] leading-[1.1] font-bold text-[#0B1427] sm:text-[46px]">
            Code of conduct
          </h1>
          <p className="mt-3 text-[15px] text-[#50627A]">
            Applies to all attendees, students, speakers, partners, exhibitors, volunteers and
            organisers across ASIA ACC Summit 2027 spaces and communications.
          </p>

          <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[#182438]">
            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                Our commitment
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                ASIA ACC Summit 2027 exists to open doors for Sri Lanka’s emerging technology
                community. We are committed to providing a welcoming, professional and
                harassment-free conference experience for everyone—regardless of gender, academic
                background, institution, language, disability, ethnicity, religion or career stage.
              </p>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                Expected behaviour
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[#50627A]">
                <li>Treat fellow students, speakers, venue staff and exhibitors with respect and courtesy.</li>
                <li>Engage constructively during Q&amp;A, mentoring and booth demonstrations.</li>
                <li>Respect University of Colombo campus property, auditorium rules and safety guidance.</li>
                <li>Practise responsible cybersecurity ethics—any unauthorised probing or disruption of venue, exhibitor or attendee devices or networks is strictly prohibited.</li>
                <li>Obtain clear consent before collecting personal contact details at exhibition stands.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-[22px] font-bold text-[#0B1427]">
                Reporting &amp; enforcement
              </h2>
              <p className="mt-2.5 text-[#50627A]">
                Unacceptable behaviour, harassment or safety violations will not be tolerated.
                Participants asked to stop any inappropriate behaviour are expected to comply
                immediately; organisers reserve the right to remove individuals from the summit
                premises. Concerns can be raised with any uniformed summit organiser on event day or
                via{" "}
                <a
                  href={`mailto:${SUMMIT_CONFIG.contacts.verifiedEmail}?subject=ACC%20Summit%20Conduct%20Concern`}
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
