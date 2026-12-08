"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { GalleryItem } from "@/data/gallery";
import { useInView } from "@/hooks/useInView";

const placeholder = <div className="planes" style={{ minHeight: 420 }} aria-hidden="true" />;

const Planes = dynamic(() => import("./Planes"), { ssr: false, loading: () => placeholder });

/** Loads and starts the 3D planes only as the visitor approaches them. */
export default function LazyPlanes({ items }: { items: readonly GalleryItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, "600px");
  const [load, setLoad] = useState(false);
  if (near && !load) setLoad(true);
  return <div ref={ref}>{load ? <Planes items={items} /> : placeholder}</div>;
}
