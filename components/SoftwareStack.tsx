"use client";

import React from "react";
import { SiUnrealengine, SiCinema4D } from "react-icons/si";

// 1. Official Adobe After Effects Vector Mark
function AfterEffectsLogo({ className = "w-10 h-10 sm:w-11 sm:h-11" }: { className?: string }) {
  return (
    <svg className={`${className} rounded-xl shadow-sm flex-shrink-0`} viewBox="0 0 240 234" fill="none" aria-hidden="true">
      <path
        fill="#00005B"
        d="M42.5 0h155C221 0 240 19 240 42.5v149c0 23.5-19 42.5-42.5 42.5h-155C19 234 0 215 0 191.5v-149C0 19 19 0 42.5 0z"
      />
      <path
        fill="#9999FF"
        d="m96.4 140h-37.2l-7.6 23.6c-.2.9-1 1.5-1.9 1.4h-18.8c-1.1 0-1.4-.6-1.1-1.8l32.2-92.3c.3-1 .6-1.9 1-3.1.4-2.1.6-4.3.6-6.5-.1-.5.3-1 .8-1.1h25.9c.7 0 1.2.3 1.3.8l36.5 102c.3 1.1 0 1.6-1 1.6h-20.9c-.7.1-1.4-.4-1.6-1.1l-8.2-24zm-31.4-19.9h25.4c-.6-2.1-1.4-4.6-2.3-7.2-.9-2.7-1.8-5.6-2.7-8.6-1-3.1-1.9-6.1-2.9-9.2s-1.9-6-2.7-8.9c-.8-2.8-1.5-5.4-2.2-7.8h-.2c-.9 4.3-2 8.6-3.4 12.9-1.5 4.8-3 9.8-4.6 14.8-1.3 5.1-2.9 9.8-4.4 14z"
      />
      <path
        fill="#9999FF"
        d="m187 131h-31.7c.4 3.1 1.4 6.2 3.1 8.9 1.8 2.7 4.3 4.8 7.3 6 4 1.7 8.4 2.6 12.8 2.5 3.5-.1 7-.4 10.4-1.1 3.1-.4 6.1-1.2 8.9-2.3.5-.4.8-.2.8.8v15.3c0 .4-.1.8-.2 1.2-.2.3-.4.5-.7.7-3.2 1.4-6.5 2.4-10 3-4.7.9-9.4 1.3-14.2 1.2-7.6 0-14-1.2-19.2-3.5-4.9-2.1-9.2-5.4-12.6-9.5-3.2-3.9-5.5-8.3-6.9-13.1-1.4-4.7-2.1-9.6-2.1-14.6 0-5.4.8-10.7 2.5-15.9 1.6-5 4.1-9.6 7.5-13.7 3.3-4 7.4-7.2 12.1-9.5s10.3-3.1 16.7-3.1c5.3-.1 10.6.9 15.5 3.1 4.1 1.8 7.7 4.5 10.5 8 2.6 3.4 4.7 7.2 6 11.4 1.3 4 1.9 8.1 1.9 12.2 0 2.4-.1 4.5-.2 6.4-.2 1.9-.3 3.3-.4 4.2-.1.7-.7 1.3-1.4 1.3-.6 0-1.7.1-3.3.2-1.6.2-3.5.3-5.8.3s-4.7-.4-7.3-.4zm-31.7-14.6h21.1c2.6 0 4.5 0 5.7-.1.8-.1 1.6-.3 2.3-.8v-1c0-1.3-.2-2.5-.6-3.7-1.8-5.6-7.1-9.4-13-9.2-5.5-.3-10.7 2.6-13.3 7.6-1.2 2.3-1.9 4.7-2.2 7.2z"
      />
    </svg>
  );
}

