"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useSmoothScroll } from "@/lib/scroll";
import {
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  X,
  Layers,
  Box,
  Video,
  Flame,
  Palette,
  CheckCircle2,
  Cpu,
  MonitorCheck,
  Building2,
  Tag,
} from "lucide-react";

type ProjectCategory = "All" | "3D Visualisation" | "Motion Graphics" | "Video & VFX" | "Brand Systems";

interface ProjectHighlight {
  title: string;
  description: string;
}

interface ProjectData {
  id: string;
  number: string;
  title: string;
  client: string;
  year: string;
  category: "3D Visualisation" | "Motion Graphics" | "Video & VFX" | "Brand Systems";
  disciplineTag: string;
  aspectRatio: string;
  shortDescription: string;
  challenge: string;
  solution: string;
  highlights: ProjectHighlight[];
  techStack: string[];
  deliverables: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  gradient: string;
}

const projectsData: ProjectData[] = [
  {
    id: "chronos-horizon",
    number: "01",
    title: "Chronos Horizon — Luxury Horology CGI",
    client: "Capability Concept • Product CGI",
    year: "CONCEPT",
    category: "3D Visualisation",
    disciplineTag: "Product CGI • Exploded 3D Assembly",
    aspectRatio: "16:9 • 4K UHD",
    shortDescription:
      "Photorealistic exploded mechanical assembly, micro-surface ceramic bevels, and cinematic macro lighting choreographing a luxury timepiece launch.",
    challenge:
      "Capturing the optical complexity of anti-reflective sapphire crystal, brushed rose gold, and a 240-part tourbillon movement with sub-millimeter precision before physical manufacturing.",
    solution:
      "Ingested raw engineering CAD files, converted to quad-based clean geometry, authored custom micro-roughness procedural shaders, and choreographed a 60fps cinematic camera flythrough.",
    highlights: [
      {
        title: "Quad-Mesh Hard-Surface Retopology",
        description: "Reconstructed 240+ mechanical movement gears into ultra-clean quad topology with realistic bevel falloff.",
      },
      {
        title: "Physically Based Multi-Shader Authoring",
        description: "Crafted anisotropic brushed metals, anti-reflective optical glass, and luminescent dial indices.",
      },
      {
        title: "Cinematic Micro Macro Lighting",
        description: "Studio three-point lighting rig simulating real-world softbox diffusion and caustic light reflections.",
      },
      {
        title: "Multi-Pass EXR Beauty Composite",
        description: "Output 4K multi-layer diffuse, specular, normal, and depth passes for flawless post-production grading.",
      },
    ],
    techStack: ["Cinema 4D", "Octane Render", "Substance 3D", "DaVinci Resolve", "CAD Exchange"],
    deliverables: "4K Master Video Flythrough, 360° Interactive Turntable, 8x High-Res Print Stills (8000x4500).",
    icon: Box,
    accentColor: "#B49963",
    gradient: "from-[#1B1B20] via-[#303035] to-[#131318]",
  },
  {
    id: "aether-os",
    number: "02",
    title: "Aether OS — Spatial Computing Brand Launch",
    client: "Capability Concept • Motion Design",
    year: "CONCEPT",
    category: "Motion Graphics",
    disciplineTag: "Kinetic Typography • Spatial Identity",
    aspectRatio: "16:9 & 9:16 Hybrid",
    shortDescription:
      "Dynamic visual identity system featuring fluid vector motion, kinetic typographic hierarchy, and custom sonic branding for a next-gen spatial OS.",
    challenge:
      "Translating abstract spatial computing concepts—depth, multi-dimensional multitasking, and holographic interaction—into an intuitive, high-energy brand launch film.",
    solution:
      "Engineered an expressive kinetic motion language blending 2D Swiss typographic precision with 3D spatial glass cards, dynamic light refraction, and synchronized bass-heavy audio pacing.",
    highlights: [
      {
        title: "Kinetic Typographic Identity System",
        description: "Custom variable font animations reacting dynamically to UI state changes and cursor velocity.",
      },
      {
        title: "Refractive Glass & Holographic Shaders",
        description: "Real-time glass diffusion shaders simulating optical dispersion and chromatic aberration.",
      },
      {
        title: "Bespoke Foley & Sound Design Integration",
        description: "Layered spatial whooshes, haptic clicks, and sub-bass impacts synced to every frame transition.",
      },
      {
        title: "Cross-Platform Export Matrix",
        description: "Delivered broadcast ProRes 4444 master, vertical 9:16 social cutdowns, and lightweight Lottie JSON for web.",
      },
    ],
    techStack: ["After Effects", "Cinema 4D", "Figma", "Lottie / Bodymovin", "Ableton Live"],
    deliverables: "90s Broadcast Launch Film, 15s Teaser Cutdowns, Interactive Web Lottie Suite, Brand Motion Guidelines.",
    icon: Sparkles,
    accentColor: "#B49963",
    gradient: "from-[#181B22] via-[#242934] to-[#131318]",
  },
  {
    id: "kassapa-monolith",
    number: "03",
    title: "Kassapa Monolith — Desert Architectural Pavilion",
    client: "Capability Concept • Architecture",
    year: "CONCEPT",
    category: "3D Visualisation",
    disciplineTag: "Architectural Depth • Spatial Environment",
    aspectRatio: "2.39:1 Anamorphic",
    shortDescription:
      "Atmospheric photorealistic visualization of a monolithic concrete pavilion, capturing golden hour daylight scattering and natural rock integration.",
    challenge:
      "Communicating the monumental scale of cast-in-place board-marked concrete amidst a harsh desert topography while preserving nuanced interior daylight warmth.",
    solution:
      "Built a photogrammetry-assisted desert terrain, implemented physical sky atmospheric scattering, and executed multi-angle interior/exterior ray-traced spatial frames.",
    highlights: [
      {
        title: "Photogrammetry Desert Terrain Sculpting",
        description: "High-resolution rock scans blended with procedural sandstone displacement and natural desert flora.",
      },
      {
        title: "Board-Marked Concrete Displacement",
        description: "8K custom PBR textures accurately capturing timber formwork grain, honeycombing, and concrete tie holes.",
      },
      {
        title: "Volumetric Atmospheric Daylight",
        description: "Sunlight scattering through architectural skylights creating tangible dust motes and soft shadow gradients.",
      },
      {
        title: "Architectural Perspective Correction",
        description: "Strict two-point architectural camera calibration preserving vertical structural alignment.",
      },
    ],
    techStack: ["Blender 3D", "Cycles Ray-Tracing", "Photogrammetry", "Lightroom", "Photoshop"],
    deliverables: "6x 8K Master Architectural Visuals, 360° Interior VR Panorama, Architectural Material Specification Board.",
    icon: Box,
    accentColor: "#B49963",
    gradient: "from-[#221E19] via-[#302A22] to-[#131318]",
  },
  {
    id: "neon-protocol",
    number: "04",
    title: "Neon Protocol — Cybernetic Live-Plate VFX",
    client: "Capability Concept • Live-Plate VFX",
    year: "CONCEPT",
    category: "Video & VFX",
    disciplineTag: "3D Camera Solving • Multi-Layer Node VFX",
    aspectRatio: "2.39:1 Cinematic Scope",
    shortDescription:
      "Complex live-action plate integration featuring 3D camera matchmoving, volumetric rain simulations, digital set extension, and DaVinci color grading.",
    challenge:
      "Seamlessly integrating futuristic cybernetic architecture and holographic signage into handheld rainy night live-action street footage with high motion blur.",
    solution:
      "Solved accurate 3D camera motion, created digital lidar geometry of the practical set, rotoscoped foreground talent, and composited multi-layer illumination reacting to wet asphalt.",
    highlights: [
      {
        title: "Sub-Pixel 3D Matchmoving",
        description: "Camera solving with lens distortion profile calibration accommodating rapid handheld panning.",
      },
      {
        title: "Wet Surface Light Bounce Integration",
        description: "Holographic specular reflections dynamically mapped across wet asphalt puddles and vehicle windshields.",
      },
      {
        title: "Procedural Particle & Rain Dynamics",
        description: "Simulated localized rain drops colliding with CGI geometry and illuminated by neon street sources.",
      },
      {
        title: "Film Grain & Optical Aberration Sync",
        description: "Extracted native camera sensor grain and chromatic fringing to seamlessly marry CGI elements to live plates.",
      },
    ],
    techStack: ["Nuke", "Houdini FX", "Syntheyes 3D", "DaVinci Resolve Studio", "Mocha Pro"],
    deliverables: "Uncompressed 12-bit 4K EXR Master Plates, Cinematic Teaser Sequence, Breakdown VFX Reel.",
    icon: Flame,
    accentColor: "#B49963",
    gradient: "from-[#171E24] via-[#202B34] to-[#131318]",
  },
  {
    id: "veloce-hypercar",
    number: "05",
    title: "Veloce Hypercar — Aerodynamic Launch Commercial",
    client: "Capability Concept • Commercial Edit",
    year: "CONCEPT",
    category: "Video & VFX",
    disciplineTag: "Commercial Editorial • Speed Pacing & SFX",
    aspectRatio: "16:9 Broadcast Master",
    shortDescription:
      "High-velocity automotive commercial edit engineered with seamless match-cuts, bespoke mechanical sound design, and razor-sharp narrative rhythm.",
    challenge:
      "Pacing 180 gigabytes of mixed track footage, studio lighting passes, and wind-tunnel CGI into a thrilling 60-second broadcast commercial that builds unstoppable momentum.",
    solution:
      "Orchestrated invisible match cuts, sound-designed custom engine turbo whines and downshifts, and authored a high-contrast DaVinci Resolve color grade with rich carbon fiber blacks.",
    highlights: [
      {
        title: "Rhythm-Driven Editorial Construction",
        description: "Cut strictly to custom-tempo musical cadence, building from intimate carbon details to blistering track sweeps.",
      },
      {
        title: "Multi-Track Foley & Engine Mastering",
        description: "Layered twin-turbo V8 engine recordings with tactile paddle shifter clicks and aerodynamic wind-rush FX.",
      },
      {
        title: "Bespoke Automotive HDR Color Grade",
        description: "Isolated pearlescent paint tones and carbon weaves while protecting natural skin tones and sky luminance.",
      },
      {
        title: "Adaptive Multi-Platform Delivery",
        description: "Exported 60s broadcast master, 30s digital spots, and 15s vertical 9:16 cuts optimized for mobile feeds.",
      },
    ],
    techStack: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Pro Tools", "CGI Motion Plates"],
    deliverables: "60s Broadcast Master (Apple ProRes 422 HQ), 30s TVC, 15s Vertical Reels, Uncompressed Audio Stems.",
    icon: Video,
    accentColor: "#B49963",
    gradient: "from-[#211D1A] via-[#2D2621] to-[#131318]",
  },
  {
    id: "origin-botanica",
    number: "06",
    title: "Origin Botanica — Minimalist Luxury Brand System",
    client: "Capability Concept • Packaging & KV",
    year: "CONCEPT",
    category: "Brand Systems",
    disciplineTag: "Key Visual Architecture • Packaging Design",
    aspectRatio: "Square & Vertical Editorial",
    shortDescription:
      "Sophisticated packaging architecture, editorial typographic layouts, and digital campaign key visuals built on intentional whitespace and tactile minimalism.",
    challenge:
      "Crafting an understated yet unmistakably luxurious brand system for a scientific wellness line that stands apart from noisy supplement packaging.",
    solution:
      "Established a disciplined grid system paired with bespoke serif typography, tactile blind debossing guidelines, and warm organic color palettes inspired by apothecary tradition.",
    highlights: [
      {
        title: "Architectural Packaging Hierarchy",
        description: "Rigorous typographic grid balancing clinical regulatory information with calm, prestigious brand presence.",
      },
      {
        title: "Tactile Print Production Specifications",
        description: "Pre-press CMYK separation with custom blind deboss dies, metallic foil stamp marks, and FSC paper stock curation.",
      },
      {
        title: "Campaign Key Visual (KV) Matrix",
        description: "Conceived master still compositions showcasing product glass bottles cast in architectural shadow and natural daylight.",
      },
      {
        title: "Full-Spectrum Digital Marketing Collateral",
        description: "Complete asset kit spanning billboard advertising, editorial press ads, and social media aesthetic systems.",
      },
    ],
    techStack: ["Illustrator", "Photoshop", "InDesign", "Blender (Mockups)", "Figma"],
    deliverables: "Vector Print Production Files (CMYK + Spot Die Lines), Master Key Visuals (300DPI), Comprehensive Brand Guide.",
    icon: Palette,
    accentColor: "#B49963",
    gradient: "from-[#1D1D1A] via-[#2A2A24] to-[#131318]",
  },
];

