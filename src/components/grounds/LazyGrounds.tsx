"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";

const placeholder = <div className="atlas-wait" aria-hidden="true" />;

const Grounds = dynamic(() => import("./Grounds"), { ssr: false, loading: () => placeholder });

/** Draws the map only as the visitor approaches it. */
export default function LazyGrounds() {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, "600px");
  const [load, setLoad] = useState(false);
  if (near && !load) setLoad(true);
  return <div ref={ref}>{load ? <Grounds /> : placeholder}</div>;
}
