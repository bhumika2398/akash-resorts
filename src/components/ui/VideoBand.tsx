"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface VideoBandProps {
  src: string;
  mobileSrc: string;
  /** Poster image, rendered by the server. */
  poster: ReactNode;
  children: ReactNode;
}

export default function VideoBand({ src, mobileSrc, poster, children }: VideoBandProps) {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, "200px");
  const reduced = useReducedMotion();
  const [source, setSource] = useState<string>();
  const [paused, setPaused] = useState(false);

  // Attach the file only when the band is close to the screen.
  if (inView && !source && !reduced && typeof window !== "undefined") {
    setSource(window.matchMedia("(max-width: 767px)").matches ? mobileSrc : src);
  }

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (inView && !paused && !reduced) node.play().catch(() => {});
    else node.pause();
  }, [inView, paused, reduced, source]);

  return (
    <section ref={ref} className="band">
      {poster}
      {source && !reduced && (
        <video ref={video} src={source} muted loop playsInline preload="none" aria-hidden="true" />
      )}
      {source && !reduced && (
        <button type="button" className="pause glass" onClick={() => setPaused((p) => !p)}>
          {paused ? "Play film" : "Pause film"}
        </button>
      )}
      <div className="wrap">{children}</div>
    </section>
  );
}
