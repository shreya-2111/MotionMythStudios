"use client";

import { ReactNode, useEffect, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import { ReactLenis, useLenis } from "lenis/react";
import { ScrollTrigger } from "@/lib/gsap";
import "lenis/dist/lenis.css";

/**
 * Synchronizes Lenis scroll positions with GSAP ScrollTrigger
 * to ensure parallax, reveals, and pin triggers update accurately on every tick.
 */
function ScrollTriggerSync() {
  useLenis(() => {
    ScrollTrigger.update();
  });
  return null;
}

/**
 * Global anchor link listener.
 * Automatically catches clicks on in-page hash links (<a href="#about">, etc.)
 * scrolling smoothly using Lenis.
 */
function AnchorHandler() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const handleDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;

      const anchor = (e.target as HTMLElement)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") return;

      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      lenis.scrollTo(targetEl, {
        offset: -84,
        duration: isReduced ? 0 : 1.2,
        immediate: isReduced,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      window.history.pushState(null, "", href);
    };

    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, [lenis]);

  return null;
}

export interface SmoothScrollOptions {
  offset?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Hook to trigger smooth Lenis scrolls with prefers-reduced-motion check and native fallback.
 */
export function useSmoothScroll() {
  const lenis = useLenis();

  const scrollTo = useCallback(
    (
      target: string | HTMLElement | number,
      options?: SmoothScrollOptions
    ) => {
      const isReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const offset = options?.offset ?? -84;
      const duration = isReduced ? 0 : (options?.duration ?? 1.2);
      const immediate = isReduced || Boolean(options?.immediate);

      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          duration,
          immediate,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else if (typeof window !== "undefined") {
        if (typeof target === "number") {
          window.scrollTo({
            top: target,
            behavior: immediate ? "auto" : "smooth",
          });
        } else {
          const el =
            typeof target === "string"
              ? document.querySelector<HTMLElement>(target)
              : target;
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY + offset;
            window.scrollTo({
              top,
              behavior: immediate ? "auto" : "smooth",
            });
          }
        }
      }
    },
    [lenis]
  );

  return { scrollTo, lenis };
}

export function SmoothScrollProvider({
  children,
  nonce,
}: {
  children: ReactNode;
  nonce?: string;
}) {
  return (
    <MotionConfig nonce={nonce}>
      <ReactLenis
        root
        options={{
          lerp: 0.08,
          duration: 1.2,
          smoothWheel: true,
          syncTouch: false,
          touchMultiplier: 1,
          wheelMultiplier: 1,
          autoRaf: true,
          respectReducedMotion: true,
          autoResize: true,
        }}
      >
        <ScrollTriggerSync />
        <AnchorHandler />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}

