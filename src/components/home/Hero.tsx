"use client";

import { useMotionValueEvent, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { media } from "@/data/media";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSettled } from "@/hooks/useSettled";
import { included, packages, stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";

const LINES = ["Where the forest", "meets the lake"] as const;

const between = (p: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (p - from) / (to - from)));
const ease = (t: number) => t * t * (3 - 2 * t);

/** A triangle in the shape of the glass front, growing until it covers the screen. */
const gable = (t: number) =>
  `polygon(50% ${55 - 170 * t}%, ${50 + 210 * t}% ${55 + 80 * t}%, ${50 - 210 * t}% ${55 + 80 * t}%)`;

const optimised = (src: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

const reserve = (
  <Link href="/stays" className="btn btn-light">
    Reserve your stay
    <Icon name="right" size={18} />
  </Link>
);

/**
 * The whole glass house fills the screen first. Scrolling walks up to its door,
 * steps inside through the triangle and ends out on the lake at dusk.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const zoom = useTransform(scrollYProgress, (p) => 1 + ease(between(p, 0.02, 0.42)) * 1.5);

  const shown = useTransform(scrollYProgress, (p) => (p > 0.2 ? "hidden" : "visible"));
  const fade = useTransform(scrollYProgress, [0.03, 0.18], [1, 0]);
  const toLeft = useTransform(scrollYProgress, [0, 0.2], [0, -160]);
  const toRight = useTransform(scrollYProgress, [0, 0.2], [0, 160]);
  const toBottom = useTransform(scrollYProgress, [0, 0.2], [0, 120]);

  const inside = useTransform(scrollYProgress, (p) => gable(ease(between(p, 0.3, 0.52))));
  const insideScale = useTransform(scrollYProgress, [0.3, 0.72], [1.25, 1]);
  const insideShown = useTransform(scrollYProgress, (p) =>
    p > 0.3 && p < 0.88 ? "visible" : "hidden",
  );
  const insideText = useTransform(scrollYProgress, [0.48, 0.55, 0.64, 0.69], [0, 1, 1, 0]);
  const insideTextShown = useTransform(scrollYProgress, (p) =>
    p > 0.48 && p < 0.69 ? "visible" : "hidden",
  );

  const lake = useTransform(scrollYProgress, (p) => gable(ease(between(p, 0.68, 0.86))));
  const lakeScale = useTransform(scrollYProgress, [0.68, 1], [1.25, 1]);
  const lakeShown = useTransform(scrollYProgress, (p) => (p > 0.68 ? "visible" : "hidden"));
  const lakeText = useTransform(scrollYProgress, [0.84, 0.92], [0, 1]);
  const lakeRise = useTransform(scrollYProgress, [0.84, 0.94], [50, 0]);

  // The film is fetched on first interaction and plays only once it is on screen.
  const settled = useSettled(5000);
  const moving = settled && !reduced;
  // moving is false on the server, so window is only read in the browser.
  const source = moving
    ? window.matchMedia("(max-width: 767px)").matches
      ? "/videos/hero-mobile.mp4"
      : "/videos/hero.mp4"
    : undefined;
  const [onLake, setOnLake] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (p) => setOnLake(p > 0.66));
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (onLake && !paused) node.play().catch(() => {});
    else node.pause();
  }, [onLake, paused, source]);

  const house = media("hero-house-wide");
  const tall = media("hero-house-tall");
  const room = media("glass-house-interior");
  const wide = media("hero-poster");
  const first = stays[0];
  const still = (style: Record<string, unknown>) => (reduced ? undefined : style);

  return (
    <section ref={ref} className="hero">
      <div className="hero-stage">
        <m.div className="hero-house" style={still({ scale: zoom })}>
          <picture>
            <source media="(max-aspect-ratio: 4/5)" srcSet={optimised(tall.src, 1080)} />
            <img src={optimised(house.src, 1920)} alt={house.alt} fetchPriority="high" />
          </picture>
        </m.div>
        <m.div className="hero-shade" aria-hidden="true" style={still({ opacity: fade })} />

        <m.div
          className="hero-words"
          style={still({ x: toLeft, opacity: fade, visibility: shown })}
        >
          <p className="hero-chip">Forest and lake resort, Channapatna</p>
          <h1>
            {LINES.map((line, i) => (
              <span key={line} className="line">
                <span style={{ animationDelay: `${300 + i * 160}ms` }}>{line}</span>{" "}
              </span>
            ))}
          </h1>
          <p className="hero-lead">
            A glass house, a pool among the palms and the water at the end of the garden.
          </p>
          <a href="#about" className="btn btn-glass">
            Explore the resort
            <Icon name="right" size={17} />
          </a>
        </m.div>

        <m.div
          className="hero-feature"
          style={still({ x: toRight, opacity: fade, visibility: shown })}
        >
          <Link href={`/stays/${first.slug}`} className="hero-card" prefetch={false}>
            <span className="hero-card-photo">
              <Image src={room.src} alt={room.alt} fill sizes="260px" quality={60} />
              <b>
                <Icon name="pin" size={14} />
                {first.name}
              </b>
            </span>
            <span className="hero-card-tags">
              <i>Glass house</i>
              <i>{first.occupancy}</i>
              <i>{rupees(first.rate)}</i>
            </span>
            <small>{first.line}</small>
          </Link>
        </m.div>

        <m.div
          className="hero-stats"
          style={still({ y: toBottom, opacity: fade, visibility: shown })}
        >
          <p>At the resort</p>
          <ul>
            <li>
              <Icon name="bed" size={18} />
              <strong>{stays.length}</strong>
              stays
            </li>
            <li>
              <Icon name="sunset" size={18} />
              <strong>{packages.length}</strong>
              packages
            </li>
            <li>
              <Icon name="zipline" size={18} />
              <strong>{included.adventure.length}</strong>
              rope thrills
            </li>
          </ul>
        </m.div>

        <m.nav
          className="hero-finder"
          aria-label="Plan your visit"
          style={still({ y: toBottom, opacity: fade, visibility: shown })}
          data-avoid-float
        >
          {(
            [
              ["/stays", "bed", "Stay the night", "Three places to sleep"],
              ["/packages", "sunset", "Spend a day", "Day and evening packages"],
              ["/adventure", "zipline", "Find a thrill", "Ropes, pool and lake"],
            ] as const
          ).map(([href, icon, title, line]) => (
            <Link key={href} href={href} prefetch={false}>
              <Icon name={icon} size={20} />
              <b>{title}</b>
              <small>{line}</small>
            </Link>
          ))}
        </m.nav>

        <m.p
          className="hero-note"
          aria-hidden="true"
          style={still({ opacity: fade, visibility: shown })}
        >
          <Icon name="leaf" size={18} />
          Scroll to walk inside
        </m.p>

        {!reduced && (
          <>
            <m.div className="hero-layer" style={{ clipPath: inside, visibility: insideShown }}>
              <m.div className="hero-fill" style={{ scale: insideScale }}>
                {settled && (
                  <Image
                    src={room.src}
                    alt={room.alt}
                    fill
                    sizes="100vw"
                    quality={75}
                    loading="eager"
                  />
                )}
              </m.div>
              <m.div
                className="hero-caption"
                style={{ opacity: insideText, visibility: insideTextShown }}
              >
                <h2>Wake up facing the hills</h2>
                <p>Maison de Verre, our glass house.</p>
                {reserve}
              </m.div>
            </m.div>

            <m.div className="hero-layer" style={{ clipPath: lake, visibility: lakeShown }}>
              <m.div className="hero-fill" style={{ scale: lakeScale }}>
                {settled && (
                  <Image
                    src={wide.src}
                    alt={wide.alt}
                    fill
                    sizes="100vw"
                    quality={60}
                    loading="eager"
                  />
                )}
                {source && (
                  <video ref={video} src={source} muted loop playsInline aria-hidden="true" />
                )}
              </m.div>
              <div className="hero-life" aria-hidden="true">
                <svg viewBox="0 0 120 40" className="hero-birds">
                  <path d="M4 22q8-10 16 0 8-10 16 0M52 8q6-8 12 0 6-8 12 0M84 28q5-6 10 0 5-6 10 0" />
                </svg>
                {Array.from({ length: 9 }, (_, i) => (
                  <i key={i} className="firefly" />
                ))}
              </div>
              <m.div className="hero-caption" style={{ opacity: lakeText, y: lakeRise }}>
                <h2>Then walk down to the water</h2>
                <div className="actions">
                  {reserve}
                  <Link href="/packages" className="btn btn-glass">
                    Plan a day out
                  </Link>
                </div>
                {source && (
                  <button type="button" className="text-button" onClick={() => setPaused(!paused)}>
                    {paused ? "Play film" : "Pause film"}
                  </button>
                )}
              </m.div>
            </m.div>
            <m.i className="hero-rail" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
          </>
        )}
      </div>
    </section>
  );
}
