"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { LogoEmblem } from "@/lib/logo";
import { siteConfig } from "@/lib/site";
import { useSmoothScroll } from "@/lib/scroll";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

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

  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      scrollTo(el, { offset: -84 });
      window.history.pushState(null, "", `#${targetId}`);
    }
  };

  return (
    <section
      id="home"
      aria-label="MotionMyth Studios Introduction"
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center overflow-hidden bg-[#FAF9F6] py-12 sm:py-16 md:py-20"
    >
      {/* Subtle Architectural Grid & Warm Ambient Glow Background */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -right-24 sm:-right-40 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-[#C7A55A]/6 rounded-full blur-[90px] sm:blur-[140px]" />
        <div className="absolute -bottom-20 -left-20 sm:-left-32 w-64 sm:w-[420px] h-64 sm:h-[420px] bg-[#E8D7A7]/15 rounded-full blur-[80px] sm:blur-[120px]" />

        <div className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 opacity-[0.035]">
          <LogoEmblem className="w-[340px] sm:w-[600px] lg:w-[820px] h-auto" />
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex-1 flex flex-col justify-center my-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl space-y-6 sm:space-y-8"
        >
          {/* Studio Meta Badge & Location Pin */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E6E1D7] bg-[#FFFFFF]/90 text-[11px] sm:text-xs font-mono font-medium text-[#171717] tracking-wider uppercase shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7A55A] animate-pulse" />
              {siteConfig.businessType}
            </span>

            <span className="hidden xs:inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-[#68655D] tracking-wide">
              <span>•</span>
              <span>{siteConfig.location.formatted}</span>
            </span>
          </motion.div>

          {/* Core Studio Headline */}
          <div className="space-y-2">
            <motion.div variants={itemVariants} className="overflow-hidden">
              <h1 className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-[-0.04em] leading-[1.04] sm:leading-[1.02] text-[#171717] break-words">
                Where Creativity
                <span className="block text-[#171717]">
                  Never{" "}
                  <span className="relative inline-block text-[#C7A55A]">
                    Sleeps
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      style={{ originX: 0 }}
                      className="absolute left-0 -bottom-1 sm:-bottom-2 w-full h-[3px] sm:h-[4px] bg-[#C7A55A]/40 rounded-full"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-[#C7A55A]">.</span>
                </span>
              </h1>
            </motion.div>
          </div>

          {/* Studio Description & Manifesto Statement */}
          <motion.div variants={itemVariants} className="max-w-2xl">
            <p className="text-base sm:text-lg md:text-xl text-[#68655D] font-normal leading-relaxed">
              We shape stories that linger in the mind. MotionMyth Studios brings imagination into tangible motion through high-fidelity 3D visualization, cinematic motion graphics, and deliberate visual design.
            </p>
          </motion.div>

          {/* Interactive CTAs - Both buttons in one row */}
          <motion.div
            variants={itemVariants}
            className="pt-2 sm:pt-4 flex flex-row flex-wrap items-center gap-3 sm:gap-4"
          >
            {/* Primary Action Button */}
            <a
              href="#contact"
              onClick={(e) => handleScrollClick(e, "contact")}
              className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-[#171717] text-[#FAF9F6] hover:bg-[#262626] transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] focus-visible:ring-offset-2 min-h-[48px] shrink-0"
            >
              <span>Explore Visual Disciplines</span>
              <ArrowRight
                className="w-4 h-4 text-[#C7A55A] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            {/* Secondary Action Button */}
            <a
              href="#about"
              onClick={(e) => handleScrollClick(e, "about")}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-transparent text-[#171717] border border-[#E6E1D7] hover:bg-white hover:border-[#C7A55A]/60 transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] focus-visible:ring-offset-2 min-h-[48px] shrink-0"
            >
              <span>About Studio</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
