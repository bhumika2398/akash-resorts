"use client";

import { useState } from "react";
import { resort } from "@/data/resort";
import { useConsent } from "@/lib/consent";

/** Google content loads only after consent, or when the visitor asks for it. */
export default function ResortMap() {
  const consent = useConsent();
  const [asked, setAsked] = useState(false);
  return (
    <div className="map">
      {asked || consent === "accepted" ? (
        <iframe
          src={resort.mapEmbed}
          title={`Map showing ${resort.name}, ${resort.location}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="map-ask">
          <p>Showing the map connects to Google, which may set its own cookies.</p>
          <button type="button" className="btn btn-solid" onClick={() => setAsked(true)}>
            Show the map
          </button>
        </div>
      )}
    </div>
  );
}
