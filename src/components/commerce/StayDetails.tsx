"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import { type KeyboardEvent, useId, useState } from "react";
import CheckList from "@/components/ui/CheckList";
import Icon from "@/components/ui/Icon";
import IconList from "@/components/ui/IconList";
import { EXTRA_BED, included, type Stay } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { SharedAddons } from "./AddonContext";

const TABS = ["Overview", "Amenities", "Activities", "Add-ons", "Good to know"] as const;

/** Everything about a stay, one tab at a time. All panels stay in the page for search engines. */
export default function StayDetails({ stay }: { stay: Stay }) {
  const uid = useId();
  const [active, setActive] = useState(0);

  const facts = [
    ["Guests", stay.occupancy],
    ["Per night", rupees(stay.rate)],
    ...(stay.staycation ? [["One night with a package", rupees(stay.staycation)]] : []),
    ["Extra bed", `${rupees(EXTRA_BED)} per person`],
    ["Check-in and out", "Confirmed at booking"],
  ];

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + TABS.length) % TABS.length;
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  const panels = [
    <>
      <h2>About this stay</h2>
      <p className="about-text">{stay.description}</p>
      <dl className="spec">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <h3>In the room</h3>
      <IconList items={stay.features} row />
    </>,
    <>
      <h2>Amenities</h2>
      {stay.amenities.length ? (
        <>
          <p className="about-text">What is looked after for you at {stay.name}.</p>
          <IconList items={stay.amenities} />
        </>
      ) : (
        <p className="about-text">
          We&rsquo;ll confirm the amenities for {stay.name} on call or{" "}
          <Link href="/contact">WhatsApp</Link>, so you know exactly what to expect.
        </p>
      )}
    </>,
    <>
      <h2>Activities</h2>
      <p className="about-text">
        Fill the day on the ropes, the lawn or in the pool. These come with our activity packages.
        {stay.staycation && ` Book one and this stay is ${rupees(stay.staycation)} for one night.`}
      </p>
      <div className="groups">
        {(
          [
            ["Adventure", included.adventure],
            ["Games", included.games],
            ["Pool", included.pool],
          ] as const
        ).map(([title, items]) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link href={stay.staycation ? "/packages/staycation" : "/packages"} className="more-link">
        {stay.staycation ? "See staycation packages" : "See activity packages"}
        <Icon name="right" size={16} />
      </Link>
    </>,
    <>
      <h2>Add-ons</h2>
      <p className="about-text">
        Take the day out onto the water or up the trail. Add-ons are charged extra, with the price on
        request. Tap to add, then use Add to cart.
      </p>
      <SharedAddons />
    </>,
    <>
      <h2>Good to know</h2>
      <p className="about-text">A few things to keep in mind before you send your request.</p>
      <CheckList items={stay.goodToKnow} />
    </>,
  ];

  return (
    <div className="stay-info">
      <div className="stay-tabs" role="tablist" aria-label={`About ${stay.name}`} onKeyDown={onKey}>
        {TABS.map((label, i) => (
          <button
            key={label}
            id={`${uid}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${uid}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {i === active && (
              <m.span
                layoutId={`${uid}-pill`}
                className="tab-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span>{label}</span>
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <section
          key={TABS[i]}
          id={`${uid}-panel-${i}`}
          className="stay-panel-card"
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${i}`}
          hidden={i !== active}
        >
          {panel}
        </section>
      ))}
    </div>
  );
}
