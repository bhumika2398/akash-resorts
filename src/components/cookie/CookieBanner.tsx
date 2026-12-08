"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { saveConsent, useConsent } from "@/lib/consent";

export default function CookieBanner() {
  const consent = useConsent();
  const [moved, setMoved] = useState(false);

  // Appears once the visitor starts reading, so it never sits on the booking bar at first sight.
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 120) setMoved(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (consent !== "unset" || !moved) return null;

  return (
    <aside className="cookie" aria-label="Cookie choice">
      <p>
        We set no tracking cookies. Accepting lets the Google map load on its own.{" "}
        <Link href="/cookies" prefetch={false}>
          Details
        </Link>
      </p>
      <div className="actions">
        <button type="button" className="btn btn-line" onClick={() => saveConsent("accepted")}>
          Accept
        </button>
        <button type="button" className="btn btn-line" onClick={() => saveConsent("rejected")}>
          Reject
        </button>
      </div>
    </aside>
  );
}
