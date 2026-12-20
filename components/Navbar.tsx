"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from "framer-motion";
import { Logo } from "@/lib/logo";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/lib/scroll";
import { useLenis } from "lenis/react";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#home", description: "Studio Introduction" },
  { label: "About", href: "#about", description: "Vision & Creative Direction" },
  { label: "Services", href: "#services", description: "Visual Disciplines" },
  { label: "Process", href: "#process", description: "Production Workflow" },
  { label: "Showcase", href: "#showcase", description: "Selected Studio Works" },
  { label: "Contact", href: "#contact", description: "Inquiries & Commissions" },
];

export function Navbar() {
  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollTo } = useSmoothScroll();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrolledRef = useRef(false);

  // Synchronize scroll state with Lenis animation frames (plus native fallback on mount/instant scroll)
  const syncScrollState = useCallback((scrollY: number) => {
    const scrolled = scrollY > 20;
    if (scrolledRef.current !== scrolled) {
      scrolledRef.current = scrolled;
      setIsScrolled(scrolled);
    }
  }, []);

  useLenis((lenis) => {
    syncScrollState(lenis.scroll);
  });

  useEffect(() => {
    const onScroll = () => syncScrollState(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [syncScrollState]);

  // Track active section via Intersection Observer
  useEffect(() => {
    const sections = navItems.map((item) => item.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection((prev) => (prev !== entry.target.id ? entry.target.id : prev));
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Lock body scroll and manage keyboard focus trap when mobile menu is active
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 50);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  // Handle escape key and focus trap inside mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isMobileOpen) return;

      if (e.key === "Escape") {
        setIsMobileOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  // Smooth scroll handler for nav clicks
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.replace("#", "");

        if (targetId === "home") {
          scrollTo(0);
          window.history.pushState(null, "", href);
          setActiveSection("home");
        } else {
          const targetEl = document.getElementById(targetId);
          if (targetEl) {
            scrollTo(targetEl, { offset: -84 });
            window.history.pushState(null, "", href);
            setActiveSection(targetId);
          } else {
            scrollTo(0);
          }
        }
        setIsMobileOpen(false);
      }
    },
    [scrollTo]
  );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-[padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isScrolled ? "pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none" : "pt-0 px-0"
        )}
      >
        <div
          className={cn(
            "pointer-events-auto w-full mx-auto flex items-center justify-between border transition-[max-width,padding,background-color,border-color,border-radius,box-shadow,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isScrolled
              ? "max-w-5xl rounded-full bg-[#FAF9F6]/92 backdrop-blur-md border-[#E6E1D7] shadow-[0_10px_30px_-8px_rgba(23,23,23,0.10)] px-3.5 sm:px-5 py-2 sm:py-2.5"
              : "max-w-[1400px] rounded-none bg-[#FAF9F6]/60 backdrop-blur-sm border-transparent shadow-none px-4 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-4.5"
          )}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded-lg"
          >
            <Logo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <LayoutGroup id="navbar-desktop-nav">
            <nav
              className={cn(
                "hidden lg:flex items-center gap-1.5 rounded-full transition-[background-color,border-color,box-shadow,padding] duration-300",
                isScrolled
                  ? "p-0 bg-transparent border border-transparent shadow-none"
                  : "p-1 bg-[#FFFFFF]/80 border border-[#E6E1D7] shadow-[0_1px_3px_rgba(23,23,23,0.02)]"
              )}
              aria-label="Main Navigation"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A]",
                      isActive
                        ? "text-[#171717]"
                        : "text-[#68655D] hover:text-[#171717] hover:bg-[#FAF9F6]"
                    )}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32, mass: 0.85 }
                        }
                        className="absolute inset-0 rounded-full bg-[#F3F0E8] shadow-[inset_0_0_0_1px_rgba(199,165,90,0.22)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Right Header Action Controls */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] text-[#FAF9F6] text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-[#262626] transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] focus-visible:ring-offset-2"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
            </a>

            {/* Mobile Hamburger Menu Toggle Button */}
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2.5 rounded-full bg-white border border-[#E6E1D7] text-[#171717] hover:bg-[#F3F0E8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A]"
              aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation-menu"
            >
              {isMobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay Navigation Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 lg:hidden bg-[#FAF9F6] flex flex-col justify-between overflow-y-auto"
          >
            {/* Top Bar inside modal */}
            <div className="py-4 border-b border-[#E6E1D7]">
              <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex items-center justify-between">
                <a
                  href="#home"
                  onClick={(e) => handleNavClick(e, "#home")}
                  className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded-lg"
                >
                  <Logo size="md" />
                </a>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => {
                    setIsMobileOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className="p-2.5 rounded-full bg-white border border-[#E6E1D7] text-[#171717] hover:bg-[#F3F0E8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A]"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Navigation Link Stack */}
            <div className="flex-1 py-6 sm:py-8 flex flex-col justify-center">
              <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
                <nav className="flex flex-col gap-1.5 sm:gap-2">
                  {navItems.map((item, index) => {
                    const isActive = activeSection === item.href.replace("#", "");
                    return (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * index + 0.1, duration: 0.3 }}
                        className={cn(
                          "group flex items-center justify-between p-3.5 sm:p-4 rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A]",
                          isActive
                            ? "bg-white border border-[#E6E1D7] shadow-xs"
                            : "hover:bg-white/60"
                        )}
                        aria-current={isActive ? "true" : undefined}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              "text-xs font-mono font-bold",
                              isActive ? "text-[#8F6817]" : "text-[#68655D]"
                            )}
                          >
                            0{index + 1}
                          </span>
                          <div>
                            <span
                              className={cn(
                                "text-base sm:text-lg font-bold block",
                                isActive ? "text-[#171717]" : "text-[#68655D]"
                              )}
                            >
                              {item.label}
                            </span>
                            <span className="text-xs text-[#68655D] block">
                              {item.description}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-[#C7A55A]">
                          {isActive && <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />}
                          <ArrowRight
                            className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                            aria-hidden="true"
                          />
                        </div>
                      </motion.a>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Bottom Actions & Studio Metadata */}
            <div className="border-t border-[#E6E1D7] bg-[#F3F0E8] py-4 sm:py-6">
              <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex flex-col gap-3 sm:gap-4">
                {/* Mobile CTA */}
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-[#171717] text-[#FAF9F6] text-xs uppercase font-bold tracking-wider flex items-center justify-center gap-2 shadow-sm hover:bg-[#262626] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] focus-visible:ring-offset-2"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-4 h-4 text-[#C7A55A]" aria-hidden="true" />
                </a>

                {/* Studio Mini Contact Row */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#68655D]">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
                    <span>{siteConfig.location.formatted}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="hover:text-[#171717] transition-colors flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded px-1"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
                      <span>{siteConfig.contact.email}</span>
                    </a>
                    <a
                      href={siteConfig.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#171717] transition-colors flex items-center gap-1 font-semibold text-[#8F6817] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded px-1"
                      aria-label="Instagram (opens in a new tab)"
                    >
                      <span>Instagram</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

