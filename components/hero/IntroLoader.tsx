"use client";

import { useEffect, useState } from "react";

interface IntroLoaderProps {
  progress: number;
  isReady: boolean;
}

export function IntroLoader({ progress, isReady }: IntroLoaderProps) {
  const [shouldRender, setShouldRender] = useState(true);
  const [isRevealing, setIsRevealing] = useState(false);

  useEffect(() => {
    if (isReady) {
      // Begin clip-path reveal
      const timer = setTimeout(() => {
        setIsRevealing(true);
      }, 350);

      // Remove from DOM after transition completes
      const unmountTimer = setTimeout(() => {
        setShouldRender(false);
      }, 1250);

      return () => {
        clearTimeout(timer);
        clearTimeout(unmountTimer);
      };
    }
  }, [isReady]);

  if (!shouldRender) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Loading experience"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F1E9DC] transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-auto ${
        isRevealing
          ? "[clip-path:inset(0_0_100%_0)] pointer-events-none"
          : "[clip-path:inset(0_0_0_0)]"
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Wordmark */}
        <div className="overflow-hidden">
          <span className="block font-serif text-3xl sm:text-4xl tracking-[0.3em] font-medium uppercase text-[#10181A] animate-fade-in">
            SOLENNE
          </span>
        </div>

        {/* Subtitle */}
        <span className="text-xs uppercase font-sans tracking-[0.2em] text-[#C9A784] font-medium">
          Architecture Studio
        </span>

        {/* Numeric progress indicator */}
        <div className="flex items-baseline gap-1 mt-4">
          <span className="font-mono text-lg font-medium text-[#12343B] tabular-nums">
            {progress}
          </span>
          <span className="font-mono text-xs text-[#12343B]/60">%</span>
        </div>

        {/* Minimalist progress bar */}
        <div className="w-32 h-[1px] bg-[#12343B]/15 overflow-hidden">
          <div
            className="h-full bg-[#12343B] transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