// 2. Official Adobe Premiere Pro Vector Mark
function PremiereProLogo({ className = "w-10 h-10 sm:w-11 sm:h-11" }: { className?: string }) {
  return (
    <svg className={`${className} rounded-xl shadow-sm flex-shrink-0`} viewBox="0 0 240 234" fill="none" aria-hidden="true">
      <path
        fill="#00005B"
        d="M42.5 0h155C221 0 240 19 240 42.5v149c0 23.5-19 42.5-42.5 42.5h-155C19 234 0 215 0 191.5v-149C0 19 19 0 42.5 0z"
      />
      <path
        fill="#EA77FF"
        d="m57 164v-103c0-.7.3-1.1 1-1.1 1.7 0 3.3 0 5.6-.1 2.4-.1 4.9-.1 7.6-.2s5.6-.1 8.7-.2 6.1-.1 9.1-.1c8.2 0 15 1 20.6 3.1 5 1.7 9.6 4.5 13.4 8.2 3.2 3.2 5.7 7.1 7.3 11.4 1.5 4.2 2.3 8.5 2.3 13 0 8.6-2 15.7-6 21.3s-9.6 9.8-16.1 12.2c-6.8 2.5-14.3 3.4-22.5 3.4-2.4 0-4 0-5-.1s-2.4-.1-4.3-.1v32.1c.1.7-.4 1.3-1.1 1.4h-.4-19c-.8 0-1.2-.4-1.2-1.3zm21.8-84.7v33.6c1.4.1 2.7.2 3.9.2h5.3c3.9 0 7.8-.6 11.5-1.8 3.2-.9 6-2.8 8.2-5.3 2.1-2.5 3.1-5.9 3.1-10.3.1-3.1-.7-6.2-2.3-8.9-1.7-2.6-4.1-4.6-7-5.7-3.7-1.5-7.7-2.1-11.8-2-2.6 0-4.9 0-6.8.1-2-.1-3.4 0-4.1.1z"
      />
      <path
        fill="#EA77FF"
        d="m147 85.2h17.5c1 0 1.8.7 2.1 1.6.3.8.5 1.6.6 2.5.2 1 .4 2.1.5 3.1.1 1.1.2 2.3.2 3.6 3-3.5 6.6-6.4 10.7-8.6 4.6-2.6 9.9-3.9 15.2-3.9.7-.1 1.3.4 1.4 1.1v.4 19.5c0 .8-.5 1.1-1.6 1.1-3.6-.1-7.3.2-10.8 1-2.9.6-5.7 1.5-8.4 2.7-1.9.9-3.7 2.1-5.1 3.7v51c0 1-.4 1.4-1.3 1.4h-19.7c-.8.1-1.5-.4-1.6-1.2v-.4-55.4c0-2.4 0-4.9-.1-7.5s-.1-5.2-.2-7.8c0-2.3-.2-4.5-.4-6.8-.1-.5.2-1 .7-1.1 0-.1.2-.1.3 0z"
      />
    </svg>
  );
}

