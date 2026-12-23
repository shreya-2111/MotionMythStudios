"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { useSmoothScroll } from "@/lib/scroll";
import {
  Compass,
  Lightbulb,
  Palette,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Layers,
  X,
  Clock,
  GitCommit,
  UploadCloud,
  FolderDown,
} from "lucide-react";

interface ProcessMilestone {
  step: string;
  title: string;
  description: string;
}

interface ProcessStep {
  number: string;
  code: string;
  title: string;
  headline: string;
  description: string;
  overview: string;
  milestones: ProcessMilestone[];
  clientInput: string;
  deliverables: string;
  timeline: string;
  icon: React.ComponentType<{ className?: string }>;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    code: "PHASE_01",
    title: "DISCOVER",
    headline: "01 — DISCOVER",
    description: "Understand the idea, audience and objective.",
    overview:
      "Every great project starts with a clear idea. We take time to understand your vision, goals, target audience, and project needs. This helps us plan the right direction before starting the creative work.",
    milestones: [
      {
        step: "Step 01",
        title: "Understanding Your Goals",
        description:
          "We discuss your ideas, project goals, and what you want to achieve.",
      },
      {
        step: "Step 02",
        title: "Research & Inspiration",
        description:
          "We explore references, creative ideas, and styles that match your vision.",
      },
      {
        step: "Step 03",
        title: "Planning & Direction",
        description:
          "We decide the visual style, project scope, and overall creative direction.",
      },
      {
        step: "Step 04",
        title: "Project Planning",
        description:
          "We set the timeline, important steps, and project expectations.",
      },
    ],
    clientInput: "Your project idea, references, brand details, requirements, and expected timeline.",
    deliverables: "Project Brief • Creative Direction • Project Plan",
    timeline: "Typically 2–4 business days.",
    icon: Compass,
  },
  {
    number: "02",
    code: "PHASE_02",
    title: "CREATE",
    headline: "02 — CREATE",
    description: "Develop the visual direction and concept.",
    overview:
      "Once the direction is clear, we start turning your ideas into visual concepts. We explore different styles, layouts, colours, and creative approaches to build a strong foundation for your project.",
    milestones: [
      {
        step: "Step 01",
        title: "Initial Concepts",
        description:
          "We create the first set of ideas and visual concepts for your project.",
      },
      {
        step: "Step 02",
        title: "Design & Storyboard",
        description:
          "We plan the layouts, scenes, colours, and overall visual style.",
      },
      {
        step: "Step 03",
        title: "Creative Development",
        description:
          "We develop the selected concept into a more detailed design or preview.",
      },
      {
        step: "Step 04",
        title: "Client Review & Approval",
        description:
          "We share the progress, collect your feedback, and finalise the creative direction.",
      },
    ],
    clientInput: "Your feedback on initial designs, creative concepts, and project direction.",
    deliverables: "Creative Concepts • Design Preview • Approved Project Direction",
    timeline: "Typically 3–7 business days.",
    icon: Lightbulb,
  },
  {
    number: "03",
    code: "PHASE_03",
    title: "CRAFT",
    headline: "03 — CRAFT",
    description: "Design, animate, edit and refine.",
    overview:
      "This is where ideas take shape. Our creative team works on the main production, focusing on quality, detail, and consistency. We keep you updated throughout the process so your project stays on the right track.",
    milestones: [
      {
        step: "Step 01",
        title: "Main Production",
        description:
          "We start building and developing the approved concept.",
      },
      {
        step: "Step 02",
        title: "Design & Development",
        description:
          "We work on the details, visuals, animation, and other creative elements.",
      },
      {
        step: "Step 03",
        title: "Quality Check",
        description:
          "We review the work and make sure everything looks and works as expected.",
      },
      {
        step: "Step 04",
        title: "Progress Review",
        description:
          "We share updates, collect feedback, and make the required improvements.",
      },
    ],
    clientInput: "Feedback on work-in-progress previews and any final creative changes.",
    deliverables: "Work-in-Progress Preview • Production Updates • Final Creative Draft",
    timeline: "Typically 1–3 weeks, depending on project size and requirements.",
    icon: Palette,
  },
  {
    number: "04",
    code: "PHASE_04",
    title: "DELIVER",
    headline: "04 — DELIVER",
    description: "Turn the final vision into something memorable.",
    overview:
      "The final step is all about bringing everything together. We complete the final edits, review the project, and prepare the files for delivery. Our goal is to make sure you receive quality work that is ready to use.",
    milestones: [
      {
        step: "Step 01",
        title: "Final Review",
        description:
          "We carefully check the complete project before delivery.",
      },
      {
        step: "Step 02",
        title: "Final Improvements",
        description:
          "We make the agreed changes and complete the finishing touches.",
      },
      {
        step: "Step 03",
        title: "File Preparation",
        description:
          "We prepare the final files in the required formats and sizes.",
      },
      {
        step: "Step 04",
        title: "Project Delivery",
        description:
          "We share all approved files and complete the project handover.",
      },
    ],
    clientInput: "Final feedback and approval before project delivery.",
    deliverables: "Final Project Files • High-Quality Exports • Complete Delivery Package",
    timeline: "Typically 2–4 business days after final approval.",
    icon: Sparkles,
  },
];

