"use client";

import React from "react";
import { motion } from "framer-motion";
import type { ServiceCategory, StudioServiceItem } from "@/lib/services-data";
import { CategoryVisualStage } from "./CategoryVisualStage";
import { ServiceCard } from "./ServiceCard";

interface ServiceCategoryBlockProps {
  category: ServiceCategory;
  categoryIndex: number;
  reducedMotion: boolean;
  onSelectService: (category: ServiceCategory, service: StudioServiceItem) => void;
}

/**
 * Architectural section block presenting one of the 4 MotionMyth Studio service pillars.
 */
export function ServiceCategoryBlock({
  category,
  categoryIndex,
  reducedMotion,
  onSelectService,
}: ServiceCategoryBlockProps) {
  const isEven = categoryIndex % 2 === 1;

  return (
    <motion.section
      id={`service-category-${category.number}`}
      aria-labelledby={`category-heading-${category.id}`}
      initial={{
        opacity: 0,
        y: reducedMotion ? 0 : 28,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{
        duration: reducedMotion ? 0.2 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative rounded-3xl bg-mm-surface border border-mm-border p-5 sm:p-6 lg:p-8 shadow-card overflow-x-clip"
    >
      {/* Architectural top gold accent */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-mm-gold/60 to-transparent"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Compact Category Header, Concise Overview & Visual Stage */}
        <div
          className={`lg:col-span-5 space-y-4 ${
            isEven ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mm-pill border border-mm-border text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-mm-gold-ink">
                <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" />
                <span>Category {category.number}</span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-mm-taupe">
                {category.services.length} Services
              </span>
            </div>

            <div className="space-y-1.5">
              <h3
                id={`category-heading-${category.id}`}
                className="font-serif text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-mm-ink leading-tight break-words"
              >
                {category.title}
              </h3>

              <p className="text-xs sm:text-sm text-mm-muted leading-relaxed">
                {category.description}
              </p>
            </div>
          </div>

          <CategoryVisualStage
            visualId={category.visualId}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Service Cards Grid (2x2 on desktop) */}
        <div
          className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 ${
            isEven ? "lg:order-1" : "lg:order-2"
          }`}
        >
          {category.services.map((service, serviceIdx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={serviceIdx}
              spanFullOnOddLast={
                category.services.length % 2 === 1 &&
                serviceIdx === category.services.length - 1
              }
              reducedMotion={reducedMotion}
              onSelect={(selected) => onSelectService(category, selected)}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
