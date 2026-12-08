"use client";

import { saveConsent, useConsent } from "@/lib/consent";

/** Lets the visitor change their mind later. */
export default function CookieChoice() {
  const consent = useConsent();
  const said = { accepted: "You accepted.", rejected: "You rejected.", unset: "Not chosen yet." };
  return (
    <div className="stack">
      <p aria-live="polite">{said[consent]}</p>
      <div className="actions">
        <button type="button" className="btn btn-line" onClick={() => saveConsent("accepted")}>
          Accept
        </button>
        <button type="button" className="btn btn-line" onClick={() => saveConsent("rejected")}>
          Reject
        </button>
      </div>
    </div>
  );
}
