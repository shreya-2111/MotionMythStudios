"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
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
  inquiryValue?: string;
  description: string;
  overview: string;
  roadmap: RoadmapStep[];
  icon: React.ComponentType<{ className?: string }>;
  tags: string[];
  capabilities: string[];
  tools: string[];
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
      "We turn ideas, designs, and concepts into realistic 3D visuals. From buildings and interiors to products and creative concepts, we create detailed visuals that help people see and understand ideas before they become real.",
    roadmap: [
      {
        step: "Step 01",
        title: "Understanding the Project",
        description:
          "We discuss your ideas, requirements, references, and project goals.",
      },
      {
        step: "Step 02",
        title: "3D Modelling",
        description:
          "We create the basic 3D structure based on your designs and references.",
      },
      {
        step: "Step 03",
        title: "Materials & Textures",
        description:
          "We add colours, materials, textures, and realistic details.",
      },
      {
        step: "Step 04",
        title: "Lighting & Camera Setup",
        description:
          "We set up lighting, camera angles, and the overall scene.",
      },
      {
        step: "Step 05",
        title: "Final Rendering & Delivery",
        description:
          "We create the final high-quality visuals and deliver the completed work.",
      },
    ],
    icon: Box,
    tags: ["Spatial Environments", "Product CGI", "Architectural Depth", "Photoreal Lighting"],
    capabilities: [
      "Realistic 3D Product Visuals",
      "Architectural & Interior Visualisation",
      "3D Modelling & Texturing",
      "Lighting, Materials & Detailing",
      "3D Animations & Camera Walkthroughs",
    ],
    tools: ["Blender", "Unreal Engine", "Twinmotion"],
    timeline: "Typically 1–3 weeks, depending on project size and requirements.",
  },
  {
    number: "02",
    id: "motion-graphics",
    title: "Motion Graphics",
    description:
      "Bring ideas to life through engaging animation, typography, transitions and dynamic visual storytelling.",
    overview:
      "We bring ideas to life through movement, creativity, and visual storytelling. From animated brand visuals to engaging promotional videos, we create motion that captures attention, communicates ideas, and makes every story more memorable.",
    roadmap: [
      {
        step: "Step 01",
        title: "Concept & Planning",
        description:
          "Understanding your ideas, goals, references, and creative direction.",
      },
      {
        step: "Step 02",
        title: "Storyboard & Design",
        description:
          "Planning scenes, visual elements, colours, and animation styles.",
      },
      {
        step: "Step 03",
        title: "Animation & Motion",
        description:
          "Bringing designs to life with smooth animations and creative transitions.",
      },
      {
        step: "Step 04",
        title: "Sound & Final Touches",
        description:
          "Adding music, sound effects, and final visual improvements.",
      },
      {
        step: "Step 05",
        title: "Final Edit & Delivery",
        description:
          "Reviewing the animation and delivering the final video in the required format.",
      },
    ],
    icon: Sparkles,
    tags: ["Kinetic Typography", "Visual Idents", "2D/3D Animation", "Title Sequences"],
    capabilities: [
      "Animated Typography & Text Effects",
      "Logo Animation & Brand Visuals",
      "Promotional & Explainer Videos",
      "2D & 3D Motion Animation",
      "Intro, Outro & Title Animations",
    ],
    tools: ["Adobe After Effects", "Adobe Premiere Pro"],
    timeline: "Typically 1–2 weeks, depending on project size and requirements.",
  },
  {
    number: "03",
    id: "video-editing",
    title: "Video Editing",
    description:
      "Turn raw footage into polished stories through professional editing, pacing, transitions, sound and visual treatment.",
    overview:
      "We turn raw footage into engaging videos that tell a story. From brand films and promotional videos to social media content, we focus on smooth editing, creative transitions, clear visuals, and the right music to make every video stand out.",
    roadmap: [
      {
        step: "Step 01",
        title: "Footage Review",
        description:
          "We review your footage, understand your goals, and select the best clips.",
      },
      {
        step: "Step 02",
        title: "Story & Rough Cut",
        description:
          "We arrange the clips in the right order to create a clear and engaging story.",
      },
      {
        step: "Step 03",
        title: "Editing & Transitions",
        description:
          "We add smooth cuts, creative transitions, text, and visual effects.",
      },
      {
        step: "Step 04",
        title: "Sound & Colour",
        description:
          "We improve video colours, adjust audio, and add suitable music and sound effects.",
      },
      {
        step: "Step 05",
        title: "Final Edit & Delivery",
        description:
          "We review the final video, make the required changes, and deliver it in your preferred format.",
      },
    ],
    icon: Video,
    tags: ["Commercial Pacing", "Sound Design", "Color Grading", "Narrative Rhythm"],
    capabilities: [
      "Professional Video Editing & Storytelling",
      "Reels, Shorts & Social Media Videos",
      "Promotional & Brand Videos",
      "Smooth Transitions & Visual Effects",
      "Sound Design & Colour Correction",
    ],
    tools: ["Adobe After Effects", "Adobe Premiere Pro"],
    timeline: "Typically 3–7 business days, depending on video length and project requirements.",
  },
  {
    number: "04",
    id: "vfx",
    title: "Visual Effects (VFX)",
    inquiryValue: "VFX",
    description:
      "Create visual experiences beyond reality through compositing, effects and cinematic visual enhancements.",
    overview:
      "We add creative effects to videos and bring imagination into reality. From removing unwanted objects to adding digital elements, smoke, fire, and other visual effects, we make every scene look more realistic, engaging, and visually impressive.",
    roadmap: [
      {
        step: "Step 01",
        title: "Footage Review",
        description:
          "We review your footage and understand the effects needed for each scene.",
      },
      {
        step: "Step 02",
        title: "Scene Preparation",
        description:
          "We prepare the footage, remove unwanted elements, and set up the scenes.",
      },
      {
        step: "Step 03",
        title: "Visual Effects Creation",
        description:
          "We add digital elements, backgrounds, and creative effects to the footage.",
      },
      {
        step: "Step 04",
        title: "Effects & Scene Matching",
        description:
          "We adjust lighting, colours, shadows, and details to make everything look natural.",
      },
      {
        step: "Step 05",
        title: "Final Composition & Delivery",
        description:
          "We combine all elements, review the final result, and deliver the completed video.",
      },
    ],
    icon: Flame,
    tags: ["Visual Compositing", "CGI Integration", "Digital Cleanup", "Cinematic Effects"],
    capabilities: [
      "Green Screen Editing & Background Removal",
      "Object Removal & Scene Cleanup",
      "3D Elements & Visual Integration",
      "Smoke, Fire & Special Effects",
      "Digital Effects & Scene Enhancement",
    ],
    tools: ["Adobe After Effects", "Adobe Premiere Pro"],
    timeline: "Typically 1–4 weeks, depending on project size and complexity.",
  },
  {
    number: "05",
    id: "social-media-content",
    title: "Social Media Content",
    description:
      "Create engaging visual content designed for modern social platforms and digital audiences.",
    overview:
      "We create content that helps brands connect with people and stand out online. From Instagram reels and YouTube videos to creative posts and promotional content, we focus on fresh ideas, engaging visuals, and clear storytelling that keeps audiences interested.",
    roadmap: [
      {
        step: "Step 01",
        title: "Idea & Planning",
        description:
          "We understand your brand, audience, and goals before planning the content.",
      },
      {
        step: "Step 02",
        title: "Content Creation",
        description:
          "We prepare the concept, visuals, script, and creative direction.",
      },
      {
        step: "Step 03",
        title: "Editing & Design",
        description:
          "We edit videos, create graphics, and add engaging visual elements.",
      },
      {
        step: "Step 04",
        title: "Sound & Final Touches",
        description:
          "We add suitable music, text, effects, and final design improvements.",
      },
      {
        step: "Step 05",
        title: "Final Review & Delivery",
        description:
          "We review the content and deliver ready-to-post files in the required formats.",
      },
    ],
    icon: Share2,
    tags: ["Short-form Reels", "Platform Optimization", "Viral Hooks", "Audience Retention"],
    capabilities: [
      "Instagram Reels & YouTube Shorts",
      "Creative Posts & Social Media Designs",
      "Brand Promotions & Campaign Videos",
      "Animated Text & Engaging Visuals",
      "Social Media Covers & Thumbnails",
    ],
    tools: ["Adobe Photoshop", "Adobe After Effects", "Adobe Premiere Pro"],
    timeline: "Typically 2–4 business days, depending on content type and project requirements.",
  },
  {
    number: "06",
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Create thoughtful visual communication through digital graphics, promotional creatives and brand-focused design.",
    overview:
      "We create designs that make brands look unique and memorable. From logos and brand materials to social media graphics and promotional designs, we focus on clean layouts, creative ideas, and the right use of colours to make every design stand out.",
    roadmap: [
      {
        step: "Step 01",
        title: "Understanding & Research",
        description:
          "We understand your brand, ideas, audience, and design requirements.",
      },
      {
        step: "Step 02",
        title: "Concept & Planning",
        description:
          "We explore creative ideas, colours, fonts, and layout options.",
      },
      {
        step: "Step 03",
        title: "Design & Creation",
        description:
          "We turn the selected idea into clean and attractive designs.",
      },
      {
        step: "Step 04",
        title: "Review & Improvements",
        description:
          "We review the designs and make changes based on your feedback.",
      },
      {
        step: "Step 05",
        title: "Final Design & Delivery",
        description:
          "We prepare the final files and deliver them in the required formats.",
      },
    ],
    icon: Palette,
    tags: ["Key Visuals", "Brand Systems", "Promotional Graphics", "Digital Assets"],
    capabilities: [
      "Logo Design & Brand Identity",
      "Posters, Flyers & Brochure Design",
      "Social Media Posts & Ad Creatives",
      "Business Cards & Marketing Materials",
      "Custom Illustrations & Digital Graphics",
    ],
    tools: ["Adobe Photoshop", "Canva", "Figma"],
    timeline: "Typically 3–7 business days, depending on project size and requirements.",
  },
];

