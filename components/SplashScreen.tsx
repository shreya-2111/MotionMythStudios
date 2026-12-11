"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useSmoothScroll } from "@/lib/scroll";

const EMBLEM_PATH =
  "M689.1 130.2C689.1 242.3 689.1 353.4 689.1 466.1C641.9 437.5 595.6 409.5 548.4 380.9C548.4 420 548.4 458 548.4 496.3C415.4 496.3 282.9 496.3 150 496.3C150 364.3 150 232.5 150 100C282.8 100 415.5 100 548.6 100C548.7 101.4 548.9 102.8 548.9 104.3C548.8 140.1 548.8 176 548.5 211.8C548.5 213.9 547.2 216.7 545.6 218C533.6 227.2 521.3 236.1 508.6 245.5C508.5 243.6 508.3 242.2 508.3 240.8C508.3 208 508.2 175.1 508.4 142.3C508.4 137.8 507.1 136.7 502.8 136.7C401.1 136.8 299.5 136.7 197.8 136.7C195.8 136.7 193.9 136.7 191 136.7C191 141.2 191 145.1 191 149C191 246.3 191 343.7 191 441C191 444.8 191 448.7 190.9 452.5C190.8 455.5 192.1 456.6 195.1 456.6C201.6 456.5 208.1 456.6 214.6 456.6C309.9 456.5 405.3 456.5 500.6 456.4C509 456.4 508.4 457.5 508.4 448.6C508.4 420.8 508.3 392.9 508.1 365.1C508.1 361.5 509.1 359.4 512.2 357.5C523 350.9 533.7 344.2 544.3 337.1C547.1 335.2 548.8 336.3 551 337.6C578.3 353.9 605.6 370.3 632.9 386.6C637.8 389.6 642.8 392.4 648.5 395.7C648.5 332.3 648.5 269.9 648.5 206C601.4 241.5 555 276.3 508.4 311.4C481.4 293.8 454.4 276.2 426.4 258C426.4 261.7 426.4 264.1 426.4 266.5C426.4 302.8 426.4 339.2 426.5 375.5C426.5 379.2 425.5 381.5 422.3 383.7C410.5 391.7 399 400.1 386.6 408.9C386.6 334 386.6 259.8 386.6 185C392.8 189 398.7 192.8 404.6 196.7C437.4 218.1 470.2 239.5 502.8 261.1C506.5 263.5 508.9 263.8 512.7 260.9C554.2 229.3 595.7 197.7 637.5 166.5C654 153.9 671.4 142.5 689.1 130.2Z";

function getStatusText(val: number) {
  if (val <= 10) return "INITIALIZING STUDIO PIPELINE CORE...";
  if (val <= 30) return "CALIBRATING 3D SPATIAL & CAMERA RIGS...";
  if (val <= 50) return "INGESTING PBR SHADERS & PHOTOREAL LIGHTING...";
  if (val <= 70) return "ORCHESTRATING MOTION & KINETIC GRAPHICS...";
  if (val <= 85) return "COMPOSITING CINEMATIC VFX & 4K GRADES...";
  return "STUDIO SUITE ONLINE • CREATIVE EXCELLENCE READY";
}

