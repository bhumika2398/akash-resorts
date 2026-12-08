// Activity packages, exactly as supplied by the resort. Prices in INR per person.
import type { MediaId } from "./media";

export type PackageGroup = "full-day" | "evening";

export interface Package {
  slug: string;
  name: string;
  group: PackageGroup;
  time: string;
  /** Start and end on a 24-hour clock, for the day line. */
  from: number;
  to: number;
  adult: number;
  child: number;
  /** Empty when the resort has not confirmed them. */
  meals: readonly string[];
  /** Minimum number of participants, if any. */
  min?: number;
  /** Mood photography chosen for the package name, not of the resort; the first is the cover. */
  images: readonly MediaId[];
  line: string;
}

export const packages: readonly Package[] = [
  {
    slug: "endless-horizon-escape",
    name: "Endless Horizon Escape",
    group: "full-day",
    time: "9am to 10pm",
    from: 9,
    to: 22,
    adult: 2000,
    child: 1200,
    meals: ["Breakfast", "Lunch", "High tea", "Dinner"],
    min: 5,
    images: ["mood-horizon-mirror", "mood-horizon-island", "mood-horizon-boat"],
    line: "The longest day we offer: from the morning on the ropes to dinner after dark.",
  },
  {
    slug: "dawn-to-dusk-escape",
    name: "Dawn to Dusk Escape",
    group: "full-day",
    time: "9am to 6pm",
    from: 9,
    to: 18,
    adult: 1800,
    child: 1080,
    meals: [],
    images: ["mood-dawn-kayak", "mood-dawn-mist", "mood-dusk-hills"],
    line: "A full day among the trees, finishing as the lake turns gold.",
  },
  {
    slug: "7-hour-escape",
    name: "7-Hour Escape",
    group: "evening",
    time: "3pm to 10pm",
    from: 15,
    to: 22,
    adult: 1600,
    child: 960,
    meals: ["Welcome drink", "Lunch", "High tea", "Dinner"],
    images: ["mood-evening-boats", "mood-evening-fire", "mood-evening-row"],
    line: "Arrive for the afternoon, stay for the sunset and dinner.",
  },
  {
    slug: "golden-hour-escape",
    name: "Golden Hour Escape",
    group: "evening",
    time: "12pm to 7pm",
    from: 12,
    to: 19,
    adult: 1500,
    child: 900,
    meals: ["Welcome drink", "Lunch", "High tea"],
    images: ["mood-golden-leaves", "mood-golden-forest", "mood-golden-palms"],
    line: "Midday to early evening, ending on the best light of the day.",
  },
];

export const packageGroups: readonly { id: PackageGroup; label: string }[] = [
  { id: "full-day", label: "Day-out" },
  { id: "evening", label: "Evening" },
];

export const getPackage = (slug: string) => packages.find((p) => p.slug === slug);

export const mealsText = (p: Package) =>
  p.meals.length ? p.meals.join(", ") : "Meals shared at the time of booking";

/** Included in every package. */
export const included = {
  adventure: [
    "Ziplining",
    "Multi-vine",
    "Ladder walk",
    "Hanging bridge",
    "Burma bridge",
    "High beam",
    "Thrilling adventures",
  ],
  games: ["Cricket", "Badminton", "Throwball", "Volleyball"],
  pool: ["Pool access", "Pool activities"],
  views: ["Lake views", "Beautiful sunsets", "Room views"],
} as const;

export interface Addon {
  id: string;
  name: string;
}

/** Charged extra. No prices have been supplied, so they are always "price on request". */
export const addons: readonly Addon[] = [
  { id: "boating", name: "Boating" },
  { id: "kayaking", name: "Kayaking" },
  { id: "banana-boat", name: "Banana boat ride" },
  { id: "standing-ride", name: "Standing ride" },
  { id: "speedboat", name: "Speedboat" },
  { id: "jet-ski", name: "Jet ski" },
  { id: "trekking", name: "Trekking" },
];

export const addonName = (id: string) => addons.find((a) => a.id === id)?.name ?? id;

export const CHILD_RULE =
  "The child price applies to ages 6 to 14. There is no activity fee for children under 6.";
