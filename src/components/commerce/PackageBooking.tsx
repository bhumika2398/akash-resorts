"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import PeopleField from "@/components/ui/PeopleField";
import Stepper from "@/components/ui/Stepper";
import { CHILD_RULE, type Package } from "@/lib/booking/catalog";
import { quote, rupees } from "@/lib/pricing";
import { addItem, setDrawer, useToday, useTrip } from "@/lib/store";
import { useAddons } from "./AddonContext";
import AddonPicker from "./AddonPicker";
import LegalNote from "./LegalNote";

/** Headcount, add-ons, a live estimate and the two actions. `full` adds the date. */
export default function PackageBooking({ pack, full }: { pack: Package; full?: boolean }) {
  const router = useRouter();
  const trip = useTrip();
  const today = useToday();
  const [adultsPick, setAdults] = useState<number>();
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [datePick, setDate] = useState<string>();
  const [addons, setAddons] = useAddons();

  const adults = adultsPick ?? Math.max(trip.guests, pack.min ?? 2);
  const date = datePick ?? (trip.date >= today ? trip.date : "");
  const short = pack.min && adults + children < pack.min;

  const item = { type: "package" as const, slug: pack.slug, date, adults, children, infants, addons };
  const estimate = quote([{ ...item, id: "preview" }], today).total;

  const blocked = Boolean(short) || adults < 1 || Boolean(date && date < today);
  const add = () => addItem(item);

  return (
    <div className="booking-box">
      {full && (
        <label className="field">
          <span>Date of visit</span>
          <input type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)} />
        </label>
      )}
      {full ? (
        <>
          <div className="steppers">
            <Stepper label="Adults" value={adults} min={1} onChange={setAdults} />
            <Stepper label="Children" hint="6 to 14" value={children} onChange={setChildren} />
            <Stepper label="Under 6" value={infants} onChange={setInfants} />
          </div>
          <AddonPicker value={addons} onChange={setAddons} compact />
        </>
      ) : (
        <>
          <AddonPicker value={addons} onChange={setAddons} checks />
          <fieldset className="people-row">
            <legend>Number of people</legend>
            <PeopleField label="Adults" value={adults} onChange={setAdults} />
            <PeopleField label="Children" hint="6 to 14" value={children} onChange={setChildren} />
            <PeopleField label="Under 6" value={infants} onChange={setInfants} />
          </fieldset>
        </>
      )}
      {full && <p className="fine">{CHILD_RULE}</p>}
      <p className="estimate" aria-live="polite">
        {short ? (
          <span className="warn">Needs at least {pack.min} people aged 6 or over.</span>
        ) : adults < 1 ? (
          <span className="warn">Add at least one adult.</span>
        ) : (
          <>
            <strong>{rupees(estimate)}</strong>
            <small>Estimate, confirmed by the resort</small>
          </>
        )}
      </p>
      <div className="actions" data-avoid-float>
        <button
          type="button"
          className="btn btn-line"
          disabled={blocked}
          onClick={() => {
            add();
            setDrawer(true);
          }}
        >
          Add to cart
        </button>
        <button
          type="button"
          className="btn btn-solid"
          disabled={blocked}
          onClick={() => {
            add();
            router.push("/checkout");
          }}
        >
          Book now
        </button>
      </div>
      <LegalNote />
    </div>
  );
}
