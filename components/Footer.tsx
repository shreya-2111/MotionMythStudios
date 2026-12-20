"use client";

import React, { useCallback } from "react";
import { Logo, InstagramIcon, LinkedInIcon } from "@/lib/logo";
import { siteConfig } from "@/lib/site";
import { useSmoothScroll } from "@/lib/scroll";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const BRAND_LETTERS = ["M", "O", "T", "I", "O", "N", "M", "Y", "T", "H"];

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  const handleAnchorClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.replace("#", "");
        if (targetId === "home") {
          scrollTo(0);
          window.history.pushState(null, "", href);
        } else {
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            scrollTo(targetEl, { offset: -84 });
            window.history.pushState(null, "", href);
          } else {
            scrollTo(0);
          }
        }
      }
    },
    [scrollTo]
  );

  const handleBackToTop = useCallback(() => {
    scrollTo(0);
    window.history.pushState(null, "", "#home");
  }, [scrollTo]);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Showcase", href: "#showcase" },
    { label: "Contact", href: "#contact" },
  ];

  const servicesList = [
    { name: "3D Visualisation", href: "#services" },
    { name: "Motion Graphics", href: "#services" },
    { name: "Video Editing", href: "#services" },
    { name: "VFX", href: "#services" },
    { name: "Social Media Content", href: "#services" },
    { name: "Graphic Design", href: "#services" },
  ];

  return (
    <footer
      className="relative border-t border-[#E6E1D7] bg-[#F7F5EF] text-[#171717] pt-16 sm:pt-20 pb-0 overflow-hidden"
      aria-label="Site Footer"
    >
      <div
        className="pointer-events-none absolute -top-40 right-1/4 h-80 w-80 rounded-full bg-[#C7A55A]/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 space-y-16">
        {/* Top Header Banner: Brand Identity & Manifesto Statement */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 pb-12 border-b border-[#E6E1D7]">
          <div className="space-y-4 max-w-xl">
            <a
              href="#home"
              onClick={(e) => handleAnchorClick(e, "#home")}
              className="inline-block transition-transform hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A]"
            >
              <Logo size="lg" />
            </a>

            <div className="flex items-center gap-2 pt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7A55A]" />
              <p className="font-serif italic text-lg sm:text-xl text-[#171717] tracking-tight">
                &ldquo;Where Creativity Never Sleeps.&rdquo;
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#68655D] leading-relaxed">
              Transforming bold visions into compelling visual experiences. Crafted with precision in Ahmedabad, Gujarat, India.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to Top — Scroll to the top of the page"
              className="group flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#E6E1D7] bg-[#FAF9F6] text-xs font-semibold text-[#171717] hover:border-[#C7A55A] hover:bg-white transition-all shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A]"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#C7A55A] group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 4-Column Navigation & Information Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Navigation */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-1 h-3 rounded-full bg-[#C7A55A]" aria-hidden="true" />
              <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-[#68655D]">
                Navigation
              </h2>
            </div>

            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1" role="list">
              {navLinks.map((link) => (
                <li key={link.label} className="min-w-0">
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="group inline-flex items-center gap-2 text-[13px] sm:text-sm text-[#171717] hover:text-[#C7A55A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded px-0.5 leading-snug"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6E1D7] group-hover:bg-[#C7A55A] transition-colors shrink-0" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services Disciplines */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-1 h-3 rounded-full bg-[#C7A55A]" aria-hidden="true" />
              <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-[#68655D]">
                Services
              </h2>
            </div>

            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1" role="list">
              {servicesList.map((svc) => (
                <li key={svc.name} className="min-w-0">
                  <a
                    href={svc.href}
                    onClick={(e) => handleAnchorClick(e, svc.href)}
                    className="group inline-flex items-start gap-2 text-[13px] sm:text-sm text-[#171717] hover:text-[#C7A55A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded px-0.5 leading-snug"
                  >
                    <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-[#E6E1D7] group-hover:bg-[#C7A55A] transition-colors shrink-0" />
                    <span>{svc.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Channels */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-1 h-3 rounded-full bg-[#C7A55A]" aria-hidden="true" />
              <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-[#68655D]">
                Direct Contact
              </h2>
            </div>

            <div className="space-y-3.5 text-xs text-[#171717]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#68655D] block mb-1">
                  Primary Email
                </span>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-medium hover:text-[#C7A55A] transition-colors flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded py-0.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C7A55A] shrink-0" aria-hidden="true" />
                  <span className="break-all">{siteConfig.contact.email}</span>
                </a>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#68655D] block mb-1">
                  Studio Phones
                </span>
                <div className="flex flex-col gap-1.5 font-medium">
                  <a
                    href="tel:+919725874339"
                    className="hover:text-[#C7A55A] transition-colors flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded py-0.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C7A55A] shrink-0" aria-hidden="true" />
                    <span>+91 97258 74339</span>
                  </a>
                  <a
                    href="tel:+919428885411"
                    className="hover:text-[#C7A55A] transition-colors flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded py-0.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C7A55A] shrink-0" aria-hidden="true" />
                    <span>+91 94288 85411</span>
                  </a>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#68655D] block mb-1">
                  Location
                </span>
                <div className="flex items-start gap-2 text-[#68655D]">
                  <MapPin className="w-3.5 h-3.5 text-[#C7A55A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{siteConfig.location.formatted}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Social Channels */}
          <div className="lg:col-span-3 space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-1 h-3 rounded-full bg-[#C7A55A]" aria-hidden="true" />
              <h2 className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-[#68655D]">
                Social & Network
              </h2>
            </div>

            <div className="space-y-3">
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3.5 min-h-[48px] rounded-xl border border-[#E6E1D7] bg-[#FAF9F6] hover:bg-white hover:border-[#C7A55A] transition-all duration-300 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] focus-visible:ring-offset-2"
                aria-label="Instagram @motion_myth — Follow MotionMyth Studios (opens in new tab)"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F3F0E8] flex items-center justify-center text-[#171717] group-hover:text-[#C7A55A] group-hover:bg-[#C7A55A]/10 transition-colors">
                    <InstagramIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-[#171717] block leading-none">
                      Instagram
                    </span>
                    <span className="text-[11px] text-[#68655D] block mt-1">
                      @motion_myth
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#68655D] group-hover:text-[#C7A55A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
              </a>

              {/* LinkedIn */}
              <a
                href={siteConfig.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3.5 min-h-[48px] rounded-xl border border-[#E6E1D7] bg-[#FAF9F6] hover:bg-white hover:border-[#C7A55A] transition-all duration-300 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] focus-visible:ring-offset-2"
                aria-label="LinkedIn MotionMyth Studios — Follow MotionMyth Studios (opens in new tab)"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F3F0E8] flex items-center justify-center text-[#171717] group-hover:text-[#C7A55A] group-hover:bg-[#C7A55A]/10 transition-colors">
                    <LinkedInIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-[#171717] block leading-none">
                      LinkedIn
                    </span>
                    <span className="text-[11px] text-[#68655D] block mt-1">
                      MotionMyth Studios
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#68655D] group-hover:text-[#C7A55A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* LAYER 2 — Bottom Copyright & Legal Strip */}
        <div className="pt-8 border-t border-[#E6E1D7] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#68655D]">
          <div className="flex items-center gap-2">
            <p>© 2026 MotionMyth Studios. All rights reserved.</p>
          </div>

          <div className="flex items-center gap-6 text-[11px] font-mono uppercase tracking-wider">
            <span> Design & develop by SHREYA RAVAL. </span>
          </div>
        </div>
      </div>

      {/* LAYER 3 — Oversized Decorative Brand Typography with GPU CSS Continuous Wave */}
      <div
        className="w-full overflow-hidden select-none pointer-events-none relative z-0 flex justify-center items-center pt-8 sm:pt-10 md:pt-12 pb-6 sm:pb-8 md:pb-10"
        aria-hidden="true"
      >
        <div className="flex justify-center items-center tracking-[-0.035em] whitespace-nowrap">
          {BRAND_LETTERS.map((letter, i) => (
            <span
              key={`${letter}-${i}`}
              style={{ animationDelay: `${(i * 0.14).toFixed(2)}s` }}
              className="font-black uppercase text-center leading-none inline-block kretoss-typography-letter mm-footer-wave-letter will-change-transform"
            >
              {letter}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

