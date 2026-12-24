"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from "framer-motion";
import { useSmoothScroll } from "@/lib/scroll";
import {
  ArrowUpRight,
  ArrowRight,
  X,
  Layers,
  Box,
  Code2,
  Workflow,
  Palette,
  Flame,
  Sparkles,
  Cpu,
  MonitorCheck,
  Images,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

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
  inquiryService: string;
  disciplineTag: string;
  aspectRatio: string;
  shortDescription: string;
  challenge: string;
  solution: string;
  highlights: ProjectHighlight[];
  techStack: string[];
  deliverables: string;
  image: string;
  imageAlt: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface ProjectCategory {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  description: string;
  projects: ProjectData[];
}

const projectCategories: ProjectCategory[] = [
  {
    id: "web-software",
    number: "01",
    shortLabel: "Web & Software",
    title: "Web & Software Development",
    description:
      "Interactive 3D web experiences, responsive frontends, and scalable full-stack platforms.",
    projects: [
      {
        id: "nexus-3d-web",
        number: "01.1",
        title: "Nexus 3D — Interactive Web & Configurator",
        client: "Studio Concept • 3D Web App",
        year: "CONCEPT",
        inquiryService: "3D Website Development",
        disciplineTag: "Next.js • Three.js • Scroll WebGL",
        aspectRatio: "Web • Desktop & Mobile",
        shortDescription:
          "Responsive WebGL product showcase combining real-time 3D inspection, GSAP scroll choreography, and full-stack inquiry workflows.",
        challenge:
          "Rendering interactive 3D hardware models directly in mobile and desktop browsers without hurting Core Web Vitals or initial load time.",
        solution:
          "Engineered compressed GLTF Blender assets inside React Three Fiber paired with Next.js server rendering, progressive canvas mounting, and responsive DOM overlays.",
        highlights: [
          {
            title: "Real-Time WebGL Camera Paths",
            description:
              "Scroll-linked 3D viewport orbits transitioning across exploded product views.",
          },
          {
            title: "Lightweight GLTF Optimization",
            description:
              "Baked PBR lighting maps in Blender for sub-2MB 3D scene bundles.",
          },
          {
            title: "Responsive Frontend & API",
            description:
              "Type-safe React components paired with validated Next.js inquiry routes.",
          },
          {
            title: "Reduced-Motion Fallbacks",
            description:
              "Graceful static preview frames and snappy touch controls on mobile.",
          },
        ],
        techStack: ["Next.js", "React.js", "Three.js", "TypeScript", "GSAP", "Tailwind CSS"],
        deliverables: "Interactive 3D Marketing Platform, Custom API Routes, Responsive UI System.",
        image: "/projects/01-3d-web.jpg",
        imageAlt:
          "Nexus 3D dark-theme WebGL interactive hardware configurator inside a minimal browser frame with gold orbit controls",
        icon: Code2,
      },
      {
        id: "vortex-fullstack-web",
        number: "01.2",
        title: "Vortex — Full-Stack Web Application",
        client: "Studio Concept • MERN & Django",
        year: "CONCEPT",
        inquiryService: "Full-Stack Development",
        disciplineTag: "MERN Stack • Type-Safe REST APIs",
        aspectRatio: "Full-Stack • Cloud Web",
        shortDescription:
          "Modular web portal uniting a fast React.js interface, role-based authentication, MongoDB & MySQL storage, and automated notifications.",
        challenge:
          "Delivering a responsive client portal that handles structured onboarding, file submissions, and instant status updates under strict security rules.",
        solution:
          "Built modular React and Next.js client views paired with Node.js/Express and Python/Django API routes backed by validated MongoDB and MySQL models.",
        highlights: [
          {
            title: "Role-Scoped Sessions",
            description:
              "Secure server-validated authentication protecting workspace data and forms.",
          },
          {
            title: "Responsive UI Architecture",
            description:
              "Accessible Tailwind CSS layouts consistent across desktop and mobile.",
          },
          {
            title: "Structured REST API Layer",
            description:
              "Predictable schema validation, rate limiting, and clean error states.",
          },
          {
            title: "Edge-Ready Performance",
            description:
              "Optimized route splitting, asset caching, and instant transitions.",
          },
        ],
        techStack: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "MySQL"],
        deliverables: "Full-Stack Web Portal, Auth & Admin APIs, Deployment Pipeline.",
        image: "/projects/01-fullstack-web.jpg",
        imageAlt:
          "Vortex full-stack web application dashboard floating preview showing uptime telemetry, deployment status, and analytics cards",
        icon: Layers,
      },
    ],
  },
  {
    id: "business-software",
    number: "02",
    shortLabel: "Business Software",
    title: "Business Software Solutions",
    description:
      "Tailored CRM pipelines, business management platforms, SaaS tools, and admin dashboards.",
    projects: [
      {
        id: "pulseops-crm-saas",
        number: "02.1",
        title: "PulseOps — CRM & Operations Workspace",
        client: "Studio Concept • CRM & BMS",
        year: "CONCEPT",
        inquiryService: "CRM Development",
        disciplineTag: "CRM Pipeline • Team Workflows",
        aspectRatio: "Business • Multi-Role UI",
        shortDescription:
          "Unified lead tracking, client communication logs, project tasks, and team workflow controls inside one streamlined browser workspace.",
        challenge:
          "Replacing disconnected spreadsheets and slow manual follow-ups with a clean operational platform teams can adopt with zero clutter.",
        solution:
          "Designed a modular React.js dashboard backed by Django and structured MySQL schemas with role-based visibility and exportable reports.",
        highlights: [
          {
            title: "Lead Pipeline & Timeline",
            description:
              "Filterable deal stages with full client note, call, and milestone tracking.",
          },
          {
            title: "Structured MySQL Modeling",
            description:
              "Normalized relational schemas linking accounts, tasks, and permissions.",
          },
          {
            title: "Task & Team Operations",
            description:
              "Clear daily assignments, approval states, and project progress views.",
          },
          {
            title: "Role-Based Access Controls",
            description:
              "Scoped workspace permissions protecting director-level client views.",
          },
        ],
        techStack: ["React.js", "Django", "Python", "MySQL", "Tailwind CSS"],
        deliverables: "Custom CRM Web App, Operations Console, Structured API Documentation.",
        image: "/projects/02-crm-workspace.jpg",
        imageAlt:
          "PulseOps dark CRM and operations pipeline interface organized across four workflow stages with line-art project cards",
        icon: Workflow,
      },
      {
        id: "ledgerflow-saas-admin",
        number: "02.2",
        title: "LedgerFlow — SaaS & Admin Dashboard Suite",
        client: "Studio Concept • SaaS & Admin",
        year: "CONCEPT",
        inquiryService: "SaaS Development",
        disciplineTag: "SaaS Workspace • Admin Console",
        aspectRatio: "SaaS • Live Reports",
        shortDescription:
          "Web-based SaaS platform and interactive admin console for managing user accounts, activity logs, operational metrics, and exports.",
        challenge:
          "Giving operators instant clarity over user activity, account statuses, and business data tables without overwhelming dashboard clutter.",
        solution:
          "Engineered a clean React.js and Node.js application connected to MongoDB with instant search, structured activity tables, and reporting views.",
        highlights: [
          {
            title: "Multi-User Accounts",
            description:
              "Streamlined workspace onboarding, user roles, and status controls.",
          },
          {
            title: "Interactive Data Tables",
            description:
              "Instant sorting, date filtering, and readable activity feed breakdowns.",
          },
          {
            title: "Operational Reporting",
            description:
              "Clean summary metrics and one-click structured export capabilities.",
          },
          {
            title: "Responsive Operator UI",
            description:
              "High-contrast typography and spacing tailored for daily team sessions.",
          },
        ],
        techStack: ["React.js", "Node.js", "MongoDB", "JavaScript", "Tailwind CSS"],
        deliverables: "SaaS Web Platform, Admin Console, User & Activity APIs.",
        image: "/projects/02-saas-admin.jpg",
        imageAlt:
          "LedgerFlow SaaS admin tablet dashboard displaying revenue metrics, conversion graphs, and antique-gold performance charts",
        icon: MonitorCheck,
      },
    ],
  },
  {
    id: "uiux-design",
    number: "03",
    shortLabel: "UI/UX & Design",
    title: "UI/UX & Digital Design",
    description:
      "Human-centered UI systems, website & app interfaces, brand identity, and social creatives.",
    projects: [
      {
        id: "solace-brand-ui",
        number: "03.1",
        title: "Solace Studio — UI/UX & Web Design System",
        client: "Studio Concept • UI/UX & App",
        year: "CONCEPT",
        inquiryService: "UI/UX Design",
        disciplineTag: "Figma Auto Layout • Prototypes",
        aspectRatio: "Figma • Desktop & Mobile",
        shortDescription:
          "Intuitive SaaS and marketing web interface system featuring FigJam user flows, Figma Auto Layout components, and interactive prototypes.",
        challenge:
          "Aligning complex product flows and editorial marketing pages under a cohesive grid system ready for clean frontend implementation.",
        solution:
          "Structured FigJam user journeys, responsive Figma component libraries, and dual-theme color tokens tested for mobile legibility.",
        highlights: [
          {
            title: "FigJam User Flows",
            description:
              "Mapped clear navigation trees and zero-friction task journeys.",
          },
          {
            title: "Figma Auto Layout Kit",
            description:
              "Reusable cards, form controls, navigation bars, and responsive grids.",
          },
          {
            title: "Web & Mobile Screens",
            description:
              "Consistent visual hierarchy across desktop concepts and mobile apps.",
          },
          {
            title: "Interactive Prototypes",
            description:
              "Clickable screen transitions reviewed before engineering handoff.",
          },
        ],
        techStack: ["Figma", "FigJam", "Responsive Grids", "Auto Layout", "Wireframing"],
        deliverables: "Figma UI Component Library, Clickable Prototypes, Responsive Specs.",
        image: "/projects/03-uiux-system.jpg",
        imageAlt:
          "Solace Studio multi-device Figma UI/UX design system preview across layered desktop frames, component cards, and mobile screen",
        icon: Palette,
      },
      {
        id: "origin-botanica-brand",
        number: "03.2",
        title: "Origin Botanica — Brand Identity & Social Kit",
        client: "Studio Concept • Brand & Social",
        year: "CONCEPT",
        inquiryService: "Graphic & Brand Design",
        disciplineTag: "Brand System • Social Carousels",
        aspectRatio: "Brand Kit • Print & Social",
        shortDescription:
          "Memorable visual identity pairing vector logo marks, editorial typography, marketing graphics, and cohesive social media campaign templates.",
        challenge:
          "Crafting a distinctive, refined visual presence that carries seamlessly from minimalist brand guidelines to fast-turnaround social creatives.",
        solution:
          "Designed geometric logo marks in Illustrator, layered campaign visuals in Adobe Photoshop, and editable template suites in Canva.",
        highlights: [
          {
            title: "Vector Logo & Emblem",
            description:
              "Balanced primary mark, wordmark lockups, and clear spacing rules.",
          },
          {
            title: "Typography & Tokens",
            description:
              "Paired display and body typography calibrated for print and screen.",
          },
          {
            title: "Social Ad Creatives",
            description:
              "High-contrast LinkedIn and Instagram campaign templates for engagement.",
          },
          {
            title: "Print & Digital Asset Kit",
            description:
              "Structured vector exports, banners, and editable Canva brand kits.",
          },
        ],
        techStack: ["Adobe Photoshop", "Illustrator", "Canva", "Figma"],
        deliverables: "Vector Brand Book, Social Media Carousel Kit, Print-Ready Masters.",
        image: "/projects/03-brand-identity.jpg",
        imageAlt:
          "Origin Botanica bespoke brand identity stationery flatlay on dark slate with gold monogram packaging, cotton paper, and cards",
        icon: Sparkles,
      },
    ],
  },
  {
    id: "creative-production",
    number: "04",
    shortLabel: "Creative Production",
    title: "Creative Production",
    description:
      "Photorealistic 3D visualisation, motion graphics, commercial video edits, and cinematic VFX.",
    projects: [
      {
        id: "chronos-horizon-cgi",
        number: "04.1",
        title: "Chronos Horizon — Product CGI & Launch Film",
        client: "Studio Concept • 3D & Motion",
        year: "CONCEPT",
        inquiryService: "3D Visualisation",
        disciplineTag: "3D Product Render • Motion Edit",
        aspectRatio: "16:9 • 4K UHD",
        shortDescription:
          "Photorealistic 3D mechanical assembly, studio macro lighting, kinetic title animations, and DaVinci Resolve colour-graded launch visuals.",
        challenge:
          "Showcasing intricate metallic finishes and internal product engineering before physical prototyping with broadcast-grade polish.",
        solution:
          "Built detailed hard-surface geometry and custom shaders in Blender, choreographed camera sweeps, and finalized colour & sound in DaVinci Resolve.",
        highlights: [
          {
            title: "Hard-Surface 3D Shaders",
            description:
              "Physically accurate brushed metals, optical glass, and surface detail.",
          },
          {
            title: "Studio Lighting Rig",
            description:
              "Controlled specular highlights and clean reflections framing contours.",
          },
          {
            title: "Kinetic Typography Edit",
            description:
              "Sharp pacing in Premiere Pro and After Effects synced to sound cues.",
          },
          {
            title: "DaVinci Finishing Grade",
            description:
              "Rich tonal contrast and multi-aspect exports prepared for web & social.",
          },
        ],
        techStack: [
          "Blender",
          "Unreal Engine",
          "Adobe After Effects",
          "Adobe Premiere Pro",
          "DaVinci Resolve",
        ],
        deliverables: "4K Product Launch Film, High-Res Key Visual Stills, Vertical Cutdowns.",
        image: "/projects/04-3d-product-cgi.jpg",
        imageAlt:
          "Chronos Horizon 3D CGI cinema lens exploded hardware render with anodized matte black knurling and brushed gold rings",
        icon: Box,
      },
      {
        id: "neon-protocol-vfx",
        number: "04.2",
        title: "Neon Protocol — Live-Plate VFX & Editorial",
        client: "Studio Concept • VFX & Editing",
        year: "CONCEPT",
        inquiryService: "VFX & Visual Effects",
        disciplineTag: "Visual Compositing • Colour & Sound",
        aspectRatio: "2.39:1 Anamorphic",
        shortDescription:
          "Green screen compositing, CGI set extensions, seamless editorial pacing, and atmospheric colour grading for commercial video storytelling.",
        challenge:
          "Blending Blender digital environment elements smoothly into handheld live-action footage while preserving natural lighting and motion.",
        solution:
          "Executed camera tracking and keying in After Effects, integrated Blender 3D assets, and balanced final tonal contrast and sound design in Premiere Pro & DaVinci Resolve.",
        highlights: [
          {
            title: "Clean Keying & Cleanup",
            description:
              "Edge-preserving green screen extraction and unwanted object removal.",
          },
          {
            title: "3D CGI Plate Match",
            description:
              "Matched virtual camera perspective, shadows, and ambient reflections.",
          },
          {
            title: "Rhythm-Driven Editorial",
            description:
              "Clean narrative pacing paired with layered SFX and music transitions.",
          },
          {
            title: "Cinematic Colour Mastering",
            description:
              "Balanced filmic look and high-bitrate delivery across web formats.",
          },
        ],
        techStack: [
          "Adobe After Effects",
          "Blender",
          "Adobe Premiere Pro",
          "DaVinci Resolve",
        ],
        deliverables: "Master Graded Video Edit, VFX Breakdown Sequence, Sound-Mixed Cutdowns.",
        image: "/projects/04-vfx-cinematic.jpg",
        imageAlt:
          "Neon Protocol sculptural dark monolith framed by dynamic golden volumetric VFX energy ribbons in a studio lighting composition",
        icon: Flame,
      },
    ],
  },
];

