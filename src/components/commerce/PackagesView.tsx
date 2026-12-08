"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import IconList from "@/components/ui/IconList";
import Photo from "@/components/ui/Photo";
import Segmented from "@/components/ui/Segmented";
import Tilt from "@/components/ui/Tilt";
import {
  included,
  mealsText,
  type Package,
  packageGroups,
  packages,
  type PackageGroup,
} from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { saveTrip, useToday, useTrip } from "@/lib/store";
import { cn } from "@/lib/utils";
import Carousel from "./Carousel";
import DayLine from "./DayLine";
import PackageBooking from "./PackageBooking";
import PackKinds from "./PackKinds";

type Filter = "all" | PackageGroup;
type View = "cards" | "compare";
type Tab = "activities" | "inclusions";

/** The chosen package: pictures on one side, everything needed to book on the other. */
function Stage({ pack }: { pack: Package }) {
  const [tab, setTab] = useState<Tab>("activities");
  return (
    <article className="stage" aria-labelledby={`pack-${pack.slug}`}>
      <div className="stage-photo">
        <Carousel
          images={pack.images}
          name={pack.name}
          sizes="(max-width: 900px) 100vw, 520px"
          eager
        />
      </div>
      <div className="stage-body">
        <header className="pack-head">
          <div>
            <h2 id={`pack-${pack.slug}`}>{pack.name}</h2>
            <p>{pack.line}</p>
          </div>
          <p className="pack-price">
            <strong>{rupees(pack.adult)}</strong>
            <span>per adult</span>
            <small>{rupees(pack.child)} per child</small>
          </p>
        </header>
        <DayLine from={pack.from} to={pack.to} time={pack.time} />
        <Segmented
          label="Package details"
          value={tab}
          onChange={setTab}
          options={[
            { id: "activities", label: "Activities" },
            { id: "inclusions", label: "Inclusions" },
          ]}
        />
        <div className="stage-tab" key={tab}>
          {tab === "activities" ? (
            <ul className="bullets">
              {[...included.adventure, ...included.games].map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          ) : (
            <>
              <IconList items={[...pack.meals, ...included.pool, ...included.views]} row />
              {!pack.meals.length && (
                <p className="fine">Meals are shared at the time of booking.</p>
              )}
            </>
          )}
        </div>
        <PackageBooking pack={pack} />
        <p className="pack-foot">
          {pack.min && <span className="tag">Minimum {pack.min} people</span>}
          <Link href={`/packages/${pack.slug}`} className="more-link">
            View full details<span className="visually-hidden"> of {pack.name}</span>
            <Icon name="right" size={16} />
          </Link>
        </p>
      </div>
    </article>
  );
}

function Compare({ list }: { list: readonly Package[] }) {
  const rows: readonly [string, (p: Package) => string][] = [
    ["Time", (p) => p.time],
    ["Adult", (p) => rupees(p.adult)],
    ["Child, 6 to 14", (p) => rupees(p.child)],
    ["Meals", mealsText],
    ["Minimum", (p) => (p.min ? `${p.min} people` : "None")],
    ["Adventure, pool and games", () => "Included"],
  ];
  return (
    <div className="compare" tabIndex={0} role="region" aria-label="Package comparison">
      <table>
        <thead>
          <tr>
            <td />
            {list.map((p) => (
              <th key={p.slug} scope="col">
                <Link href={`/packages/${p.slug}`}>{p.name}</Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {list.map((p) => (
                <td key={p.slug}>{value(p)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PackagesView() {
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<View>("cards");
  const [slug, setSlug] = useState(packages[0].slug);
  const trip = useTrip();
  const today = useToday();
  const list = packages.filter((p) => filter === "all" || p.group === filter);
  const pack = list.find((p) => p.slug === slug) ?? list[0];

  return (
    <>
      <PackKinds active="activity" />
      <div className="pick-bar">
        <Segmented
          label="Filter packages"
          value={filter}
          onChange={setFilter}
          options={[{ id: "all", label: "All" }, ...packageGroups]}
        />
        <label className="field">
          <span>Date of visit</span>
          <input
            type="date"
            value={trip.date >= today ? trip.date : ""}
            min={today}
            onChange={(e) => saveTrip({ ...trip, date: e.target.value })}
          />
        </label>
        <Segmented
          label="View"
          value={view}
          onChange={setView}
          options={[
            { id: "cards", label: "Cards" },
            { id: "compare", label: "Compare" },
          ]}
        />
      </div>
      {view === "compare" ? (
        <Compare list={list} />
      ) : (
        <>
          <div className="choices">
            {list.map((p) => (
              <Tilt key={p.slug}>
                <button
                  type="button"
                  className={cn("choice", p.slug === pack.slug && "is-on")}
                  aria-pressed={p.slug === pack.slug}
                  onClick={() => setSlug(p.slug)}
                >
                  <Photo id={p.images[0]} sizes="(max-width: 700px) 70vw, 300px" decorative />
                  <span>
                    <small>{p.time}</small>
                    <b>{p.name}</b>
                    <em>{rupees(p.adult)}</em>
                  </span>
                </button>
              </Tilt>
            ))}
          </div>
          <Stage key={pack.slug} pack={pack} />
        </>
      )}
    </>
  );
}
