"use client";

import { useSyncExternalStore } from "react";

const subscribe = (onTick: () => void) => {
  const timer = window.setInterval(onTick, 15000);
  return () => window.clearInterval(timer);
};

/** Minutes past midnight in India, whatever the visitor's own time zone. */
const minutes = () => Math.floor((Date.now() / 60000 + 330) % 1440);

/** Null until the page is running in the browser. */
export function useResortClock(): number | null {
  return useSyncExternalStore(subscribe, minutes, () => null);
}

export const clockText = (total: number) => {
  const hour = Math.floor(total / 60);
  return `${hour % 12 || 12}:${String(total % 60).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`;
};
