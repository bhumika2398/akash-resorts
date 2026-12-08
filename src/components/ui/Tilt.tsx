"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Leans towards the pointer, with a moving highlight. Touch and reduced motion stay flat. */
export default function Tilt({ className, children }: { className?: string; children: ReactNode }) {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const node = event.currentTarget;
    const box = node.getBoundingClientRect();
    node.style.setProperty("--px", String((event.clientX - box.left) / box.width));
    node.style.setProperty("--py", String((event.clientY - box.top) / box.height));
  };
  const rest = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty("--px");
    event.currentTarget.style.removeProperty("--py");
  };
  return (
    <div className={cn("tilt", className)} onPointerMove={move} onPointerLeave={rest}>
      <div className="tilt-face">{children}</div>
    </div>
  );
}
