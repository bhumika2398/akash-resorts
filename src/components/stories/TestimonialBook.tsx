"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";
import { resort } from "@/data/resort";
import { type Review, reviews } from "@/data/reviews";
import { cn } from "@/lib/utils";

const invitations: readonly [IconName, string, string][] = [
  ["bird", "Your first morning", "What did the lake look like when you woke?"],
  ["window", "Under the glass", "Tell us about the sky from your bed."],
  ["roof", "Beneath the tiles", "Rain on the roof, tea at the round table."],
  ["flame", "After dark", "Who was around the fire, and what was said?"],
  ["utensils", "At the table", "The dish you would come back for."],
  ["sunset", "Five o'clock", "Where you stood when the water turned gold."],
];

const write = (
  <Link href="/gallery#share" className="btn btn-solid">
    Write this page
  </Link>
);

function ReviewPage({ review }: { review: Review }) {
  return (
    <>
      {review.rating && (
        <p className="stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {"★".repeat(review.rating)}
          <span>{"★".repeat(5 - review.rating)}</span>
        </p>
      )}
      <blockquote className={cn(review.text.length > 190 && "long")}>
        {review.text}
        {review.cut && " …"}
      </blockquote>
      <p className="signature">
        <strong>{review.name}</strong>
        <a href={resort.googleListing} target="_blank" rel="noopener noreferrer">
          {review.cut ? "Read the rest on Google" : "Google review"}
        </a>
      </p>
    </>
  );
}

const pages: readonly ReactNode[] = reviews.length
  ? reviews.map((r) => <ReviewPage key={r.name} review={r} />)
  : invitations.map(([icon, title, prompt]) => (
      <div key={title} className="invitation">
        <i>
          <Icon name={icon} size={30} />
        </i>
        <h3>{title}</h3>
        <p>{prompt}</p>
        {write}
      </div>
    ));

/** A guest book whose pages turn in 3D. On phones the pages are swiped instead. */
export default function TestimonialBook() {
  const [turned, setTurned] = useState(0);
  const [wide, setWide] = useState(false);
  const leaves = Math.ceil(pages.length / 2);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px)");
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <div className="book-wrap">
      <div className="book">
        <div className="page-face base left">
          <p className="book-kicker">The guest book</p>
          <h3>{resort.name}</h3>
          <p>
            {reviews.length
              ? "In our guests' own words. Turn the page."
              : "These pages are kept for the people who stay with us. Turn one, then add your own."}
          </p>
          <a
            className="accent"
            href={resort.googleListing}
            target="_blank"
            rel="noopener noreferrer"
          >
            Find us on Google
          </a>
        </div>
        <div className="page-face base right">
          <h3>The next page is yours</h3>
          {write}
        </div>
        {Array.from({ length: leaves }, (_, i) => {
          const flipped = i < turned;
          return (
            <div
              key={i}
              className={cn("leaf", flipped && "flipped")}
              style={{ zIndex: flipped ? i + 1 : leaves - i }}
            >
              <div className="page-face front" inert={wide && (flipped || i !== turned)}>
                {pages[2 * i]}
              </div>
              <div className="page-face back" inert={wide && (!flipped || i !== turned - 1)}>
                {pages[2 * i + 1] ?? <div className="invitation">{write}</div>}
              </div>
            </div>
          );
        })}
      </div>
      <div className="book-controls">
        <button
          type="button"
          aria-label="Previous page"
          disabled={turned === 0}
          onClick={() => setTurned((t) => t - 1)}
        >
          <Icon name="left" />
        </button>
        <span aria-live="polite">
          {turned + 1} / {leaves + 1}
        </span>
        <button
          type="button"
          aria-label="Next page"
          disabled={turned === leaves}
          onClick={() => setTurned((t) => t + 1)}
        >
          <Icon name="right" />
        </button>
      </div>
    </div>
  );
}
