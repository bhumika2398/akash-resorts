"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/data/gallery";
import { media } from "@/data/media";

interface LightboxProps {
  items: readonly GalleryItem[];
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
}

/** Letterboxed detail view. Arrows, Escape and swipe. */
export default function Lightbox({ items, index, onIndex, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const open = index !== null;

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const step = (delta: number) => {
    if (index !== null) onIndex((index + delta + items.length) % items.length);
  };
  const item = index === null ? null : items[index];
  const asset = item && media(item.id);

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={item?.title ?? "Photograph"}
      data-lenis-prevent
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
        // The film reel behind also listens for arrows.
        e.stopPropagation();
      }}
    >
      {item && asset && (
        <>
          <div className="lightbox-bar">
            <h2 className="subheading" aria-live="polite">
              {item.title}
            </h2>
            <button type="button" onClick={onClose} autoFocus>
              Close
            </button>
          </div>
          <div
            className="lightbox-stage"
            onPointerDown={(e) => {
              startX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              const delta = startX.current === null ? 0 : e.clientX - startX.current;
              if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
              startX.current = null;
            }}
            style={{ touchAction: "pan-y" }}
          >
            <Image
              key={asset.src}
              src={asset.src}
              alt={asset.alt}
              fill
              sizes="100vw"
              draggable={false}
            />
          </div>
          <div className="lightbox-bar">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photograph">
              ←
            </button>
            <p style={{ textAlign: "center" }}>{item.caption}</p>
            <button type="button" onClick={() => step(1)} aria-label="Next photograph">
              →
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
