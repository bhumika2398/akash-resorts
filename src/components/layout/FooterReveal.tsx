"use client";

import { useMotionValueEvent, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** The footer waits under the page and fades up as the content lifts off it. */
export default function FooterReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const size = useRef({ footer: 0, max: 0 });
  const [fits, setFits] = useState(false);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [near, setNear] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const { footer, max } = size.current;
    setNear(max - y < footer + 300);
  });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      size.current = {
        footer: node.offsetHeight,
        max: document.documentElement.scrollHeight - window.innerHeight,
      };
      // A footer taller than the screen cannot be sticky without hiding its top.
      setFits(node.offsetHeight <= window.innerHeight);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const reveal = fits && !reduced;
  const opacity = useTransform(scrollY, (y) => {
    const { footer, max } = size.current;
    if (!footer) return 1;
    return 0.25 + 0.75 * Math.min(1, Math.max(0, 1 - (max - y) / footer));
  });

  return (
    <div
      ref={ref}
      className="footer-shell"
      data-reveal={reveal}
      data-near={near}
      onFocusCapture={() => {
        if (reveal) window.scrollTo({ top: document.documentElement.scrollHeight });
      }}
    >
      <m.div style={reveal ? { opacity } : undefined}>{children}</m.div>
    </div>
  );
}
