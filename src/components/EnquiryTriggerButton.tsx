"use client";

import React from "react";
import { buildMailto, SUMMIT_CONFIG } from "@/data/summit-data";
import { type EnquiryCategory, useEnquiryDesk } from "@/components/EnquiryDeskProvider";

interface EnquiryTriggerButtonProps {
  category: EnquiryCategory;
  subjectKey: keyof typeof SUMMIT_CONFIG.contacts.subjects;
  section: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary-light" | "secondary-dark" | "white";
  className?: string;
}

export function EnquiryTriggerButton({
  category,
  subjectKey,
  section,
  children,
  variant = "primary",
  className = "",
}: EnquiryTriggerButtonProps) {
  const { openEnquiry } = useEnquiryDesk();

  const variantClasses: Record<NonNullable<EnquiryTriggerButtonProps["variant"]>, string> = {
    primary:
      "bg-[#1760BD] text-white hover:bg-[#104A98] border border-transparent",
    "secondary-light":
      "bg-white text-[#0B1427] border border-[#DCE5F0] hover:border-[#1760BD] hover:text-[#1760BD]",
    "secondary-dark":
      "bg-white/[0.05] text-white border border-white/35 hover:border-white hover:bg-white/12",
    white:
      "bg-white text-[#0B1427] border border-transparent hover:bg-[#F2F6FC]",
  };

  return (
    <a
      href={buildMailto(subjectKey)}
      onClick={(e) => {
        e.preventDefault();
        openEnquiry(category, section);
      }}
      className={`inline-flex min-h-[48px] items-center justify-center rounded-[8px] px-6 py-3 text-[15px] font-semibold transition-colors duration-150 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
