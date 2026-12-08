"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Sheet from "@/components/ui/Sheet";
import { iconFor } from "@/data/icons";
import { EXTRA_BED, type Stay, stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import StayBooking from "./StayBooking";

function Compare() {
  const rows: readonly [string, (s: Stay) => string][] = [
    ["Per night", (s) => rupees(s.rate)],
    [
      "One night with a package",
      (s) => (s.staycation ? rupees(s.staycation) : "No staycation rate"),
    ],
    ["Guests", (s) => s.occupancy],
    ["Extra bed", () => `${rupees(EXTRA_BED)} per person`],
    [
      "Amenities",
      (s) => (s.amenities.length ? s.amenities.join(", ") : "Confirmed on call or WhatsApp"),
    ],
  ];
  return (
    <div className="compare" tabIndex={0} role="region" aria-label="Stay comparison">
      <table>
        <thead>
          <tr>
            <td />
            {stays.map((s) => (
              <th key={s.slug} scope="col">
                <Link href={`/stays/${s.slug}`}>
                  <strong>{s.name}</strong>
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {stays.map((s) => (
                <td key={s.slug}>{value(s)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** One stay per screen: a large picture, the essentials, two actions. */
function Suite({ stay, onBook }: { stay: Stay; onBook: () => void }) {
  const [shot, setShot] = useState(0);
  const picture = stay.images[shot];
  const points = (stay.amenities.length ? stay.amenities : stay.features).slice(0, 4);
  return (
    <article className="suite" id={stay.slug} aria-label={stay.name}>
      <div className="suite-photo">
        <Photo key={picture} id={picture} sizes="(max-width: 900px) 100vw, 900px" />
        {stay.images.length > 1 && (
          <div className="suite-shots">
            {stay.images.map((id, i) => (
              <button
                key={id}
                type="button"
                aria-label={`Picture ${i + 1} of ${stay.name}`}
                aria-pressed={i === shot}
                onClick={() => setShot(i)}
              >
                <Photo id={id} sizes="64px" decorative />
              </button>
            ))}
          </div>
        )}
      </div>
      <Reveal className="suite-card">
        <h2>{stay.name}</h2>
        <p>{stay.line}</p>
        <ul className="suite-points">
          {points.map((name) => (
            <li key={name}>
              <Icon name={iconFor(name)} size={18} />
              {name}
            </li>
          ))}
        </ul>
        <p className="suite-price">
          <strong>{rupees(stay.rate)}</strong> a night · {stay.occupancy}
        </p>
        <div className="actions" data-avoid-float>
          <button type="button" className="btn btn-solid" onClick={onBook}>
            Book<span className="visually-hidden"> {stay.name}</span>
          </button>
          <Link href={`/stays/${stay.slug}`} className="btn btn-line">
            View stay<span className="visually-hidden"> {stay.name}</span>
          </Link>
        </div>
      </Reveal>
    </article>
  );
}

export default function StaysView() {
  const [compare, setCompare] = useState(false);
  const [booking, setBooking] = useState<Stay>();

  return (
    <>
      <div className="suites">
        {stays.map((stay) => (
          <Suite
            key={stay.slug}
            stay={stay}
            onBook={() => setBooking(stay)}
          />
        ))}
      </div>

      <div className="compare-toggle">
        <button
          type="button"
          className="btn btn-line"
          aria-expanded={compare}
          onClick={() => setCompare(!compare)}
        >
          {compare ? "Hide comparison" : "Compare the stays"}
        </button>
      </div>
      {compare && <Compare />}

      {booking && (
        <Sheet title={booking.name} onClose={() => setBooking(undefined)}>
          <div
            onClickCapture={(e) => {
              const button = (e.target as HTMLElement).closest(".actions .btn");
              // Close only once the booking panel has accepted the request.
              if (button)
                setTimeout(() => {
                  if (!button.closest(".booking-box")?.querySelector(".warn"))
                    setBooking(undefined);
                });
            }}
          >
            <StayBooking stay={booking} />
          </div>
        </Sheet>
      )}
    </>
  );
}