// 3. Official Adobe Photoshop Vector Mark
function PhotoshopLogo({ className = "w-10 h-10 sm:w-11 sm:h-11" }: { className?: string }) {
  return (
    <svg className={`${className} rounded-xl shadow-sm flex-shrink-0`} viewBox="0 0 240 234" fill="none" aria-hidden="true">
      <path
        fill="#001E36"
        d="M42.5 0h155C221 0 240 19 240 42.5v149c0 23.5-19 42.5-42.5 42.5h-155C19 234 0 215 0 191.5v-149C0 19 19 0 42.5 0z"
      />
      <path
        fill="#31A8FF"
        d="M54 164.1V61.2c0-.7.3-1.1 1-1.1 1.7 0 3.3 0 5.6-.1 2.4-.1 4.9-.1 7.6-.2 2.7-.1 5.6-.1 8.7-.2 3.1-.1 6.1-.1 9.1-.1 8.2 0 15 1 20.6 3.1 5 1.7 9.6 4.5 13.4 8.2 3.2 3.2 5.7 7.1 7.3 11.4 1.5 4.2 2.3 8.5 2.3 13 0 8.6-2 15.7-6 21.3-4 5.6-9.6 9.8-16.1 12.2-6.8 2.5-14.3 3.4-22.5 3.4-2.4 0-4 0-5-.1-1-.1-2.4-.1-4.3-.1v32.1c.1.7-.4 1.3-1.1 1.4-.1 0-.2 0-.4 0H55.2c-.8 0-1.2-.4-1.2-1.3zm21.8-84.7V113c1.4.1 2.7.2 3.9.2H85c3.9 0 7.8-.6 11.5-1.8 3.2-.9 6-2.8 8.2-5.3 2.1-2.5 3.1-5.9 3.1-10.3.1-3.1-.7-6.2-2.3-8.9-1.7-2.6-4.1-4.6-7-5.7-3.7-1.5-7.7-2.1-11.8-2-2.6 0-4.9 0-6.8.1-.9-.1-2.3 0-3 0.1z"
      />
      <path
        fill="#31A8FF"
        d="M192 106.9c-3-1.6-6.2-2.7-9.6-3.4-3.7-.8-7.4-1.3-11.2-1.3-2-.1-4.1.2-6 .7-1.3.3-2.4 1-3.1 2-.5.8-.8 1.8-.8 2.7 0 .9.4 1.8 1 2.6.9 1.1 2.1 2 3.4 2.7 2.3 1.2 4.7 2.3 7.1 3.3 5.4 1.8 10.6 4.3 15.4 7.3 3.3 2.1 6 4.9 7.9 8.3 1.6 3.2 2.4 6.7 2.3 10.3.1 4.7-1.3 9.4-3.9 13.3-2.8 4-6.7 7.1-11.2 8.9-4.9 2.1-10.9 3.2-18.1 3.2-4.6 0-9.1-.4-13.6-1.3-3.5-.6-7-1.7-10.2-3.2-.7-.4-1.2-1.1-1.1-1.9v-17.4c0-.3.1-.7.4-.9.3-.2.6-.1.9.1 3.9 2.3 8 3.9 12.4 4.9 3.8 1 7.8 1.5 11.8 1.5 3.8 0 6.5-.5 8.3-1.4 1.6-.7 2.7-2.4 2.7-4.2 0-1.4-.8-2.7-2.4-4-1.6-1.3-4.9-2.8-9.8-4.7-5.1-1.8-9.8-4.2-14.2-7.2-3.1-2.2-5.7-5.1-7.6-8.5-1.6-3.2-2.4-6.7-2.3-10.2 0-4.3 1.2-8.4 3.4-12.1 2.5-4 6.2-7.2 10.5-9.2 4.7-2.4 10.6-3.5 17.7-3.5 4.1 0 8.3.3 12.4.9 3 .4 5.9 1.2 8.6 2.3.4.1.8.5 1 .9.1.4.2.8.2 1.2v16.3c0 .4-.2.8-.5 1-.4.2-.9.2-1.3 0z"
      />
    </svg>
  );
}

// 4. Official Adobe Illustrator Vector Mark
function IllustratorLogo({ className = "w-10 h-10 sm:w-11 sm:h-11" }: { className?: string }) {
  return (
    <svg className={`${className} rounded-xl shadow-sm flex-shrink-0`} viewBox="0 0 250 250" fill="none" aria-hidden="true">
      <rect width="250" height="250" rx="42.74" fill="#330000" />
      <path
        fill="#FF9A00"
        d="M122.11 66.15h-37.41l-42.97 115.62h33.48l5.58-17.27h42.98l5.58 17.27h34.5l-41.73-115.62ZM102.27 135.65h-12.17l12.17-37.69 12.17 37.69h-12.17Z"
      />
      <rect x="168.12" y="90.74" width="30.98" height="91.03" fill="#FF9A00" />
      <path
        fill="#FF9A00"
        d="M200.12 74.28c.09 8.49-6.78 14.49-16.5 14.41-9.73.08-16.59-5.92-16.5-14.41-.09-8.49 6.78-14.49,16.5-14.41 9.73-.08 16.59 5.92 16.5 14.41Z"
      />
    </svg>
  );
}