function ServiceVisualMotif({
  serviceId,
  Icon,
  reducedMotion,
}: {
  serviceId: string;
  Icon: React.ComponentType<{ className?: string }>;
  reducedMotion: boolean;
}) {
  switch (serviceId) {
    case "3d-visualisation":
      return (
        <div className="relative flex items-center justify-center w-24 h-20">
          <motion.div
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute w-16 h-16 rounded-full border border-dashed border-mm-gold/65"
          />
          <motion.div
            animate={reducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute w-12 h-12 rounded-xl border border-mm-gold-bright/40 rotate-45"
          />
          <div className="relative z-10 w-9 h-9 rounded-xl bg-mm-surface border border-mm-border group-hover:border-mm-gold shadow-xs flex items-center justify-center text-mm-ink group-hover:text-mm-gold-ink transition-colors duration-300">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>
      );

    case "motion-graphics": {
      const bars = [
        { height: 18, delay: 0 },
        { height: 30, delay: 0.12 },
        { height: 22, delay: 0.24 },
        { height: 34, delay: 0.36 },
        { height: 16, delay: 0.48 },
      ];
      return (
        <div className="relative flex items-center gap-3 px-4 py-2 rounded-xl bg-mm-surface/95 border border-mm-border group-hover:border-mm-gold/70 shadow-2xs transition-colors">
          <div className="flex items-end gap-1.5 h-9">
            {bars.map((bar, idx) => (
              <motion.span
                key={idx}
                animate={
                  reducedMotion
                    ? undefined
                    : { scaleY: [0.45, 1, 0.55, 0.9, 0.45] }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: bar.delay,
                  ease: "easeInOut",
                }}
                style={{ height: `${bar.height}px`, transformOrigin: "bottom" }}
                className="w-1.5 rounded-full bg-gradient-to-t from-mm-gold to-mm-gold-bright will-change-transform"
              />
            ))}
          </div>
          <motion.div
            animate={reducedMotion ? undefined : { rotate: [0, 90, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-2.5 h-2.5 bg-mm-gold-bright rotate-45 rounded-[2px] border border-mm-gold-deep"
          />
        </div>
      );
    }

    case "video-editing":
      return (
        <div className="relative w-40 h-14 rounded-xl bg-mm-surface/95 border border-mm-border group-hover:border-mm-gold/70 p-2 flex flex-col justify-between overflow-hidden shadow-2xs transition-colors">
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-10 rounded-sm bg-mm-pill" />
            <span className="h-2.5 w-16 rounded-sm bg-mm-gold/55" />
            <span className="h-2.5 flex-1 rounded-sm bg-mm-pill" />
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-14 rounded-sm bg-mm-gold/35" />
            <span className="h-2.5 flex-1 rounded-sm bg-mm-pill" />
          </div>
          <motion.div
            animate={reducedMotion ? undefined : { x: [8, 136, 8] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1 bottom-1 left-0 w-[2px] bg-mm-gold-bright rounded-full will-change-transform"
          >
            <span className="absolute -top-0.5 -left-[3px] w-2 h-2 rounded-full bg-mm-ink border border-mm-gold" />
          </motion.div>
        </div>
      );

    case "vfx":
      return (
        <div className="relative flex items-center justify-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-mm-surface border border-mm-border flex items-center justify-center text-[8px] font-mono font-bold text-mm-muted">
            RAW
          </div>
          <span className="w-4 h-[1px] bg-mm-gold/70" />
          <div className="relative flex items-center justify-center">
            <motion.span
              animate={
                reducedMotion
                  ? undefined
                  : { scale: [1, 1.5, 1], opacity: [0.65, 0, 0.65] }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
              className="absolute w-9 h-9 rounded-full border border-mm-gold-bright"
            />
            <div className="relative z-10 w-9 h-9 rounded-xl bg-mm-gold border border-mm-gold-bright flex items-center justify-center text-[#131318] shadow-xs">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>
          <span className="w-4 h-[1px] bg-mm-gold/70" />
          <div className="w-7 h-7 rounded-lg bg-mm-surface border border-mm-border flex items-center justify-center text-[8px] font-mono font-bold text-mm-gold-ink">
            VFX
          </div>
        </div>
      );

    case "social-media-content":
      return (
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { scale: [1, 1.18, 1], opacity: [0.55, 0.12, 0.55] }
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-14 h-16 rounded-xl border border-mm-gold/60"
          />
          <div className="relative w-11 h-16 rounded-xl bg-mm-surface border border-mm-border group-hover:border-mm-gold shadow-xs p-1.5 flex flex-col justify-between transition-colors">
            <div className="flex items-center justify-between">
              <span className="w-2 h-0.5 rounded-full bg-mm-border" />
              <span className="w-1.5 h-1.5 rounded-full bg-mm-gold-bright" />
            </div>
            <div className="mx-auto text-mm-ink group-hover:text-mm-gold-ink transition-colors">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="w-full h-1 rounded-full bg-mm-pill overflow-hidden">
              <motion.div
                animate={reducedMotion ? undefined : { scaleX: [0.2, 1, 0.2] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-mm-gold rounded-full"
              />
            </div>
          </div>
        </div>
      );

    case "graphic-design":
    default:
      return (
        <div className="relative flex items-center justify-center">
          <motion.div
            animate={reducedMotion ? undefined : { rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-20 h-14 rounded-lg border border-dashed border-mm-gold/75 bg-mm-surface/90 flex items-center justify-center"
          >
            <span className="absolute -top-1 -left-1 w-2 h-2 bg-mm-canvas border border-mm-gold-bright rounded-[2px]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-mm-canvas border border-mm-gold-bright rounded-[2px]" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-mm-canvas border border-mm-gold-bright rounded-[2px]" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-mm-canvas border border-mm-gold-bright rounded-[2px]" />
            <div className="w-8 h-8 rounded-lg bg-mm-pill border border-mm-border flex items-center justify-center text-mm-ink group-hover:text-mm-gold-ink transition-colors">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      );
  }
}

export function Services() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo, lenis } = useSmoothScroll();
  const [selectedService, setSelectedService] = useState<ServiceData | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleCardPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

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

  return (
    <section
      id="services"
      aria-label="MotionMyth Studios Visual Disciplines"
      className="relative py-16 sm:py-24 md:py-32 bg-mm-canvas text-mm-ink overflow-hidden"
    >
      {/* Subtle Ambient Gold Background Accent */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-[540px] h-[220px] rounded-full bg-mm-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-mm-border"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" />
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-mm-gold-ink">
                Disciplines & Capabilities
              </span>
            </div>

            <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] text-mm-ink break-words">
              Comprehensive visual craftsmanship.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-mm-muted max-w-md leading-relaxed">
            From single high-impact hero renders to full-spectrum cinematic motion campaigns. Click any service card below to explore its development roadmap, workflow pipeline, and capabilities.
          </p>
        </motion.div>

        {/* Services Grid (3 cols on lg, 2 on md, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.id}
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 34,
                  scale: shouldReduceMotion ? 1 : 0.97,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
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
                onMouseMove={handleCardPointerMove}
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
                className="group relative rounded-2xl bg-mm-surface border border-mm-border hover:border-mm-gold shadow-xs hover:shadow-elevated transition-[border-color,box-shadow] duration-300 flex flex-col justify-between overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
              >
                {/* Animated Top Gold Hairline Sweep */}
                <div
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-mm-gold/30 via-mm-gold-bright to-mm-gold/30 origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-20"
                  aria-hidden="true"
                />

                {/* Cursor-Tracking Warm Gold Spotlight */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                  style={{
                    background:
                      "radial-gradient(360px circle at var(--mx, 50%) var(--my, 18%), var(--mm-spotlight), transparent 65%)",
                  }}
                  aria-hidden="true"
                />

                {/* Top Animated Discipline Stage */}
                <div className="relative h-32 bg-mm-input/80 border-b border-mm-border px-5 py-3.5 flex flex-col justify-between overflow-hidden">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-35 bg-[radial-gradient(var(--mm-border)_1px,transparent_1px)] [background-size:14px_14px]"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-mm-taupe group-hover:text-mm-gold-ink transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" aria-hidden="true" />
                      <span>{service.number}</span>
                    </span>

                    <span className="px-2 py-0.5 rounded-full bg-mm-pill border border-mm-border text-[10px] font-mono font-semibold text-mm-muted group-hover:border-mm-gold/70 group-hover:text-mm-ink transition-colors">
                      {service.tools.length} Tools
                    </span>
                  </div>

                  <div className="relative z-10 flex items-center justify-center my-auto" aria-hidden="true">
                    <ServiceVisualMotif
                      serviceId={service.id}
                      Icon={Icon}
                      reducedMotion={Boolean(shouldReduceMotion)}
                    />
                  </div>
                </div>

                {/* Card Copy & Interactive Footer */}
                <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h3
                      id={`service-title-${service.id}`}
                      className="text-lg sm:text-xl font-bold text-mm-ink group-hover:text-mm-gold-ink tracking-tight flex items-center justify-between gap-2 transition-colors"
                    >
                      <span>{service.title}</span>
                      <ArrowUpRight
                        className="w-4 h-4 text-mm-taupe group-hover:text-mm-gold-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="text-xs sm:text-sm text-mm-muted leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-mm-border/80 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-mm-pill/80 text-[10px] font-mono text-mm-muted border border-mm-border group-hover:border-mm-gold/55 group-hover:text-mm-ink transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-1 flex items-center justify-between text-xs font-bold text-mm-ink group-hover:text-mm-gold-ink transition-colors">
                      <span className="inline-flex items-center gap-1.5">
                        <span>Explore discipline</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-mm-gold transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-mm-taupe group-hover:text-mm-gold-ink transition-colors">
                        5-Step Process
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Banner Row */}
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
                Custom Hybrid Visual Pipelines
              </div>
              <div className="text-xs text-mm-muted">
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
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider hover:bg-mm-cta-hover transition-colors shrink-0 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
          >
            <span>Discuss Custom Scope</span>
          </a>
        </motion.div>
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
              className="fixed inset-0 bg-[var(--mm-backdrop)] backdrop-blur-sm -z-10 cursor-pointer"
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
                    {React.createElement(selectedService.icon, { className: "w-5 h-5" })}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-mm-taupe">
                        {selectedService.number}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-mm-gold" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] font-semibold text-mm-gold-ink">
                        Creative Expertise
                      </span>
                    </div>
                    <h3
                      id="service-modal-title"
                      className="text-lg sm:text-xl md:text-2xl font-extrabold text-mm-ink tracking-tight leading-snug"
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
                  className="w-9 h-9 rounded-full bg-mm-pill border border-mm-border flex items-center justify-center text-mm-ink hover:bg-mm-cta-bg hover:text-mm-cta-ink hover:border-mm-gold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright shrink-0 cursor-pointer"
                  aria-label="Close service details dialog"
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
                  {/* Left Column (5 cols on lg) - Overview, Scope & Tools */}
                  <div className="lg:col-span-5 space-y-4">
                    {/* In-depth Overview Paragraph */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe block">
                        Discipline Overview
                      </span>
                      <p className="text-xs sm:text-[13px] text-mm-muted leading-relaxed">
                        {selectedService.overview}
                      </p>
                    </div>

                    {/* Core Capabilities List */}
                    <div className="space-y-2 pt-3 border-t border-mm-border">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe block">
                        Key Capabilities & Scope
                      </span>
                      <div className="space-y-1.5">
                        {selectedService.capabilities.map((cap) => (
                          <div
                            key={cap}
                            className="flex items-start gap-2 text-xs text-mm-ink leading-snug"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-mm-gold shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="font-medium">{cap}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tools & Software Used */}
                    <div className="pt-3 border-t border-mm-border space-y-2">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe flex items-center gap-1.5">
                        <Layers className="w-3 h-3 text-mm-gold" aria-hidden="true" />
                        <span>Tools & Software</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedService.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-2.5 py-1 rounded-md bg-mm-pill text-[11px] font-mono font-medium text-mm-ink border border-mm-border"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column (7 cols on lg) - 5-Stage Production Roadmap Pipeline */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-center justify-between pb-1.5 border-b border-mm-border">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-mm-taupe flex items-center gap-1.5">
                        <GitCommit className="w-3.5 h-3.5 text-mm-gold" aria-hidden="true" />
                        <span>5-Step Creative Process</span>
                      </span>
                      <span className="text-[9px] font-mono font-bold text-mm-gold-ink bg-mm-gold/20 border border-mm-gold/40 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Production Pipeline
                      </span>
                    </div>

                    <div className="relative pl-6 space-y-2 border-l-2 border-mm-border ml-2.5 pt-0.5">
                      {selectedService.roadmap.map((item, idx) => (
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
                      {selectedService.timeline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Bottom Sticky Actions */}
              <div className="px-5 py-3.5 sm:px-7 sm:py-4 bg-mm-input border-t border-mm-border flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <div className="text-[11px] sm:text-xs text-mm-taupe">
                  Direct consultation • Response within 24 hours
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleInquiryFromModal(selectedService.inquiryValue ?? selectedService.title)
                  }
                  aria-label={`Inquire About This Service (${selectedService.title})`}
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
    </section>
  );
}
