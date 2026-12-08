"use client";

interface StepperProps {
  label: string;
  hint?: string;
  value: number;
  min?: number;
  max?: number;
  /** Allowed values, when not every number is possible. */
  options?: readonly number[];
  onChange: (value: number) => void;
}

export default function Stepper({
  label,
  hint,
  value,
  min = 0,
  max = 99,
  options,
  onChange,
}: StepperProps) {
  const lower = options ? [...options].reverse().find((n) => n < value) : value - 1;
  const higher = options ? options.find((n) => n > value) : value + 1;
  const canLower = lower !== undefined && (options ? true : lower >= min);
  const canRaise = higher !== undefined && (options ? true : higher <= max);

  return (
    <div className="stepper" role="group" aria-label={label}>
      <span className="stepper-label">
        {label}
        {hint && <small>{hint}</small>}
      </span>
      <span className="stepper-controls">
        <button
          type="button"
          aria-label={`Fewer: ${label}`}
          disabled={!canLower}
          onClick={() => onChange(lower as number)}
        >
          −
        </button>
        <output aria-live="polite">{value}</output>
        <button
          type="button"
          aria-label={`More: ${label}`}
          disabled={!canRaise}
          onClick={() => onChange(higher as number)}
        >
          +
        </button>
      </span>
    </div>
  );
}
