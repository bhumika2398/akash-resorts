"use client";

import { useSyncExternalStore } from "react";

export type Consent = "accepted" | "rejected" | "unset";
const KEY = "alr-consent";
const listeners = new Set<() => void>();

const read = (): Consent => {
  try {
    const value = localStorage.getItem(KEY);
    return value === "accepted" || value === "rejected" ? value : "unset";
  } catch {
    return "unset";
  }
};

export const saveConsent = (value: Consent) => {
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  listeners.forEach((l) => l());
};

export const useConsent = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => "unset" as const,
  );
