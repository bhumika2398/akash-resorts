"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { media, type MediaId } from "@/data/media";

/** Swipeable pictures with arrows. Scroll snapping does the work, so touch feels native. */
export default function Carousel({
  images,
  name,
  sizes,
  eager,
  thumbs,
}: {
  images: readonly MediaId[];
  name: string;
  sizes: string;
  eager?: boolean;
  /** A row of small pictures to jump between. */
  thumbs?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const show = (next: number) => {
    const node = track.current;
    node?.scrollTo({ left: next * node.clientWidth, behavior: "smooth" });
  };
  const go = (delta: number) => show((index + delta + images.length) % images.length);

  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label={name}>
      <div className="carousel-view">
      <div
        ref={track}
        className="carousel-track"
        onScroll={(e) => {
          const node = e.currentTarget;
          setIndex(Math.round(node.scrollLeft / node.clientWidth));
        }}
      >
        {images.map((id, i) => {
          const asset = media(id);
          return (
            <div key={id} className="carousel-slide" data-tall={asset.height > asset.width}>
              {/* A soft copy fills the sides, so tall pictures are never cut. */}
              {asset.height > asset.width && (
                <span
                  className="carousel-fill"
                  style={{ backgroundImage: `url(${asset.blur})` }}
                  aria-hidden="true"
                />
              )}
              <Image
                src={asset.src}
                alt={asset.alt}
                fill
                sizes={sizes}
                quality={60}
                placeholder="blur"
                blurDataURL={asset.blur}
                loading={eager && i === 0 ? "eager" : "lazy"}
                fetchPriority={eager && i === 0 ? "high" : "auto"}
              />
            </div>
          );
        })}
      </div>
      {images.length > 1 && (
        <div className="carousel-controls glass">
          <button type="button" aria-label={`Previous picture of ${name}`} onClick={() => go(-1)}>
            <Icon name="left" size={17} />
          </button>
          <span aria-live="polite">
            {index + 1} / {images.length}
          </span>
          <button type="button" aria-label={`Next picture of ${name}`} onClick={() => go(1)}>
            <Icon name="right" size={17} />
          </button>
        </div>
      )}
      </div>
      {thumbs && images.length > 1 && (
        <div className="thumbs">
          {images.map((id, i) => (
            <button
              key={id}
              type="button"
              aria-label={`Show picture ${i + 1} of ${name}`}
              aria-pressed={i === index}
              onClick={() => show(i)}
            >
              <Image src={media(id).src} alt="" fill sizes="96px" quality={60} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
