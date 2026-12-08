"use client";

import { useState } from "react";
import Photo from "@/components/ui/Photo";
import { stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import StaycationCard from "./StaycationCard";

const offered = stays.filter((s) => s.staycation);

/** Pick the stay first, then see only that one. */
export default function StaycationView() {
  const [slug, setSlug] = useState(offered[0].slug);
  const stay = offered.find((s) => s.slug === slug) ?? offered[0];
  return (
    <>
      <div className="choices two">
        {offered.map((s) => (
          <button
            key={s.slug}
            type="button"
            className={cn("choice", s.slug === slug && "is-on")}
            aria-pressed={s.slug === slug}
            onClick={() => setSlug(s.slug)}
          >
            <Photo id={s.images[0]} sizes="(max-width: 700px) 90vw, 600px" decorative />
            <span>
              <small>One night with a package</small>
              <b>{s.name}</b>
              <em>{rupees(s.staycation ?? s.rate)}</em>
            </span>
          </button>
        ))}
      </div>
      <StaycationCard key={stay.slug} stay={stay} eager />
    </>
  );
}
