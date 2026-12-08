// The only place prices are worked out. Used by the browser and again by the server.
// Amounts are whole rupees; a payment gateway such as Razorpay would be given total * 100.
import { addonName, addons, getPackage } from "./booking/catalog.ts";
import { EXTRA_BED, getStay } from "./booking/catalog.ts";

export interface PackageItem {
  id: string;
  type: "package";
  slug: string;
  date: string;
  adults: number;
  children: number;
  /** Under 6: no activity fee. */
  infants: number;
  addons: string[];
}

export interface StayItem {
  id: string;
  type: "stay";
  slug: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  extraBeds: number;
  addons: string[];
}

export type CartItem = PackageItem | StayItem;

export interface Line {
  label: string;
  amount: number;
}

export interface PricedItem {
  item: CartItem;
  name: string;
  href: string;
  lines: Line[];
  addons: string[];
  total: number;
  staycation: boolean;
  /** Anything that must be fixed before the request can be sent. */
  problems: string[];
}

export interface Quote {
  items: PricedItem[];
  total: number;
  ready: boolean;
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const days = (Date.parse(`${checkOut}T00:00:00Z`) - Date.parse(`${checkIn}T00:00:00Z`)) / 864e5;
  return days > 0 ? Math.round(days) : 0;
}

const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const knownAddons = (ids: string[]) => ids.filter((id) => addons.some((a) => a.id === id));

function pricePackage(item: PackageItem, today: string): PricedItem | null {
  const pack = getPackage(item.slug);
  if (!pack) return null;
  const lines: Line[] = [];
  if (item.adults)
    lines.push({
      label: `${plural(item.adults, "adult")} × ${rupees(pack.adult)}`,
      amount: item.adults * pack.adult,
    });
  if (item.children)
    lines.push({
      label: `${plural(item.children, "child", "children")} (6 to 14) × ${rupees(pack.child)}`,
      amount: item.children * pack.child,
    });
  if (item.infants)
    lines.push({ label: `${plural(item.infants, "child", "children")} under 6`, amount: 0 });

  const problems: string[] = [];
  if (item.adults < 1) problems.push("Add at least one adult.");
  if (pack.min && item.adults + item.children < pack.min)
    problems.push(`This package needs at least ${pack.min} people aged 6 or over.`);
  if (!item.date) problems.push("Choose a date for your visit.");
  else if (!isDate(item.date) || item.date < today)
    problems.push("The visit date cannot be in the past.");

  return {
    item,
    name: pack.name,
    href: `/packages/${pack.slug}`,
    lines,
    addons: knownAddons(item.addons).map(addonName),
    total: lines.reduce((sum, l) => sum + l.amount, 0),
    staycation: false,
    problems,
  };
}

function priceStay(item: StayItem, today: string, withPackage: boolean): PricedItem | null {
  const stay = getStay(item.slug);
  if (!stay) return null;
  const nights = nightsBetween(item.checkIn, item.checkOut);
  const billed = nights || 1;
  // The staycation rate is a one-night rate for guests who book an activity package.
  const staycation = Boolean(stay.staycation && withPackage && billed === 1);
  const rate = staycation ? (stay.staycation as number) : stay.rate;
  const lines: Line[] = [
    {
      label: `${plural(billed, "night")} × ${rupees(rate)}${staycation ? " (staycation rate)" : ""}`,
      amount: billed * rate,
    },
  ];
  if (item.extraBeds)
    lines.push({
      label: `${plural(item.extraBeds, "extra bed")} × ${rupees(EXTRA_BED)} × ${plural(billed, "night")}`,
      amount: item.extraBeds * EXTRA_BED * billed,
    });

  const problems: string[] = [];
  if (!stay.sizes.includes(item.guests))
    problems.push(`${stay.name} takes ${stay.occupancy.toLowerCase()}.`);
  if (item.extraBeds > item.guests) problems.push("There cannot be more extra beds than guests.");
  if (!item.checkIn || !item.checkOut) problems.push("Choose check-in and check-out dates.");
  else if (!isDate(item.checkIn) || item.checkIn < today)
    problems.push("Check-in cannot be in the past.");
  else if (!isDate(item.checkOut) || !nights) problems.push("Check-out must be after check-in.");

  return {
    item,
    name: stay.name,
    href: `/stays/${stay.slug}`,
    lines,
    addons: knownAddons(item.addons).map(addonName),
    total: lines.reduce((sum, l) => sum + l.amount, 0),
    staycation,
    problems,
  };
}

export function quote(cart: readonly CartItem[], today: string): Quote {
  const withPackage = cart.some((i) => i.type === "package" && getPackage(i.slug));
  const items = cart
    .map((i) =>
      i.type === "package" ? pricePackage(i, today) : priceStay(i, today, withPackage),
    )
    .filter((i): i is PricedItem => i !== null);
  return {
    items,
    total: items.reduce((sum, i) => sum + i.total, 0),
    ready: items.length > 0 && items.every((i) => i.problems.length === 0),
  };
}

const count = (value: unknown, max: number) => {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) ? Math.min(Math.max(n, 0), max) : 0;
};
const word = (value: unknown) => (typeof value === "string" ? value.slice(0, 60) : "");

/** Rebuilds untrusted input (saved cart or request body) into well-formed items. */
export function cleanCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const result: CartItem[] = [];
  for (const entry of raw.slice(0, 20)) {
    if (!entry || typeof entry !== "object") continue;
    const e = entry as Record<string, unknown>;
    const base = {
      id: word(e.id) || String(result.length),
      slug: word(e.slug),
      addons: Array.isArray(e.addons) ? knownAddons(e.addons.map(word)) : [],
    };
    if (e.type === "package" && getPackage(base.slug))
      result.push({
        ...base,
        type: "package",
        date: word(e.date),
        adults: count(e.adults, 200),
        children: count(e.children, 200),
        infants: count(e.infants, 50),
      });
    else if (e.type === "stay" && getStay(base.slug))
      result.push({
        ...base,
        type: "stay",
        checkIn: word(e.checkIn),
        checkOut: word(e.checkOut),
        guests: count(e.guests, 20),
        extraBeds: count(e.extraBeds, 20),
      });
  }
  return result;
}
