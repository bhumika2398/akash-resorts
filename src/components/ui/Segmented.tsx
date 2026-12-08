"use client";

import * as m from "motion/react-m";
import { useId } from "react";

/** A small sliding toggle, used for filters and view switches. */
export default function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  const uid = useId();
  return (
    <div className="tablist" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className="tab"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
        >
          {option.id === value && (
            <m.span
              layoutId={`${uid}-indicator`}
              className="tab-indicator"
              transition={{ type: "spring", stiffness: 420, damping: 36 }}
            />
          )}
          <span>{option.label}</span>
        </button>
      ))}
    </div>
  );
}
