const pad = (n: number) => String(n).padStart(2, "0");

/** Today in the visitor's own time zone, as YYYY-MM-DD. */
export const localToday = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const formatDate = (iso: string): string =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export function validateDates(
  checkIn: string,
  checkOut: string,
  today: string,
): { field: "in" | "out"; message: string } | undefined {
  if (!checkIn) return { field: "in", message: "Choose your check-in date." };
  if (checkIn < today) return { field: "in", message: "Check-in cannot be in the past." };
  if (!checkOut) return { field: "out", message: "Choose your check-out date." };
  if (checkOut <= checkIn) return { field: "out", message: "Check-out must be after check-in." };
}

export const nextDay = (iso: string): string => {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};
