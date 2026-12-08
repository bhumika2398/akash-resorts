"use client";

import { type ReactNode, useEffect, useState } from "react";

// The first load is never animated, so it does not delay the largest paint.
let hasNavigated = false;

export default function PageTransition({ children }: { children: ReactNode }) {
  const [animate] = useState(() => hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
