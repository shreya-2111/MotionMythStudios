import { Hero } from "@/components/Hero";
import { SoftwareStack } from "@/components/SoftwareStack";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Statement } from "@/components/Statement";
import { Process } from "@/components/Process";
import { Showcase } from "@/components/Showcase";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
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

        {/* Studio Platforms & 3D Pipeline Loop */}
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

