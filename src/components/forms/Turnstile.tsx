"use client";

import { useEffect, useRef } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

declare global {
  interface Window {
    turnstile?: {
      render: (node: HTMLElement, options: { sitekey: string }) => string;
      reset: (id?: string) => void;
      remove: (id: string) => void;
    };
  }
}

/**
 * Cloudflare's bot check, shown only once a site key is set. It adds a hidden
 * "cf-turnstile-response" field to the form around it. Change `attempt` to get a fresh token.
 */
export default function Turnstile({ attempt = 0 }: { attempt?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!SITE_KEY || !node) return;
    let id: string | undefined;
    const render = () => {
      id = window.turnstile?.render(node, { sitekey: SITE_KEY });
    };
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
    if (window.turnstile) render();
    else {
      if (!script) {
        script = document.createElement("script");
        script.src = SCRIPT;
        script.async = true;
        document.head.append(script);
      }
      script.addEventListener("load", render);
    }
    return () => {
      script?.removeEventListener("load", render);
      if (id) window.turnstile?.remove(id);
    };
  }, [attempt]);

  return SITE_KEY ? <div ref={ref} /> : null;
}
