"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAVIGATION_ITEMS, buildMailto } from "@/data/summit-data";
import { useEnquiryDesk } from "@/components/EnquiryDeskProvider";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const { openEnquiry } = useEnquiryDesk();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b bg-white/96 backdrop-blur-md transition-shadow duration-200 ${
        scrolled
          ? "border-[#DCE5F0] shadow-[0_2px_16px_rgba(11,20,39,0.05)]"
          : "border-[#DCE5F0]/70"
      }`}
    >
      <div className="summit-container flex h-[68px] items-center justify-between gap-4 lg:h-[80px]">
        <Link
          href="/"
          aria-label="ASIA ACC Summit 2027 — Home"
          className="inline-flex shrink-0 items-center py-1"
          onClick={closeMenu}
        >
          <img
            src="/brand/logo.svg"
            alt="ASIA ACC Summit — AI, Cloud & Cybersecurity Summit 2027"
            width={218}
            height={68}
            className="h-auto w-[166px] sm:w-[192px] lg:w-[216px]"
          />
        </Link>

        {/* Clean single-row desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {NAVIGATION_ITEMS.map((item) => {
              const isSubpageMatch =
                (item.label === "Programme" && pathname?.startsWith("/programme")) ||
                (item.label === "Partners" && pathname?.startsWith("/partners")) ||
                (item.label === "Venue" && pathname?.startsWith("/venue"));

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`rounded-[6px] px-3.5 py-2 text-[14px] font-medium transition-colors duration-150 ${
                      isSubpageMatch
                        ? "bg-[#F2F6FC] font-semibold text-[#1760BD]"
                        : "text-[#182438] hover:bg-[#F2F6FC] hover:text-[#1760BD]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Single clean primary action */}
        <div className="flex items-center gap-3">
          <a
            href={buildMailto("general")}
            onClick={(e) => {
              e.preventDefault();
              openEnquiry("general", "header");
            }}
            className="hidden min-h-[44px] items-center justify-center rounded-[7px] bg-[#1760BD] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#104A98] lg:inline-flex"
          >
            Get involved
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[7px] border border-[#DCE5F0] bg-white px-3.5 py-2 text-[14px] font-semibold text-[#0B1427] transition-colors hover:bg-[#F2F6FC] lg:hidden"
          >
            {menuOpen ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Streamlined Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#DCE5F0] bg-white shadow-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="summit-container py-4">
            <ul className="divide-y divide-[#DCE5F0]/60">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="flex min-h-[46px] items-center justify-between px-2 py-2.5 text-[16px] font-medium text-[#0B1427] transition-colors hover:text-[#1760BD]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-2">
              <a
                href={buildMailto("general")}
                onClick={(e) => {
                  e.preventDefault();
                  closeMenu();
                  openEnquiry("general", "mobile_menu");
                }}
                className="flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#1760BD] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#104A98]"
              >
                Get involved
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
