"use client";

import { useAnimationFrame, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import Image from "next/image";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/data/gallery";
import { media } from "@/data/media";
import { useInView } from "@/hooks/useInView";
import Lightbox from "./Lightbox";

const DRIFT = 0.00009; // planes per millisecond

/** Angled photo planes receding into depth, rippled by scroll velocity. */
export default function Planes({ items }: { items: readonly GalleryItem[] }) {
  // A short list is repeated so the line of planes never looks empty.
  const copies = Math.ceil(10 / Math.max(items.length, 1));
  const shown = Array.from({ length: copies }, () => items).flat();
  const stage = useRef<HTMLDivElement>(null);
  const planes = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(stage, "100px");
  const [open, setOpen] = useState<number | null>(null);
  const [is3d, setIs3d] = useState(false);

  const offset = useRef(0);
  const momentum = useRef(0);
  const hovering = useRef(false);
  const drag = useRef({ down: false, x: 0, total: 0 });

  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 160, damping: 32 });
  const strength = useTransform(velocity, (v) => Math.min(Math.abs(v) / 1800, 1));

  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => {
      setIs3d(query.matches);
      if (!query.matches) planes.current.forEach((p) => p?.removeAttribute("style"));
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useAnimationFrame((time, delta) => {
    if (!is3d || !inView || open !== null) return;
    const dt = Math.min(delta, 50);
    if (!drag.current.down) {
      offset.current += momentum.current + (hovering.current ? 0 : DRIFT * dt);
      momentum.current *= 0.93;
    }
    const total = shown.length;
    const width = planes.current[0]?.offsetWidth ?? 280;
    const wave = strength.get();
    planes.current.forEach((node, i) => {
      if (!node) return;
      // Position along the line, wrapped so the row never ends.
      const p = ((((i - offset.current) % total) + total) % total) - 2;
      const x = (p - 1.25) * width * 0.86;
      const y = Math.sin(p * 0.95 - time * 0.004) * (5 + wave * 70);
      const z = -p * 95 + Math.cos(p * 0.95 - time * 0.004) * wave * 90;
      node.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(-34deg)`;
      node.style.opacity = String(Math.max(0, Math.min(1, p + 2, total - 2.4 - p)));
      node.style.zIndex = String(Math.round(1000 - p * 10));
    });
  });

  const spacing = () => (planes.current[0]?.offsetWidth ?? 280) * 0.86;

  const onPointerDown = (e: PointerEvent) => {
    if (!is3d) return;
    drag.current = { down: true, x: e.clientX, total: 0 };
    momentum.current = 0;
  };
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    d.x = e.clientX;
    d.total += Math.abs(dx);
    if (d.total > 6 && !stage.current?.hasPointerCapture(e.pointerId)) {
      stage.current?.setPointerCapture(e.pointerId);
    }
    offset.current -= dx / spacing();
    momentum.current = -dx / spacing();
  };
  const release = () => {
    drag.current.down = false;
  };

  return (
    <>
      <div
        ref={stage}
        className="planes"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => {
          hovering.current = false;
          release();
        }}
      >
        {shown.map((item, i) => {
          const copy = i >= items.length;
          const asset = media(item.id);
          return (
            <button
              key={`${item.id}-${i}`}
              tabIndex={copy ? -1 : 0}
              aria-hidden={copy || undefined}
              ref={(node) => {
                planes.current[i] = node;
              }}
              type="button"
              className="plane"
              aria-label={`${item.title}: view photograph`}
              onFocus={(e) => {
                if (!is3d || !e.currentTarget.matches(":focus-visible")) return;
                hovering.current = true;
                momentum.current = 0;
                offset.current = i - 1;
              }}
              onClick={() => {
                if (drag.current.total <= 6) setOpen(i % items.length);
                drag.current.total = 0;
              }}
            >
              <span className="plane-face">
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  fill
                  sizes="(max-width: 767px) 76vw, 320px"
                  quality={60}
                  draggable={false}
                />
                <span className="plane-title">{item.title}</span>
              </span>
            </button>
          );
        })}
      </div>
      <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