export function SplashScreen() {
  const shouldReduceMotion = useReducedMotion();
  const { lenis } = useSmoothScroll();
  const [isVisible, setIsVisible] = useState(true);
  const statusTextRef = useRef<HTMLSpanElement>(null);
  const percentTextRef = useRef<HTMLSpanElement>(null);
  const progressTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Lock scrolling when splash screen is active and ensure cleanup on unmount
  useEffect(() => {
    if (isVisible) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [isVisible, lenis]);

  // Only restore scrolling once the exit curtain has completely slid off screen
  const handleExitComplete = () => {
    lenis?.start();
    document.body.style.overflow = "";
  };

  // Cinematic progress counter pacing (~5.5s) updated via refs to avoid 100x React re-renders
  useEffect(() => {
    if (!isVisible) return;

    if (shouldReduceMotion) {
      const quickTimer = setTimeout(() => {
        setIsVisible(false);
      }, 500);
      return () => clearTimeout(quickTimer);
    }

    const duration = 5500;
    const startTime = performance.now();
    let maxPercent = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;
    let frameId = 0;

    const applyProgress = (pct: number) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`;
      }
      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
      }
      if (statusTextRef.current) {
        statusTextRef.current.textContent = getStatusText(pct);
      }
      if (progressTrackRef.current) {
        progressTrackRef.current.setAttribute("aria-valuenow", String(pct));
      }
    };

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const raw = Math.min(Math.max(elapsed / duration, 0), 1);
      const easeProgress = raw * raw * (3 - 2 * raw);
      const currentPercent = Math.min(100, Math.max(0, Math.round(easeProgress * 100)));

      if (currentPercent > maxPercent) {
        maxPercent = currentPercent;
        applyProgress(maxPercent);
      }

      if (raw < 1) {
        frameId = requestAnimationFrame(updateProgress);
      } else {
        applyProgress(100);
        holdTimer = setTimeout(() => {
          setIsVisible(false);
        }, 700);
      }
    };

    frameId = requestAnimationFrame(updateProgress);
    return () => {
      cancelAnimationFrame(frameId);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [isVisible, shouldReduceMotion]);

  // Keyboard shortcut (Escape / Space / Enter) to skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "Escape" || e.key === " " || e.key === "Enter") && isVisible) {
        e.preventDefault();
        setIsVisible(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isVisible]);

  return (
    <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
      {isVisible && (
        <motion.div
          key="motionmyth-splash"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: {
              duration: 0.9,
              ease: [0.77, 0, 0.175, 1], // Luxury cubic bezier curtain lift
            },
          }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between p-6 sm:p-10 md:p-12 bg-[#15141A] text-[#FAF9F6] select-none overflow-hidden touch-none"
          data-lenis-prevent="true"
          role="dialog"
          aria-modal="true"
          aria-label="MotionMyth Studios Loading Animation"
        >
          {/* Ambient Caustic Gold Centerpiece Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[580px] h-[340px] sm:h-[580px] rounded-full bg-[#C7A55A]/14 blur-[120px] pointer-events-none"
            aria-hidden="true"
          />

          {/* Luxury Architectural Background Grid Pattern */}
          <div
            className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF9F6_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"
            aria-hidden="true"
          />

          {/* Bottom Golden Edge Highlight on Exit Curtain */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C7A55A] to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Top Bar: Studio Coordinates */}
          <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.2em] text-[#8E8B83]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C7A55A] animate-pulse" />
              <span>MM // 2026 • DIRECTORS SUITE</span>
            </div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-[#68655D]">
              CREATIVE VISUAL PRODUCTION
            </div>
          </div>

          {/* Center Stage: Animated Emblem & Brand Typography */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto space-y-7 sm:space-y-9">
            {/* The Sculpted Architectural "M" Emblem with Breathing Scale & Specular Shimmer */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{
                scale: [0.94, 1.03, 1],
                opacity: 1,
              }}
              transition={{
                duration: 2.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex items-center justify-center"
            >
              {/* Pulsing Volumetric Light Halo behind Emblem */}
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{
                  scale: [0.9, 1.15, 1],
                  opacity: [0.25, 0.65, 0.45],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
                className="absolute w-44 h-44 sm:w-60 sm:h-60 rounded-full bg-[#C7A55A]/25 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <svg
                viewBox="130 80 580 435"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 shrink-0 drop-shadow-[0_0_35px_rgba(199,165,90,0.4)]"
                aria-hidden="true"
              >
                <defs>
                  {/* Metallic Polished Gold Gradient for Solid Logo Fill */}
                  <linearGradient id="splashGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF2D6" />
                    <stop offset="25%" stopColor="#E5C77D" />
                    <stop offset="50%" stopColor="#C7A55A" />
                    <stop offset="75%" stopColor="#96742E" />
                    <stop offset="100%" stopColor="#5E4519" />
                  </linearGradient>

                  {/* Specular Platinum-Silver Light Beam Gradient */}
                  <linearGradient id="silverSliverGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                    <stop offset="20%" stopColor="#CBD5E1" stopOpacity="0.25" />
                    <stop offset="44%" stopColor="#F8FAFC" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="56%" stopColor="#F8FAFC" stopOpacity="0.85" />
                    <stop offset="80%" stopColor="#CBD5E1" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>

                  {/* Silhouette Mask strictly constraining the silver gleam to the logo surface */}
                  <mask id="emblemSilverMask">
                    <path d={EMBLEM_PATH} fill="#FFFFFF" />
                  </mask>

                  {/* Luminous Gold Bloom Filter */}
                  <filter id="goldBloom" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* 1. DRAW LINES ONLY (100% Transparent inside — NO fill while lines are drawing) */}
                <motion.path
                  d={EMBLEM_PATH}
                  fill="none"
                  stroke="#FFEEC2"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#goldBloom)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: 1,
                    opacity: 1,
                  }}
                  transition={{
                    pathLength: {
                      delay: 0.2,
                      duration: 2.0,
                      ease: [0.25, 0.1, 0.25, 1],
                    },
                    opacity: {
                      delay: 0.2,
                      duration: 0.4,
                    },
                  }}
                />

                {/* 2. SOLID METALLIC GOLD FILL (Fills up ONLY AFTER line drawing is fully completed) */}
                <motion.path
                  d={EMBLEM_PATH}
                  fill="url(#splashGoldGradient)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: 2.15, // Activates strictly after the lines finish drawing
                    duration: 0.75,
                    ease: "easeOut",
                  }}
                />

                {/* 3. CINEMATIC SILVER LINE SWEEP (Appears ONLY WHEN logo is fully filled, glints across slowly and gracefully, disappears and exits past the logo) */}
                <g mask="url(#emblemSilverMask)">
                  <g transform="rotate(22 420 300)">
                    <motion.rect
                      y="-200"
                      width="65"
                      height="900"
                      fill="url(#silverSliverGradient)"
                      initial={{ x: -450, opacity: 0 }}
                      animate={{
                        x: [-450, 1150],
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        x: {
                          delay: 2.95,
                          duration: 2.5, // Exactly 2.5s duration as requested
                          ease: [0.25, 0.1, 0.25, 1],
                        },
                        opacity: {
                          delay: 2.95,
                          duration: 2.5,
                          times: [0, 0.1, 0.9, 1],
                        },
                      }}
                    />
                  </g>
                </g>
              </svg>
            </motion.div>

            {/* Typography Choreography */}
            <div className="flex flex-col items-center text-center space-y-1.5">
              <motion.div
                initial={{ opacity: 0, y: 16, letterSpacing: "0.12em" }}
                animate={{
                  opacity: 1,
                  y: 0,
                  letterSpacing: "0.28em",
                }}
                transition={{
                  delay: 1.6,
                  duration: 1.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-[#FAF9F6] tracking-[0.28em] ml-[0.28em]"
              >
                MotionMyth
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12, letterSpacing: "0.25em" }}
                animate={{
                  opacity: 1,
                  y: 0,
                  letterSpacing: "0.55em",
                }}
                transition={{
                  delay: 2.2,
                  duration: 1.0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-[11px] sm:text-xs font-mono font-semibold uppercase text-[#C7A55A] tracking-[0.55em] ml-[0.55em]"
              >
                Studios
              </motion.div>

              {/* Italic Manifesto Tagline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 2.9,
                  duration: 0.9,
                }}
                className="font-serif italic text-xs sm:text-sm text-[#8E8B83] pt-2"
              >
                &ldquo;Where Creativity Never Sleeps.&rdquo;
              </motion.p>
            </div>
          </div>

          {/* Bottom Stage: Progress Bar & Telemetry Status */}
          <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center space-y-3">
            {/* Top Telemetry Row: Status & Live Counter */}
            <div className="w-full flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-wider">
              <span ref={statusTextRef} className="text-[#8E8B83] transition-colors">
                INITIALIZING STUDIO PIPELINE CORE...
              </span>
              <span ref={percentTextRef} className="text-[#C7A55A] font-bold tabular-nums">
                00%
              </span>
            </div>

            {/* Glowing Razor-Thin Progress Track */}
            <div
              ref={progressTrackRef}
              className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative"
              role="progressbar"
              aria-label="MotionMyth Studios loading progress"
              aria-valuenow={0}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                ref={progressBarRef}
                className="h-full bg-gradient-to-r from-[#C7A55A]/40 via-[#FFF2D6] to-[#C7A55A] rounded-full shadow-[0_0_10px_rgba(199,165,90,0.85)] transition-[width] duration-75 ease-linear"
                style={{ width: "0%" }}
              />
            </div>

            {/* Subtle Studio Location Signature */}
            <div className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#68655D] pt-1">
              AHMEDABAD, GUJARAT, INDIA • GLOBAL VISUAL DELIVERY
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
