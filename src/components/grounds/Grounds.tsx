"use client";

import Link from "next/link";
import { type PointerEvent, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import type { MediaId } from "@/data/media";
import { getStay } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import ResortIllustration from "./ResortIllustration";

interface Spot {
  id: string;
  name: string;
  /** Position on the 1000 by 680 drawing. */
  x: number;
  y: number;
  photo: MediaId;
  text: string;
  href: string;
  link: string;
}

const stay = (slug: string, x: number, y: number, photo: MediaId, text: string): Spot => {
  const data = getStay(slug)!;
  return {
    id: slug,
    name: data.name,
    x,
    y,
    photo,
    text: `${text} ${rupees(data.rate)} a night.`,
    href: `/stays/${slug}`,
    link: "See this stay",
  };
};

const SPOTS: readonly Spot[] = [
  {
    id: "lake",
    name: "The lake",
    x: 500,
    y: 168,
    photo: "lake-sunset-hills",
    text: "The water at the edge of the property, with a wooded hill across it.",
    href: "/gallery",
    link: "See the lake in pictures",
  },
  stay("la-maison-rouge", 318, 388, "rouge-night", "Red brick under a tiled roof."),
  stay("maison-de-verre", 540, 384, "glass-house-exterior", "Our A-frame glass house."),
  stay("le-rocher-villa", 160, 348, "villa-exterior", "Raised among the mango and palm trees."),
  {
    id: "ropes",
    name: "Rope course",
    x: 792,
    y: 450,
    photo: "rope-bridge",
    text: "Ziplining, multi-vine, hanging and Burma bridges and a high beam.",
    href: "/adventure",
    link: "See the adventure",
  },
  {
    id: "pool",
    name: "The pool",
    x: 488,
    y: 524,
    photo: "pool-wide",
    text: "The blue-tiled pool among the palms, part of every package.",
    href: "/packages",
    link: "See packages",
  },
  {
    id: "bonfire",
    name: "Bonfire circle",
    x: 662,
    y: 428,
    photo: "bonfire",
    text: "Benches around the fire as the light goes.",
    href: "/packages",
    link: "See evening packages",
  },
  {
    id: "steps",
    name: "Stone steps",
    x: 278,
    y: 512,
    photo: "stone-steps",
    text: "Steps climbing between the palms and thick green trees.",
    href: "/gallery",
    link: "Walk the grounds",
  },
  {
    id: "mango-lawn",
    name: "Mango lawn",
    x: 806,
    y: 566,
    photo: "mango-lawn",
    text: "A shaded lawn under low mango branches.",
    href: "/adventure#games",
    link: "See the games",
  },
  {
    id: "garden-path",
    name: "Garden path",
    x: 498,
    y: 620,
    photo: "garden-path",
    text: "The red earth path through the garden, shaded by mango and palm.",
    href: "/about",
    link: "About the place",
  },
];

const ZOOMS = [1, 1.7, 2.6];

/** Keeps the drawing covering its frame. Offsets are percentages of the frame. */
const hold = (value: number, zoom: number) => Math.min(0, Math.max(100 - 100 * zoom, value));
const centred = (spot: { x: number; y: number }, zoom: number) => ({
  zoom,
  x: hold(50 - (spot.x / 10) * zoom, zoom),
  y: hold(50 - (spot.y / 6.8) * zoom, zoom),
});

/** An illustrated map of the grounds: pick a place, zoom in and drag around. */
export default function Grounds() {
  const [view, setView] = useState({ zoom: 1, x: 0, y: 0 });
  const [picked, setPicked] = useState<string>();
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const spot = SPOTS.find((s) => s.id === picked);

  const choose = (next: Spot) => {
    setPicked(next.id);
    setView(centred(next, ZOOMS[1]));
  };
  const reset = () => {
    setPicked(undefined);
    setView({ zoom: 1, x: 0, y: 0 });
  };
  const step = (by: 1 | -1) => {
    const index = ZOOMS.indexOf(view.zoom);
    const zoom = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, index + by))];
    // Keep whatever is in the middle of the frame in the middle.
    const middle = {
      x: ((50 - view.x) / view.zoom) * 10,
      y: ((50 - view.y) / view.zoom) * 6.8,
    };
    setView(centred(middle, zoom));
  };

  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (view.zoom === 1 || (event.target as HTMLElement).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY };
    setDragging(true);
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const from = drag.current;
    if (!from) return;
    const box = event.currentTarget.getBoundingClientRect();
    const dx = ((event.clientX - from.x) / box.width) * 100;
    const dy = ((event.clientY - from.y) / box.height) * 100;
    drag.current = { x: event.clientX, y: event.clientY };
    setView((v) => ({ zoom: v.zoom, x: hold(v.x + dx, v.zoom), y: hold(v.y + dy, v.zoom) }));
  };
  const up = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <figure className="grounds">
      <div className="atlas">
        <div
          className="atlas-frame"
          data-zoomed={view.zoom > 1}
          data-dragging={dragging}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
        >
          <div
            className="atlas-sheet"
            style={{ transform: `translate(${view.x}%, ${view.y}%) scale(${view.zoom})` }}
          >
            <ResortIllustration />
            {SPOTS.map((s) => (
              <button
                key={s.id}
                type="button"
                className="pin"
                aria-label={s.name}
                aria-pressed={s.id === picked}
                style={{
                  left: `${s.x / 10}%`,
                  top: `${s.y / 6.8}%`,
                  transform: `translate(-50%, -50%) scale(${1 / view.zoom})`,
                }}
                onClick={() => choose(s)}
              >
                <i aria-hidden="true" />
                <span>{s.name}</span>
              </button>
            ))}
          </div>
          <div className="atlas-zoom">
            <button
              type="button"
              aria-label="Zoom in"
              disabled={view.zoom === ZOOMS[ZOOMS.length - 1]}
              onClick={() => step(1)}
            >
              +
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              disabled={view.zoom === 1}
              onClick={() => step(-1)}
            >
              −
            </button>
            <button type="button" className="atlas-reset" onClick={reset}>
              Reset
            </button>
          </div>
        </div>

        <div className="atlas-card" aria-live="polite">
          {spot ? (
            <div key={spot.id} className="atlas-spot">
              <Photo id={spot.photo} sizes="(max-width: 899px) 100vw, 340px" />
              <h3>{spot.name}</h3>
              <p>{spot.text}</p>
              <Link href={spot.href} className="more-link" prefetch={false}>
                {spot.link}
                <Icon name="right" size={16} />
              </Link>
            </div>
          ) : (
            <div className="atlas-spot">
              <h3>Walk the grounds</h3>
              <p>Tap a place to zoom in and see it. Drag the drawing to look around.</p>
              <ul className="atlas-list">
                {SPOTS.map((s) => (
                  <li key={s.id}>
                    <button type="button" onClick={() => choose(s)}>
                      {s.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      <figcaption className="fine">An artist&rsquo;s impression of the grounds, not to scale.</figcaption>
    </figure>
  );
}
