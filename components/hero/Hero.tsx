"use client";

import { useState, useEffect, useCallback } from "react";
import { FRAME_COUNT, CHAPTERS } from "@/lib/config";
import { useFrameLoader } from "@/hooks/useFrameLoader";
import { CanvasEngine } from "./CanvasEngine";
import { ChapterOverlays } from "./ChapterOverlays";
import { FixedInterface } from "./FixedInterface";
import { Navigation } from "./Navigation";
import { IntroLoader } from "./IntroLoader";

export function Hero() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [activeChapterId, setActiveChapterId] = useState(1);

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const {
    loadedCount,
    isInitialReady,
    progress: loaderProgress,
    getFrame,
  } = useFrameLoader(isMobile);

  const handleProgressUpdate = useCallback(
    (progress: number, frame: number, chapterId: number) => {
      setScrollProgress(progress);
      setCurrentFrame(frame);
      setActiveChapterId(chapterId);
    },
    []
  );

  const handleSelectChapter = useCallback((chapterId: number) => {
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    if (!chapter) return;

    const heroContainer = document.getElementById("hero-scroll-container");
    if (!heroContainer) return;

    const scrollHeight = heroContainer.scrollHeight - window.innerHeight;
    const targetProgress = (chapter.startFrame - 1) / (FRAME_COUNT - 1);
    const targetScrollTop = heroContainer.offsetTop + targetProgress * scrollHeight;

    window.scrollTo({
      top: targetScrollTop,
      behavior: "smooth",
    });
  }, []);

  const isDusk = activeChapterId === 5 || currentFrame >= 381;

  return (
    <>
      <IntroLoader progress={loaderProgress} isReady={isInitialReady} />

      <Navigation isDusk={isDusk} />

      <section
        id="hero-scroll-container"
        className="relative w-full h-[800vh] bg-[#F1E9DC]"
        aria-label="SOLENNE Architectural Experience"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden select-none">
          <CanvasEngine
            onProgressUpdate={handleProgressUpdate}
            isInitialReady={isInitialReady}
            getFrame={getFrame}
            loadedCount={loadedCount}
          />

          <ChapterOverlays currentFrame={currentFrame} />

          <FixedInterface
            activeChapterId={activeChapterId}
            progress={scrollProgress}
            isDusk={isDusk}
            onSelectChapter={handleSelectChapter}
          />
        </div>
      </section>
    </>
  );
}
