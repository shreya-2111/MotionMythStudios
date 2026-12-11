"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
import { useSmoothScroll } from "@/lib/scroll";
import {
  Box,
  Sparkles,
  Video,
  Flame,
  Share2,
  Palette,
  ArrowUpRight,
  ArrowRight,
  Layers,
  X,
  CheckCircle2,
  Clock,
  GitCommit,
} from "lucide-react";

interface RoadmapStep {
  step: string;
  title: string;
  description: string;
}

interface ServiceData {
  number: string;
  id: string;
  title: string;
  description: string;
  overview: string;
  roadmap: RoadmapStep[];
  icon: React.ComponentType<{ className?: string }>;
  tags: string[];
  capabilities: string[];
  timeline: string;
}

const servicesData: ServiceData[] = [
  {
    number: "01",
    id: "3d-visualisation",
    title: "3D Visualisation",
    description:
      "Transform concepts into immersive 3D experiences through detailed modelling, environments, lighting and rendering.",
    overview:
      "We transform architectural concepts, complex engineering designs, and luxury consumer products into photorealistic and stylized 3D imagery. Utilizing physically based rendering engines, custom shaders, and cinematic lighting setups, we construct tangible visual worlds that communicate value before physical production begins.",
    roadmap: [
      {
        step: "Phase 01",
        title: "Brief & Blueprint Ingestion",
        description:
          "Analyzing CAD geometry, architectural blueprints, moodboards, and camera angles.",
      },
      {
        step: "Phase 02",
        title: "Precision 3D Modeling",
        description:
          "Authoring quad-based structural geometry with exact physical scale and scene composition.",
      },
      {
        step: "Phase 03",
        title: "PBR Texturing & Shading",
        description:
          "Authoring physically based materials, procedural roughness, and realistic micro-surface detail.",
      },
      {
        step: "Phase 04",
        title: "Cinematic Lighting Setup",
        description:
          "Simulating daylight atmospheres, studio lighting rigs, reflections, and optical depth-of-field.",
      },
      {
        step: "Phase 05",
        title: "Master 4K Multi-Pass Rendering",
        description:
          "High-sample GPU ray-tracing, multi-pass EXR output, subtle optical grading, and master deliverable export.",
      },
    ],
    icon: Box,
    tags: ["Spatial Environments", "Product CGI", "Architectural Depth", "Photoreal Lighting"],
    capabilities: [
      "Photorealistic Product Rendering & Exploded Assemblies",
      "Architectural & Interior Spatial Visualisation",
      "PBR Texturing, Custom Shading & Environmental Lighting",
      "Hard-Surface Precision & Organic 3D Modeling",
      "Cinematic 3D Camera Flythroughs & Turntable Sequences",
    ],
    timeline: "Typically 1–3 weeks depending on asset detail and scene scale.",
  },
  {
    number: "02",
    id: "motion-graphics",
    title: "Motion Graphics",
    description:
      "Bring ideas to life through engaging animation, typography, transitions and dynamic visual storytelling.",
    overview:
      "We give life to brands, data systems, and narratives through kinetic typography, fluid vector animation, and expressive design. From high-impact brand launch idents to broadcast graphic packages and interactive interface motion, we choreograph visual rhythm that captivates and informs.",
    roadmap: [
      {
        step: "Phase 01",
        title: "Creative Direction & Script",
        description:
          "Establishing script pacing, visual metaphors, kinetic tone, and brand identity alignment.",
      },
      {
        step: "Phase 02",
        title: "Styleframes & Design Boards",
        description:
          "Designing high-fidelity styleframes defining typography systems, color palettes, and graphic assets.",
      },
      {
        step: "Phase 03",
        title: "Kinetic Animation & Motion",
        description:
          "Animating vector elements and typography using custom velocity curves and seamless transitions.",
      },
      {
        step: "Phase 04",
        title: "Audio Foley & Sound Design",
        description:
          "Layering custom audio Foley, risers, sub-bass impacts, and syncing cuts precisely to the score.",
      },
      {
        step: "Phase 05",
        title: "Multi-Format Master Export",
        description:
          "Exporting ProRes broadcast masters, vertical 9:16 cuts, and lightweight Lottie/JSON web animations.",
      },
    ],
    icon: Sparkles,
    tags: ["Kinetic Typography", "Visual Idents", "2D/3D Animation", "Title Sequences"],
    capabilities: [
      "Kinetic Typography & Dynamic Lyric Systems",
      "Brand Idents, Animated Logos & Visual Identity Systems",
      "Product Feature Overlays & Explainer Visuals",
      "Hybrid 2D/3D Vector & Cel Animation",
      "Broadcast Motion Packages & Title Sequences",
    ],
    timeline: "Typically 1–2 weeks for focused motion packages.",
  },
  {
    number: "03",
    id: "video-editing",
    title: "Video Editing",
    description:
      "Turn raw footage into polished stories through professional editing, pacing, transitions, sound and visual treatment.",
    overview:
      "We sculpt raw cinematic footage into cohesive, emotionally resonant stories. Leveraging narrative pacing, multi-layered sound design, dynamic transitions, and DaVinci Resolve color grading, our edits elevate commercial films, documentaries, brand manifestos, and high-production social visuals.",
    roadmap: [
      {
        step: "Phase 01",
        title: "Ingestion & Multi-Cam Sync",
        description:
          "Organizing raw camera footage, multi-track audio synchronization, and selecting golden visual moments.",
      },
      {
        step: "Phase 02",
        title: "Story Assembly & Rough Cut",
        description:
          "Laying down foundational narrative timeline, testing pacing rhythm, emotional beats, and dialogue clarity.",
      },
      {
        step: "Phase 03",
        title: "Dynamic Pacing & Transitions",
        description:
          "Refining invisible match cuts, subtle speed ramps, J/L audio cuts, and kinetic visual punctuation.",
      },
      {
        step: "Phase 04",
        title: "Sound Mastering & Ambience",
        description:
          "Balancing dialogue, applying background score ducking, and layering rich atmospheric sound design.",
      },
      {
        step: "Phase 05",
        title: "DaVinci Color & 4K Export",
        description:
          "Shot-to-shot color balance, skin tone isolation, creative LUT authoring, and master ProRes export.",
      },
    ],
    icon: Video,
    tags: ["Commercial Pacing", "Sound Design", "Color Grading", "Narrative Rhythm"],
    capabilities: [
      "Narrative Structuring, Dramatic Arc & Rhythm Design",
      "Advanced Sound Mixing, Foley, SFX & Audio Mastering",
      "Cinematic Color Correction & Grading (DaVinci Resolve)",
      "Seamless Match Cuts, Speed Ramping & Invisible Transitions",
      "Multi-Camera Syncing & Dialogue Polish",
    ],
    timeline: "Typically 3–7 business days per film cut.",
  },
  {
    number: "04",
    id: "vfx",
    title: "VFX",
    description:
      "Create visual experiences beyond reality through compositing, effects and cinematic visual enhancements.",
    overview:
      "We dissolve the boundary between live-action footage and imagination. Our visual effects pipeline encompasses precision 3D camera tracking, node-based compositing, screen replacements, green-screen cleanups, and procedural simulations (fire, smoke, debris, magic, atmosphere) that integrate seamlessly into real-world plates.",
    roadmap: [
      {
        step: "Phase 01",
        title: "Plate Prep & Camera Tracking",
        description:
          "Lens distortion grid analysis, optical camera solving, and establishing ground plane 3D coordinates.",
      },
      {
        step: "Phase 02",
        title: "Rotoscoping, Keying & Cleanup",
        description:
          "Precision edge extraction on green screens, tracking marker paint-out, and plate reconstruction.",
      },
      {
        step: "Phase 03",
        title: "CGI Asset & Spatial Integration",
        description:
          "Positioning 3D geometry into filmed footage with matching shadows, ambient bounce, and lens perspective.",
      },
      {
        step: "Phase 04",
        title: "Dynamic Particles & Simulations",
        description:
          "Simulating smoke, fire, fluid dynamics, sparks, and atmospheric depth reacting to scene physics.",
      },
      {
        step: "Phase 05",
        title: "Node Compositing & Grain Match",
        description:
          "Depth-of-field blending, edge color bleeding, chromatic aberration, optical grain sync, and master composite.",
      },
    ],
    icon: Flame,
    tags: ["Visual Compositing", "CGI Integration", "Digital Cleanup", "Cinematic Effects"],
    capabilities: [
      "3D Camera Matchmoving & Object Tracking",
      "Multi-Layer Node-based Compositing & Green Screen Keying",
      "Procedural Simulations (Atmospherics, Fluid, Particles, Smoke)",
      "Rig Removal, Screen Replacement & Digital Plate Cleanup",
      "Photorealistic CGI Element Integration into Live Plates",
    ],
    timeline: "Typically 1–4 weeks based on shot count and simulation complexity.",
  },
  {
    number: "05",
    id: "social-media-content",
    title: "Social Media Content",
    description:
      "Create engaging visual content designed for modern social platforms and digital audiences.",
    overview:
      "Engineered specifically for the fast-evolving modern digital landscape. We produce high-velocity vertical reels, TikTok campaigns, YouTube Shorts, and carousel visual systems engineered to hook viewer attention within the first two seconds, maintain retention, and drive algorithmic momentum without compromising brand prestige.",
    roadmap: [
      {
        step: "Phase 01",
        title: "Hook Strategy & Trend Research",
        description:
          "Formulating the 2-second visual hook, trend research, viral audio selection, and retention plan.",
      },
      {
        step: "Phase 02",
        title: "High-Retention Vertical Cut",
        description:
          "Rapid-paced editing, jump cuts, dynamic zoom punch-ins, pattern interrupts, and dead-air trimming.",
      },
      {
        step: "Phase 03",
        title: "Kinetic Captions & Callouts",
        description:
          "Designing animated word-by-word subtitles, kinetic text highlights, and motion callouts.",
      },
      {
        step: "Phase 04",
        title: "Audio Sync & Sound Accents",
        description:
          "Layering trending sound bites, audio meme accents, whooshes, and high-impact sound design markers.",
      },
      {
        step: "Phase 05",
        title: "Batch Packaging & Cover Design",
        description:
          "Crafting high-CTR cover frames, lossless 1080x1920 MP4 files, and ready-to-post deliverables.",
      },
    ],
    icon: Share2,
    tags: ["Short-form Reels", "Platform Optimization", "Viral Hooks", "Audience Retention"],
    capabilities: [
      "High-Retention Vertical Video Production (9:16)",
      "Dynamic Kinetic Subtitles & Visual Hook Engineering",
      "Trend-Responsive Motion Design & Audio Syncing",
      "Batch Visual Production & Cross-Platform Multi-Format Slicing",
      "Optimized High-CTR Cover & Thumbnail Creatives",
    ],
    timeline: "Fast turnaround, typically 48–72 hours for social sprints.",
  },
  {
    number: "06",
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Create thoughtful visual communication through digital graphics, promotional creatives and brand-focused design.",
    overview:
      "We formulate deliberate visual communication systems that build enduring brand authority. From primary campaign key visuals and promotional posters to digital advertising collateral and editorial brand systems, every design is grounded in disciplined typography, intentional whitespace, and balanced color theory.",
    roadmap: [
      {
        step: "Phase 01",
        title: "Brief & Identity Research",
        description:
          "Deconstructing brand identity guidelines, competitor visual landscape, and moodboard curation.",
      },
      {
        step: "Phase 02",
        title: "Key Visual (KV) Conception",
        description:
          "Drafting typographic hierarchy, grid systems, layout compositions, and color palette balance.",
      },
      {
        step: "Phase 03",
        title: "Vector Precision Execution",
        description:
          "Building pixel-perfect vectors, high-resolution photo treatments, and intentional whitespace.",
      },
      {
        step: "Phase 04",
        title: "Multi-Channel Rollout",
        description:
          "Adapting the master key visual across digital advertising banners, posters, and social suites.",
      },
      {
        step: "Phase 05",
        title: "Pre-Flight & Master Delivery",
        description:
          "Pre-press CMYK verification with bleed marks, vector master exports, and WebP/PNG suites.",
      },
    ],
    icon: Palette,
    tags: ["Key Visuals", "Brand Systems", "Promotional Graphics", "Digital Assets"],
    capabilities: [
      "Campaign Key Visual (KV) Conception & Art Direction",
      "Promotional Posters, Billboards & Exhibition Art",
      "Comprehensive Brand Systems, Typographic Guides & Guidelines",
      "Digital Marketing Creatives, Web Banners & Editorial Layouts",
      "Custom Vector Iconography & Illustrated Brand Assets",
    ],
    timeline: "Typically 3–7 business days per design suite.",
  },
];

