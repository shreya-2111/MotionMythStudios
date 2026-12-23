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
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center overflow-hidden bg-mm-canvas py-12 sm:py-16 md:py-20"
    >
      {/* Subtle Architectural Grid & Warm Myth Gold Glow Background */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -right-24 sm:-right-40 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-mm-gold/10 rounded-full blur-[90px] sm:blur-[140px]" />
        <div className="absolute -bottom-20 -left-20 sm:-left-32 w-64 sm:w-[420px] h-64 sm:h-[420px] bg-mm-gold-deep/14 rounded-full blur-[80px] sm:blur-[120px]" />

        <div className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 opacity-[0.045]">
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
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-mm-border bg-mm-surface text-[11px] sm:text-xs font-mono font-medium text-mm-ink tracking-wider uppercase shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-mm-gold animate-pulse" />
              {siteConfig.businessType}
            </span>

            <span className="hidden xs:inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-mm-taupe tracking-wide">
              <span>•</span>
              <span>{siteConfig.location.formatted}</span>
            </span>
          </motion.div>

          {/* Core Studio Headline */}
          <div className="space-y-2">
            <motion.div variants={itemVariants} className="overflow-hidden">
              <h1 className="font-serif text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.03em] leading-[1.06] sm:leading-[1.04] text-mm-ink break-words">
                Where Creativity
                <span className="block text-mm-ink">
                  Never{" "}
                  <span className="relative inline-block text-mm-gold">
                    Sleeps
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      style={{ originX: 0 }}
                      className="absolute left-0 -bottom-1 sm:-bottom-2 w-full h-[3px] sm:h-[4px] bg-mm-gold/50 rounded-full"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-mm-gold-bright">.</span>
                </span>
              </h1>
            </motion.div>
          </div>

          {/* Studio Description & Manifesto Statement */}
          <motion.div variants={itemVariants} className="max-w-2xl">
            <p className="text-base sm:text-lg md:text-xl text-mm-muted font-normal leading-relaxed">
              MotionMyth Studios is a creative studio driven by imagination, innovation, and visual excellence. 
              We transform ideas into meaningful experiences through thoughtful creativity.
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
              className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-mm-cta-bg text-mm-cta-ink hover:bg-mm-cta-hover transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-mm-canvas min-h-[48px] shrink-0"
            >
              <span>Explore Visual Disciplines</span>
              <ArrowRight
                className="w-4 h-4 text-mm-cta-arrow transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            {/* Secondary Action Button */}
            <a
              href="#about"
              onClick={(e) => handleScrollClick(e, "about")}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-mm-surface text-mm-ink border border-mm-border hover:bg-mm-pill hover:border-mm-gold transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-mm-canvas min-h-[48px] shrink-0"
            >
              <span>About Studio</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
