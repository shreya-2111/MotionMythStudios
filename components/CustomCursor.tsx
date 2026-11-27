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

  // Smooth spring physics for fluid follower motion
  const springConfig = { damping: 28, stiffness: 450, mass: 0.2 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Disable listener on coarse/touch screens
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);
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

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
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
      className="fixed top-0 left-0 pointer-events-none z-[99999] rounded-full will-change-transform flex items-center justify-center max-md:hidden"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isHovered ? 34 : isClicked ? 10 : 14,
        height: isHovered ? 34 : isClicked ? 10 : 14,
        backgroundColor: isHovered
          ? "rgba(199, 165, 90, 0.22)"
          : isClicked
          ? "#B39247"
          : "#C7A55A",
        border: isHovered
          ? "1.5px solid #C7A55A"
          : "1px solid rgba(199, 165, 90, 0.4)",
        boxShadow: isHovered
          ? "0 0 16px rgba(199, 165, 90, 0.45)"
          : "0 0 10px rgba(199, 165, 90, 0.35)",
        opacity: isVisible ? 1 : 0,
      }}
      transition={{
        width: { type: "spring", damping: 22, stiffness: 360 },
        height: { type: "spring", damping: 22, stiffness: 360 },
        opacity: { duration: 0.15 },
        backgroundColor: { duration: 0.2 },
        border: { duration: 0.2 },
      }}
    >
      {/* Subtle inner accent center dot when hovering interactive targets */}
      {isHovered && (
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="w-1.5 h-1.5 rounded-full bg-[#C7A55A]"
        />
      )}
    </motion.div>
  );
}
