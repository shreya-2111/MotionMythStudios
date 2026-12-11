"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FAF9F6] text-[#171717] font-sans antialiased flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-5 p-8 rounded-3xl bg-white border border-[#E6E1D7] shadow-sm">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C7A55A]">
            MotionMyth Studios
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#171717]">
            Unable to load page.
          </h1>
          <p className="text-sm text-[#68655D]">
            A critical rendering error occurred. Please try refreshing the page.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#171717] text-[#FAF9F6] text-xs font-bold uppercase tracking-wider hover:bg-[#262626] transition-colors cursor-pointer"
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
