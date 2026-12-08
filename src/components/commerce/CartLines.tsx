"use client";

import Link from "next/link";
import Stepper from "@/components/ui/Stepper";
import { EXTRA_BED, getStay } from "@/lib/booking/catalog";
import { type PricedItem, rupees } from "@/lib/pricing";
import { removeItem, updateItem } from "@/lib/store";
import { whenText } from "@/lib/summary";
import AddonPicker from "./AddonPicker";

function Editor({ priced, today }: { priced: PricedItem; today: string }) {
  const { item } = priced;
  const set = (patch: object) => updateItem(item.id, patch);
  const addons = (
    <AddonPicker value={item.addons} onChange={(addons) => set({ addons })} compact />
  );

  if (item.type === "package")
    return (
      <>
        <label className="field">
          <span>Date of visit</span>
          <input
            type="date"
            value={item.date}
            min={today}
            onChange={(e) => set({ date: e.target.value })}
          />
        </label>
        <div className="steppers">
          <Stepper label="Adults" value={item.adults} min={1} onChange={(adults) => set({ adults })} />
          <Stepper
            label="Children"
            hint="6 to 14"
            value={item.children}
            onChange={(children) => set({ children })}
          />
          <Stepper label="Under 6" value={item.infants} onChange={(infants) => set({ infants })} />
        </div>
        {addons}
      </>
    );

  const stay = getStay(item.slug);
  if (!stay) return null;
  return (
    <>
      <div className="field-pair">
        <label className="field">
          <span>Check-in</span>
          <input
            type="date"
            value={item.checkIn}
            min={today}
            onChange={(e) => set({ checkIn: e.target.value })}
          />
        </label>
        <label className="field">
          <span>Check-out</span>
          <input
            type="date"
            value={item.checkOut}
            min={item.checkIn || today}
            onChange={(e) => set({ checkOut: e.target.value })}
          />
        </label>
      </div>
      <div className="steppers">
        <Stepper
          label="Guests"
          hint={stay.occupancy}
          value={item.guests}
          options={stay.sizes}
          onChange={(guests) => set({ guests, extraBeds: Math.min(item.extraBeds, guests) })}
        />
        <Stepper
          label="Extra beds"
          hint={`${rupees(EXTRA_BED)} per person`}
          value={item.extraBeds}
          max={item.guests}
          onChange={(extraBeds) => set({ extraBeds })}
        />
      </div>
      {addons}
    </>
  );
}

export default function CartLines({
  items,
  today,
  onNavigate,
}: {
  items: readonly PricedItem[];
  today: string;
  onNavigate?: () => void;
}) {
  // Only the first item that needs attention opens by itself.
  const firstToFix = items.find((i) => i.problems.length > 0);
  return (
    <ul className="cart-lines">
      {items.map((priced) => (
        <li key={priced.item.id}>
          <div className="cart-head">
            <Link href={priced.href} onClick={onNavigate}>
              <strong>{priced.name}</strong>
            </Link>
            <strong>{rupees(priced.total)}</strong>
          </div>
          <p className="cart-when">{whenText(priced)}</p>
          {priced.lines.map((line) => (
            <p key={line.label} className="fine">
              {line.label}
            </p>
          ))}
          {priced.addons.length > 0 && (
            <p className="fine">Add-ons, price on request: {priced.addons.join(", ")}</p>
          )}
          {priced.problems.map((problem) => (
            <p key={problem} className="warn">
              {problem}
            </p>
          ))}
          <div className="cart-tools">
            <details open={priced === firstToFix || undefined}>
              <summary>Edit</summary>
              <div className="cart-edit">
                <Editor priced={priced} today={today} />
              </div>
            </details>
            <button type="button" className="text-button" onClick={() => removeItem(priced.item.id)}>
              Remove<span className="visually-hidden"> {priced.name}</span>
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
