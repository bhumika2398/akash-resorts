"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { media } from "@/data/media";

const KEY = "alr-welcomed";

// A tall picture for phones, a wide one for everything else.
const shared = { alt: "", sizes: "100vw", quality: 90, loading: "eager" } as const;
const tall = getImageProps({ ...shared, src: media("landing-water").src, width: 736, height: 1308 }).props;
const wide = getImageProps({ ...shared, src: media("landing-water-wide").src, width: 1808, height: 1040 }).props;

/**
 * The welcome screen. It shows once per visit, before the home page, and leaves
 * when asked. The script in the layout hides it for anyone who has already entered.
 */
export default function Landing() {
  const [state, setState] = useState<"open" | "leaving" | "gone">("open");
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (document.documentElement.classList.contains("welcomed")) return;
    document.documentElement.classList.add("locked");
    button.current?.focus({ preventScroll: true });
    return () => document.documentElement.classList.remove("locked");
  }, []);

  const enter = () => {
    setState("leaving");
    document.documentElement.classList.remove("locked");
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      // Private windows may refuse; the screen simply returns next time.
    }
    window.setTimeout(() => {
      document.documentElement.classList.add("welcomed");
      setState("gone");
    }, 900);
  };

  if (state === "gone") return null;
  return (
    <div className="landing" data-leaving={state === "leaving"} data-lenis-prevent>
      <div className="landing-picture">
        <picture>
          <source media="(min-aspect-ratio: 4/5)" srcSet={wide.srcSet} sizes="100vw" />
          <img {...tall} alt="" />
        </picture>
      </div>
      <div className="landing-words">
        <Image src="/icons/logo-light.svg" alt="" width={230} height={55} unoptimized />
        <p className="landing-title">Where the forest meets the lake</p>
        <p className="landing-place">Channapatna, near Mysore</p>
        <button ref={button} type="button" className="btn btn-glass" onClick={enter}>
          Enter the resort
          <Icon name="right" size={18} />
        </button>
      </div>
    </div>
  );
}
