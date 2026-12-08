"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import IconList from "@/components/ui/IconList";
import PeopleField from "@/components/ui/PeopleField";
import Stepper from "@/components/ui/Stepper";
import { CHILD_RULE, getPackage, included, mealsText, packages } from "@/lib/booking/catalog";
import { EXTRA_BED, type Stay } from "@/lib/booking/catalog";
import { nextDay } from "@/lib/dates";
import { quote, rupees } from "@/lib/pricing";
import { addItem, setDrawer, useToday, useTrip } from "@/lib/store";
import AddonPicker from "./AddonPicker";
import Carousel from "./Carousel";
import LegalNote from "./LegalNote";

/** One night in a stay together with an activity package, at the staycation rate. */
export default function StaycationCard({ stay, eager }: { stay: Stay; eager?: boolean }) {
  const router = useRouter();
  const trip = useTrip();
  const today = useToday();
  const [slug, setSlug] = useState(packages[1].slug);
  const [datePick, setDate] = useState<string>();
  const [adultsPick, setAdults] = useState<number>();
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [guestPick, setGuests] = useState<number>();
  const [bedPick, setBeds] = useState(0);
  const [addons, setAddons] = useState<string[]>([]);
  const [tried, setTried] = useState(false);

  const pack = getPackage(slug) ?? packages[0];
  const date = datePick ?? (trip.date >= today ? trip.date : "");
  const adults = adultsPick ?? Math.max(2, pack.min ?? 0);
  const guests = guestPick ?? stay.sizes[0];
  const extraBeds = Math.min(bedPick, guests);

  const visit = {
    type: "package" as const,
    slug: pack.slug,
    date,
    adults,
    children,
    infants,
    addons,
  };
  const night = {
    type: "stay" as const,
    slug: stay.slug,
    checkIn: date,
    checkOut: date ? nextDay(date) : "",
    guests,
    extraBeds,
    addons: [] as string[],
  };
  const preview = quote(
    [
      { ...visit, id: "visit" },
      { ...night, id: "night" },
    ],
    today,
  );
  const problems = [...new Set(preview.items.flatMap((i) => i.problems))];

  const send = (then: () => void) => {
    setTried(true);
    if (problems.length) return;
    addItem(visit);
    addItem(night);
    then();
  };

  const id = `staycation-${stay.slug}`;
  return (
    <article className="stage staycation" aria-labelledby={id}>
      <div className="stage-photo">
        <Carousel
          images={stay.images}
          name={stay.name}
          sizes="(max-width: 900px) 100vw, 440px"
          eager={eager}
        />
      </div>
      <div className="stage-body">
        <header className="pack-head">
          <div>
            <h2 id={id}>
              <strong>{stay.name}</strong>
            </h2>
            <p>{stay.occupancy}</p>
          </div>
          <p className="pack-price">
            <strong>{rupees(stay.staycation ?? stay.rate)}</strong>
            <span>one night with a package</span>
            <small>
              <s>{rupees(stay.rate)}</s> usual rate
            </small>
          </p>
        </header>

        <h3>{stay.amenities.length ? "Stay amenities" : "In the room"}</h3>
        <IconList items={stay.amenities.length ? stay.amenities : stay.features} row />

        <fieldset className="choose">
          <legend>1. Choose your activity package</legend>
          {packages.map((p) => (
            <label key={p.slug}>
              <input
                type="radio"
                name={id}
                checked={p.slug === slug}
                onChange={() => setSlug(p.slug)}
              />
              <span>
                <strong>{p.name}</strong>
                <small>
                  {p.time} · {rupees(p.adult)} adult · {rupees(p.child)} child
                </small>
                <small className="meals">{mealsText(p)}</small>
              </span>
            </label>
          ))}
        </fieldset>

        <details className="fold">
          <summary>See the activities included</summary>
          <IconList items={[...included.adventure, ...included.games, ...included.pool]} />
        </details>

        <h3>2. Date and people</h3>
        <label className="field">
          <span>Date of visit and check-in</span>
          <input type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)} />
        </label>
        <fieldset className="people-row">
          <legend>Number of people for the activities</legend>
          <PeopleField label="Adults" value={adults} onChange={setAdults} />
          <PeopleField label="Children" hint="6 to 14" value={children} onChange={setChildren} />
          <PeopleField label="Under 6" value={infants} onChange={setInfants} />
        </fieldset>
        <div className="steppers">
          <Stepper
            label="Staying the night"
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

        <AddonPicker value={addons} onChange={setAddons} checks />

        <div className="lines" aria-live="polite">
          {preview.items.flatMap((item) =>
            item.lines.map((line) => (
              <p key={item.item.id + line.label}>
                <span>{line.label}</span>
                <span>{rupees(line.amount)}</span>
              </p>
            )),
          )}
          <p className="total">
            <span>
              Estimate
              <small>Confirmed by the resort</small>
            </span>
            <strong>{rupees(preview.total)}</strong>
          </p>
        </div>
        <div role="alert">
          {tried &&
            problems.map((problem) => (
              <p key={problem} className="warn">
                {problem}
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
        <LegalNote />
        <p className="fine">
          {CHILD_RULE}
        </p>
        <Link href={`/stays/${stay.slug}`} className="more-link">
          More about this stay
          <Icon name="right" size={16} />
        </Link>
      </div>
    </article>
  );
}
