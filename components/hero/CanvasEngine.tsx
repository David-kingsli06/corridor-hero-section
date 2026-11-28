"use client";

import { useEffect, useRef, useCallback } from "react";
import { FRAME_COUNT, CHAPTERS, JUMP_FRAMES } from "@/lib/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CanvasEngineProps {
  onProgressUpdate: (progress: number, currentFrame: number, activeChapterId: number) => void;
  isInitialReady: boolean;
  getFrame: (index: number) => HTMLImageElement | null;
  loadedCount: number;
}

function calculateHaze(frame: number) {
  let maxOpacity = 0;
  const RADIUS = 4;
  for (const jump of JUMP_FRAMES) {
    const dist = Math.abs(frame - jump);
    if (dist <= RADIUS) {
      const factor = 1 - dist / RADIUS;
      const op = factor * 0.38;
      if (op > maxOpacity) maxOpacity = op;
    }
  }
  return maxOpacity;
}

export function CanvasEngine({
  onProgressUpdate,
  isInitialReady,
  getFrame,
  loadedCount,
}: CanvasEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const targetFrameRef = useRef(1);
  const currentFrameRef = useRef(1);
  const lastDrawnRef = useRef("");
  const lastTimestampRef = useRef<number | null>(null);
  const isOffScreenRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  // Draw current frame with "cover" maths and devicePixelRatio
  const drawFrame = useCallback(
    (frameIndex: number, hazeOpacity = 0) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const img = getFrame(frameIndex);
      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        lastDrawnRef.current = "";
      }

      // Skip only when the same image, size and haze are already on screen.
      const key = `${img.src}|${pixelWidth}x${pixelHeight}|${hazeOpacity.toFixed(3)}`;
      if (lastDrawnRef.current === key) return;
      lastDrawnRef.current = key;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Determine cover dimensions
      const imgWidth = img.naturalWidth || 1280;
      const imgHeight = img.naturalHeight || 712;
      const imgAspect = imgWidth / imgHeight;
      const canvasAspect = width / height;

      let drawWidth = width;
      let drawHeight = height;
      let offsetX = 0;
      let offsetY = 0;

      const activeChapter =
        CHAPTERS.find(
          (c) => frameIndex >= c.startFrame && frameIndex <= c.endFrame
        ) || CHAPTERS[0];

      if (canvasAspect > imgAspect) {
        drawWidth = width;
        drawHeight = width / imgAspect;
        offsetY = (height - drawHeight) * 0.5;
      } else {
        drawHeight = height;
        drawWidth = height * imgAspect;
        const focalX = canvasAspect < 1 ? activeChapter.mobileFocalX : 0.5;
        offsetX = (width - drawWidth) * focalX;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

      if (hazeOpacity > 0.001) {
        ctx.fillStyle = `rgba(234, 224, 208, ${hazeOpacity})`;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.restore();
    },
    [getFrame]
  );

  useEffect(() => {
    const renderLoop = (timestamp: number) => {
      if (isOffScreenRef.current) {
        animationFrameRef.current = null;
        return;
      }

      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp;
      }
      const dt = Math.min((timestamp - lastTimestampRef.current) / 1000, 0.1);
      lastTimestampRef.current = timestamp;

      if (prefersReducedMotion) {
        const activeChapter =
          CHAPTERS.find(
            (c) =>
              targetFrameRef.current >= c.startFrame &&
              targetFrameRef.current <= c.endFrame
          ) || CHAPTERS[0];
        const stillFrame = (activeChapter.textFrom ?? activeChapter.startFrame) + 15;
        drawFrame(stillFrame, 0);
        animationFrameRef.current = null;
        return;
      }

      const lerpSpeed = 1 - Math.pow(1 - 0.09, dt * 60);
      const diff = targetFrameRef.current - currentFrameRef.current;

      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * lerpSpeed;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      const displayFrame = Math.round(currentFrameRef.current);
      const haze = calculateHaze(currentFrameRef.current);

      drawFrame(displayFrame, haze);

      if (Math.abs(targetFrameRef.current - currentFrameRef.current) < 0.02) {
        currentFrameRef.current = targetFrameRef.current;
        animationFrameRef.current = null;
        return;
      }

      animationFrameRef.current = requestAnimationFrame(renderLoop);
    };

    const handleScroll = () => {
      const heroContainer = document.getElementById("hero-scroll-container");
      if (!heroContainer) return;

      const rect = heroContainer.getBoundingClientRect();
      const scrollHeight = heroContainer.scrollHeight - window.innerHeight;
      const scrolled = -rect.top;

      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        isOffScreenRef.current = true;
        return;
      } else {
        isOffScreenRef.current = false;
      }

      const progress = Math.max(0, Math.min(1, scrolled / scrollHeight));
      const targetFrame = Math.max(
        1,
        Math.min(FRAME_COUNT, Math.round(progress * (FRAME_COUNT - 1)) + 1)
      );

      targetFrameRef.current = targetFrame;

      const activeChapter =
        CHAPTERS.find(
          (c) => targetFrame >= c.startFrame && targetFrame <= c.endFrame
        ) || CHAPTERS[0];

      onProgressUpdate(progress, targetFrame, activeChapter.id);

      if (!animationFrameRef.current) {
        lastTimestampRef.current = null;
        animationFrameRef.current = requestAnimationFrame(renderLoop);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [drawFrame, onProgressUpdate, prefersReducedMotion]);

  // Repaint what should be on screen when a closer frame arrives.
  useEffect(() => {
    if (animationFrameRef.current) return;
    if (prefersReducedMotion) {
      const chapter =
        CHAPTERS.find(
          (c) =>
            targetFrameRef.current >= c.startFrame &&
            targetFrameRef.current <= c.endFrame
        ) || CHAPTERS[0];
      drawFrame((chapter.textFrom ?? chapter.startFrame) + 15, 0);
      return;
    }
    drawFrame(
      Math.round(currentFrameRef.current),
      calculateHaze(currentFrameRef.current)
    );
  }, [loadedCount, isInitialReady, drawFrame, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
      aria-hidden="true"
    />
  );
}
