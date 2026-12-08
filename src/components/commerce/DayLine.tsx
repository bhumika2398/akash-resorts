"use client";

import * as m from "motion/react-m";
import Icon from "@/components/ui/Icon";
import { clockText, useResortClock } from "@/hooks/useResortClock";

const FIRST = 8;
const LAST = 23;
const at = (hour: number) => ((hour - FIRST) / (LAST - FIRST)) * 100;

/** Where the package sits in the day, from morning light to night. */
export default function DayLine({ from, to, time }: { from: number; to: number; time: string }) {
  const now = useResortClock();
  const hour = now === null ? null : now / 60;
  return (
    <div className="dayline" role="img" aria-label={`Runs from ${time}`}>
      <Icon name="sun" size={17} />
      <span className="dayline-track">
        <m.span
          className="dayline-fill"
          style={{ left: `${at(from)}%`, width: `${at(to) - at(from)}%` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        {now !== null && hour !== null && hour >= FIRST && hour <= LAST && (
          <span
            className="dayline-now"
            style={{ left: `${at(hour)}%` }}
            title={`${clockText(now)} at the resort`}
          />
        )}
      </span>
      <Icon name="moon" size={17} />
    </div>
  );
}
