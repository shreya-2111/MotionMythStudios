"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, GitCommit, Layers, X } from "lucide-react";
import type { ServiceCategory, StudioServiceItem } from "@/lib/services-data";
import { SERVICE_ICON_MAP } from "./service-icons";

interface ServiceDetailModalProps {
  category: ServiceCategory | null;
  service: StudioServiceItem | null;
  onClose: () => void;
  onInquire: (serviceTitle: string) => void;
  lenisStop?: () => void;
  lenisStart?: () => void;
}

/**
 * Interactive service detail modal displaying overview, capabilities, technologies, and 5-step workflow.
 */
export function ServiceDetailModal({
  category,
  service,
  onClose,
  onInquire,
  lenisStop,
  lenisStart,
}: ServiceDetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;

    lenisStop?.();
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      clearTimeout(timer);
      lenisStart?.();
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [service, lenisStart, lenisStop]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!service) return;

      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, service]);

  return (
    <AnimatePresence>
      {service && category && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-hidden overscroll-contain"
          role="presentation"
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {/* Modal Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--mm-backdrop)] backdrop-blur-sm -z-10 cursor-pointer"
            aria-hidden="true"
          />

          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent="true"
            className="relative w-full max-w-[1040px] bg-mm-surface border border-mm-border rounded-3xl shadow-2xl overflow-hidden my-auto max-lg:max-h-[92dvh] flex flex-col justify-between overscroll-contain"
          >
            {/* Top Gold Trim */}
            <div
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-mm-gold to-transparent"
              aria-hidden="true"
            />

            {/* Header Row */}
            <div className="px-5 py-3 sm:px-6 sm:py-3.5 border-b border-mm-border flex items-center justify-between gap-4 bg-mm-surface shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-mm-pill border border-mm-border flex items-center justify-center text-mm-gold shrink-0 shadow-xs">
                  {React.createElement(SERVICE_ICON_MAP[service.iconKey], {
                    className: "w-4 h-4",
                  })}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-mm-taupe">
                      {service.number}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-mm-gold" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] font-semibold text-mm-gold-ink truncate">
                      {category.title}
                    </span>
                  </div>
                  <h3
                    id="service-modal-title"
                    className="text-lg sm:text-xl font-extrabold text-mm-ink tracking-tight leading-snug truncate"
                  >
                    {service.title}
                  </h3>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-mm-pill border border-mm-border flex items-center justify-center text-mm-ink hover:bg-mm-cta-bg hover:text-mm-cta-ink hover:border-mm-gold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright shrink-0 cursor-pointer"
                aria-label="Close service details dialog"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div
              data-lenis-prevent="true"
              className="p-4 sm:p-5 lg:px-6 lg:py-4 max-lg:overflow-y-auto max-lg:overscroll-contain lg:overflow-visible flex-1 space-y-3.5"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
                {/* Left Column */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe block">
                      Overview
                    </span>
                    <p className="text-xs text-mm-muted leading-relaxed">
                      {service.overview}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2.5 border-t border-mm-border">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe block">
                      What&apos;s Included
                    </span>
                    <div className="space-y-1">
                      {service.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-start gap-2 text-[11px] sm:text-xs text-mm-ink leading-snug"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-mm-gold shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="font-medium">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-mm-border space-y-1.5">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe flex items-center gap-1.5">
                      <Layers className="w-3 h-3 text-mm-gold" aria-hidden="true" />
                      <span>Tools & Technologies</span>
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {service.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded-md bg-mm-pill text-[10px] font-mono font-medium text-mm-ink border border-mm-border"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 space-y-2.5">
                  <div className="flex items-center justify-between pb-1.5 border-b border-mm-border">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe flex items-center gap-1.5">
                      <GitCommit className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                      <span>{service.roadmap.length}-Step Process</span>
                    </span>
                    <span className="text-[9px] font-mono font-bold text-mm-gold-ink bg-mm-gold/20 border border-mm-gold/40 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Workflow
                    </span>
                  </div>

                  <div className="relative pl-5 space-y-1.5 border-l-2 border-mm-border ml-2 pt-0.5">
                    {service.roadmap.map((item, idx) => (
                      <div key={item.step} className="relative group">
                        <div className="absolute -left-[27px] top-1.5 w-4 h-4 rounded-full bg-mm-canvas border-2 border-mm-gold flex items-center justify-center text-[8px] font-mono font-bold text-mm-ink shadow-2xs">
                          {idx + 1}
                        </div>

                        <div className="px-3 py-2 rounded-xl bg-mm-pill/75 border border-mm-border space-y-0.5 hover:border-mm-gold/75 transition-colors">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-mm-ink leading-tight">
                              {item.title}
                            </span>
                            <span className="text-[9px] font-mono text-mm-gold-ink font-semibold tracking-wider uppercase shrink-0">
                              {item.step}
                            </span>
                          </div>
                          <p className="text-[11px] text-mm-muted leading-snug">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Typical Turnaround */}
              <div className="pt-2.5 border-t border-mm-border">
                <div className="px-3.5 py-2 rounded-xl bg-mm-pill/75 border border-mm-border flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold shrink-0">
                    <Clock className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                    <span>Typical Turnaround</span>
                  </div>
                  <p className="text-xs text-mm-ink leading-snug font-medium sm:text-right">
                    {service.timeline}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-5 py-3 sm:px-6 sm:py-3.5 bg-mm-input border-t border-mm-border flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
              <div className="text-[11px] sm:text-xs text-mm-taupe">
                Direct consultation • Response within 24 hours
              </div>

              <button
                type="button"
                onClick={() => onInquire(service.title)}
                aria-label={`Inquire About This Service (${service.title})`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-mm-cta-hover transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-mm-canvas shrink-0 cursor-pointer"
              >
                <span>Inquire About This Service</span>
                <ArrowRight className="w-3.5 h-3.5 text-mm-cta-arrow" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