const categories: ProjectCategory[] = [
  "All",
  "3D Visualisation",
  "Motion Graphics",
  "Video & VFX",
  "Brand Systems",
];

export function Showcase() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo, lenis } = useSmoothScroll();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Filter projects by category
  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Manage body scroll, Lenis pause, and focus when modal is open
  useEffect(() => {
    if (selectedProject) {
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
  }, [selectedProject, lenis]);

  // Handle escape key and focus trap for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProject) return;

      if (e.key === "Escape") {
        setSelectedProject(null);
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
  }, [selectedProject]);

  const handleCommissionClick = (projectTitle: string) => {
    setSelectedProject(null);

    // Preselect in contact form
    window.dispatchEvent(new CustomEvent("select-service", { detail: projectTitle }));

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
      id="showcase"
      aria-label="MotionMyth Studios Project Showcase"
      className="relative py-16 sm:py-24 md:py-32 bg-mm-elevated text-mm-ink overflow-hidden border-y border-mm-border"
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-mm-border">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" />
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-mm-gold-ink">
                Visual Pipeline • Studio Concepts
              </span>
            </div>

            <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] text-mm-ink break-words">
              Crafted frames. Tangible impact.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-mm-muted max-w-md leading-relaxed">
            Illustrative production concepts demonstrating our technical pipelines across 3D visualisation, motion design, editorial, and VFX. Click any concept to inspect the studio workflow breakdown.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright ${
                  isActive
                    ? "bg-mm-cta-bg text-mm-cta-ink shadow-xs"
                    : "bg-mm-card-nested text-mm-muted border border-mm-border hover:border-mm-gold hover:text-mm-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid: 3 columns on lg, 2 on md, 1 on mobile */}
        <div
          key={activeCategory}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.id}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 34,
                  scale: shouldReduceMotion ? 1 : 0.97,
                }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.08 }}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.65,
                  delay: shouldReduceMotion ? 0 : (index % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -6, transition: { duration: 0.22, delay: 0, ease: "easeOut" } }
                }
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-haspopup="dialog"
                className="group relative rounded-2xl bg-mm-card-nested border border-mm-border hover:border-mm-gold shadow-xs hover:shadow-card transition-[border-color,box-shadow] duration-300 flex flex-col justify-between overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
              >
                {/* Visual Architectural Canvas Banner */}
                <div
                  className={`relative h-48 sm:h-52 w-full bg-gradient-to-br ${project.gradient} p-5 flex flex-col justify-between overflow-hidden border-b border-mm-border`}
                >
                  {/* Subtle Grid Canvas Pattern */}
                  <div
                    className="absolute inset-0 opacity-15 bg-[radial-gradient(#EFE9D5_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Top Canvas Coordinates & Aspect Ratio Badge */}
                  <div className="relative z-10 flex items-center justify-between text-[10px] font-mono font-medium text-[#EFE9D5]/85">
                    <span className="flex items-center gap-1.5 bg-[#131318]/75 backdrop-blur-xs px-2 py-0.5 rounded border border-[#47464C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B49963]" />
                      <span>{project.aspectRatio}</span>
                    </span>
                    <span className="text-[#E0C389] font-bold font-mono tracking-wider">
                      {project.year}
                    </span>
                  </div>

                  {/* Center Artistic Emblem Watermark */}
                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-12 group-hover:opacity-22 group-hover:scale-105 transition-all duration-500 pointer-events-none"
                    aria-hidden="true"
                  >
                    <Icon className="w-28 h-28 text-[#EFE9D5]" />
                  </div>

                  {/* Bottom Canvas Client Label */}
                  <div className="relative z-10 flex items-end justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#E0C389] uppercase tracking-wider block font-semibold">
                        {project.client}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#EFE9D5]">
                        {project.disciplineTag}
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-[#131318]/60 backdrop-blur-xs border border-[#47464C] flex items-center justify-center text-[#EFE9D5] group-hover:bg-[#B49963] group-hover:text-[#131318] group-hover:border-[#B49963] transition-all">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-mm-taupe">
                      <span>CONCEPT // {project.number}</span>
                      <span className="text-mm-gold-ink font-semibold">{project.category}</span>
                    </div>

                    <h3
                      id={`showcase-title-${project.id}`}
                      className="text-lg sm:text-xl font-bold text-mm-ink group-hover:text-mm-gold-ink tracking-tight leading-snug transition-colors"
                    >
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-mm-muted leading-relaxed line-clamp-2">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Tech Stack Pills & View Action */}
                  <div className="pt-4 border-t border-mm-border/80 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded bg-mm-pill/80 text-[10px] font-mono text-mm-muted border border-mm-border"
                        >
                          {tool}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="px-2 py-0.5 rounded bg-mm-pill/80 text-[10px] font-mono text-mm-gold-ink border border-mm-border font-semibold">
                          +{project.techStack.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-mm-ink group-hover:text-mm-gold-ink transition-colors pt-1">
                      <span>Inspect case study</span>
                      <ArrowRight className="w-3.5 h-3.5 text-mm-gold group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Collaboration Callout */}
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 28,
            scale: shouldReduceMotion ? 1 : 0.98,
          }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 sm:p-8 rounded-2xl bg-mm-card-nested border border-mm-border flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-mm-pill border border-mm-border flex items-center justify-center text-mm-gold shrink-0 shadow-xs">
              <Layers className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-bold text-mm-ink">
                Ready to elevate your visual presence?
              </div>
              <div className="text-xs text-mm-muted">
                Whether you need high-fidelity 3D, commercial motion graphics, or turnkey visual campaigns.
              </div>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider hover:bg-mm-cta-hover transition-colors shrink-0 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
          >
            <span>Commission A Project</span>
            <ArrowRight className="w-3.5 h-3.5 text-mm-cta-arrow" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Interactive Project Case Study Popup Modal */}
      <AnimatePresence>
        {selectedProject && (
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
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-[var(--mm-backdrop)] backdrop-blur-sm -z-10 cursor-pointer"
              aria-hidden="true"
            />

            {/* Modal Dialog Card - Wide 2-Column Balanced Dashboard (Fits all in one on desktop) */}
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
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
                    {React.createElement(selectedProject.icon, { className: "w-5 h-5" })}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-mm-taupe">
                        CONCEPT // {selectedProject.number}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-mm-gold" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] font-semibold text-mm-gold-ink">
                        {selectedProject.category} • {selectedProject.year}
                      </span>
                    </div>
                    <h3
                      id="project-modal-title"
                      className="text-lg sm:text-xl md:text-2xl font-extrabold text-mm-ink tracking-tight leading-snug"
                    >
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Close Modal Button (X) */}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="w-9 h-9 rounded-full bg-mm-pill border border-mm-border flex items-center justify-center text-mm-ink hover:bg-mm-cta-bg hover:text-mm-cta-ink hover:border-mm-gold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright shrink-0 cursor-pointer"
                  aria-label="Close studio concept dialog"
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
                  {/* Left Column (5 cols on lg) - Challenge, Solution, Specs, Tech Stack */}
                  <div className="lg:col-span-5 space-y-4">
                    {/* Client & Discipline Metadata */}
                    <div className="grid grid-cols-2 gap-2 pb-3 border-b border-mm-border">
                      <div className="p-2.5 rounded-xl bg-mm-pill/75 border border-mm-border">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold">
                          <Building2 className="w-3 h-3 text-mm-gold" aria-hidden="true" />
                          <span>Concept Scope</span>
                        </div>
                        <p className="text-xs font-bold text-mm-ink mt-0.5 truncate">
                          {selectedProject.client}
                        </p>
                      </div>

                      <div className="p-2.5 rounded-xl bg-mm-pill/75 border border-mm-border">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold">
                          <Tag className="w-3 h-3 text-mm-gold" aria-hidden="true" />
                          <span>Format</span>
                        </div>
                        <p className="text-xs font-bold text-mm-ink mt-0.5 truncate">
                          {selectedProject.aspectRatio}
                        </p>
                      </div>
                    </div>

                    {/* The Creative Challenge */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe block">
                        The Creative Challenge
                      </span>
                      <p className="text-xs text-mm-muted leading-relaxed">
                        {selectedProject.challenge}
                      </p>
                    </div>

                    {/* The Visual Solution */}
                    <div className="space-y-1 pt-2 border-t border-mm-border">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe block">
                        The Visual Solution
                      </span>
                      <p className="text-xs text-mm-ink leading-relaxed font-medium">
                        {selectedProject.solution}
                      </p>
                    </div>

                    {/* Production Tech Stack */}
                    <div className="space-y-2 pt-3 border-t border-mm-border">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-taupe font-semibold">
                        <Cpu className="w-3 h-3 text-mm-gold" aria-hidden="true" />
                        <span>Production Pipeline & Software</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.techStack.map((tool) => (
                          <span
                            key={tool}
                            className="px-2.5 py-1 rounded-md bg-mm-pill text-[10px] font-mono text-mm-ink border border-mm-border font-medium"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Deliverables Output */}
                    <div className="p-3 rounded-xl bg-mm-pill/75 border border-mm-border space-y-0.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold">
                        <MonitorCheck className="w-3 h-3 text-mm-gold" aria-hidden="true" />
                        <span>Target Delivery Spec</span>
                      </div>
                      <p className="text-[11px] text-mm-ink leading-relaxed font-medium">
                        {selectedProject.deliverables}
                      </p>
                    </div>
                  </div>

                  {/* Right Column (7 cols on lg) - 4 Technical Execution Highlights */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-center justify-between pb-1.5 border-b border-mm-border">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                        <span>Pipeline Focus & Execution</span>
                      </span>
                      <span className="text-[9px] font-mono font-bold text-mm-gold-ink bg-mm-gold/20 border border-mm-gold/40 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Technical Blueprint
                      </span>
                    </div>

                    <div className="relative pl-6 space-y-2.5 border-l-2 border-mm-border ml-2.5 pt-0.5">
                      {selectedProject.highlights.map((item, idx) => (
                        <div key={item.title} className="relative group">
                          {/* Numbered Milestone Node */}
                          <div className="absolute -left-[31px] top-1 w-5 h-5 rounded-full bg-mm-canvas border-2 border-mm-gold flex items-center justify-center text-[9px] font-mono font-bold text-mm-ink shadow-2xs">
                            {idx + 1}
                          </div>

                          {/* Highlight Card */}
                          <div className="p-3 rounded-xl bg-mm-pill/75 border border-mm-border space-y-0.5 hover:border-mm-gold/75 transition-colors">
                            <span className="text-xs sm:text-[13px] font-bold text-mm-ink leading-tight block">
                              {item.title}
                            </span>
                            <p className="text-[11px] sm:text-xs text-mm-muted leading-relaxed">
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
              <div className="px-5 py-3.5 sm:px-7 sm:py-4 bg-mm-input border-t border-mm-border flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <div className="text-[11px] sm:text-xs text-mm-taupe">
                  Direct director consultation • Response within 24 hours
                </div>

                <button
                  type="button"
                  onClick={() => handleCommissionClick(selectedProject.title)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-mm-cta-hover transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-mm-canvas shrink-0 cursor-pointer"
                >
                  <span>Commission A Similar Project</span>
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
