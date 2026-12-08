"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import { iconFor } from "@/data/icons";
import type { MediaId } from "@/data/media";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface Meal {
  name: string;
  line: string;
  dishes: readonly [string, MediaId][];
}

/** One meal of the day as a full screen scene: the picture drifts, the dishes take turns. */
export default function Course({ meal, first }: { meal: Meal; first?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, "0px");
  const [dish, setDish] = useState(0);
  const [held, setHeld] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.28, 1.08, 1]);
  const rise = useTransform(scrollYProgress, [0.15, 0.5], [90, 0]);
  const appear = useTransform(scrollYProgress, [0.15, 0.4], [0, 1]);

  const many = meal.dishes.length > 1;
  useEffect(() => {
    if (!many || !inView || held || reduced) return;
    const timer = window.setTimeout(() => setDish((n) => (n + 1) % meal.dishes.length), 4200);
    return () => window.clearTimeout(timer);
  }, [many, inView, held, reduced, dish, meal.dishes.length]);

  return (
    <section ref={ref} className="course" aria-label={meal.name}>
      <m.div className="course-picture" style={reduced ? undefined : { scale }}>
        {meal.dishes.map(([name, image], i) => (
          <div key={name} data-on={i === dish}>
            <Photo id={image} sizes="100vw" eager={first && i === 0} />
          </div>
        ))}
      </m.div>
      <m.div className="course-text" style={reduced || first ? undefined : { y: rise, opacity: appear }}>
        <span className="course-icon">
          <Icon name={iconFor(meal.name)} size={22} />
        </span>
        <h2>{meal.name}</h2>
        <p>{meal.line}</p>
        <p className="course-dish" aria-live="polite">
          {meal.dishes[dish][0]}
        </p>
        {many && (
          <div className="course-picks">
            {meal.dishes.map(([name, image], i) => (
              <button
                key={name}
                type="button"
                aria-label={`Show ${name}`}
                aria-pressed={i === dish}
                onClick={() => {
                  setDish(i);
                  setHeld(true);
                }}
              >
                <Photo id={image} sizes="76px" decorative />
              </button>
            ))}
          </div>
        )}
      </m.div>
    </section>
  );
}