export function Services() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo, lenis } = useSmoothScroll();
  const [selectedService, setSelectedService] = useState<ServiceData | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Manage body scroll, Lenis pause, and focus when modal is open
  useEffect(() => {
    if (selectedService) {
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
  }, [selectedService, lenis]);

  // Handle escape key and focus trap for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedService) return;

      if (e.key === "Escape") {
        setSelectedService(null);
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
  }, [selectedService]);

  const handleInquiryFromModal = (serviceTitle: string) => {
    setSelectedService(null);

    // Dispatch event to preselect this service in the Contact form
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

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.09,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.55,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="services"
      aria-label="MotionMyth Studios Visual Disciplines"
      className="relative py-16 sm:py-24 md:py-32 bg-[#FAF9F6] text-[#171717] overflow-hidden"
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E6E1D7]">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7A55A]" />
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#8F6817]">
                Disciplines & Capabilities
              </span>
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-[#171717] break-words">
              Comprehensive visual craftsmanship.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#68655D] max-w-md leading-relaxed">
            From single high-impact hero renders to full-spectrum cinematic motion campaigns. Click any service card below to explore its development roadmap, workflow pipeline, and capabilities.
          </p>
        </div>

        {/* Services Grid (3 cols on lg, 2 on md, 1 on mobile) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {servicesData.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                variants={cardVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onClick={() => setSelectedService(service)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedService(service);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-haspopup="dialog"
                aria-labelledby={`service-title-${service.id}`}
                className="group relative p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E6E1D7] hover:border-[#C7A55A]/90 shadow-xs hover:shadow-card transition-[border-color,box-shadow] duration-300 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A]"
              >
                {/* Top Card Navigation Row */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#68655D] group-hover:text-[#8F6817] transition-colors">
                      {service.number}
                    </span>

                    <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7] flex items-center justify-center text-[#171717] group-hover:text-[#C7A55A] group-hover:bg-[#C7A55A]/10 transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-3">
                    <h3
                      id={`service-title-${service.id}`}
                      className="text-lg sm:text-xl font-bold text-[#171717] group-hover:text-black tracking-tight flex items-center justify-between"
                    >
                      <span>{service.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#68655D] group-hover:text-[#C7A55A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                    </h3>
                    <p className="text-xs sm:text-sm text-[#68655D] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Tags & Micro Action */}
                <div className="pt-6 mt-6 border-t border-[#E6E1D7]/70 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#FAF9F6] text-[10px] font-mono text-[#68655D] border border-[#E6E1D7]/60 group-hover:border-[#C7A55A]/40 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-1 flex items-center justify-between text-xs font-bold text-[#171717] group-hover:text-[#8F6817] transition-colors">
                    <span className="inline-flex items-center gap-1.5">
                      <span>Inquire this discipline</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#68655D] group-hover:text-[#8F6817]">
                      View Roadmap
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom Banner Row */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#F3F0E8] border border-[#E6E1D7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#E6E1D7] flex items-center justify-center text-[#C7A55A] shrink-0">
              <Layers className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#171717]">
                Custom Hybrid Visual Pipelines
              </div>
              <div className="text-xs text-[#68655D]">
                Have a bespoke project combining 3D, live video and motion graphics? We assemble tailored visual workflows.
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
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] text-[#FAF9F6] text-xs font-bold uppercase tracking-wider hover:bg-[#262626] transition-colors shrink-0 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A]"
          >
            <span>Discuss Custom Scope</span>
          </a>
        </div>
      </div>

      {/* Interactive Service Details & Roadmap Popup Modal */}
      <AnimatePresence>
        {selectedService && (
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
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-[#171717]/65 backdrop-blur-xs -z-10 cursor-pointer"
              aria-hidden="true"
            />

            {/* Modal Dialog Card - Wide 2-Column Balanced Dashboard (Fits all in one on desktop) */}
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
                    {React.createElement(selectedService.icon, { className: "w-5 h-5" })}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#68655D]">
                        {selectedService.number}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[#C7A55A]" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] font-semibold text-[#8F6817]">
                        Visual Discipline
                      </span>
                    </div>
                    <h3
                      id="service-modal-title"
                      className="text-lg sm:text-xl md:text-2xl font-extrabold text-[#171717] tracking-tight leading-snug"
                    >
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                {/* Close Modal Button (X) */}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="w-9 h-9 rounded-full bg-[#FAF9F6] border border-[#E6E1D7] flex items-center justify-center text-[#171717] hover:bg-[#171717] hover:text-[#FAF9F6] hover:border-[#171717] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] shrink-0 cursor-pointer"
                  aria-label="Close service details dialog"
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
                  {/* Left Column (5 cols on lg) - Overview, Scope, Deliverables & Turnaround */}
                  <div className="lg:col-span-5 space-y-4">
                    {/* In-depth Overview Paragraph */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#68655D] block">
                        Discipline Overview
                      </span>
                      <p className="text-xs sm:text-[13px] text-[#68655D] leading-relaxed">
                        {selectedService.overview}
                      </p>
                    </div>

                    {/* Core Capabilities List */}
                    <div className="space-y-2 pt-3 border-t border-[#E6E1D7]">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#68655D] block">
                        Key Capabilities & Scope
                      </span>
                      <div className="space-y-1.5">
                        {selectedService.capabilities.map((cap) => (
                          <div
                            key={cap}
                            className="flex items-start gap-2 text-xs text-[#171717] leading-snug"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C7A55A] shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="font-medium">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Typical Turnaround Detail */}
                    <div className="pt-3 border-t border-[#E6E1D7]">
                      <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7]/70 space-y-0.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#68655D] font-semibold">
                          <Clock className="w-3 h-3 text-[#C7A55A]" aria-hidden="true" />
                          <span>Typical Turnaround</span>
                        </div>
                        <p className="text-[11px] text-[#171717] leading-relaxed font-medium">
                          {selectedService.timeline}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (7 cols on lg) - 5-Stage Production Roadmap Pipeline */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-center justify-between pb-1.5 border-b border-[#E6E1D7]">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#68655D] flex items-center gap-1.5">
                        <GitCommit className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
                        <span>5-Stage Development Roadmap</span>
                      </span>
                      <span className="text-[9px] font-mono font-bold text-[#7B5812] bg-[#C7A55A]/15 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Production Pipeline
                      </span>
                    </div>

                    <div className="relative pl-6 space-y-2 border-l-2 border-[#E6E1D7] ml-2.5 pt-0.5">
                      {selectedService.roadmap.map((item, idx) => (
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
                  Direct director consultation • Response within 24 hours
                </div>

                <button
                  type="button"
                  onClick={() => handleInquiryFromModal(selectedService.title)}
                  aria-label={`Inquire about ${selectedService.title}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-[#171717] text-[#FAF9F6] text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-[#262626] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] focus-visible:ring-offset-2 shrink-0 cursor-pointer"
                >
                  <span>Inquire This Discipline</span>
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
