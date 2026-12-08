"use client";

import { useState } from "react";
import Segmented from "@/components/ui/Segmented";
import { type GalleryCategory, galleryItems } from "@/data/gallery";
import LazyPlanes from "./LazyPlanes";

type Filter = "All" | GalleryCategory;
const FILTERS: readonly Filter[] = ["All", "Stays", "Lake", "Activities", "Grounds", "Food"];

export default function GalleryView() {
  const [filter, setFilter] = useState<Filter>("All");
  const items = galleryItems.filter((i) => filter === "All" || i.category === filter);

  return (
    <>
      <div className="wrap toolbar">
        <Segmented
          label="Choose what to see"
          value={filter}
          onChange={setFilter}
          options={FILTERS.map((f) => ({ id: f, label: f }))}
        />
      </div>
      <LazyPlanes key={`planes-${filter}`} items={items} />
    </>
  );
}
