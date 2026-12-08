"use client";

import * as m from "motion/react-m";
import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

/** Smooth tabs: a sliding indicator and content that enters from the direction of travel. */
export default function Tabs({ items, label }: { items: readonly TabItem[]; label: string }) {
  const uid = useId();
  const [[active, direction], setState] = useState<[number, number]>([0, 0]);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (next: number) =>
    setState(([current, dir]) => [next, next === current ? dir : next > current ? 1 : -1]);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = items.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div className="tablist neu" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {items.map((item, i) => (
          <button
            key={item.id}
            ref={(node) => {
              refs.current[i] = node;
            }}
            type="button"
            role="tab"
            className="tab"
            id={`${uid}-tab-${item.id}`}
            aria-controls={`${uid}-panel-${item.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
          >
            {i === active && (
              <m.span
                layoutId={`${uid}-indicator`}
                className="tab-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      {items.map((item, i) => (
        <div
          key={item.id}
          role="tabpanel"
          className="tabpanel"
          id={`${uid}-panel-${item.id}`}
          aria-labelledby={`${uid}-tab-${item.id}`}
          hidden={i !== active}
          data-dir={i === active ? direction : 0}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
