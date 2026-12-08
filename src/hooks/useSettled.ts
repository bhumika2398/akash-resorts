"use client";

import { useEffect, useState } from "react";

const SIGNALS = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"] as const;

/** True once the visitor does anything, or after the given delay. */
export function useSettled(delay: number): boolean {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const go = () => setSettled(true);
    const timer = setTimeout(go, delay);
    SIGNALS.forEach((s) => window.addEventListener(s, go, { once: true, passive: true }));
    return () => {
      clearTimeout(timer);
      SIGNALS.forEach((s) => window.removeEventListener(s, go));
    };
  }, [delay]);
  return settled;
}
