"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { StudioServiceItem } from "@/lib/services-data";
import { SERVICE_ICON_MAP } from "./service-icons";

interface ServiceCardProps {
  service: StudioServiceItem;
  index: number;
  spanFullOnOddLast?: boolean;
  reducedMotion: boolean;
  onSelect: (service: StudioServiceItem) => void;
}

/**
 * Reusable interactive service card displaying capability metadata and roadmap trigger.
 */
export function ServiceCard({
  service,
  index,
  spanFullOnOddLast = false,
  reducedMotion,
  onSelect,
}: ServiceCardProps) {
  const Icon = SERVICE_ICON_MAP[service.iconKey];
  const visibleTags = service.tags.slice(0, 3);
  const extraCount = Math.max(0, service.tools.length - visibleTags.length);

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: reducedMotion ? 0 : 22,
        scale: reducedMotion ? 1 : 0.98,
      }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{
        duration: reducedMotion ? 0.2 : 0.55,
        delay: reducedMotion ? 0 : (index % 5) * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reducedMotion
          ? undefined
          : { y: -4, transition: { duration: 0.2, ease: "easeOut" } }
      }
      onMouseMove={handlePointerMove}
      onClick={() => onSelect(service)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(service);
        }
      }}
      tabIndex={0}
      role="button"
      aria-haspopup="dialog"
      aria-labelledby={`service-title-${service.id}`}
      className={`group relative h-full rounded-2xl bg-mm-card-nested border border-mm-border hover:border-mm-gold p-4 sm:p-5 shadow-xs hover:shadow-card transition-[border-color,box-shadow] duration-300 flex flex-col justify-between overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright ${
        spanFullOnOddLast ? "sm:col-span-2" : ""
      }`}
    >
      {/* Top animated gold hairline accent */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-mm-gold/25 via-mm-gold-bright to-mm-gold/25 origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-20"
        aria-hidden="true"
      />

      {/* Cursor-tracking gold spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background:
            "radial-gradient(300px circle at var(--mx, 50%) var(--my, 20%), var(--mm-spotlight), transparent 68%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 space-y-2.5">
        {/* Card header row: Icon + Number */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-mm-pill border border-mm-border group-hover:border-mm-gold/70 flex items-center justify-center text-mm-gold transition-colors shrink-0">
            <Icon className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
          <span className="font-mono text-[11px] font-bold text-mm-taupe group-hover:text-mm-gold-ink transition-colors">
            {service.number}
          </span>
        </div>

        {/* Service Title & Concise Summary */}
        <div className="space-y-1">
          <h4
            id={`service-title-${service.id}`}
            className="text-sm sm:text-base font-bold text-mm-ink group-hover:text-mm-gold-ink tracking-tight leading-snug transition-colors"
          >
            {service.title}
          </h4>
          <p className="text-xs text-mm-muted leading-snug">
            {service.summary}
          </p>
        </div>
      </div>

      {/* Bottom concise tags & inspect cue */}
      <div className="relative z-10 pt-3 mt-3 border-t border-mm-border/75 flex flex-col gap-2.5">
        <div className="flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md bg-mm-pill/80 border border-mm-border text-[10px] font-mono text-mm-muted transition-all duration-200 group-hover:border-mm-gold/45 group-hover:text-mm-ink"
            >
              {tag}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-mm-pill/80 border border-mm-gold/35 text-[10px] font-mono font-semibold text-mm-gold-ink">
              +{extraCount}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-[11px] font-bold text-mm-ink group-hover:text-mm-gold-ink transition-colors">
          <span>Inspect scope</span>
          <ArrowRight
            className="w-3.5 h-3.5 text-mm-gold transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.article>
  );
}