export function Process() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo, lenis } = useSmoothScroll();
  const [selectedStep, setSelectedStep] = useState<ProcessStep | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Manage body scroll, Lenis pause, and focus when modal is open
  useEffect(() => {
    if (selectedStep) {
      lenis?.stop();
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
        lenis?.start();
        document.body.style.overflow = originalOverflow;
        document.body.style.paddingRight = originalPaddingRight;
      };
    }
  }, [selectedStep, lenis]);

  // Handle escape key and focus trap for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedStep) return;

      if (e.key === "Escape") {
        setSelectedStep(null);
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
  }, [selectedStep]);

  const handleInquiryFromModal = () => {
    setSelectedStep(null);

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

  useEffect(() => {
    if (shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      if (lineRef.current && sectionRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 70%",
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label="MotionMyth Studios Creative Production Process"
      className="relative py-16 sm:py-24 md:py-32 bg-mm-canvas text-mm-ink overflow-hidden"
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-mm-border">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" />
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-mm-gold-ink">
                How We Collaborate
              </span>
            </div>

            <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] text-mm-ink break-words">
              From raw concept to memorable reality.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-mm-muted max-w-md leading-relaxed">
            A structured, transparent creative methodology designed to eliminate friction and elevate visual impact from day one. Click any step to inspect its full workflow pipeline.
          </p>
        </div>

        {/* Process Flow Cards with Connecting Timeline */}
        <div className="relative">
          {/* Subtle Horizontal Connecting Track (Desktop only) */}
          <div
            className="hidden lg:block absolute top-[52px] left-[6%] right-[6%] h-[2px] bg-mm-border -z-0 pointer-events-none"
            aria-hidden="true"
          >
            <div
              ref={lineRef}
              className="h-full bg-mm-gold origin-left will-change-transform"
              style={{ transform: shouldReduceMotion ? "scaleX(1)" : undefined }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.code}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 34,
                    scale: shouldReduceMotion ? 1 : 0.97,
                  }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.08 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.65,
                    delay: shouldReduceMotion ? 0 : (index % 4) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -5, transition: { duration: 0.22, delay: 0, ease: "easeOut" } }
                  }
                  onClick={() => setSelectedStep(step)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedStep(step);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-haspopup="dialog"
                  aria-labelledby={`process-title-${step.number}`}
                  className="group relative p-6 sm:p-7 rounded-2xl bg-mm-surface border border-mm-border hover:border-mm-gold shadow-xs hover:shadow-card transition-[border-color,box-shadow] duration-300 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
                >
                  <div className="space-y-6">
                    {/* Top Step Number Badge & Icon */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-mm-pill border border-mm-border group-hover:border-mm-gold flex items-center justify-center font-mono text-xs font-bold text-mm-ink transition-colors">
                          {step.number}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-mm-taupe">
                          {step.code}
                        </span>
                      </div>

                      <div className="w-9 h-9 rounded-xl bg-mm-pill border border-mm-border flex items-center justify-center text-mm-ink group-hover:text-mm-gold-ink group-hover:border-mm-gold/60 transition-colors">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Step Title & Copy */}
                    <div className="space-y-2">
                      <h3
                        id={`process-title-${step.number}`}
                        className="text-base sm:text-lg font-bold text-mm-ink group-hover:text-mm-gold-ink tracking-tight flex items-center justify-between transition-colors"
                      >
                        <span>{step.headline}</span>
                        <ArrowUpRight
                          className="w-4 h-4 text-mm-taupe group-hover:text-mm-gold-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="text-xs sm:text-sm text-mm-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Deliverables Pill & Click Hint */}
                  <div className="pt-6 mt-6 border-t border-mm-border/80 space-y-3">
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-widest text-mm-taupe block mb-1 font-semibold">
                        Key Outputs:
                      </span>
                      <p className="text-[11px] font-mono text-mm-ink bg-mm-pill/75 p-2.5 rounded-lg border border-mm-border leading-snug">
                        {step.deliverables}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono font-semibold text-mm-gold-ink pt-1 transition-colors">
                      <span>Explore stage details</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Corner Accent Glow on Hover */}
                  <div
                    className="pointer-events-none absolute bottom-0 right-0 w-24 h-24 bg-mm-gold/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Studio Transparency Callout */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 28,
            scale: shouldReduceMotion ? 1 : 0.98,
          }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 sm:p-8 rounded-2xl bg-mm-surface border border-mm-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-mm-pill border border-mm-border flex items-center justify-center text-mm-gold shrink-0">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-mm-ink">
                Milestone-Based Collaboration
              </div>
              <div className="text-xs text-mm-muted">
                Weekly render checkpoints, clear feedback loops, and direct communication with lead artists.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSelectedStep(steps[0])}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider hover:bg-mm-cta-hover transition-colors shrink-0 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright cursor-pointer"
          >
            <span>Explore Phase 01</span>
            <ArrowRight className="w-3.5 h-3.5 text-mm-cta-arrow" aria-hidden="true" />
          </button>
        </motion.div>
      </div>

      {/* Interactive Process Step Details Popup Modal */}
      <AnimatePresence>
        {selectedStep && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-hidden overscroll-contain"
            role="presentation"
            data-lenis-prevent="true"
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            {/* Modal Backdrop with Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedStep(null)}
              className="fixed inset-0 bg-[var(--mm-backdrop)] backdrop-blur-sm -z-10 cursor-pointer"
              aria-hidden="true"
            />

            {/* Modal Dialog Card - Wide 2-Column Balanced Dashboard (Fits all in one on desktop) */}
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="process-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              data-lenis-prevent="true"
              className="relative w-full max-w-5xl bg-mm-surface border border-mm-border rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col justify-between overscroll-contain"
            >
              {/* Luxury Gold Architectural Top Trim */}
              <div
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-mm-gold to-transparent"
                aria-hidden="true"
              />

              {/* Modal Header Row - Fixed Top Bar */}
              <div className="px-5 py-3.5 sm:px-7 sm:py-4 border-b border-mm-border flex items-center justify-between gap-4 bg-mm-surface shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-mm-pill border border-mm-border flex items-center justify-center text-mm-gold shrink-0 shadow-xs">
                    {React.createElement(selectedStep.icon, { className: "w-5 h-5" })}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-mm-taupe">
                        {selectedStep.number}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-mm-gold" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] font-semibold text-mm-gold-ink">
                        {`PHASE ${selectedStep.number} • Creative Process`}
                      </span>
                    </div>
                    <h3
                      id="process-modal-title"
                      className="text-lg sm:text-xl md:text-2xl font-extrabold text-mm-ink tracking-tight leading-snug"
                    >
                      {selectedStep.headline}
                    </h3>
                  </div>
                </div>

                {/* Close Modal Button (X) */}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedStep(null)}
                  className="w-9 h-9 rounded-full bg-mm-pill border border-mm-border flex items-center justify-center text-mm-ink hover:bg-mm-cta-bg hover:text-mm-cta-ink hover:border-mm-gold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright shrink-0 cursor-pointer"
                  aria-label="Close process stage dialog"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Body - 2-Column Dashboard on lg: (Fits in one view!), scrollable only if screen is very short */}
              <div
                data-lenis-prevent="true"
                className="p-5 sm:p-6 md:p-7 overflow-y-auto overscroll-contain flex-1 space-y-5"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
                  {/* Left Column (5 cols on lg) - Overview, Client Input & Studio Handoff */}
                  <div className="lg:col-span-5 space-y-4">
                    {/* Stage Overview Paragraph */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe block">
                        Phase Overview
                      </span>
                      <p className="text-xs sm:text-[13px] text-mm-muted leading-relaxed">
                        {selectedStep.overview}
                      </p>
                    </div>

                    {/* What Client Provides */}
                    <div className="space-y-2 pt-3 border-t border-mm-border">
                      <div className="p-3 rounded-xl bg-mm-pill/75 border border-mm-border space-y-1">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold">
                          <UploadCloud className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                          <span>What You Provide (Client Input)</span>
                        </div>
                        <p className="text-xs text-mm-ink leading-relaxed font-medium">
                          {selectedStep.clientInput}
                        </p>
                      </div>
                    </div>

                    {/* What Studio Delivers */}
                    <div className="pt-3 border-t border-mm-border">
                      <div className="p-3 rounded-xl bg-mm-pill/75 border border-mm-border space-y-1">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold">
                          <FolderDown className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                          <span>Phase Key Outputs</span>
                        </div>
                        <p className="text-xs text-mm-ink leading-relaxed font-medium">
                          {selectedStep.deliverables}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (7 cols on lg) - 4 Workflow Milestones Pipeline */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-center justify-between pb-1.5 border-b border-mm-border">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe flex items-center gap-1.5">
                        <GitCommit className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                        <span>4-Step Project Workflow</span>
                      </span>
                      <span className="text-[9px] font-mono font-bold text-mm-gold-ink bg-mm-gold/20 border border-mm-gold/40 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        4 Checkpoints
                      </span>
                    </div>

                    <div className="relative pl-6 space-y-2 border-l-2 border-mm-border ml-2.5 pt-0.5">
                      {selectedStep.milestones.map((item, idx) => (
                        <div key={item.step} className="relative group">
                          {/* Numbered Milestone Node */}
                          <div className="absolute -left-[31px] top-1 w-5 h-5 rounded-full bg-mm-canvas border-2 border-mm-gold flex items-center justify-center text-[9px] font-mono font-bold text-mm-ink shadow-2xs">
                            {idx + 1}
                          </div>

                          {/* Step Content Card */}
                          <div className="p-2.5 sm:p-3 rounded-xl bg-mm-pill/75 border border-mm-border space-y-0.5 hover:border-mm-gold/75 transition-colors">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs sm:text-[13px] font-bold text-mm-ink leading-tight">
                                {item.title}
                              </span>
                              <span className="text-[9px] font-mono text-mm-gold-ink font-semibold tracking-wider uppercase shrink-0">
                                {item.step}
                              </span>
                            </div>
                            <p className="text-[11px] sm:text-xs text-mm-muted leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Typical Turnaround Full-Width Row across both columns */}
                <div className="pt-4 border-t border-mm-border">
                  <div className="px-4 py-3 rounded-xl bg-mm-pill/75 border border-mm-border flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold shrink-0">
                      <Clock className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                      <span>Typical Turnaround</span>
                    </div>
                    <p className="text-xs text-mm-ink leading-relaxed font-medium sm:text-right">
                      {selectedStep.timeline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Bottom Sticky Actions */}
              <div className="px-5 py-3.5 sm:px-7 sm:py-4 bg-mm-input border-t border-mm-border flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <div className="text-[11px] sm:text-xs text-mm-taupe">
                  Milestone-based collaboration • Direct founder communication & clear checkpoints
                </div>

                <button
                  type="button"
                  onClick={handleInquiryFromModal}
                  aria-label={`Start project inquiry from ${selectedStep.title}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-mm-cta-hover transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-mm-canvas shrink-0 cursor-pointer"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5 text-mm-cta-arrow" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
