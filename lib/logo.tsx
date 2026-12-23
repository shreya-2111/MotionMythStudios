import React from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "emblem" | "horizontal";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  goldColor?: string;
}

const sizeMap = {
  sm: { icon: "w-6 h-6", text: "text-sm", subtext: "text-[9px]" },
  md: { icon: "w-8 h-8", text: "text-base", subtext: "text-[10px]" },
  lg: { icon: "w-11 h-11", text: "text-xl", subtext: "text-xs" },
  xl: { icon: "w-16 h-16", text: "text-2xl", subtext: "text-sm" },
};

/**
 * Geometric sculpted architectural "M" emblem
 * Derived from the official MotionMyth Studios brand vector identity
 */
export function LogoEmblem({
  className,
  color = "var(--mm-gold)",
  ariaHidden = true,
  ariaLabel,
}: {
  className?: string;
  color?: string;
  ariaHidden?: boolean;
  ariaLabel?: string;
}) {
  return (
    <svg
      viewBox="145 95 550 405"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden={ariaHidden ? "true" : undefined}
      aria-label={!ariaHidden ? ariaLabel || "MotionMyth Studios Emblem" : undefined}
      role={ariaHidden ? undefined : "img"}
    >
      <path
        d="M689.1 130.2C689.1 242.3 689.1 353.4 689.1 466.1C641.9 437.5 595.6 409.5 548.4 380.9C548.4 420 548.4 458 548.4 496.3C415.4 496.3 282.9 496.3 150 496.3C150 364.3 150 232.5 150 100C282.8 100 415.5 100 548.6 100C548.7 101.4 548.9 102.8 548.9 104.3C548.8 140.1 548.8 176 548.5 211.8C548.5 213.9 547.2 216.7 545.6 218C533.6 227.2 521.3 236.1 508.6 245.5C508.5 243.6 508.3 242.2 508.3 240.8C508.3 208 508.2 175.1 508.4 142.3C508.4 137.8 507.1 136.7 502.8 136.7C401.1 136.8 299.5 136.7 197.8 136.7C195.8 136.7 193.9 136.7 191 136.7C191 141.2 191 145.1 191 149C191 246.3 191 343.7 191 441C191 444.8 191 448.7 190.9 452.5C190.8 455.5 192.1 456.6 195.1 456.6C201.6 456.5 208.1 456.6 214.6 456.6C309.9 456.5 405.3 456.5 500.6 456.4C509 456.4 508.4 457.5 508.4 448.6C508.4 420.8 508.3 392.9 508.1 365.1C508.1 361.5 509.1 359.4 512.2 357.5C523 350.9 533.7 344.2 544.3 337.1C547.1 335.2 548.8 336.3 551 337.6C578.3 353.9 605.6 370.3 632.9 386.6C637.8 389.6 642.8 392.4 648.5 395.7C648.5 332.3 648.5 269.9 648.5 206C601.4 241.5 555 276.3 508.4 311.4C481.4 293.8 454.4 276.2 426.4 258C426.4 261.7 426.4 264.1 426.4 266.5C426.4 302.8 426.4 339.2 426.5 375.5C426.5 379.2 425.5 381.5 422.3 383.7C410.5 391.7 399 400.1 386.6 408.9C386.6 334 386.6 259.8 386.6 185C392.8 189 398.7 192.8 404.6 196.7C437.4 218.1 470.2 239.5 502.8 261.1C506.5 263.5 508.9 263.8 512.7 260.9C554.2 229.3 595.7 197.7 637.5 166.5C654 153.9 671.4 142.5 689.1 130.2Z"
        fill={color}
      />
    </svg>
  );
}

export function Logo({
  variant = "full",
  size = "md",
  className,
  goldColor = "var(--mm-gold)",
}: LogoProps) {
  const currentSize = sizeMap[size];

  if (variant === "emblem") {
    return (
      <div className={cn("inline-flex items-center justify-center", className)}>
        <LogoEmblem className={currentSize.icon} color={goldColor} />
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-2 sm:gap-2.5 md:gap-3 group shrink-0 select-none", className)}>
      <div className="relative flex items-center justify-center shrink-0">
        <LogoEmblem className={currentSize.icon} color={goldColor} />
      </div>

      <div className="flex flex-col leading-none shrink-0 whitespace-nowrap">
        <span
          className={cn(
            "font-bold tracking-tight text-mm-ink uppercase transition-colors group-hover:text-mm-gold-ink whitespace-nowrap",
            currentSize.text
          )}
        >
          MotionMyth
        </span>
        <span className="sr-only"> </span>
        <span
          className={cn(
            "font-medium tracking-[0.24em] text-mm-taupe uppercase mt-0.5 whitespace-nowrap",
            currentSize.subtext
          )}
        >
          Studios
        </span>
      </div>
    </div>
  );
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

