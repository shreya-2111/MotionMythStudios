import dynamic from "next/dynamic";
import { connection } from "next/server";
import { Hero } from "@/components/Hero";
import { SoftwareStack } from "@/components/SoftwareStack";

// Code-split below-the-fold sections while preserving SSR HTML for SEO & instant paint
const About = dynamic(() =>
  import("@/components/About").then((mod) => mod.About)
);
const Services = dynamic(() =>
  import("@/components/Services").then((mod) => mod.Services)
);
const Statement = dynamic(() =>
  import("@/components/Statement").then((mod) => mod.Statement)
);
const Process = dynamic(() =>
  import("@/components/Process").then((mod) => mod.Process)
);
const Showcase = dynamic(() =>
  import("@/components/Showcase").then((mod) => mod.Showcase)
);
const Contact = dynamic(() =>
  import("@/components/Contact").then((mod) => mod.Contact)
);
const Footer = dynamic(() =>
  import("@/components/Footer").then((mod) => mod.Footer)
);

export default async function Home() {
  await connection();
  return (
    <div className="flex-1 flex flex-col justify-between">
      {/* Main Content Area with Navigation Section Anchors */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 pb-16 sm:pb-24 flex flex-col gap-16 sm:gap-24 w-full outline-none"
      >
        {/* #home - Studio Hero Section */}
        <Hero />

        {/* Studio Platforms & 3D Pipeline Marquee */}
        <SoftwareStack />

        {/* #about - Studio Philosophy & Vision Section */}
        <About />

        {/* #services - Visual Disciplines Section */}
        <Services />

        {/* The Motion Mythos Statement Editorial Manifesto */}
        <Statement />

        {/* #process - Production Methodology & Collaboration */}
        <Process />

        {/* #showcase - Selected Repertory & Project Case Studies */}
        <Showcase />

        {/* #contact - Main Contact Channels & Interactive Inquiry Form */}
        <Contact />
      </main>

      {/* MotionMyth Studios Light Luxury Footer */}
      <Footer />
    </div>
  );
}