interface ProjectSlide {
  category: ProjectCategory;
  project: ProjectData;
  indexInCategory: number;
  slideIndex: number;
}

const allSlides: ProjectSlide[] = projectCategories
  .flatMap((category) =>
    category.projects.map((project, indexInCategory) => ({
      category,
      project,
      indexInCategory,
      slideIndex: 0,
    }))
  )
  .map((slide, slideIndex) => ({ ...slide, slideIndex }));

const categoryStartIndex: Record<string, number> = {};
for (const slide of allSlides) {
  if (categoryStartIndex[slide.category.id] === undefined) {
    categoryStartIndex[slide.category.id] = slide.slideIndex;
  }
}

export function Showcase() {
  const shouldReduceMotion = useReducedMotion();
  const reducedMotion = Boolean(shouldReduceMotion);
  const { scrollTo, lenis } = useSmoothScroll();

  const [activeCategoryId, setActiveCategoryId] = useState<string>(projectCategories[0].id);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);
  const [isFocusPaused, setIsFocusPaused] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [selectedModal, setSelectedModal] = useState<{
    category: ProjectCategory;
    projectIndex: number;
  } | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const offsetRef = useRef<number>(0);
  const strideRef = useRef<number>(606);
  const previousStrideRef = useRef<number>(0);
  const halfWidthRef = useRef<number>(4848);
  const lastReportedIndexRef = useRef<number>(0);
  const suppressClickUntilRef = useRef<number>(0);
  const tweenRef = useRef<{
    startOffset: number;
    targetOffset: number;
    startTime: number;
    duration: number;
    targetIndex: number;
  } | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startOffset: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startOffset: 0,
    moved: false,
  });

  const activeCategory =
    projectCategories.find((cat) => cat.id === activeCategoryId) ?? projectCategories[0];

  const activeModalProject = selectedModal
    ? selectedModal.category.projects[selectedModal.projectIndex]
    : null;

  const normalizeOffset = useCallback((value: number) => {
    const half = halfWidthRef.current;
    if (half <= 0) return 0;
    return ((value % half) + half) % half;
  }, []);

  const syncSlideStateFromOffset = useCallback((rawOffset: number) => {
    const stride = strideRef.current;
    const half = halfWidthRef.current;
    if (stride <= 0 || half <= 0) return;

    const wrapped = ((rawOffset % half) + half) % half;
    const idx = Math.round(wrapped / stride) % allSlides.length;

    if (idx !== lastReportedIndexRef.current) {
      lastReportedIndexRef.current = idx;
      setActiveSlideIndex(idx);
      setActiveCategoryId(allSlides[idx].category.id);
    }
  }, []);

  const applyTransform = useCallback((rawOffset: number) => {
    const track = trackRef.current;
    if (!track) return;
    const wrapped = normalizeOffset(rawOffset);
    offsetRef.current = wrapped;
    track.style.transform = `translate3d(${-wrapped}px, 0, 0)`;
  }, [normalizeOffset]);

  // Measure track geometry dynamically across desktop/tablet/mobile breakpoints
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const cards = Array.from(track.querySelectorAll<HTMLElement>("article"));
      if (cards.length <= allSlides.length) return;

      const baseLeft = cards[0].offsetLeft;
      const stride = cards[1].offsetLeft - baseLeft;
      const half = cards[allSlides.length].offsetLeft - baseLeft;

      if (stride > 0 && half > 0) {
        if (previousStrideRef.current > 0 && Math.abs(stride - previousStrideRef.current) > 1) {
          tweenRef.current = null;
          offsetRef.current = (offsetRef.current / previousStrideRef.current) * stride;
        }
        previousStrideRef.current = stride;
        strideRef.current = stride;
        halfWidthRef.current = half;
        applyTransform(offsetRef.current);
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (viewportRef.current) {
      observer.observe(viewportRef.current);
    }
    return () => observer.disconnect();
  }, [applyTransform]);

  const slideToIndex = useCallback(
    (rawIndex: number) => {
      const wrappedIndex = ((rawIndex % allSlides.length) + allSlides.length) % allSlides.length;
      const half = halfWidthRef.current;
      const stride = strideRef.current;
      if (half <= 0 || stride <= 0) return;

      const desiredOffset = (wrappedIndex * stride) % half;
      const current = normalizeOffset(offsetRef.current);

      let delta = desiredOffset - current;
      if (delta > half / 2) delta -= half;
      if (delta < -half / 2) delta += half;

      lastReportedIndexRef.current = wrappedIndex;
      setActiveSlideIndex(wrappedIndex);
      setActiveCategoryId(allSlides[wrappedIndex].category.id);

      if (reducedMotion) {
        tweenRef.current = null;
        applyTransform(desiredOffset);
        return;
      }

      tweenRef.current = {
        startOffset: current,
        targetOffset: current + delta,
        startTime: performance.now(),
        duration: 520,
        targetIndex: wrappedIndex,
      };
    },
    [applyTransform, normalizeOffset, reducedMotion]
  );

  // Drag-to-slide mouse/pointer interaction
  useEffect(() => {
    const onWindowPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const deltaX = e.clientX - dragRef.current.startX;
      if (Math.abs(deltaX) > 6 && !dragRef.current.moved) {
        dragRef.current.moved = true;
        tweenRef.current = null;
        setIsDragging(true);
      }
      if (dragRef.current.moved) {
        const nextOffset = dragRef.current.startOffset - deltaX;
        applyTransform(nextOffset);
        syncSlideStateFromOffset(nextOffset);
      }
    };

    const onWindowPointerUp = () => {
      if (!dragRef.current.active) return;
      if (dragRef.current.moved) {
        suppressClickUntilRef.current = Date.now() + 200;
      }
      dragRef.current.active = false;
      dragRef.current.moved = false;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);
    return () => {
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("pointercancel", onWindowPointerUp);
    };
  }, [applyTransform, syncSlideStateFromOffset]);

  // Continuous 60fps automatic GPU slider loop (pauses cleanly on card hover, drag, focus, modal, or reduced motion)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const AUTO_SPEED_PX_PER_SEC = 58;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const activeTween = tweenRef.current;
      if (activeTween) {
        const elapsed = now - activeTween.startTime;
        const progress = Math.min(elapsed / activeTween.duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current =
          activeTween.startOffset +
          (activeTween.targetOffset - activeTween.startOffset) * eased;

        applyTransform(current);

        if (progress >= 1) {
          tweenRef.current = null;
          syncSlideStateFromOffset(offsetRef.current);
        }
      } else if (
        !isCardHovered &&
        !isFocusPaused &&
        !isDragging &&
        !selectedModal &&
        !reducedMotion
      ) {
        const nextOffset = offsetRef.current + AUTO_SPEED_PX_PER_SEC * dt;
        applyTransform(nextOffset);
        syncSlideStateFromOffset(offsetRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    isCardHovered,
    isFocusPaused,
    isDragging,
    selectedModal,
    reducedMotion,
    applyTransform,
    syncSlideStateFromOffset,
  ]);

  // Manage body scroll, Lenis pause, and focus when modal is open
  useEffect(() => {
    if (selectedModal) {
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
  }, [selectedModal, lenis]);

  // Handle escape, arrow keys, and focus trap inside modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedModal) return;

      if (e.key === "Escape") {
        setSelectedModal(null);
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        setSelectedModal((prev) =>
          prev
            ? {
                ...prev,
                projectIndex: (prev.projectIndex + 1) % prev.category.projects.length,
              }
            : null
        );
        return;
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSelectedModal((prev) =>
          prev
            ? {
                ...prev,
                projectIndex:
                  (prev.projectIndex - 1 + prev.category.projects.length) %
                  prev.category.projects.length,
              }
            : null
        );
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
  }, [selectedModal]);

  const handleCommissionClick = (inquiryService: string) => {
    setSelectedModal(null);
    window.dispatchEvent(new CustomEvent("select-service", { detail: inquiryService }));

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
      aria-label="MotionMyth Studios Selected Projects & Capability Builds"
      className="relative py-12 sm:py-16 md:py-20 bg-mm-elevated text-mm-ink overflow-hidden border-y border-mm-border"
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-mm-border">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" />
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-mm-gold-ink">
                Selected Projects • Capability Builds
              </span>
            </div>

            <h2 className="font-serif text-2xl xs:text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-mm-ink break-words">
              Built across design, code, and motion.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-mm-muted max-w-md leading-relaxed">
            Swipe, drag, or switch disciplines below. Click any preview to inspect full details, stack, and project track.
          </p>
        </div>

        {/* Category Tabs + Seamless Automatic Slider */}
        <div
          className="space-y-4"
          onFocusCapture={() => setIsFocusPaused(true)}
          onBlurCapture={() => setIsFocusPaused(false)}
        >
          <LayoutGroup id="showcase-category-tabs">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Project Categories"
            >
              {projectCategories.map((cat) => {
                const isActive = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => slideToIndex(categoryStartIndex[cat.id] ?? 0)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright ${
                      isActive
                        ? "text-mm-cta-ink"
                        : "bg-mm-card-nested text-mm-muted border border-mm-border hover:border-mm-gold hover:text-mm-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcase-category-pill"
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
                      {cat.number} • {cat.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Seamless Infinite Sliding Viewport & 3-Up Desktop GPU Track */}
          <div
            ref={viewportRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Project capability builds automatic slider"
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              dragRef.current = {
                active: true,
                startX: e.clientX,
                startOffset: offsetRef.current,
                moved: false,
              };
            }}
            className="relative overflow-hidden py-1 touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            <div
              ref={trackRef}
              className="flex items-stretch gap-5 sm:gap-6 will-change-transform"
            >
              {[0, 1].map((copyIndex) => {
                const isPrimary = copyIndex === 0;
                return allSlides.map((slide) => {
                  const { category, project, indexInCategory, slideIndex } = slide;
                  const Icon = project.icon;
                  return (
                    <motion.article
                      key={`${copyIndex}-${project.id}`}
                      data-slide-index={isPrimary ? slideIndex : undefined}
                      aria-hidden={isPrimary ? undefined : true}
                      onMouseEnter={() => setIsCardHovered(true)}
                      onMouseLeave={() => setIsCardHovered(false)}
                      whileHover={
                        reducedMotion || isDragging
                          ? undefined
                          : { y: -4, transition: { duration: 0.2, ease: "easeOut" } }
                      }
                      onClick={() => {
                        if (Date.now() < suppressClickUntilRef.current) return;
                        setSelectedModal({
                          category,
                          projectIndex: indexInCategory,
                        });
                      }}
                      onFocus={() => {
                        if (isPrimary) {
                          slideToIndex(slideIndex);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedModal({
                            category,
                            projectIndex: indexInCategory,
                          });
                        }
                      }}
                      tabIndex={isPrimary ? 0 : -1}
                      role={isPrimary ? "button" : undefined}
                      aria-haspopup={isPrimary ? "dialog" : undefined}
                      aria-labelledby={isPrimary ? `showcase-title-${project.id}` : undefined}
                      className="group relative w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.3333%-16px)] shrink-0 rounded-2xl bg-mm-card-nested border border-mm-border hover:border-mm-gold shadow-xs hover:shadow-card transition-[border-color,box-shadow] duration-300 p-3.5 sm:p-4 flex flex-col justify-between gap-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
                    >
                      {/* Top Small Preview Thumbnail + Essential Info */}
                      <div className="space-y-2.5">
                        <div className="relative h-32 sm:h-36 w-full rounded-xl overflow-hidden border border-mm-border bg-[#131318] shrink-0">
                          <Image
                            src={project.image}
                            alt={isPrimary ? project.imageAlt : ""}
                            fill
                            loading="eager"
                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 420px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />

                          <div
                            className="absolute inset-0 bg-gradient-to-t from-[#131318]/40 via-transparent to-[#131318]/30 pointer-events-none"
                            aria-hidden="true"
                          />

                          <div className="absolute top-2 right-2 flex items-center justify-end">
                            <div
                              className="w-6 h-6 rounded-full bg-[#131318]/85 backdrop-blur-xs border border-[#47464C] flex items-center justify-center text-[#EFE9D5] group-hover:bg-[#B49963] group-hover:text-[#131318] group-hover:border-[#B49963] transition-all shrink-0"
                              aria-hidden="true"
                            >
                              <ArrowUpRight className="w-3 h-3" />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-mm-gold-ink font-semibold truncate">
                            <Icon className="w-3 h-3 text-mm-gold shrink-0" aria-hidden="true" />
                            <span>{category.shortLabel}</span>
                          </span>

                          <h3
                            id={isPrimary ? `showcase-title-${project.id}` : undefined}
                            className="text-sm sm:text-base font-bold text-mm-ink group-hover:text-mm-gold-ink tracking-tight leading-snug transition-colors line-clamp-1"
                          >
                            {project.title}
                          </h3>

                          <p className="text-xs text-mm-muted leading-snug line-clamp-1">
                            {project.shortDescription}
                          </p>
                        </div>
                      </div>

                      {/* Card Footer: Concise Tags & Inspect Link */}
                      <div className="space-y-2 pt-2 border-t border-mm-border/80">
                        <div className="flex flex-wrap gap-1">
                          {project.techStack.slice(0, 3).map((tool) => (
                            <span
                              key={tool}
                              className="px-1.5 py-0.5 rounded bg-mm-pill/80 text-[10px] font-mono text-mm-muted border border-mm-border"
                            >
                              {tool}
                            </span>
                          ))}
                          {project.techStack.length > 3 && (
                            <span className="px-1.5 py-0.5 rounded bg-mm-pill/80 text-[10px] font-mono text-mm-gold-ink border border-mm-border font-semibold">
                              +{project.techStack.length - 3}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-mono font-semibold text-mm-ink group-hover:text-mm-gold-ink transition-colors">
                          <span className="inline-flex items-center gap-1.5">
                            <Images className="w-3 h-3 text-mm-gold" aria-hidden="true" />
                            <span>Inspect</span>
                          </span>
                          <ArrowRight
                            className="w-3 h-3 text-mm-gold group-hover:translate-x-1 transition-transform"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </motion.article>
                  );
                });
              })}
            </div>
          </div>

          {/* Interactive Slide Progress Dots */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5" role="group" aria-label="Slide indicators">
              {allSlides.map((slide) => {
                const isActive = slide.slideIndex === activeSlideIndex;
                return (
                  <button
                    key={slide.project.id}
                    type="button"
                    onClick={() => slideToIndex(slide.slideIndex)}
                    aria-label={`Slide to ${slide.project.title}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright ${
                      isActive
                        ? "w-7 bg-mm-gold"
                        : "w-2 bg-mm-border hover:bg-mm-gold/60"
                    }`}
                  />
                );
              })}
            </div>

            <span className="text-[11px] font-mono text-mm-taupe hidden sm:inline">
              Continuous auto-slider • Hover a card to pause & inspect
            </span>
          </div>
        </div>

        {/* Bottom Collaboration Callout */}
        <motion.div
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : 20,
            scale: reducedMotion ? 1 : 0.98,
          }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="p-4 sm:p-5 rounded-2xl bg-mm-card-nested border border-mm-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-mm-pill border border-mm-border flex items-center justify-center text-mm-gold shrink-0 shadow-xs">
              <Layers className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-bold text-mm-ink">
                Have a custom project in mind?
              </div>
              <div className="text-xs text-mm-muted">
                Whether you need a responsive web app, bespoke CRM/SaaS platform, brand UI kit, or 3D launch film.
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

      {/* Inspect Visual Gallery Modal */}
      <AnimatePresence>
        {selectedModal && activeModalProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-hidden overscroll-contain"
            role="presentation"
            data-lenis-prevent="true"
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedModal(null)}
              className="fixed inset-0 bg-[var(--mm-backdrop)] backdrop-blur-sm -z-10 cursor-pointer"
              aria-hidden="true"
            />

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
              className="relative w-full max-w-[980px] bg-mm-surface border border-mm-border rounded-3xl shadow-2xl overflow-hidden my-auto max-lg:max-h-[92dvh] flex flex-col justify-between overscroll-contain"
            >
              <div
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-mm-gold to-transparent"
                aria-hidden="true"
              />

              {/* Modal Header */}
              <div className="px-5 py-3 sm:px-6 sm:py-3.5 border-b border-mm-border flex items-center justify-between gap-4 bg-mm-surface shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-mm-pill border border-mm-border flex items-center justify-center text-mm-gold shrink-0 shadow-xs">
                    {React.createElement(activeModalProject.icon, {
                      className: "w-4 h-4",
                    })}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-[0.16em] font-semibold text-mm-gold-ink truncate">
                        {selectedModal.category.title} • {activeModalProject.aspectRatio}
                      </span>
                    </div>
                    <h3
                      id="project-modal-title"
                      className="text-base sm:text-lg font-extrabold text-mm-ink tracking-tight leading-snug truncate"
                    >
                      {activeModalProject.title}
                    </h3>
                  </div>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedModal(null)}
                  className="w-8 h-8 rounded-full bg-mm-pill border border-mm-border flex items-center justify-center text-mm-ink hover:bg-mm-cta-bg hover:text-mm-cta-ink hover:border-mm-gold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright shrink-0 cursor-pointer"
                  aria-label="Close project inspect dialog"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Body — Visual Preview Stage (Left) + Details, Overview & Languages (Right) */}
              <div
                data-lenis-prevent="true"
                className="p-4 sm:p-5 lg:px-6 lg:py-5 max-lg:overflow-y-auto max-lg:overscroll-contain lg:overflow-visible flex-1"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                  {/* Left Column: Clean 16:9 High-Res Visual Gallery */}
                  <div className="lg:col-span-7">
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-mm-border bg-[#131318] shadow-md">
                      <Image
                        key={activeModalProject.id}
                        src={activeModalProject.image}
                        alt={activeModalProject.imageAlt}
                        fill
                        loading="eager"
                        sizes="(max-width: 1024px) 92vw, 560px"
                        className="object-cover"
                      />

                      {selectedModal.category.projects.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedModal((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      projectIndex:
                                        (prev.projectIndex - 1 + prev.category.projects.length) %
                                        prev.category.projects.length,
                                    }
                                  : null
                              )
                            }
                            aria-label="Previous project image"
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#131318]/80 backdrop-blur-xs border border-[#47464C] flex items-center justify-center text-[#EFE9D5] hover:bg-[#B49963] hover:text-[#131318] hover:border-[#B49963] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setSelectedModal((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      projectIndex:
                                        (prev.projectIndex + 1) % prev.category.projects.length,
                                    }
                                  : null
                              )
                            }
                            aria-label="Next project image"
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#131318]/80 backdrop-blur-xs border border-[#47464C] flex items-center justify-center text-[#EFE9D5] hover:bg-[#B49963] hover:text-[#131318] hover:border-[#B49963] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
                          >
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Details, Overview, Languages & Deliverables */}
                  <div className="lg:col-span-5 space-y-3.5">
                    {/* Quick Details Strip */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-2.5 rounded-xl bg-mm-pill/75 border border-mm-border">
                        <span className="text-[9px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold block">
                          Category
                        </span>
                        <span className="text-xs font-bold text-mm-ink mt-0.5 block truncate">
                          {selectedModal.category.shortLabel}
                        </span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-mm-pill/75 border border-mm-border">
                        <span className="text-[9px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold block">
                          Format
                        </span>
                        <span className="text-xs font-bold text-mm-ink mt-0.5 block truncate">
                          {activeModalProject.aspectRatio}
                        </span>
                      </div>
                    </div>

                    {/* 1–2 Line Overview */}
                    <div className="space-y-1 pt-2 border-t border-mm-border">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-mm-taupe font-semibold block">
                        Overview
                      </span>
                      <p className="text-xs text-mm-muted leading-relaxed">
                        {activeModalProject.shortDescription}
                      </p>
                    </div>

                    {/* Languages & Stack */}
                    <div className="space-y-1.5 pt-2 border-t border-mm-border">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-taupe font-semibold">
                        <Cpu className="w-3 h-3 text-mm-gold" aria-hidden="true" />
                        <span>Languages & Stack</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeModalProject.techStack.map((tool) => (
                          <span
                            key={tool}
                            className="px-2 py-0.5 rounded-md bg-mm-pill text-[10px] font-mono text-mm-ink border border-mm-border font-medium"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div className="p-2.5 rounded-xl bg-mm-pill/75 border border-mm-border space-y-0.5">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-mm-gold-ink font-semibold">
                        <MonitorCheck className="w-3 h-3 text-mm-gold" aria-hidden="true" />
                        <span>Deliverables</span>
                      </div>
                      <p className="text-[11px] text-mm-ink leading-snug font-medium">
                        {activeModalProject.deliverables}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-5 py-3 sm:px-6 sm:py-3.5 bg-mm-input border-t border-mm-border flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
                <div className="text-[11px] sm:text-xs text-mm-taupe truncate max-w-full sm:max-w-md">
                  {activeModalProject.disciplineTag} • Direct consultation available
                </div>

                <div className="w-full sm:w-auto flex items-center justify-end gap-2.5 shrink-0">
                  <a
                    href={activeModalProject.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open full preview"
                    title="Open full preview"
                    className="w-10 h-10 rounded-full bg-mm-pill border border-mm-border hover:border-mm-gold hover:bg-mm-cta-bg text-mm-gold hover:text-mm-cta-ink flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright shrink-0"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCommissionClick(activeModalProject.inquiryService)}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-mm-cta-hover transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-mm-canvas cursor-pointer whitespace-nowrap"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-3.5 h-3.5 text-mm-cta-arrow" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
