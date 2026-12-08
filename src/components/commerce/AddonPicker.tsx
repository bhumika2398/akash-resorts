"use client";

import Icon from "@/components/ui/Icon";
import { iconFor } from "@/data/icons";
import { addons } from "@/lib/booking/catalog";
import { cn } from "@/lib/utils";

/** Tap an add-on to put it on the booking. `compact` suits narrow panels. */
export default function AddonPicker({
  value,
  onChange,
  compact,
  checks,
}: {
  value: readonly string[];
  onChange: (next: string[]) => void;
  compact?: boolean;
  checks?: boolean;
}) {
  const toggle = (id: string) =>
    onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);

  if (checks)
    return (
      <fieldset className="addons addons-checks">
        <legend>
          Add-on: <small>price on request</small>
        </legend>
        {addons.map((addon) => (
          <label key={addon.id}>
            <input
              type="checkbox"
              checked={value.includes(addon.id)}
              onChange={() => toggle(addon.id)}
            />
            {addon.name}
          </label>
        ))}
      </fieldset>
    );

  return (
    <fieldset className={cn("addons", !compact && "addons-tiles")}>
      <legend>
        Add-ons <small>tap to add · price on request</small>
      </legend>
      {addons.map((addon) => {
        const on = value.includes(addon.id);
        return (
          <label key={addon.id} className="chip">
            <input
              type="checkbox"
              checked={on}
              onChange={() => toggle(addon.id)}
            />
            <span>
              <Icon name={iconFor(addon.name)} size={compact ? 17 : 22} />
              {addon.name}
              {!compact && <em aria-hidden="true">{on ? "✓ Added" : "+ Add"}</em>}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
