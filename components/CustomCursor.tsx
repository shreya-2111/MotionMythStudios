"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // Track raw cursor coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics for the single glowing gold orb
  const orbX = useSpring(mouseX, { damping: 28, stiffness: 460, mass: 0.22 });
  const orbY = useSpring(mouseY, { damping: 28, stiffness: 460, mass: 0.22 });

  useEffect(() => {
    // Disable on touch-only devices (allow mouse/trackpad even on touch laptops)
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      return;
    }

    const updatePosition = (x: number, y: number) => {
      mouseX.set(x);
      mouseY.set(y);
      setIsVisible(true);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      updatePosition(e.clientX, e.clientY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePosition(e.clientX, e.clientY);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        target.closest(
          'a, button, [role="button"], input, textarea, select, label, [data-cursor="pointer"], .cursor-pointer'
        )
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[99999] rounded-full will-change-transform flex items-center justify-center max-md:hidden select-none"
      style={{
        x: orbX,
        y: orbY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isHovered ? 52 : isClicked ? 24 : 34,
        height: isHovered ? 52 : isClicked ? 24 : 34,
        border: isHovered
          ? "1.5px solid rgba(181, 142, 61, 0.9)"
          : "1px solid rgba(199, 165, 90, 0.72)",
        boxShadow: isHovered
          ? "0 0 18px rgba(199, 165, 90, 0.35)"
          : "0 0 12px rgba(199, 165, 90, 0.22)",
        opacity: isVisible ? (isHovered ? 0.95 : 1) : 0,
        scale: isClicked ? 0.85 : isHovered ? 1.06 : 1,
      }}
      transition={{
        width: { type: "spring", damping: 24, stiffness: 360 },
        height: { type: "spring", damping: 24, stiffness: 360 },
        scale: { type: "spring", damping: 24, stiffness: 400 },
        border: { duration: 0.2 },
        opacity: { duration: 0.16 },
      }}
    >
      <div
        className="w-full h-full rounded-full"
        style={{
          filter: "blur(1.5px)",
          background:
            "radial-gradient(circle, rgba(181, 142, 61, 0.95) 0%, rgba(199, 165, 90, 0.82) 28%, rgba(212, 185, 122, 0.38) 54%, rgba(199, 165, 90, 0) 76%)",
        }}
      />
    </motion.div>
  );
}
