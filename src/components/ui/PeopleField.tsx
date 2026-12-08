"use client";

import { useState } from "react";
import Icon from "./Icon";

/** A typed headcount with a person beside it. */
export default function PeopleField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (value: number) => void;
}) {
  // Holds what is being typed, so the box can be emptied while editing.
  const [typed, setTyped] = useState<string>();
  return (
    <label className="people">
      <span>
        {label}
        {hint && <small> {hint}</small>}
      </span>
      <span className="people-box">
        <Icon name="guests" size={18} />
        <input
          type="number"
          inputMode="numeric"
          min={0}
          max={99}
          value={typed ?? value}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            setTyped(e.target.value);
            const n = Math.floor(Number(e.target.value));
            onChange(Number.isFinite(n) ? Math.min(99, Math.max(0, n)) : 0);
          }}
          onBlur={() => setTyped(undefined)}
        />
      </span>
    </label>
  );
}
