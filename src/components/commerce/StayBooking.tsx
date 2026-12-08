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

  const lines = preview?.lines ?? [];

  return (
    <div className="booking-box panel resbox" data-avoid-float>
      <div>
        <p className="book-rate">
          <strong>{rupees(stay.rate)}</strong> a night
        </p>
        {stay.staycation && (
          <p className="book-deal">
            {rupees(stay.staycation)} for one night with an activity package
          </p>
        )}
      </div>

      <div className="book-grid">
        <label className="book-cell">
          <span>Check-in</span>
          <input type="date" value={checkIn} min={today} onChange={(e) => setIn(e.target.value)} />
        </label>
        <label className="book-cell">
          <span>Check-out</span>
          <input
            type="date"
            value={checkOut}
            min={nextDay(checkIn || today)}
            onChange={(e) => setOut(e.target.value)}
          />
        </label>
        <div className="book-cell">
          <Stepper
            label="Guests"
            hint={stay.occupancy}
            value={guests}
            options={stay.sizes}
            onChange={setGuests}
          />
        </div>
        <div className="book-cell">
          <Stepper
            label="Extra beds"
            hint={`${rupees(EXTRA_BED)} each`}
            value={extraBeds}
            max={guests}
            onChange={setBeds}
          />
        </div>
      </div>

      <details className="fold">
        <summary>
          Add-ons
          <small>{addons.length ? `${addons.length} chosen` : "price on request"}</small>
        </summary>
        <AddonPicker value={addons} onChange={setAddons} compact />
      </details>

      <div className="book-total" aria-live="polite">
        {lines.length > 1 &&
          lines.map((line) => (
            <p key={line.label} className="book-line">
              <span>{line.label}</span>
              <span>{rupees(line.amount)}</span>
            </p>
          ))}
        <p className="book-sum">
          <span>
            Estimate{!nights && " for one night"}
            <small>Confirmed by the resort</small>
          </span>
          <strong>{rupees(preview?.total ?? 0)}</strong>
        </p>
      </div>

      <div role="alert" className="book-warn">
        {tried &&
          problems.map((p) => (
            <p key={p} className="warn">
              {p}
            </p>
          ))}
      </div>
      <div className="actions">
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
