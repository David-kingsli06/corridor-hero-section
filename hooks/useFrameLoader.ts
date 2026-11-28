"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { FRAME_COUNT } from "@/lib/config";

const INITIAL_FRAMES = Math.min(30, FRAME_COUNT);
const MAX_CONCURRENT = 6;

interface FrameLoaderState {
  /** Increases as frames arrive, so the canvas knows when to redraw. */
  loadedCount: number;
  isInitialReady: boolean;
  progress: number;
  getFrame: (index: number) => HTMLImageElement | null;
}

/**
 * Loads the image sequence with limited concurrency. The first frames load in
 * order; after that, the frame nearest to the current scroll position goes next.
 * Pass `null` until the viewport is known so the wrong set is never downloaded.
 */
export function useFrameLoader(isMobile: boolean | null): FrameLoaderState {
  const [loadedCount, setLoadedCount] = useState(0);
  const [initialSettled, setInitialSettled] = useState(0);
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const wantedRef = useRef(1);

  useEffect(() => {
    if (isMobile === null) return;

    let cancelled = false;
    let active = 0;
    let settledInitial = 0;
    const pending = new Set<number>();
    for (let i = 1; i <= FRAME_COUNT; i++) pending.add(i);
    const inFlight = new Set<HTMLImageElement>();
    const folder = isMobile ? "mobile" : "desktop";

    const nextIndex = (): number | null => {
      for (let i = 1; i <= INITIAL_FRAMES; i++) {
        if (pending.has(i)) return i;
      }
      let best: number | null = null;
      let bestScore = Infinity;
      for (const i of pending) {
        // Frames ahead of the visitor matter slightly more than frames behind.
        const delta = i - wantedRef.current;
        const score = delta >= 0 ? delta : -delta * 1.5;
        if (score < bestScore) {
          best = i;
          bestScore = score;
        }
      }
      return best;
    };

    const pump = () => {
      while (!cancelled && active < MAX_CONCURRENT) {
        const index = nextIndex();
        if (index === null) return;
        pending.delete(index);
        active++;

        const img = new Image();
        inFlight.add(img);
        let attempts = 0;
        const src = `/frames/${folder}/${String(index).padStart(4, "0")}.webp`;

        // Success and failure both release the slot, so the queue cannot stall
        // and a broken frame cannot freeze the intro loader.
        const settle = (ok: boolean) => {
          if (cancelled) return;
          inFlight.delete(img);
          active--;
          if (ok) {
            // A previous set stays on screen until each frame is replaced.
            cacheRef.current.set(index, img);
            setLoadedCount((n) => n + 1);
          }
          if (index <= INITIAL_FRAMES) {
            settledInitial++;
            const settled = settledInitial;
            setInitialSettled((n) => Math.max(n, settled));
          }
          pump();
        };

        img.onload = () => settle(true);
        img.onerror = () => {
          if (attempts++ < 1) img.src = `${src}?retry`;
          else settle(false);
        };
        img.src = src;
      }
    };

    pump();

    return () => {
      cancelled = true;
      for (const img of inFlight) {
        img.onload = null;
        img.onerror = null;
      }
    };
  }, [isMobile]);

  const getFrame = useCallback((target: number): HTMLImageElement | null => {
    const index = Math.max(1, Math.min(FRAME_COUNT, Math.round(target)));
    wantedRef.current = index;
    const cache = cacheRef.current;
    const exact = cache.get(index);
    if (exact) return exact;

    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      const near = cache.get(index - offset) ?? cache.get(index + offset);
      if (near) return near;
    }
    return null;
  }, []);

  return {
    loadedCount,
    isInitialReady: initialSettled >= INITIAL_FRAMES,
    progress: Math.round((initialSettled / INITIAL_FRAMES) * 100),
    getFrame,
  };
}
