"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import AddonPicker from "./AddonPicker";

type State = readonly [string[], (next: string[]) => void];

const Shared = createContext<State | null>(null);

/** Lets the add-on section of a detail page and its booking panel share one choice. */
export function AddonProvider({
  initial = [],
  children,
}: {
  initial?: string[];
  children: ReactNode;
}) {
  return <Shared.Provider value={useState<string[]>(initial)}>{children}</Shared.Provider>;
}

export function useAddons(): State {
  const shared = useContext(Shared);
  const own = useState<string[]>([]);
  return shared ?? own;
}

export function SharedAddons() {
  const [value, onChange] = useAddons();
  return <AddonPicker value={value} onChange={onChange} />;
}
