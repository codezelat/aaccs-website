"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Check, Copy, ExternalLink, Mail, X } from "lucide-react";
import { SUMMIT_CONFIG } from "@/data/summit-data";
import { trackSummitEvent } from "@/lib/analytics";

export type EnquiryCategory =
  | "titlePartner"
  | "prospectus"
  | "partner"
  | "exhibitor"
  | "speaker"
  | "academic"
  | "general";

interface EnquiryCategoryMeta {
  label: string;
  badge: string;
  subjectKey: keyof typeof SUMMIT_CONFIG.contacts.subjects;
  placeholderOrg: string;
  placeholderNotes: string;
  promptHint: string;
}

const CATEGORY_META: Record<EnquiryCategory, EnquiryCategoryMeta> = {
  titlePartner: {
    label: "Exclusive Title Partnership",
    badge: "1 Exclusive Slot",
    subjectKey: "titlePartner",
    placeholderOrg: "Organisation / Brand name",
    placeholderNotes:
      "Share your brand objectives, preferred executive or stage involvement, and timeline for reviewing the Title Partner lock-up and rights.",
    promptHint:
      "Direct executive enquiry for the single 'Presented by' Title Partnership of ASIA ACC Summit 2027.",
  },
  prospectus: {
    label: "Request Partnership Prospectus",
    badge: "Commercial Desk",
    subjectKey: "prospectus",
    placeholderOrg: "Company / Agency name",
    placeholderNotes:
      "Let us know which tier or outcome matters most (Strategic, Industry, Category Designation, Talent Branding or CSR).",
    promptHint:
      "Receive the current Corporate Partnership & Exhibition Prospectus and discuss tailored deliverables.",
  },
  partner: {
    label: "Strategic / Category Partnership",
    badge: "Corporate Partner",
    subjectKey: "partner",
    placeholderOrg: "Organisation name",
    placeholderNotes:
      "Tell us your industry sector and whether you are interested in AI, Cloud, Cybersecurity or an Official Category Designation (cash or in-kind).",
    promptHint:
      "Explore Strategic, Industry or Official Category partnerships tailored to your marketing and talent goals.",
  },
  exhibitor: {
    label: "Exhibition Stall & Demo Space",
    badge: "Planned Exhibition",
    subjectKey: "exhibitor",
    placeholderOrg: "Brand / Institution name",
    placeholderNotes:
      "Describe the product demo, recruitment desk, device trial or approved sampling activation you would like to showcase.",
    promptHint:
      "Register interest for Premium or Standard exhibition stalls (final allocations subject to venue floor-plan approval).",
  },
  speaker: {
    label: "Speaker / Panellist Proposal",
    badge: "Editorial Programme",
    subjectKey: "speaker",
    placeholderOrg: "Current company / institution",
    placeholderNotes:
      "Share your engineering/leadership background, proposed topic (AI, Cloud & DevOps, Cybersecurity, or Careers) and LinkedIn profile URL.",
    promptHint:
      "Propose a practical keynote, technical conversation or panel contribution for editorial review.",
  },
  academic: {
    label: "University / Student Community",
    badge: "Outreach",
    subjectKey: "academic",
    placeholderOrg: "University, society or institute",
    placeholderNotes:
      "Let us know how your faculty, computing society or student group would like to stay informed on official attendance releases.",
    promptHint:
      "Connect student societies, faculties and educational communities with summit announcements.",
  },
  general: {
    label: "General / Accessibility Enquiry",
    badge: "Summit Team",
    subjectKey: "general",
    placeholderOrg: "School, university or organisation (optional)",
    placeholderNotes:
      "Ask a question about the summit, media accreditation, or advance venue accessibility arrangements.",
    promptHint:
      "Reach the Codezela Career Accelerator summit team directly. Note: participant registrations are not processed via this form.",
  },
};

