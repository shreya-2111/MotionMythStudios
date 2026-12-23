"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-mm-canvas text-mm-ink font-sans antialiased flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-5 p-8 rounded-3xl bg-mm-surface border border-mm-border shadow-sm">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-mm-gold-ink">
            MotionMyth Studios
          </p>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-mm-ink">
            Unable to load page.
          </h1>
          <p className="text-sm text-mm-muted">
            A critical rendering error occurred. Please try refreshing the page.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-mm-cta-bg text-mm-cta-ink text-xs font-bold uppercase tracking-wider hover:bg-mm-cta-hover transition-colors cursor-pointer"
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
