"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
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
      "Before laying down a single polygon or keyframe, we deconstruct your visual ambition, business goals, and audience psychology. Through targeted discovery and technical reviews, we eliminate ambiguity and establish a crystal-clear creative direction.",
    milestones: [
      {
        step: "Milestone 01",
        title: "Brief & Objective Deconstruction",
        description:
          "Defining key performance indicators, audience demographics, and core brand messaging.",
      },
      {
        step: "Milestone 02",
        title: "Visual Benchmarking & Moodboard",
        description:
          "Curating aesthetic references, lighting styles, color palettes, and textural benchmarks.",
      },
      {
        step: "Milestone 03",
        title: "Technical Ingestion & CAD Audit",
        description:
          "Analyzing blueprints, 3D files, brand vector assets, and spatial constraints.",
      },
      {
        step: "Milestone 04",
        title: "Scope & Milestone Alignment",
        description:
          "Establishing render checkpoints, revision loops, and the master production calendar.",
      },
    ],
    clientInput: "Project brief, brand guidelines, CAD models or asset references, and target deadline.",
    deliverables: "Comprehensive Creative Brief • Visual Research Deck • Production Calendar",
    timeline: "Typically 2–4 business days",
    icon: Compass,
  },
  {
    number: "02",
    code: "PHASE_02",
    title: "CREATE",
    headline: "02 — CREATE",
    description: "Develop the visual direction and concept.",
    overview:
      "Translating strategic objectives into high-fidelity visual concepts. We author styleframes, cinematic color palettes, typography systems, and camera choreography. By testing visual hypotheses early through animatics, we lock in creative vision before multi-pass rendering.",
    milestones: [
      {
        step: "Milestone 01",
        title: "Styleframes & Visual Benchmarks",
        description:
          "Crafting full-resolution still frames defining exact lighting, texture, and visual fidelity.",
      },
      {
        step: "Milestone 02",
        title: "Storyboard & Narrative Arc",
        description:
          "Sequencing scene transitions, emotional beats, kinetic typography, and narrative pacing.",
      },
      {
        step: "Milestone 03",
        title: "3D Camera Choreography",
        description:
          "Mapping focal lengths, lens distortion, camera flythroughs, and dynamic perspective.",
      },
      {
        step: "Milestone 04",
        title: "Low-Res 3D Animatic",
        description:
          "Testing timing rhythm, music synchronization, and motion dynamics with preview renders.",
      },
    ],
    clientInput: "Feedback on styleframe options and sign-off on storyboard / animatic pacing.",
    deliverables: "Approved Styleframe Pack • Storyboard Sequence • Timed 3D Preview Animatic",
    timeline: "Typically 3–7 business days",
    icon: Lightbulb,
  },
  {
    number: "03",
    code: "PHASE_03",
    title: "CRAFT",
    headline: "03 — CRAFT",
    description: "Design, animate, edit and refine.",
    overview:
      "The core engine of MotionMyth Studios. Our lead visual artists and technical directors execute the approved creative blueprint with uncompromising rigor. Every quad bevel, physical material shader, simulated dynamic, and sound marker is sculpted to international standards.",
    milestones: [
      {
        step: "Milestone 01",
        title: "Precision 3D Modeling & Assembly",
        description:
          "Authoring quad-based structural geometry, product details, and environmental environments.",
      },
      {
        step: "Milestone 02",
        title: "PBR Shading & Environmental Lighting",
        description:
          "Authoring photorealistic micro-surface materials, procedural roughness, and ray-traced lighting.",
      },
      {
        step: "Milestone 03",
        title: "Kinetic Animation & VFX Simulation",
        description:
          "Executing smooth easing curves, fluid dynamics, particles, and invisible visual effects.",
      },
      {
        step: "Milestone 04",
        title: "Bespoke Sound Design & Audio Mix",
        description:
          "Layering Foley, risers, impacts, and syncing kinetic cuts to musical arrangements.",
      },
    ],
    clientInput: "Review of mid-point progress render checkpoints and minor creative notes.",
    deliverables: "High-Fidelity Work-in-Progress Checkpoints • Intermediate Composite Passes",
    timeline: "Typically 1–3 weeks depending on asset count and scene scale",
    icon: Palette,
  },
  {
    number: "04",
    code: "PHASE_04",
    title: "DELIVER",
    headline: "04 — DELIVER",
    description: "Turn the final vision into something memorable.",
    overview:
      "The transformative final phase where exceptional craft becomes an enduring brand asset. We execute high-sample GPU multi-pass ray-tracing, DaVinci Resolve color grading, multi-platform aspect ratio slicing, and complete archival master file handoff.",
    milestones: [
      {
        step: "Milestone 01",
        title: "Master 4K Multi-Pass GPU Rendering",
        description:
          "Rendering full-resolution multi-pass EXR layers (diffuse, reflections, AO, depth, normals).",
      },
      {
        step: "Milestone 02",
        title: "DaVinci Color Grading & Optical Polish",
        description:
          "Shot-by-shot color balancing, film grain matching, and subtle lens flare grading.",
      },
      {
        step: "Milestone 03",
        title: "Multi-Platform Aspect Ratio Slicing",
        description:
          "Optimizing bespoke cuts for 16:9 widescreen, 9:16 vertical reels, 1:1 square, and web.",
      },
      {
        step: "Milestone 04",
        title: "Archival Asset Packaging & Handoff",
        description:
          "Lossless packaging of master files, transparent sequences, and project archive transfer.",
      },
    ],
    clientInput: "Final sign-off on master deliverable cut.",
    deliverables: "4K Master Video & Renders • ProRes Masters • Social Cuts • Clean Archival Pack",
    timeline: "Typically 2–4 business days post-final approval",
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

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label="MotionMyth Studios Creative Production Process"
      className="relative py-16 sm:py-24 md:py-32 bg-[#FAF9F6] text-[#171717] overflow-hidden"
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E6E1D7]">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7A55A]" />
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#8F6817]">
                How We Collaborate
              </span>
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-[#171717] break-words">
              From raw concept to memorable reality.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#68655D] max-w-md leading-relaxed">
            A structured, transparent creative methodology designed to eliminate friction and elevate visual impact from day one. Click any step to inspect its full workflow pipeline.
          </p>
        </div>

        {/* Process Flow Cards with Connecting Timeline */}
        <div className="relative">
          {/* Subtle Horizontal Connecting Track (Desktop only) */}
          <div
            className="hidden lg:block absolute top-[52px] left-[6%] right-[6%] h-[2px] bg-[#E6E1D7] -z-0 pointer-events-none"
            aria-hidden="true"
          >
            <div
              ref={lineRef}
              className="h-full bg-[#C7A55A] origin-left will-change-transform"
              style={{ transform: shouldReduceMotion ? "scaleX(1)" : undefined }}
            />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
          >
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.code}
                  variants={cardVariants}
                  whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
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
                  className="group relative p-6 sm:p-7 rounded-2xl bg-[#FFFFFF] border border-[#E6E1D7] hover:border-[#C7A55A]/90 shadow-xs hover:shadow-card transition-[border-color,box-shadow] duration-300 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A]"
                >
                  <div className="space-y-6">
                    {/* Top Step Number Badge & Icon */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-[#FAF9F6] border border-[#E6E1D7] group-hover:border-[#C7A55A] flex items-center justify-center font-mono text-xs font-bold text-[#171717] transition-colors">
                          {step.number}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#68655D]">
                          {step.code}
                        </span>
                      </div>

                      <div className="w-9 h-9 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7] flex items-center justify-center text-[#171717] group-hover:text-[#C7A55A] group-hover:bg-[#C7A55A]/10 transition-colors">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Step Title & Copy */}
                    <div className="space-y-2">
                      <h3
                        id={`process-title-${step.number}`}
                        className="text-base sm:text-lg font-bold text-[#171717] group-hover:text-black tracking-tight flex items-center justify-between"
                      >
                        <span>{step.headline}</span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#68655D] group-hover:text-[#C7A55A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="text-xs sm:text-sm text-[#68655D] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Deliverables Pill & Click Hint */}
                  <div className="pt-6 mt-6 border-t border-[#E6E1D7]/70 space-y-3">
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-widest text-[#68655D] block mb-1 font-semibold">
                        Key Outputs:
                      </span>
                      <p className="text-[11px] font-mono text-[#171717] bg-[#FAF9F6] p-2 rounded-lg border border-[#E6E1D7]/60 leading-snug">
                        {step.deliverables}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono font-semibold text-[#8F6817] pt-1">
                      <span>Explore stage details</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Corner Accent Glow on Hover */}
                  <div
                    className="pointer-events-none absolute bottom-0 right-0 w-24 h-24 bg-[#C7A55A]/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Studio Transparency Callout */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F3F0E8] border border-[#E6E1D7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#E6E1D7] flex items-center justify-center text-[#C7A55A] shrink-0">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#171717]">
                Milestone-Based Collaboration
              </div>
              <div className="text-xs text-[#68655D]">
                Weekly render checkpoints, clear feedback loops, and direct communication with lead artists.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSelectedStep(steps[0])}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] text-[#FAF9F6] text-xs font-bold uppercase tracking-wider hover:bg-[#262626] transition-colors shrink-0 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] cursor-pointer"
          >
            <span>Explore Phase 01</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
          </button>
        </div>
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
              className="fixed inset-0 bg-[#171717]/65 backdrop-blur-xs -z-10 cursor-pointer"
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
              className="relative w-full max-w-5xl bg-[#FFFFFF] border border-[#E6E1D7] rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col justify-between overscroll-contain"
            >
              {/* Luxury Gold Architectural Top Trim */}
              <div
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C7A55A] to-transparent"
                aria-hidden="true"
              />

              {/* Modal Header Row - Fixed Top Bar */}
              <div className="px-5 py-3.5 sm:px-7 sm:py-4 border-b border-[#E6E1D7] flex items-center justify-between gap-4 bg-[#FFFFFF] shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7] flex items-center justify-center text-[#C7A55A] shrink-0 shadow-xs">
                    {React.createElement(selectedStep.icon, { className: "w-5 h-5" })}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#68655D]">
                        {selectedStep.number}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[#C7A55A]" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] font-semibold text-[#8F6817]">
                        {selectedStep.code} • Creative Methodology
                      </span>
                    </div>
                    <h3
                      id="process-modal-title"
                      className="text-lg sm:text-xl md:text-2xl font-extrabold text-[#171717] tracking-tight leading-snug"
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
                  className="w-9 h-9 rounded-full bg-[#FAF9F6] border border-[#E6E1D7] flex items-center justify-center text-[#171717] hover:bg-[#171717] hover:text-[#FAF9F6] hover:border-[#171717] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] shrink-0 cursor-pointer"
                  aria-label="Close process stage dialog"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Body - 2-Column Dashboard on lg: (Fits in one view!), scrollable only if screen is very short */}
              <div
                data-lenis-prevent="true"
                className="p-5 sm:p-6 md:p-7 overflow-y-auto overscroll-contain flex-1 space-y-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
                  {/* Left Column (5 cols on lg) - Overview, Client Input, Studio Handoff & Timeline */}
                  <div className="lg:col-span-5 space-y-4">
                    {/* Stage Overview Paragraph */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#68655D] block">
                        Phase Objective & Scope
                      </span>
                      <p className="text-xs sm:text-[13px] text-[#68655D] leading-relaxed">
                        {selectedStep.overview}
                      </p>
                    </div>

                    {/* What Client Provides */}
                    <div className="space-y-2 pt-3 border-t border-[#E6E1D7]">
                      <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7]/70 space-y-1">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#68655D] font-semibold">
                          <UploadCloud className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
                          <span>What You Provide (Client Input)</span>
                        </div>
                        <p className="text-xs text-[#171717] leading-relaxed font-medium">
                          {selectedStep.clientInput}
                        </p>
                      </div>
                    </div>

                    {/* What Studio Delivers & Timeline */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 pt-3 border-t border-[#E6E1D7]">
                      <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7]/70 space-y-1">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#68655D] font-semibold">
                          <FolderDown className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
                          <span>Phase Key Outputs</span>
                        </div>
                        <p className="text-xs text-[#171717] leading-relaxed font-medium">
                          {selectedStep.deliverables}
                        </p>
                      </div>

                      <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7]/70 space-y-0.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#68655D] font-semibold">
                          <Clock className="w-3 h-3 text-[#C7A55A]" aria-hidden="true" />
                          <span>Typical Turnaround</span>
                        </div>
                        <p className="text-[11px] text-[#171717] leading-relaxed font-medium">
                          {selectedStep.timeline}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (7 cols on lg) - 4 Workflow Milestones Pipeline */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-center justify-between pb-1.5 border-b border-[#E6E1D7]">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#68655D] flex items-center gap-1.5">
                        <GitCommit className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
                        <span>Execution Milestones & Workflow</span>
                      </span>
                      <span className="text-[9px] font-mono font-bold text-[#7B5812] bg-[#C7A55A]/15 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        4 Checkpoints
                      </span>
                    </div>

                    <div className="relative pl-6 space-y-2 border-l-2 border-[#E6E1D7] ml-2.5 pt-0.5">
                      {selectedStep.milestones.map((item, idx) => (
                        <div key={item.step} className="relative group">
                          {/* Numbered Milestone Node */}
                          <div className="absolute -left-[31px] top-1 w-5 h-5 rounded-full bg-[#FFFFFF] border-2 border-[#C7A55A] flex items-center justify-center text-[9px] font-mono font-bold text-[#171717] shadow-2xs">
                            {idx + 1}
                          </div>

                          {/* Step Content Card */}
                          <div className="p-2.5 sm:p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7]/70 space-y-0.5 hover:border-[#C7A55A]/60 transition-colors">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs sm:text-[13px] font-bold text-[#171717] leading-tight">
                                {item.title}
                              </span>
                              <span className="text-[9px] font-mono text-[#8F6817] font-semibold tracking-wider uppercase shrink-0">
                                {item.step}
                              </span>
                            </div>
                            <p className="text-[11px] sm:text-xs text-[#68655D] leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Bottom Sticky Actions */}
              <div className="px-5 py-3.5 sm:px-7 sm:py-4 bg-[#F7F5EF] border-t border-[#E6E1D7] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <div className="text-[11px] sm:text-xs text-[#68655D]">
                  Milestone-based collaboration • Direct founder communication & clear checkpoints
                </div>

                <button
                  type="button"
                  onClick={handleInquiryFromModal}
                  aria-label={`Start project inquiry from ${selectedStep.title}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-[#171717] text-[#FAF9F6] text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-[#262626] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] focus-visible:ring-offset-2 shrink-0 cursor-pointer"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