// 5. Official Figma Full-Color Vector Mark
function FigmaLogo({ className = "h-10 sm:h-11 w-auto" }: { className?: string }) {
  return (
    <svg className={`${className} flex-shrink-0 drop-shadow-sm`} viewBox="0 0 38 57" fill="none" aria-hidden="true">
      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

// 6. Official Adobe Animate / Animator Vector Mark
function AnimateLogo({ className = "w-10 h-10 sm:w-11 sm:h-11" }: { className?: string }) {
  return (
    <svg className={`${className} rounded-xl shadow-sm flex-shrink-0`} viewBox="0 0 240 234" fill="none" aria-hidden="true">
      <path
        fill="#2C0000"
        d="M42.5 0h155C221 0 240 19 240 42.5v149c0 23.5-19 42.5-42.5 42.5h-155C19 234 0 215 0 191.5v-149C0 19 19 0 42.5 0z"
      />
      <path
        fill="#FF5C00"
        d="m96.4 140h-37.2l-7.6 23.6c-.2.9-1 1.5-1.9 1.4h-18.8c-1.1 0-1.4-.6-1.1-1.8l32.2-92.3c.3-1 .6-1.9 1-3.1.4-2.1.6-4.3.6-6.5-.1-.5.3-1 .8-1.1h25.9c.7 0 1.2.3 1.3.8l36.5 102c.3 1.1 0 1.6-1 1.6h-20.9c-.7.1-1.4-.4-1.6-1.1l-8.2-24zm-31.4-19.9h25.4c-.6-2.1-1.4-4.6-2.3-7.2-.9-2.7-1.8-5.6-2.7-8.6-1-3.1-1.9-6.1-2.9-9.2s-1.9-6-2.7-8.9c-.8-2.8-1.5-5.4-2.2-7.8h-.2c-.9 4.3-2 8.6-3.4 12.9-1.5 4.8-3 9.8-4.6 14.8-1.3 5.1-2.9 9.8-4.4 14z"
      />
      <path
        fill="#FF5C00"
        d="M142 85h18v11.5c4-7.5 12-12.5 22-12.5 16 0 26 10 26 26v54h-19v-48c0-8.5-5.5-14-14-14-8.5 0-14 5.5-14 14v48h-19V85z"
      />
    </svg>
  );
}

// 7. Official Blender 3D Vector Mark
function BlenderLogo({ className = "w-12 h-10 sm:w-13 sm:h-11" }: { className?: string }) {
  return (
    <svg className={`${className} flex-shrink-0 drop-shadow-sm`} viewBox="0 0 256 208" fill="none" aria-hidden="true">
      <path
        d="M117.8 82.5c-20.9 0-38.3 14.9-42.5 34.6l-67.6-33c-3-1.5-6.5.3-7.2 3.6l-.3 1.4c-.6 2.8.9 5.6 3.6 6.7l59.6 24.3c-2 6.5-2.8 13.5-2 20.8 4 35.8 35.9 61.6 71.7 57.6s61.6-35.9 57.6-71.7c-4-35.9-36-61.6-71.8-57.6l21.3-43.8c1.3-2.7.2-6-2.5-7.3l-1.3-.6c-2.7-1.3-6-.2-7.3 2.5l-21.6 44.4v.4l-11.7-22.3zm10 37.8c18.5 0 33.5 15 33.5 33.5s-15 33.5-33.5 33.5-33.5-15-33.5-33.5 15-33.5 33.5-33.5z"
        fill="#EA7600"
      />
      <circle cx="127.8" cy="153.8" r="19.5" fill="#225B99" />
    </svg>
  );
}

interface PlatformTool {
  id: string;
  name: string;
  renderLogo: () => React.ReactNode;
}

const PLATFORM_TOOLS: PlatformTool[] = [
  {
    id: "after-effects",
    name: "Adobe After Effects",
    renderLogo: () => <AfterEffectsLogo />,
  },
  {
    id: "premiere-pro",
    name: "Adobe Premiere Pro",
    renderLogo: () => <PremiereProLogo />,
  },
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    renderLogo: () => <PhotoshopLogo />,
  },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    renderLogo: () => <IllustratorLogo />,
  },
  {
    id: "figma",
    name: "Figma",
    renderLogo: () => <FigmaLogo />,
  },
  {
    id: "animator",
    name: "Adobe Animator",
    renderLogo: () => <AnimateLogo />,
  },
  {
    id: "blender",
    name: "Blender 3D",
    renderLogo: () => <BlenderLogo />,
  },
  {
    id: "unreal-engine",
    name: "Unreal Engine",
    renderLogo: () => <SiUnrealengine className="w-10 h-10 sm:w-11 sm:h-11 text-[#171717] drop-shadow-sm" />,
  },
  {
    id: "cinema-4d",
    name: "Cinema 4D",
    renderLogo: () => <SiCinema4D className="w-10 h-10 sm:w-11 sm:h-11 text-[#0066FF] drop-shadow-sm" />,
  },
];

