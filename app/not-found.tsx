import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-24 sm:py-32 bg-mm-canvas text-mm-ink">
      <div className="max-w-lg w-full text-center space-y-6 p-8 sm:p-10 rounded-3xl bg-mm-surface border border-mm-border shadow-card">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-mm-border bg-mm-pill text-[11px] font-mono uppercase tracking-[0.2em] text-mm-gold-ink">
          <span>404 • Route Not Found</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-mm-ink">
          This frame doesn&apos;t exist.
        </h1>

        <p className="text-sm text-mm-muted leading-relaxed">
          The page or asset you requested may have moved or is unavailable. Return to the studio showcase to continue exploring MotionMyth Studios.
        </p>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider hover:bg-mm-cta-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-mm-gold-bright"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-mm-cta-arrow" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
