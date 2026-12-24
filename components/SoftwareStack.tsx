import React from "react";
import Image from "next/image";

interface StackTool {
  id: string;
  name: string;
  category: string;
  iconifyId: string;
  src: string;
  invertOnDark?: boolean;
  ringOnDark?: boolean;
}

/**
 * Unique verified technology & creative production tools used across MotionMyth Studios.
 * Sources verified via Iconify (Devicon, Simple Icons, and official SVG brand marks) stored locally under /public/logos/.
 */
const STACK_TOOLS: StackTool[] = [
  // Web & Software + Business Software Engineering
  {
    id: "react",
    name: "React.js",
    category: "Web & Business Software",
    iconifyId: "devicon:react",
    src: "/logos/react.svg",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Web & Software",
    iconifyId: "devicon:nextjs",
    src: "/logos/nextjs.svg",
    ringOnDark: true,
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Web & Software",
    iconifyId: "devicon:javascript",
    src: "/logos/javascript.svg",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Web & Software",
    iconifyId: "devicon:typescript",
    src: "/logos/typescript.svg",
  },
  {
    id: "html5",
    name: "HTML5",
    category: "Web & Software",
    iconifyId: "devicon:html5",
    src: "/logos/html5.svg",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Web & Software",
    iconifyId: "devicon:css3",
    src: "/logos/css3.svg",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "Web & Software",
    iconifyId: "devicon:tailwindcss",
    src: "/logos/tailwindcss.svg",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Web & Business Software",
    iconifyId: "devicon:nodejs",
    src: "/logos/nodejs.svg",
  },
  {
    id: "express",
    name: "Express.js",
    category: "Web & Software",
    iconifyId: "devicon:express",
    src: "/logos/express.svg",
    invertOnDark: true,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Web & Business Software",
    iconifyId: "devicon:mongodb",
    src: "/logos/mongodb.svg",
  },
  {
    id: "python",
    name: "Python",
    category: "Web & Business Software",
    iconifyId: "devicon:python",
    src: "/logos/python.svg",
  },
  {
    id: "django",
    name: "Django",
    category: "Web & Business Software",
    iconifyId: "logos:django-icon",
    src: "/logos/django.svg",
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Web & Business Software",
    iconifyId: "devicon:mysql",
    src: "/logos/mysql.svg",
  },

  // UI/UX & Digital Design
  {
    id: "figma",
    name: "Figma",
    category: "UI/UX & Digital Design",
    iconifyId: "devicon:figma",
    src: "/logos/figma.svg",
  },
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    category: "UI/UX & Digital Design",
    iconifyId: "devicon:photoshop",
    src: "/logos/photoshop.svg",
  },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    category: "UI/UX & Digital Design",
    iconifyId: "devicon:illustrator",
    src: "/logos/illustrator.svg",
  },
  {
    id: "canva",
    name: "Canva",
    category: "UI/UX & Digital Design",
    iconifyId: "devicon:canva",
    src: "/logos/canva.svg",
  },

  // Creative Production
  {
    id: "blender",
    name: "Blender",
    category: "Creative Production",
    iconifyId: "devicon:blender",
    src: "/logos/blender.svg",
  },
  {
    id: "unrealengine",
    name: "Unreal Engine",
    category: "Creative Production",
    iconifyId: "devicon:unrealengine",
    src: "/logos/unrealengine.svg",
    invertOnDark: true,
  },
  {
    id: "aftereffects",
    name: "Adobe After Effects",
    category: "Creative Production",
    iconifyId: "devicon:aftereffects",
    src: "/logos/aftereffects.svg",
  },
  {
    id: "premierepro",
    name: "Adobe Premiere Pro",
    category: "Creative Production",
    iconifyId: "devicon:premierepro",
    src: "/logos/premierepro.svg",
  },
  {
    id: "davinciresolve",
    name: "DaVinci Resolve",
    category: "Creative Production",
    iconifyId: "simple-icons:davinciresolve",
    src: "/logos/davinciresolve.svg",
    invertOnDark: true,
  },
];

// Two identical sequences of all 22 unique tools produce a seamless -50% translate3d infinite marquee loop.
const MARQUEE_HALVES = [0, 1] as const;

export function SoftwareStack() {
  return (
    <section
      aria-label="MotionMyth Studios Technology & Creative Tools"
      className="w-full relative py-6 sm:py-8 bg-mm-elevated/60 border-y border-mm-border/70 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-5">
        <div className="flex items-center justify-center gap-2 text-center">
          <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-mm-taupe">
            Technologies & Creative Tools
          </p>
          <span className="w-1.5 h-1.5 rounded-full bg-mm-gold" aria-hidden="true" />
        </div>
      </div>

      {/* Responsive Marquee Viewport with Soft Side Fade Mask */}
      <div
        className="mm-marquee-viewport relative w-full max-w-6xl mx-auto overflow-hidden pt-2 pb-8"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
        }}
      >
        <div className="mm-marquee-track flex w-max items-center will-change-transform">
          {MARQUEE_HALVES.map((halfIndex) => {
            const isPrimary = halfIndex === 0;
            return (
              <ul
                key={halfIndex}
                role="list"
                aria-hidden={isPrimary ? undefined : true}
                className={`m-0 flex list-none items-center p-0 ${
                  isPrimary ? "" : "mm-marquee-duplicate"
                }`}
              >
                {STACK_TOOLS.map((tool) => (
                  <li
                    key={`${halfIndex}-${tool.id}`}
                    className="flex items-center justify-center shrink-0 px-5 sm:px-7 md:px-8"
                  >
                    <button
                      type="button"
                      tabIndex={isPrimary ? 0 : -1}
                      aria-label={isPrimary ? `${tool.name} — ${tool.category}` : undefined}
                      data-iconify={tool.iconifyId}
                      className="group/tool relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 cursor-pointer select-none rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-mm-canvas"
                    >
                      <span
                        className={`flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 transition-all duration-300 ease-out group-hover/tool:scale-110 group-hover/tool:brightness-110 group-focus-visible/tool:scale-110 ${
                          tool.ringOnDark ? "rounded-full ring-1 ring-mm-border" : ""
                        }`}
                      >
                        <Image
                          src={tool.src}
                          alt={isPrimary ? tool.name : ""}
                          width={44}
                          height={44}
                          loading="eager"
                          unoptimized
                          className={`w-10 h-10 sm:w-11 sm:h-11 object-contain drop-shadow-sm ${
                            tool.invertOnDark ? "mm-invert-on-dark" : ""
                          }`}
                        />
                      </span>

                      <span
                        role="tooltip"
                        className="pointer-events-none absolute top-[calc(100%+4px)] left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-mm-surface/95 border border-mm-gold/50 text-[10px] sm:text-[11px] font-mono font-medium tracking-[0.04em] text-mm-ink opacity-0 transition-opacity duration-200 ease-out group-hover/tool:opacity-100 group-focus-visible/tool:opacity-100 shadow-xs"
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
