"use client";

import { useState } from "react";
import QuickBook from "@/components/commerce/QuickBook";
import Reveal from "@/components/ui/Reveal";
import { activities, type Activity, activityGroups } from "@/data/activities";
import ActivityCard from "./ActivityCard";

/** Every activity, group by group, each bookable from its card. */
export default function ActivityDirectory() {
  const [booking, setBooking] = useState<Activity>();
  return (
    <>
      <nav className="jump wrap" aria-label="Kinds of activity">
        {activityGroups.map((g) => (
          <a key={g.id} href={`#${g.id}`}>
            {g.label}
          </a>
        ))}
      </nav>
      {activityGroups.map((group) => (
        <section key={group.id} id={group.id} className="section tight">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2>{group.label}</h2>
                <p className="lead">{group.line}</p>
              </div>
            </div>
            <div className="act-grid">
              {activities
                .filter((a) => a.group === group.id)
                .map((activity, i) => (
                  <Reveal key={activity.name} delay={(i % 4) * 0.08}>
                    <ActivityCard activity={activity} onBook={() => setBooking(activity)} />
                  </Reveal>
                ))}
            </div>
          </div>
        </section>
      ))}
      {booking && <QuickBook activity={booking} onClose={() => setBooking(undefined)} />}
    </>
  );
}
