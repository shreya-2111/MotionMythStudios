"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { LogoEmblem } from "@/lib/logo";
import { siteConfig } from "@/lib/site";
import { gsap } from "@/lib/gsap";
import {
  Sparkles,
  ArrowRight,
  Eye,
  Layers,
  Film,
  Zap,
} from "lucide-react";

export function About() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      if (visualRef.current && sectionRef.current) {
        gsap.fromTo(
          visualRef.current,
          { y: 18 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.65,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const pillars = [
    {
      icon: Eye,
      title: "Visual Precision",
      description:
        "We create high-quality visuals with great attention to detail.",
    },
    {
      icon: Layers,
      title: "Multi-Disciplinary",
      description:
        "We offer different creative services, from design to digital content.",
    },
    {
      icon: Film,
      title: "Narrative Driven",
      description:
        "We create meaningful stories that connect with people.",
    },
    {
      icon: Zap,
      title: "Relentless Craft",
      description:
        "We focus on quality and creativity in every project.",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About MotionMyth Studios"
      className="relative py-16 sm:py-24 md:py-32 bg-[#F3F0E8] text-[#171717] overflow-hidden border-y border-[#E6E1D7]"
    >
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-12 sm:space-y-16"
        >
          {/* Top Row: Studio Narrative & Manifesto Plaque */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Studio Narrative & Manifesto */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              {/* Eyebrow Label */}
              <motion.div variants={itemVariants} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C7A55A]" />
                <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#8F6817]">
                  About The Studio
                </span>
              </motion.div>

              {/* Main Headline */}
              <motion.h2
                variants={itemVariants}
                className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.1] text-[#171717] break-words"
              >
                We craft visual stories that leave a lasting mark.
              </motion.h2>

              {/* Editorial Body Copy */}
              <motion.div variants={itemVariants} className="space-y-4 text-sm sm:text-base md:text-lg text-[#68655D] leading-relaxed">
                <p>
                  MotionMyth Studios is a creative visual and motion studio based in{" "}
                  <strong className="text-[#171717] font-semibold">{siteConfig.location.formatted}</strong>. We help brands bring their ideas to life with high-quality 3D renders, smooth animations, and engaging video editing.
                </p>
                <p>
                  Founded by passionate visual artists who believe great visuals help businesses grow. Our promise is simple:{" "}
                  <span className="text-[#171717] font-medium italic">
                    we create work that makes your brand look its absolute best.
                  </span>
                </p>
              </motion.div>

              {/* Inline Action Link */}
              <motion.div variants={itemVariants} className="pt-2">
                <a
                  href="#services"
                  className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#171717] hover:text-[#C7A55A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] rounded px-1"
                >
                  <span>Discover our service capabilities</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#C7A55A] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>
            </div>

            {/* Right Column: Sculptural Visual Architectural Plaque */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <div
                ref={visualRef}
                className="relative p-8 sm:p-10 md:p-12 rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#FAF9F6] to-[#F3F0E8] border border-[#E6E1D7] shadow-card overflow-hidden space-y-8"
              >
                {/* Architectural Gold Accent Line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C7A55A] to-transparent"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between border-b border-[#E6E1D7] pb-6">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold text-[#68655D]">
                      Studio Manifesto
                    </span>
                    <div className="text-lg font-bold text-[#171717] mt-0.5">
                      MotionMyth Studios
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7] flex items-center justify-center">
                    <LogoEmblem className="w-6 h-6" />
                  </div>
                </div>

                {/* Central Tagline Callout */}
                <div className="space-y-3 py-2">
                  <span className="text-xs font-mono text-[#8F6817] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C7A55A]" aria-hidden="true" />
                    Studio Creed
                  </span>
                  <p className="font-serif italic text-2xl sm:text-3xl text-[#171717] tracking-tight leading-snug">
                    &ldquo;Where Creativity Never Sleeps.&rdquo;
                  </p>
                  <p className="text-xs sm:text-sm text-[#68655D] leading-relaxed">
                    Day and night, we work to turn your ideas into high-quality visuals that make your brand stand out.
                  </p>
                </div>

                {/* Studio Metrics / Location Footprint */}
                <div className="pt-6 border-t border-[#E6E1D7] grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-mono">
                      6+
                    </div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#68655D] mt-0.5">
                      Creative Disciplines
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#171717] font-mono">
                      24h
                    </div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#68655D] mt-0.5">
                      Direct Founder Access
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Core Values / 4 Pillar Cards in One Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-2">
            {pillars.map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{
                    opacity: 0,
                    y: shouldReduceMotion ? 0 : 28,
                    scale: shouldReduceMotion ? 1 : 0.97,
                  }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.1 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.6,
                    delay: shouldReduceMotion ? 0 : (index % 4) * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1D7] shadow-xs space-y-2.5 transition-[border-color,box-shadow] duration-200 hover:border-[#C7A55A]/60 hover:shadow-card flex flex-col justify-start"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FAF9F6] border border-[#E6E1D7] flex items-center justify-center text-[#C7A55A]">
                    <IconComponent className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#171717]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#68655D] leading-normal">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