// Four duplicated sequences grouped into two identical halves (18 items per half)
// guarantees seamless -50% translate3d looping with zero blank gaps on any screen width.
const MARQUEE_COPIES = [0, 1, 2, 3] as const;

export function SoftwareStack() {
  return (
    <section
      aria-label="Studio Creative Platforms & 3D Pipeline"
      className="w-full relative py-6 sm:py-8 bg-[#FAF9F6] border-y border-[#E6E1D7]/70 overflow-hidden"
    >
      {/* Scoped CSS keyframes & reduced-motion support for GPU-composited marquee */}
      <style>{`
        @keyframes mm-infinite-marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .mm-marquee-track {
          animation: mm-infinite-marquee 48s linear infinite;
        }

        .mm-marquee-viewport:hover .mm-marquee-track,
        .mm-marquee-viewport:focus-within .mm-marquee-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .mm-marquee-track {
            animation: none !important;
            transform: none !important;
            width: 100% !important;
            flex-wrap: wrap;
            justify-content: center;
          }

          .mm-marquee-duplicate {
            display: none !important;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-5">
        <div className="flex items-center justify-center gap-2 text-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C7A55A]" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#68655D]">
            Creative Platforms &bull; Motion &bull; 3D Production Pipeline
          </p>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C7A55A]" aria-hidden="true" />
        </div>
      </div>

      {/* Responsive Marquee Viewport with Soft Side Fade Mask */}
      <div
        className="mm-marquee-viewport relative w-full max-w-5xl mx-auto overflow-hidden pt-2 pb-8"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
        }}
      >
        <div className="mm-marquee-track flex w-max items-center will-change-transform">
          {MARQUEE_COPIES.map((copyIndex) => {
            const isPrimary = copyIndex === 0;
            return (
              <ul
                key={copyIndex}
                role="list"
                aria-hidden={isPrimary ? undefined : true}
                className={`m-0 flex list-none items-center p-0 ${
                  isPrimary ? "" : "mm-marquee-duplicate"
                }`}
              >
                {PLATFORM_TOOLS.map((tool) => (
                  <li
                    key={`${copyIndex}-${tool.id}`}
                    className="flex items-center justify-center shrink-0 px-6 sm:px-8 md:px-10"
                  >
                    <button
                      type="button"
                      tabIndex={isPrimary ? 0 : -1}
                      aria-label={isPrimary ? tool.name : undefined}
                      className="group/tool relative flex items-center justify-center h-12 sm:h-14 px-1 cursor-pointer select-none rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A55A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
                    >
                      <span className="flex items-center justify-center transition-all duration-300 ease-out group-hover/tool:scale-110 group-hover/tool:brightness-110 group-focus-visible/tool:scale-110 group-focus-visible/tool:brightness-110">
                        {tool.renderLogo()}
                      </span>

                      <span
                        role="tooltip"
                        className="pointer-events-none absolute top-[calc(100%+4px)] left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-2 py-0.5 rounded-full bg-[#FAF9F6]/95 border border-[#C7A55A]/35 text-[10px] sm:text-[11px] font-mono font-medium tracking-[0.04em] text-[#171717] opacity-0 transition-opacity duration-200 ease-out group-hover/tool:opacity-100 group-focus-visible/tool:opacity-100"
                      >
                        {tool.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            );
          })}
        </div>
      </div>
    </section>
  );
}
