// Answers use only known facts, and are built from the package and stay data.
import { rupees } from "@/lib/pricing";
import { addons, CHILD_RULE, included, mealsText, packages } from "./packages";
import { resort } from "./resort";
import { EXTRA_BED, stays } from "./stays";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  label: string;
  items: readonly FaqItem[];
}

const ask = `We'll confirm on call or WhatsApp at ${resort.phone}.`;
const list = (items: readonly string[]) =>
  `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

export const faqGroups: readonly FaqGroup[] = [
  {
    id: "packages",
    label: "Packages",
    items: [
      {
        question: "What packages are there and what do they cost?",
        answer: `${packages
          .map((p) => `${p.name}, ${p.time}: ${rupees(p.adult)} adult, ${rupees(p.child)} child`)
          .join(". ")}.`,
      },
      {
        question: "Which meals are included?",
        answer: `${packages.map((p) => `${p.name}: ${mealsText(p).toLowerCase()}`).join(". ")}.`,
      },
      { question: "How are children charged?", answer: CHILD_RULE },
      {
        question: "Is there a minimum group size?",
        answer: `Endless Horizon Escape needs at least ${packages[0].min} participants. The other packages have no stated minimum.`,
      },
    ],
  },
  {
    id: "stays",
    label: "Stays",
    items: [
      {
        question: "Where can we stay and what does a night cost?",
        answer: `${stays.map((s) => `${s.name}: ${rupees(s.rate)} a night, ${s.occupancy.toLowerCase()}`).join(". ")}.`,
      },
      {
        question: "What is the staycation rate?",
        answer: `It is a one-night rate for guests who book an activity package: ${stays
          .filter((s) => s.staycation)
          .map((s) => `${s.name} ${rupees(s.staycation as number)}`)
          .join(", ")}.`,
      },
      {
        question: "Can we add an extra bed?",
        answer: `Yes, at ${rupees(EXTRA_BED)} per person.`,
      },
      {
        question: "What does Maison de Verre include?",
        answer: `${list(stays[0].amenities)}.`,
      },
      {
        question: "What are the check-in and check-out times?",
        answer: `These are confirmed at booking. ${ask}`,
      },
    ],
  },
  {
    id: "booking",
    label: "Booking",
    items: [
      {
        question: "How do I book?",
        answer:
          "Add packages or stays to your cart, then send a booking request with your name, phone and email. You can also send the same request on WhatsApp.",
      },
      {
        question: "Is my booking final once I send it?",
        answer: "No. It is a request. Your dates are yours only once the resort replies to you.",
      },
      {
        question: "Do I pay online?",
        answer: `No payment is taken on this website. Payment is arranged with the resort. ${ask}`,
      },
      {
        question: "What is the cancellation and refund policy?",
        answer: `It is confirmed at booking. ${ask}`,
      },
    ],
  },
  {
    id: "activities",
    label: "Activities",
    items: [
      {
        question: "Which activities are included in every package?",
        answer: `${list(included.adventure)}, plus the pool, ${list(included.games.map((g) => g.toLowerCase()))}, with lake views and sunsets.`,
      },
      {
        question: "Which activities cost extra?",
        answer: `${list(addons.map((a) => a.name))}. Prices are on request.`,
      },
      {
        question: "Are there age or weight limits?",
        answer: `Safety limits are confirmed at booking. ${ask}`,
      },
    ],
  },
  {
    id: "getting-here",
    label: "Getting here",
    items: [
      {
        question: "Where is Akash Lavish Resort?",
        answer: `In ${resort.location}. Use the directions link on the contact page to open it in Google Maps.`,
      },
      {
        question: "How far is it and how do we get there?",
        answer: `Channapatna lies between Bengaluru and Mysuru. For the best route and pickup options, ${ask.toLowerCase()}`,
      },
    ],
  },
];

export const faqPreview: readonly FaqItem[] = [
  faqGroups[0].items[2],
  faqGroups[1].items[1],
  faqGroups[2].items[1],
  faqGroups[3].items[1],
];
