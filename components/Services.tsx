"use client";

import React, { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Layers } from "lucide-react";
import { useSmoothScroll } from "@/lib/scroll";
import {
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type StudioServiceItem,
} from "@/lib/services-data";
import { ServiceCategoryBlock } from "./services/ServiceCategoryBlock";
import { ServiceDetailModal } from "./services/ServiceDetailModal";

export function Services() {
  const shouldReduceMotion = useReducedMotion();
  const reducedMotion = Boolean(shouldReduceMotion);
  const { scrollTo, lenis } = useSmoothScroll();

  const [activeCategory, setActiveCategory] = useState<string>(SERVICE_CATEGORIES[0].id);
  const [modalState, setModalState] = useState<{
    category: ServiceCategory;
    service: StudioServiceItem;
  } | null>(null);

  const visibleCategories = SERVICE_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const handleOpenService = (category: ServiceCategory, service: StudioServiceItem) => {
    setModalState({ category, service });
  };

  const handleInquiryFromModal = (serviceTitle: string) => {
    setModalState(null);
    window.dispatchEvent(new CustomEvent("select-service", { detail: serviceTitle }));

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      scrollTo(contactForm, { offset: -84 });
      window.history.pushState(null, "", "#contact-form");
      const nameInput = contactForm.querySelector<HTMLInputElement>("input[name='name']");
      setTimeout(() => {
        nameInput?.focus();
      }, 350);
    }
  };

  return (
    <section
      id="services"
      aria-label="MotionMyth Studios Disciplines & Services"
      className="relative py-12 sm:py-16 md:py-20 bg-mm-canvas text-mm-ink overflow-x-clip"
    >
      {/* Subtle Ambient Gold Accent */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-[580px] h-[240px] rounded-full bg-mm-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-7 sm:space-y-9">
        {/* Section Header Hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-mm-border"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" />
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-mm-gold-ink">
                WHAT WE DO
              </span>
            </div>

            <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-mm-ink break-words">
              Creative Thinking. Technical Excellence.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-mm-muted max-w-lg leading-relaxed">
            MotionMyth Studios unites creative production, digital design, and full-stack software engineering—helping ambitious brands launch websites, custom business software, cohesive brand identities, and cinematic 3D visuals.
          </p>
        </motion.div>

        {/* Interactive 4-Category Switcher Strip */}
        <LayoutGroup id="services-category-filter">
          <div
            className="flex flex-wrap items-center justify-between gap-4"
            aria-label="Service discipline categories"
          >
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Service Categories">
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`relative px-4 py-2 rounded-full text-xs font-mono font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright ${
                      isActive
                        ? "text-mm-cta-ink"
                        : "bg-mm-surface text-mm-muted border border-mm-border hover:border-mm-gold hover:text-mm-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="services-filter-pill"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32, mass: 0.85 }
                        }
                        className="absolute inset-0 rounded-full bg-mm-cta-bg shadow-xs"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">
                      {category.number} • {category.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-[11px] font-mono text-mm-taupe">
              {visibleCategories.reduce((sum, cat) => sum + cat.services.length, 0)} Services Displayed
            </span>
          </div>
        </LayoutGroup>

        {/* Active Category Section with Animated Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 sm:space-y-10"
          >
            {visibleCategories.map((category, idx) => (
              <ServiceCategoryBlock
                key={category.id}
                category={category}
                categoryIndex={idx}
                reducedMotion={reducedMotion}
                onSelectService={handleOpenService}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Custom Hybrid Banner Row */}
        <motion.div
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : 28,
            scale: reducedMotion ? 1 : 0.98,
          }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="p-5 sm:p-6 rounded-2xl bg-mm-surface border border-mm-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-mm-pill border border-mm-border flex items-center justify-center text-mm-gold shrink-0">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-mm-ink">
                Integrated Creative, Design & Technology Pipelines
              </div>
              <div className="text-xs text-mm-muted">
                Need a unified launch combining web engineering, custom CRM/SaaS tooling, UI/UX branding, and 3D motion production? We build end-to-end systems under one roof.
              </div>
            </div>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const contactSection = document.getElementById("contact");
              if (contactSection) {
                scrollTo(contactSection, { offset: -84 });
                window.history.pushState(null, "", "#contact");
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider hover:bg-mm-cta-hover transition-colors shrink-0 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
          >
            <span>Discuss Custom Scope</span>
          </a>
        </motion.div>
      </div>

      {/* Interactive Service & Category Deep-Dive Modal */}
      <ServiceDetailModal
        category={modalState?.category ?? null}
        service={modalState?.service ?? null}
        onClose={() => setModalState(null)}
        onInquire={handleInquiryFromModal}
        lenisStop={() => lenis?.stop()}
        lenisStart={() => lenis?.start()}
      />
    </section>
  );
}
