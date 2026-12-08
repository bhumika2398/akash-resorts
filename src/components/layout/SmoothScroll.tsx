"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** The site's only scroll system. Touch devices keep native scrolling. */
export default function SmoothScroll() {
  const reduced = useReducedMotion();
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    let cancelled = false;
    import("lenis").then(({ default: LenisClass }) => {
      if (cancelled) return;
      lenis.current = new LenisClass({ autoRaf: true, lerp: 0.11, anchors: true });
    });
    return () => {
      cancelled = true;
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    lenis.current?.resize();
  }, [pathname]);

  return null;
}