interface EnquiryContextValue {
  openEnquiry: (category?: EnquiryCategory, sourceSection?: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue>({
  openEnquiry: () => {},
});

export function useEnquiryDesk() {
  return useContext(EnquiryContext);
}

export function EnquiryDeskProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState<EnquiryCategory>("prospectus");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [notes, setNotes] = useState("");
  const [copiedType, setCopiedType] = useState<"email" | "brief" | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerElRef = useRef<HTMLElement | null>(null);

  const openEnquiry = useCallback(
    (initialCategory: EnquiryCategory = "general", sourceSection = "modal") => {
      if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
        triggerElRef.current = document.activeElement;
      }
      setCategory(initialCategory);
      setIsOpen(true);

      const eventMap: Record<EnquiryCategory, Parameters<typeof trackSummitEvent>[0]> = {
        titlePartner: "partner_enquiry_click",
        prospectus: "prospectus_request_click",
        partner: "partner_enquiry_click",
        exhibitor: "exhibitor_enquiry_click",
        speaker: "speaker_enquiry_click",
        academic: "general_enquiry_click",
        general: "general_enquiry_click",
      };
      trackSummitEvent(eventMap[initialCategory], {
        section: sourceSection,
        partner_type: initialCategory,
      });
    },
    []
  );

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => {
      triggerElRef.current?.focus();
    }, 20);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, closeModal]);

  const meta = CATEGORY_META[category];
  const subjectText = SUMMIT_CONFIG.contacts.subjects[meta.subjectKey];

  const composedBody = useMemo(() => {
    const lines = [
      `Hello ASIA ACC Summit 2027 Team,`,
      ``,
      `Enquiry Type: ${meta.label}`,
      name.trim() ? `Contact Name: ${name.trim()}` : null,
      role.trim() ? `Role / Title: ${role.trim()}` : null,
      organisation.trim() ? `Organisation / Institution: ${organisation.trim()}` : null,
      ``,
      notes.trim()
        ? notes.trim()
        : `I would like to enquire regarding ${meta.label} for ASIA ACC Summit 2027 (Saturday, 23 January 2027 · Colombo).`,
      ``,
      `Kind regards,`,
      name.trim() || "[Your Name]",
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  }, [meta.label, name, role, organisation, notes]);

  const mailtoHref = useMemo(() => {
    return `mailto:${SUMMIT_CONFIG.contacts.verifiedEmail}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(composedBody)}`;
  }, [subjectText, composedBody]);

  const handleCopy = async (mode: "email" | "brief") => {
    const textToCopy =
      mode === "email"
        ? SUMMIT_CONFIG.contacts.verifiedEmail
        : `To: ${SUMMIT_CONFIG.contacts.verifiedEmail}\nSubject: ${subjectText}\n\n${composedBody}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedType(mode);
      setTimeout(() => setCopiedType(null), 2500);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const contextValue = useMemo(() => ({ openEnquiry }), [openEnquiry]);

  return (
    <EnquiryContext.Provider value={contextValue}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0B1427]/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-desk-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[20px] border border-[#DCE5F0] bg-white shadow-2xl sm:rounded-[20px]">
            {/* Top header bar */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#DCE5F0] bg-white px-6 py-4 sm:px-7">
              <div>
                <div className="flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.06em] text-[#1760BD] uppercase">
                  <span className="slash-mark" aria-hidden="true" />
                  <span>ASIA ACC Summit 2027 · Official Enquiry Desk</span>
                </div>
                <h2
                  id="enquiry-desk-title"
                  className="mt-1 font-display text-[21px] leading-[1.2] font-bold text-[#0B1427] sm:text-[24px]"
                >
                  Connect with the organising team
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="Close enquiry desk"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE5F0] text-[#182438] transition-colors hover:bg-[#F2F6FC]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-4 sm:px-7">
              {/* Category pills */}
              <div>
                <label className="block text-[12.5px] font-semibold text-[#0B1427]">
                  Select your enquiry path
                </label>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(Object.keys(CATEGORY_META) as EnquiryCategory[]).map((key) => {
                    const active = category === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCategory(key)}
                        className={`rounded-[7px] border px-2.5 py-1.5 text-left text-[12.5px] font-medium transition-colors ${
                          active
                            ? "border-[#1760BD] bg-[#1760BD] text-white"
                            : "border-[#DCE5F0] bg-[#F2F6FC]/70 text-[#182438] hover:border-[#1760BD]/50 hover:bg-[#F2F6FC]"
                        }`}
                      >
                        {CATEGORY_META[key].label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[12.5px] text-[#50627A]">{meta.promptHint}</p>
              </div>

              {/* Optional structured fields to pre-format email cleanly */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="enq-name"
                    className="block text-[12.5px] font-medium text-[#182438]"
                  >
                    Your name <span className="text-[#50627A]">(opt.)</span>
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kasun Perera"
                    className="mt-1 w-full rounded-[7px] border border-[#DCE5F0] bg-white px-3 py-2 text-[13.5px] text-[#0B1427] placeholder:text-[#50627A]/60 focus:border-[#1760BD]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enq-role"
                    className="block text-[12.5px] font-medium text-[#182438]"
                  >
                    Role <span className="text-[#50627A]">(opt.)</span>
                  </label>
                  <input
                    id="enq-role"
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Brand / Eng Lead"
                    className="mt-1 w-full rounded-[7px] border border-[#DCE5F0] bg-white px-3 py-2 text-[13.5px] text-[#0B1427] placeholder:text-[#50627A]/60 focus:border-[#1760BD]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enq-org"
                    className="block text-[12.5px] font-medium text-[#182438]"
                  >
                    Organisation <span className="text-[#50627A]">(opt.)</span>
                  </label>
                  <input
                    id="enq-org"
                    type="text"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                    placeholder={meta.placeholderOrg}
                    className="mt-1 w-full rounded-[7px] border border-[#DCE5F0] bg-white px-3 py-2 text-[13.5px] text-[#0B1427] placeholder:text-[#50627A]/60 focus:border-[#1760BD]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enq-notes"
                  className="block text-[12.5px] font-medium text-[#182438]"
                >
                  Brief message or objectives <span className="text-[#50627A]">(optional)</span>
                </label>
                <textarea
                  id="enq-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={meta.placeholderNotes}
                  className="mt-1 w-full rounded-[7px] border border-[#DCE5F0] bg-white px-3 py-2 text-[13.5px] text-[#0B1427] placeholder:text-[#50627A]/60 focus:border-[#1760BD]"
                />
              </div>

              {/* Verified destination notice */}
              <div className="rounded-[10px] border border-[#DCE5F0] bg-[#F2F6FC] px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[12px] text-[#50627A]">
                    Verified recipient:{" "}
                    <span className="font-mono font-semibold text-[#0B1427]">
                      {SUMMIT_CONFIG.contacts.verifiedEmail}
                    </span>{" "}
                    · Subject:{" "}
                    <span className="font-medium text-[#0B1427]">{subjectText}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("email")}
                    className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1760BD] hover:text-[#104A98]"
                  >
                    {copiedType === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#13744A]" aria-hidden="true" />
                        <span className="text-[#13744A]">Address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1 text-[11.5px] leading-[1.45] text-[#50627A]">
                  No data is stored on this website. Compose directly in your default mail app or
                  copy the formatted brief for Gmail / Outlook Web.
                </p>
              </div>
            </div>

            {/* Sticky Action Footer — always visible on laptop viewports */}
            <div className="flex shrink-0 flex-col gap-2.5 border-t border-[#DCE5F0] bg-white px-6 py-4 sm:flex-row sm:items-center sm:px-7">
              <a
                href={mailtoHref}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#1760BD] px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#104A98]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open in email client</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => handleCopy("brief")}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[8px] border border-[#DCE5F0] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0B1427] transition-colors hover:bg-[#F2F6FC]"
              >
                {copiedType === "brief" ? (
                  <>
                    <Check className="h-4 w-4 text-[#13744A]" aria-hidden="true" />
                    <span className="text-[#13744A]">Copied full enquiry</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy formatted enquiry</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
