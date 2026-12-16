"use client";
import { useEffect } from "react";
import type Lenis from "lenis";
import { usePathname } from "next/navigation";

let lenisRef: Lenis | null = null;

/**
 * Smooth wheel scrolling for mouse/trackpad users only. Touch devices keep native
 * scrolling (better INP, no extra main-thread work), and Lenis is loaded lazily
 * after the page is idle so it never competes with first paint or hydration.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let cancelled = false;
    const start = async () => {
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;
      const lenis = new LenisCtor({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenisRef = lenis;
      const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const handle = idle ? idle(() => void start(), { timeout: 2500 }) : window.setTimeout(() => void start(), 1200);
    return () => {
      cancelled = true;
      if (!idle) window.clearTimeout(handle);
      cancelAnimationFrame(raf);
      lenisRef?.destroy();
      lenisRef = null;
    };
  }, []);
  useEffect(() => {
    if (!window.location.hash) lenisRef?.scrollTo(0, { immediate: true });
  }, [pathname]);
  return null;
}
