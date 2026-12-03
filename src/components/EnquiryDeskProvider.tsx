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
import { Check, Copy, Mail, MapPin, Phone, X } from "lucide-react";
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

const CONTEXT_TITLES: Record<EnquiryCategory, { heading: string; note: string }> = {
  titlePartner: {
    heading: "Title Partnership Enquiry",
    note: "Connect directly with our partnership desk to discuss exclusive Title Partner rights.",
  },
  prospectus: {
    heading: "Partnership & Sponsorship Desk",
    note: "Reach out directly by phone or email to receive the Partnership Prospectus and package details.",
  },
  partner: {
    heading: "Corporate Partnership Desk",
    note: "Speak or write directly to our organising team regarding Strategic, Industry or Category partnerships.",
  },
  exhibitor: {
    heading: "Exhibition Concourse Desk",
    note: "Contact our team directly to reserve a Premium or Standard exhibition booth.",
  },
  speaker: {
    heading: "Speaker & Programme Desk",
    note: "Share your talk topic and profile directly with our programme committee by email or phone.",
  },
  academic: {
    heading: "University & Student Desk",
    note: "Reach out to our team at SITC Campus for campus society and group attendance updates.",
  },
  general: {
    heading: "Contact the Summit Team",
    note: "Reach out directly to our organising desk at SITC Campus for partnerships, speaking, booths or general enquiries.",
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
  const [category, setCategory] = useState<EnquiryCategory>("general");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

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
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, closeModal]);

  const handleCopy = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const info = CONTEXT_TITLES[category];
  const contextValue = useMemo(() => ({ openEnquiry }), [openEnquiry]);

  return (
    <EnquiryContext.Provider value={contextValue}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1427]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="relative w-full max-w-[460px] overflow-hidden rounded-[20px] border border-[#DCE5F0] bg-white shadow-2xl">
            {/* Clean Dark Ink Header */}
            <div className="bg-[#0B1427] px-6 py-6 text-white sm:px-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.06em] text-[#9CC8FF] uppercase">
                    <span className="slash-mark text-[#70B8FF]" aria-hidden="true" />
                    <span>ASIA ACC Summit 2027</span>
                  </p>
                  <h2
                    id="contact-dialog-title"
                    className="mt-1.5 font-display text-[23px] leading-[1.2] font-bold text-white"
                  >
                    {info.heading}
                  </h2>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Close contact dialog"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/18 bg-white/[0.06] text-white/85 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2.5 text-[14px] leading-[1.55] text-white/78">{info.note}</p>
            </div>

            {/* Direct Contact Cards — Phone & Email */}
            <div className="space-y-3.5 p-6 sm:p-7">
              {/* Phone Hotline */}
              <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#DCE5F0] bg-[#F2F6FC]/65 p-4">
                <a
                  href={SUMMIT_CONFIG.contacts.phoneHref}
                  className="flex min-w-0 flex-1 items-center gap-3.5 group"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#1760BD] text-white transition-colors group-hover:bg-[#104A98]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-medium text-[#50627A]">
                      Call Summit Hotline
                    </span>
                    <span className="block font-display text-[19px] font-bold text-[#0B1427] group-hover:text-[#1760BD]">
                      {SUMMIT_CONFIG.contacts.phoneDisplay}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", SUMMIT_CONFIG.contacts.phoneDisplay)}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[#DCE5F0] bg-white px-3 text-[12px] font-semibold text-[#182438] transition-colors hover:border-[#1760BD] hover:text-[#1760BD]"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#13744A]" aria-hidden="true" />
                      <span className="text-[#13744A]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct Email */}
              <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#DCE5F0] bg-[#F2F6FC]/65 p-4">
                <a
                  href={`mailto:${SUMMIT_CONFIG.contacts.verifiedEmail}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5 group"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#0B1427] text-white transition-colors group-hover:bg-[#1760BD]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-medium text-[#50627A]">
                      Email Summit Desk
                    </span>
                    <span className="block truncate font-display text-[19px] font-bold text-[#0B1427] group-hover:text-[#1760BD]">
                      {SUMMIT_CONFIG.contacts.verifiedEmail}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("email", SUMMIT_CONFIG.contacts.verifiedEmail)}
                  aria-label="Copy email address"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[#DCE5F0] bg-white px-3 text-[12px] font-semibold text-[#182438] transition-colors hover:border-[#1760BD] hover:text-[#1760BD]"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#13744A]" aria-hidden="true" />
                      <span className="text-[#13744A]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Organiser Location */}
              <div className="flex items-start gap-2.5 pt-2 text-[13px] leading-[1.55] text-[#50627A]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1760BD]" aria-hidden="true" />
                <div>
                  <span className="block">{SUMMIT_CONFIG.contacts.officeAddress}</span>
                  <span className="mt-0.5 block">
                    {SUMMIT_CONFIG.contacts.officeAddressSecondary}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
