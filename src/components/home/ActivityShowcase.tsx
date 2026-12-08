"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import ActivityCard from "@/components/adventure/ActivityCard";
import QuickBook from "@/components/commerce/QuickBook";
import Icon from "@/components/ui/Icon";
import Segmented from "@/components/ui/Segmented";
import { activities, type Activity, type ActivityGroup, activityGroups } from "@/data/activities";

/** A sideways reel of activities, switched by kind. */
export default function ActivityShowcase() {
  const [group, setGroup] = useState<ActivityGroup>("ropes");
  const [booking, setBooking] = useState<Activity>();
  const rail = useRef<HTMLDivElement>(null);
  const move = (by: number) =>
    rail.current?.scrollBy({ left: by * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <>
      <div className="wrap section-head">
        <div>
          <h2>Things to do</h2>
          <p className="lead">{activityGroups.find((g) => g.id === group)?.line}</p>
        </div>
        <Segmented
          label="Kind of activity"
          value={group}
          onChange={(next) => {
            setGroup(next);
            rail.current?.scrollTo({ left: 0 });
          }}
          options={activityGroups}
        />
      </div>
      <div ref={rail} key={group} className="act-rail" data-lenis-prevent-horizontal>
        {activities
          .filter((a) => a.group === group)
          .map((activity) => (
            <ActivityCard
              key={activity.name}
              activity={activity}
              onBook={() => setBooking(activity)}
            />
          ))}
      </div>
      <div className="wrap rail-foot">
        <Link href="/adventure" className="more-link" prefetch={false}>
          See every activity
          <Icon name="right" size={18} />
        </Link>
        <span className="rail-arrows">
          <button type="button" aria-label="Previous activities" onClick={() => move(-1)}>
            ←
          </button>
          <button type="button" aria-label="More activities" onClick={() => move(1)}>
            →
          </button>
        </span>
      </div>
      {booking && <QuickBook activity={booking} onClose={() => setBooking(undefined)} />}
    </>
  );
}
