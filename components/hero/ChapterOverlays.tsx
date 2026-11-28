import { Chapter, CHAPTERS } from "@/lib/config";

interface ChapterOverlaysProps {
  currentFrame: number;
}

export function ChapterOverlays({ currentFrame }: ChapterOverlaysProps) {
  const getChapterVisibility = (chapter: Chapter) => {
    const margin = 10;
    const isWithinVisibleRange =
      currentFrame >= (chapter.textFrom ?? chapter.startFrame + margin) &&
      currentFrame <= chapter.endFrame - margin;

    if (chapter.id === 1 && currentFrame <= chapter.endFrame - margin) {
      return true;
    }
    if (chapter.id === 5 && currentFrame >= chapter.startFrame + margin) {
      return true;
    }

    return isWithinVisibleRange;
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {CHAPTERS.map((chapter) => {
        const isVisible = getChapterVisibility(chapter);
        const isDusk = chapter.isDusk;

        let positionClasses = "";
        let textAlignClasses = "";
        let maxWidthClasses = "max-w-xl";

        if (chapter.desktopPosition === "lower-left") {
          positionClasses =
            "left-6 md:left-16 lg:left-24 bottom-28 md:bottom-24 lg:bottom-28";
          textAlignClasses = "text-left";
        } else if (chapter.desktopPosition === "mid-left") {
          positionClasses =
            "left-6 md:left-16 lg:left-24 inset-y-0 my-auto h-fit";
          textAlignClasses = "text-left";
        } else if (chapter.desktopPosition === "top-left") {
          positionClasses =
            "left-6 md:left-16 lg:left-24 top-24 md:top-28";
          textAlignClasses = "text-left";
        } else if (chapter.desktopPosition === "top-center") {
          positionClasses =
            "inset-x-0 mx-auto top-24 md:top-28 lg:top-32";
          textAlignClasses = "text-center items-center";
          maxWidthClasses = "max-w-2xl";
        }

        const textPrimaryColor = isDusk ? "text-[#F1E9DC]" : "text-[#12343B]";
        const textMutedColor = isDusk ? "text-[#F1E9DC]/90" : "text-[#10181A]/90";
        const tagColor = isDusk ? "text-[#F2BC63]" : "text-[#5E3F17]";

        return (
          <article
            key={chapter.id}
            aria-hidden={!isVisible}
            className={`absolute ${positionClasses} flex flex-col ${textAlignClasses} w-[calc(100vw-5rem)] sm:w-full ${maxWidthClasses} transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isVisible
                ? "opacity-100 translate-y-0 pointer-events-auto"
                : "opacity-0 translate-y-6 pointer-events-none duration-300 ease-[cubic-bezier(0.4,0,1,1)]"
            }`}
          >
            {/* Soft local scrim behind text only */}
            <div
              className={`absolute -inset-x-24 -inset-y-16 -z-10 pointer-events-none transition-opacity duration-700 ${
                isDusk
                  ? "bg-[radial-gradient(closest-side,rgba(16,24,26,0.55),rgba(16,24,26,0.3)_55%,rgba(16,24,26,0))]"
                  : "bg-[radial-gradient(closest-side,rgba(241,233,220,0.75),rgba(241,233,220,0.45)_55%,rgba(241,233,220,0))]"
              } ${isVisible ? "opacity-100" : "opacity-0"}`}
              aria-hidden="true"
            />

            {/* Tag */}
            <div className="overflow-hidden mb-3">
              <span
                className={`inline-block font-sans text-xs md:text-sm font-semibold tracking-[0.22em] uppercase transition-transform duration-700 delay-100 ${tagColor} ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                }`}
              >
                {chapter.tag}
              </span>
            </div>

            {/* Headline */}
            <div className="overflow-hidden mb-2 pb-[0.5rem]">
              {chapter.id === 1 ? (
                <h1
                  className={`font-serif text-[2.75rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] text-balance font-light leading-[1.02] tracking-[-0.03em] ${textPrimaryColor} transition-transform duration-700 ${
                    isVisible ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  {chapter.headline}
                </h1>
              ) : (
                <h2
                  className={`font-serif text-[2.75rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] text-balance font-light leading-[1.02] tracking-[-0.03em] ${textPrimaryColor} transition-transform duration-700 ${
                    isVisible ? "translate-y-0" : "translate-y-full"
                  }`}
                >
                  {chapter.headline}
                </h2>
              )}
            </div>

            {/* Body */}
            <div className="overflow-hidden">
              <p
                className={`font-sans text-base sm:text-lg md:text-xl font-normal leading-relaxed text-pretty ${textMutedColor} max-w-lg transition-transform duration-700 delay-150 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                {chapter.body}
              </p>
            </div>

            {/* CTA Button in Chapter 5 */}
            {chapter.hasCta && (
              <div
                className={`mt-6 pt-2 transition-all duration-700 delay-200 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <a
                  href="mailto:hello@solenne.example"
                  tabIndex={isVisible ? undefined : -1}
                  className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#E2A23B] text-[#10181A] font-sans text-sm font-medium tracking-wide transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F1E9DC] hover:text-[#12343B] active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[#E2A23B] focus-visible:ring-offset-2"
                >
                  <span>Start a project</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
