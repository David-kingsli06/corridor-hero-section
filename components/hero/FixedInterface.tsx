import { CHAPTERS } from "@/lib/config";

interface FixedInterfaceProps {
  activeChapterId: number;
  progress: number;
  isDusk: boolean;
  onSelectChapter: (chapterId: number) => void;
}

export function FixedInterface({
  activeChapterId,
  progress,
  isDusk,
  onSelectChapter,
}: FixedInterfaceProps) {
  // Determine whether user has scrolled without setting state in effect
  const hasScrolled = progress > 0.02;

  const textColor = isDusk ? "text-[#F1E9DC]" : "text-[#12343B]";
  const mutedTextColor = isDusk ? "text-[#F1E9DC]/60" : "text-[#10181A]/60";
  const trackBg = isDusk ? "bg-[#F1E9DC]/20" : "bg-[#10181A]/15";
  const barColor = isDusk ? "bg-[#E2A23B]" : "bg-[#12343B]";

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {/* 1. Bottom Left: Chapter Counter with Vertical Number Roll (desktop only) */}
      <div className="hidden lg:flex items-center gap-2.5 absolute left-12 xl:left-16 bottom-8 pointer-events-auto select-none transition-colors duration-700">
        <div className="relative h-6 w-5 overflow-hidden text-sm font-sans font-medium">
          <div
            className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateY(-${(activeChapterId - 1) * 24}px)`,
            }}
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <span
                key={num}
                className={`h-6 flex items-center justify-center font-mono text-xs tracking-wider transition-colors duration-700 ${textColor}`}
              >
                0{num}
              </span>
            ))}
          </div>
        </div>

        <span className={`text-xs font-mono transition-colors duration-700 ${mutedTextColor}`}>
          /
        </span>

        <span
          className={`text-xs font-mono tracking-wider transition-colors duration-700 ${mutedTextColor}`}
        >
          05
        </span>
      </div>

      {/* 2. Right Edge: 5 Chapter Dots with Tooltips */}
      <nav
        aria-label="Chapter index navigation"
        className="absolute right-6 md:right-8 lg:right-12 top-1/2 -translate-y-1/2 flex flex-col items-end gap-5 pointer-events-auto"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = chapter.id === activeChapterId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onSelectChapter(chapter.id)}
              aria-current={isActive ? "step" : undefined}
              aria-label={`Jump to ${chapter.tag}: ${chapter.headline}`}
              className="group relative flex items-center justify-center p-2 rounded-full focus-visible:ring-2 focus-visible:ring-[#E2A23B] transition-all"
            >
              <span
                className={`absolute right-8 whitespace-nowrap px-2.5 py-1 rounded-md text-[11px] uppercase tracking-[0.16em] font-sans font-medium transition-all duration-200 pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:-translate-x-1 group-focus-visible:-translate-x-1 ${
                  isDusk
                    ? "bg-[#F1E9DC] text-[#10181A]"
                    : "bg-[#10181A] text-[#F1E9DC]"
                }`}
              >
                {chapter.tag}
              </span>

              <span
                className={`block rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? `w-2.5 h-2.5 bg-[#E2A23B] scale-125`
                    : `w-1.5 h-1.5 ${
                        isDusk
                          ? "bg-[#F1E9DC]/40 group-hover:bg-[#F1E9DC]/80"
                          : "bg-[#10181A]/30 group-hover:bg-[#10181A]/70"
                      }`
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* 3. Bottom Centre: Thin Progress Line & "Scroll to explore" cue */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-7 flex flex-col items-center gap-2 pointer-events-none select-none">
        <div
          className={`flex flex-col items-center gap-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hasScrolled ? "opacity-0 translate-y-2 pointer-events-none" : "opacity-100 translate-y-0"
          }`}
        >
          <span
            className={`text-[10px] sm:text-xs font-sans uppercase tracking-[0.25em] font-medium transition-colors duration-700 ${textColor}`}
          >
            Scroll to explore
          </span>
          <div
            className={`w-[1px] h-3.5 animate-pulse transition-colors duration-700 ${
              isDusk ? "bg-[#F1E9DC]/60" : "bg-[#12343B]/60"
            }`}
          />
        </div>

        <div
          className={`w-40 sm:w-48 h-[2px] rounded-full overflow-hidden transition-colors duration-700 ${trackBg}`}
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Story progress"
        >
          <div
            className={`h-full rounded-full transition-transform duration-100 ease-linear ${barColor}`}
            style={{
              transform: `scaleX(${progress})`,
              transformOrigin: "left center",
            }}
          />
        </div>
      </div>
    </div>
  );
}
