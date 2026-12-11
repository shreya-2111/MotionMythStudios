"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { LogoEmblem } from "@/lib/logo";
import { gsap } from "@/lib/gsap";
import { Sparkles } from "lucide-react";

export function Statement() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      if (watermarkRef.current && sectionRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { yPercent: -15 },
          {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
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
        staggerChildren: shouldReduceMotion ? 0 : 0.16,
        delayChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const lineVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.75,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      aria-label="MotionMyth Studios Creative Manifesto"
      className="relative py-20 sm:py-28 md:py-36 bg-[#F7F5EF] text-[#171717] overflow-hidden border-b border-[#E6E1D7]"
    >
      {/* Architectural Watermark Emblem */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div
          ref={watermarkRef}
          className="absolute right-1/2 translate-x-1/2 top-1/2 -translate-y-1/2 opacity-[0.03]"
        >
          <LogoEmblem className="w-[380px] sm:w-[680px] md:w-[920px] h-auto" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 text-center max-w-4xl mx-auto space-y-6 sm:space-y-8">
        {/* Subtle Gold Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E6E1D7] bg-[#FAF9F6] text-[11px] font-mono uppercase tracking-[0.2em] text-[#8F6817] shadow-xs"
        >
          <Sparkles className="w-3 h-3 text-[#C7A55A]" aria-hidden="true" />
          <span>The Motion Mythos</span>
        </motion.div>

        {/* Large Editorial Typographic Quote */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="space-y-2 sm:space-y-3"
        >
          <motion.p
            variants={lineVariants}
            className="font-serif italic text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#171717] tracking-tight leading-[1.2]"
          >
            &ldquo;Every bold idea deserves
          </motion.p>
          <motion.p
            variants={lineVariants}
            className="font-serif italic text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#171717] tracking-tight leading-[1.2]"
          >
            movement that cannot be{" "}
            <span className="relative inline-block not-italic font-sans font-extrabold text-[#C7A55A]">
              ignored
              <span
                className="absolute left-0 -bottom-1 sm:-bottom-2 w-full h-[2px] sm:h-[3px] bg-[#C7A55A]/50 rounded-full"
                aria-hidden="true"
              />
            </span>
            .&rdquo;
          </motion.p>
        </motion.div>

        {/* Subordinate Body Text */}
        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: shouldReduceMotion ? 0.2 : 0.6 }}
          className="text-xs sm:text-sm md:text-base text-[#68655D] max-w-xl mx-auto leading-relaxed pt-2"
        >
          We do not merely apply templates. We orchestrate pacing, light, tension, and kinetic grace into moments that command genuine human attention.
        </motion.p>

        {/* Location & Studio Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="pt-6 flex items-center justify-center gap-3 text-xs font-mono text-[#68655D]"
        >
          <span>AHMEDABAD, GUJARAT</span>
          <span>•</span>
          <span>EST. 2026</span>
        </motion.div>
      </div>
    </section>
  );
}

