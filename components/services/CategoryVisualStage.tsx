"use client";

import React from "react";
import { motion } from "framer-motion";
import { Box, Code2, Layers, PenTool, Sparkles, Workflow } from "lucide-react";
import type { CategoryVisualId } from "@/lib/services-data";

interface CategoryVisualStageProps {
  visualId: CategoryVisualId;
  reducedMotion: boolean;
}

/**
 * Minimal animated visual showcase for each of the four studio categories.
 */
export function CategoryVisualStage({
  visualId,
  reducedMotion,
}: CategoryVisualStageProps) {
  return (
    <motion.div
      initial={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 0, clipPath: "inset(8% 0% 8% 0% round 16px)", scale: 0.98 }
      }
      whileInView={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)", scale: 1 }
      }
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="group/stage relative h-40 sm:h-44 rounded-2xl bg-mm-input border border-mm-border overflow-hidden p-4 flex items-center justify-center shadow-xs"
      aria-hidden="true"
    >
      {/* Architectural dot matrix backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(var(--mm-border)_1px,transparent_1px)] [background-size:14px_14px]" />
      <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-mm-gold/10 blur-2xl group-hover/stage:bg-mm-gold/18 transition-colors duration-500" />

      <div className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-500 group-hover/stage:scale-[1.015]">
        {renderVisualScene(visualId, reducedMotion)}
      </div>
    </motion.div>
  );
}

function renderVisualScene(visualId: CategoryVisualId, reducedMotion: boolean) {
  switch (visualId) {
    case "web-software":
      return (
        <div className="relative w-full h-full flex flex-col justify-between">
          {/* Browser chrome header */}
          <div className="flex items-center justify-between pb-2 border-b border-mm-border">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-mm-gold/80" />
              <span className="w-2 h-2 rounded-full bg-mm-border" />
              <span className="w-2 h-2 rounded-full bg-mm-border" />
            </div>
            <span className="text-[9px] font-mono text-mm-taupe tracking-wider">
              app/viewport-3d.tsx
            </span>
          </div>

          {/* Code lines + Orbital 3D WebGL viewport */}
          <div className="flex-1 grid grid-cols-12 gap-3 items-center pt-2">
            <div className="col-span-6 space-y-2">
              <div className="flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-mm-gold" />
                <span className="h-2 w-16 rounded-full bg-mm-gold/60" />
              </div>
              <div className="h-2 w-full rounded-full bg-mm-pill" />
              <div className="h-2 w-4/5 rounded-full bg-mm-gold/30" />
              <div className="h-2 w-3/5 rounded-full bg-mm-pill" />
              <div className="flex gap-1.5 pt-1">
                <span className="px-2 py-0.5 rounded bg-mm-pill border border-mm-border text-[8px] font-mono text-mm-gold-ink">
                  MERN
                </span>
                <span className="px-2 py-0.5 rounded bg-mm-pill border border-mm-border text-[8px] font-mono text-mm-muted">
                  R3F
                </span>
              </div>
            </div>

            <div className="col-span-6 h-full rounded-lg bg-mm-input border border-mm-border flex items-center justify-center relative overflow-hidden">
              <motion.div
                animate={reducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border border-dashed border-mm-gold/65 flex items-center justify-center"
              >
                <div className="w-10 h-10 rounded-lg border border-mm-gold-bright/50 rotate-45" />
              </motion.div>
              <Box className="w-4 h-4 text-mm-gold-ink absolute" />
            </div>
          </div>
        </div>
      );

    case "business-software":
      return (
        <div className="relative w-full h-full flex flex-col justify-center gap-3">
          {/* Connected node architecture: CRM -> ERP Core -> API */}
          <div className="grid grid-cols-3 gap-2 items-center relative">
            <div className="p-2.5 rounded-lg bg-mm-input border border-mm-border text-center space-y-1">
              <span className="block text-[9px] font-mono text-mm-gold-ink font-bold">
                CRM
              </span>
              <span className="block h-1.5 w-10 mx-auto rounded-full bg-mm-pill" />
            </div>

            <div className="p-3 rounded-xl bg-mm-pill border border-mm-gold/70 text-center space-y-1 shadow-xs relative">
              <Workflow className="w-4 h-4 text-mm-gold mx-auto" />
              <span className="block text-[9px] font-mono text-mm-ink font-bold">
                ERP / SAAS
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-mm-input border border-mm-border text-center space-y-1">
              <span className="block text-[9px] font-mono text-mm-gold-ink font-bold">
                REST API
              </span>
              <span className="block h-1.5 w-10 mx-auto rounded-full bg-mm-gold/45" />
            </div>
          </div>

          {/* Animated telemetry sync bar */}
          <div className="space-y-1.5 px-1">
            <div className="flex items-center justify-between text-[9px] font-mono text-mm-taupe">
              <span>PIPELINE SYNC</span>
              <span className="text-mm-gold-ink font-semibold">ACTIVE</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-mm-pill overflow-hidden">
              <motion.div
                animate={
                  reducedMotion
                    ? undefined
                    : { x: ["-35%", "110%"] }
                }
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-2/5 h-full rounded-full bg-gradient-to-r from-mm-gold/30 via-mm-gold-bright to-mm-gold/30"
              />
            </div>
          </div>
        </div>
      );

    case "uiux-design":
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <motion.div
            animate={reducedMotion ? undefined : { rotate: [0, 1.5, 0, -1.5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full max-w-[260px] h-24 rounded-xl border border-dashed border-mm-gold/70 bg-mm-input p-2.5 flex flex-col justify-between"
          >
            {/* Vector artboard anchor squares */}
            <span className="absolute -top-1 -left-1 w-2 h-2 bg-mm-canvas border border-mm-gold-bright rounded-[2px]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-mm-canvas border border-mm-gold-bright rounded-[2px]" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-mm-canvas border border-mm-gold-bright rounded-[2px]" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-mm-canvas border border-mm-gold-bright rounded-[2px]" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <PenTool className="w-3.5 h-3.5 text-mm-gold" />
                <span className="text-[9px] font-mono font-bold text-mm-ink">
                  DESIGN SYSTEM
                </span>
              </div>
              <span className="text-[9px] font-mono text-mm-taupe">12-COL</span>
            </div>

            <div className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-7 space-y-1.5">
                <div className="font-serif text-sm font-semibold text-mm-ink leading-none">
                  Aa Bb Cc
                </div>
                <div className="h-1.5 w-full rounded-full bg-mm-pill" />
                <div className="h-1.5 w-3/4 rounded-full bg-mm-gold/45" />
              </div>
              <div className="col-span-5 flex items-center justify-end gap-1">
                <span className="w-4 h-8 rounded bg-mm-canvas border border-mm-border" />
                <span className="w-4 h-8 rounded bg-mm-gold" />
                <span className="w-4 h-8 rounded bg-mm-ink" />
              </div>
            </div>
          </motion.div>
        </div>
      );

    case "creative-production":
    default:
      return (
        <div className="relative w-full h-full flex flex-col justify-between">
          {/* Top Cinema & 3D Monitor Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-mm-gold" />
              <span className="text-[9px] font-mono font-bold text-mm-ink tracking-wider">
                COMP 01 // 4K 60FPS
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-mono text-mm-gold-ink">
              <Layers className="w-3 h-3" />
              <span>VFX + CGI</span>
            </div>
          </div>

          {/* Multi-track timeline bars */}
          <div className="relative rounded-lg bg-mm-input border border-mm-border p-2.5 space-y-2 overflow-hidden">
            <div className="flex items-center gap-1.5">
              <span className="w-10 text-[8px] font-mono text-mm-taupe">3D</span>
              <span className="h-2.5 w-16 rounded-sm bg-mm-pill border border-mm-border" />
              <span className="h-2.5 flex-1 rounded-sm bg-mm-gold/55" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-10 text-[8px] font-mono text-mm-taupe">MOT</span>
              <span className="h-2.5 w-24 rounded-sm bg-mm-gold/35" />
              <span className="h-2.5 flex-1 rounded-sm bg-mm-pill border border-mm-border" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-10 text-[8px] font-mono text-mm-taupe">SFX</span>
              <span className="h-2.5 w-12 rounded-sm bg-mm-pill border border-mm-border" />
              <span className="h-2.5 w-20 rounded-sm bg-mm-gold/45" />
            </div>

            {/* Animated gold playhead */}
            <motion.div
              animate={reducedMotion ? undefined : { left: ["16%", "88%", "16%"] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1 bottom-1 w-[2px] bg-mm-gold-bright rounded-full will-change-transform"
            >
              <span className="absolute -top-0.5 -left-[3px] w-2 h-2 rounded-full bg-mm-ink border border-mm-gold" />
            </motion.div>
          </div>
        </div>
      );
  }
}
