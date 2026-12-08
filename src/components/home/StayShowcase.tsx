"use client";

import Link from "next/link";
import { useState } from "react";
import Photo from "@/components/ui/Photo";
import { stays } from "@/lib/booking/catalog";
import { cn } from "@/lib/utils";

/** Three doors; the one you point at, or tap, opens wide. */
export default function StayShowcase() {
  const [open, setOpen] = useState(stays[0].slug);
  return (
    <div className="doors">
      {stays.map((stay) => {
        const on = stay.slug === open;
        return (
          <article
            key={stay.slug}
            className={cn("door", on && "is-open")}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(stay.slug)}
          >
            <Photo id={stay.images[0]} sizes="(max-width: 800px) 100vw, 760px" />
            <button
              type="button"
              className="door-hit"
              aria-expanded={on}
              onClick={() => setOpen(stay.slug)}
              onFocus={() => setOpen(stay.slug)}
            >
              <span className="visually-hidden">Show {stay.name}</span>
            </button>
            <div className="door-text">
              <h3>{stay.name}</h3>
              <div className="door-more" inert={!on}>
                <p>{stay.line}</p>
              </div>
            </div>
            {on && (
              <Link href={`/stays/${stay.slug}`} className="door-link" prefetch={false}>
                <span className="visually-hidden">View {stay.name}</span>
              </Link>
            )}
          </article>
        );
      })}
    </div>
  );
}
