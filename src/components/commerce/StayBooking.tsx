"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Stepper from "@/components/ui/Stepper";
import { EXTRA_BED, type Stay } from "@/lib/booking/catalog";
import { nextDay } from "@/lib/dates";
import { nightsBetween, quote, rupees } from "@/lib/pricing";
import { addItem, setDrawer, useCart, useToday, useTrip } from "@/lib/store";
import { useAddons } from "./AddonContext";
import AddonPicker from "./AddonPicker";

/** Sticky booking panel with a live total. */
export default function StayBooking({ stay }: { stay: Stay }) {
  const router = useRouter();
  const trip = useTrip();
  const cart = useCart();
  const today = useToday();
  const [inPick, setIn] = useState<string>();
  const [outPick, setOut] = useState<string>();
  const [guestPick, setGuests] = useState<number>();
  const [bedPick, setBeds] = useState(0);
  const [addons, setAddons] = useAddons();
  const [tried, setTried] = useState(false);

  const checkIn = inPick ?? (trip.date >= today ? trip.date : "");
  const checkOut = outPick ?? (trip.checkOut > checkIn ? trip.checkOut : "");
  const guests = guestPick ?? (stay.sizes.includes(trip.guests) ? trip.guests : stay.sizes[0]);
  const extraBeds = Math.min(bedPick, guests);

  const item = {
    type: "stay" as const,
    slug: stay.slug,
    checkIn,
    checkOut,
    guests,
    extraBeds,
    addons,
  };
  const withPackage = cart.filter((i) => i.type === "package");
  const preview = quote([...withPackage, { ...item, id: "preview" }], today).items.find(
    (p) => p.item.id === "preview",
  );
  const problems = preview?.problems ?? [];
  const nights = nightsBetween(checkIn, checkOut);

  const send = (then: () => void) => {
    setTried(true);
    if (problems.length) return;
    addItem(item);
    then();
  };

  return (
    <div className="booking-box panel">
      <p className="rate">
        <strong>{rupees(stay.rate)}</strong> a night
        {stay.staycation && (
          <small>{rupees(stay.staycation)} for one night with an activity package</small>
        )}
      </p>
      <div className="field-pair">
        <label className="field">
          <span>Check-in</span>
          <input type="date" value={checkIn} min={today} onChange={(e) => setIn(e.target.value)} />
        </label>
        <label className="field">
          <span>Check-out</span>
          <input
            type="date"
            value={checkOut}
            min={nextDay(checkIn || today)}
            onChange={(e) => setOut(e.target.value)}
          />
        </label>
      </div>
      <div className="steppers">
        <Stepper
          label="Guests"
          hint={stay.occupancy}
          value={guests}
          options={stay.sizes}
          onChange={setGuests}
        />
        <Stepper
          label="Extra beds"
          hint={`${rupees(EXTRA_BED)} per person`}
          value={extraBeds}
          max={guests}
          onChange={setBeds}
        />
      </div>
      <details className="fold">
        <summary>
          Add-ons
          <small>{addons.length ? `${addons.length} chosen` : "price on request"}</small>
        </summary>
        <AddonPicker value={addons} onChange={setAddons} compact />
      </details>
      <div className="lines" aria-live="polite">
        {preview?.lines.map((line) => (
          <p key={line.label}>
            <span>{line.label}</span>
            <span>{rupees(line.amount)}</span>
          </p>
        ))}
        <p className="total">
          <span>
            Estimate{!nights && " for one night"}
            <small>Confirmed by the resort</small>
          </span>
          <strong>{rupees(preview?.total ?? 0)}</strong>
        </p>
      </div>
      <div role="alert">
        {tried && problems.map((p) => (
          <p key={p} className="warn">
            {p}
          </p>
        ))}
      </div>
      <div className="actions" data-avoid-float>
        <button type="button" className="btn btn-line" onClick={() => send(() => setDrawer(true))}>
          Add to cart
        </button>
        <button
          type="button"
          className="btn btn-solid"
          onClick={() => send(() => router.push("/checkout"))}
        >
          Book now
        </button>
      </div>
    </div>
  );
}
