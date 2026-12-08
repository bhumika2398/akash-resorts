// Everything the chat assistant may say, built from the same data as the pages.
import { rupees } from "@/lib/pricing";
import { faqGroups } from "./faq";
import { packages, mealsText } from "./packages";
import { resort } from "./resort";
import { stays } from "./stays";

export interface KnowledgeEntry {
  id: string;
  /** Words or phrases, including common synonyms and spellings. */
  keywords: readonly string[];
  answer: string;
  chips?: readonly string[];
}

const faq = (group: number, item: number) => faqGroups[group].items[item].answer;

const STAY_WORDS: Record<string, readonly string[]> = {
  "maison-de-verre": ["maison de verre", "verre", "glass", "glass house", "a frame"],
  "la-maison-rouge": ["maison rouge", "rouge", "red house", "brick"],
  "le-rocher-villa": ["rocher", "villa", "le rocher"],
};

const PACKAGE_WORDS: Record<string, readonly string[]> = {
  "endless-horizon-escape": ["endless", "horizon"],
  "dawn-to-dusk-escape": ["dawn", "dawn to dusk"],
  "7-hour-escape": ["7 hour", "seven hour"],
  "golden-hour-escape": ["golden", "golden hour"],
};

export const knowledge: readonly KnowledgeEntry[] = [
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "namaste", "good morning", "good evening"],
    answer: "Hello. I can tell you about packages, stays, activities, food, booking and location.",
    chips: ["Packages", "Stays", "Activities", "How do I book?"],
  },
  ...stays.map((s) => ({
    id: s.slug,
    keywords: STAY_WORDS[s.slug],
    answer: `${s.name} is ${rupees(s.rate)} a night, for ${s.occupancy.toLowerCase()}.${
      s.staycation ? ` With an activity package it is ${rupees(s.staycation)} for one night.` : ""
    } ${s.line}`,
    chips: ["Stays", "Extra bed", "How do I book?"],
  })),
  ...packages.map((p) => ({
    id: p.slug,
    keywords: PACKAGE_WORDS[p.slug],
    answer: `${p.name} runs ${p.time}: ${rupees(p.adult)} per adult and ${rupees(p.child)} per child. ${mealsText(p)}.${
      p.min ? ` It needs at least ${p.min} people.` : ""
    }`,
    chips: ["Packages", "Children", "How do I book?"],
  })),
  {
    id: "packages",
    keywords: ["package", "packages", "day out", "dayout", "evening", "price", "cost", "rate"],
    answer: faq(0, 0),
    chips: ["Golden Hour", "Dawn to Dusk", "Stays"],
  },
  {
    id: "stays",
    keywords: ["stay", "stays", "room", "rooms", "accommodation", "night", "overnight"],
    answer: faq(1, 0),
    chips: ["Maison de Verre", "La Maison Rouge", "Le Rocher Villa"],
  },
  { id: "staycation", keywords: ["staycation", "discount", "offer"], answer: faq(1, 1) },
  { id: "extra-bed", keywords: ["extra bed", "bed", "mattress"], answer: faq(1, 2) },
  { id: "children", keywords: ["child", "children", "kids", "age"], answer: faq(0, 2) },
  {
    id: "food",
    keywords: ["food", "meal", "meals", "breakfast", "lunch", "dinner", "tea", "eat"],
    answer: faq(0, 1),
  },
  {
    id: "activities",
    keywords: ["activity", "activities", "zipline", "adventure", "rope", "pool", "games"],
    answer: faq(3, 0),
    chips: ["Water sports", "Packages"],
  },
  {
    id: "water-sports",
    keywords: ["water sports", "boating", "kayak", "jet ski", "speedboat", "banana", "trekking"],
    answer: faq(3, 1),
  },
  { id: "booking", keywords: ["book", "booking", "reserve", "available"], answer: faq(2, 0) },
  { id: "payment", keywords: ["pay", "payment", "upi", "advance"], answer: faq(2, 2) },
  { id: "cancellation", keywords: ["cancel", "cancellation", "refund"], answer: faq(2, 3) },
  { id: "timing", keywords: ["check in", "check out", "timing"], answer: faq(1, 4) },
  {
    id: "location",
    keywords: ["where", "location", "address", "directions", "reach", "distance", "mysore"],
    answer: `${faq(4, 0)} ${faq(4, 1)}`,
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "call", "email", "number", "whatsapp"],
    answer: `Call or WhatsApp ${resort.phone}, or email ${resort.email}.`,
  },
  { id: "thanks", keywords: ["thanks", "thank you", "bye"], answer: "You're welcome." },
];
