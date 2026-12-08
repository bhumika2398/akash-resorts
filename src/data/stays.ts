// The three stays. Names follow the owner's picture folders; rates follow the owner's price sheet.
// Amenities are listed only where the owner supplied them.
import type { MediaId } from "./media";

export interface Stay {
  slug: string;
  name: string;
  /** INR per night. */
  rate: number;
  /** One-night rate for guests who also book an activity package. */
  staycation?: number;
  /** Allowed party sizes. */
  sizes: readonly number[];
  occupancy: string;
  tags: readonly string[];
  line: string;
  description: string;
  amenities: readonly string[];
  /** Things you can see in the pictures; not a promise of amenities. */
  features: readonly string[];
  goodToKnow: readonly string[];
  images: readonly MediaId[];
}

export const EXTRA_BED = 650;

const common = [
  "Add-ons such as boating are charged separately.",
  "Check-in and check-out times are confirmed at booking.",
  "Sending a request does not hold the room until the resort replies.",
];

export const stays: readonly Stay[] = [
  {
    slug: "maison-de-verre",
    name: "Maison de Verre",
    rate: 3500,
    staycation: 3000,
    sizes: [2, 3, 4],
    occupancy: "2 to 4 guests",
    tags: ["A-frame glass front", "Breakfast included", "24/7 butler service"],
    line: "A tall glass triangle that wakes you with the hills.",
    description:
      "Maison de Verre is an A-frame glass house standing in the open among palms. The whole front is glazed, so the first thing you see from the bed is greenery and hills.",
    amenities: [
      "Breakfast included",
      "Wi-Fi",
      "Room service",
      "24/7 butler service",
      "Water facilities",
      "Geyser",
      "Swimming pool",
    ],
    features: ["A-frame glass front", "Bed facing the view"],
    goodToKnow: ["For 2 to 4 guests.", ...common],
    images: ["glass-house-exterior", "glass-house-interior"],
  },
  {
    slug: "la-maison-rouge",
    name: "La Maison Rouge",
    rate: 2500,
    staycation: 2000,
    sizes: [2, 3],
    occupancy: "2 to 3 adults",
    tags: ["Red brick", "Mangalore-tiled roof", "Garden setting"],
    line: "Red brick, warm tiles and a mango tree at the door.",
    description:
      "La Maison Rouge is built of red brick under a Mangalore-tiled roof. Inside, the sloped tiled ceiling stays open above the bed, with a round wooden table beside the window.",
    amenities: [],
    features: ["Double bed", "Ceiling fan", "Table and chairs", "Curtained windows", "Red brick", "Mangalore-tiled roof"],
    goodToKnow: [
      "For 2 to 3 adults. Travelling with children? The resort will confirm on call or WhatsApp.",
      ...common,
    ],
    images: ["rouge-night", "rouge-exterior", "rouge-bedroom", "rouge-table"],
  },
  {
    slug: "le-rocher-villa",
    name: "Le Rocher Villa",
    rate: 5500,
    sizes: [2, 3, 4, 6],
    occupancy: "Groups of 2, 3, 4 or 6",
    tags: ["Raised on stilts", "Among mango and palm", "Takes up to 6"],
    line: "A villa lifted into the trees, with room for the whole group.",
    description:
      "Le Rocher Villa stands raised above the ground among mango and palm trees. It is the stay to choose when you are travelling as a group of up to six.",
    amenities: [],
    features: ["Raised on stilts", "Among mango and palm", "Takes up to 6"],
    goodToKnow: ["Booked for groups of 2, 3, 4 or 6.", ...common],
    images: ["villa-exterior"],
  },
];

export const getStay = (slug: string) => stays.find((s) => s.slug === slug);
