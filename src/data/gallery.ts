import type { MediaId } from "./media";

export type GalleryCategory = "Lake" | "Stays" | "Grounds" | "Activities" | "Food";

export interface GalleryItem {
  id: MediaId;
  title: string;
  caption: string;
  category?: GalleryCategory;
}

const items: readonly Omit<GalleryItem, "category">[] = [
  {
    id: "lake-sunset-hills",
    title: "Gold hour",
    caption: "The lake and the wooded hill as the sun goes down.",
  },
  {
    id: "glass-house-exterior",
    title: "The glass house",
    caption: "Maison de Verre under a clear sky.",
  },
  {
    id: "glass-house-interior",
    title: "Window on the hills",
    caption: "Waking up inside the A-frame.",
  },
  { id: "rouge-exterior", title: "Tiles and brick", caption: "La Maison Rouge behind its mango tree." },
  { id: "rouge-bedroom", title: "Under the roof", caption: "Inside La Maison Rouge, the tiled roof overhead." },
  { id: "rouge-table", title: "The round table", caption: "A corner for tea and cards in La Maison Rouge." },
  { id: "rouge-night", title: "Porch light", caption: "La Maison Rouge as the sky turns deep blue." },
  {
    id: "villa-exterior",
    title: "Le Rocher Villa",
    caption: "Raised above the rocks, level with the leaves.",
  },
  { id: "rope-bridge", title: "Plank bridge", caption: "The rope course, seen from the start." },
  {
    id: "ropes-palms",
    title: "High lines",
    caption: "Ropes between the palms against the evening.",
  },
  {
    id: "lake-dusk-fronds",
    title: "Dusk through fronds",
    caption: "Palm leaves framing the water.",
  },
  {
    id: "lake-palms",
    title: "Palm curtain",
    caption: "The hill and lake seen through coconut leaves.",
  },
  { id: "lake-reflections", title: "Reeds", caption: "Water birds resting on a glassy surface." },
  { id: "lake-pink-dusk", title: "Rose water", caption: "The last colour on the lake." },
  { id: "palm-grove", title: "Coconut grove", caption: "Red earth, tall palms, the lake beyond." },
  {
    id: "garden-path",
    title: "Red earth path",
    caption: "Walking through the garden in the late afternoon.",
  },
  { id: "stone-steps", title: "Stone steps", caption: "A climb into the trees." },
  { id: "mango-lawn", title: "Mango shade", caption: "Grass under low branches." },
  { id: "pool-wide", title: "The pool", caption: "Blue tiles and wide steps among the coconut palms." },
  { id: "bonfire", title: "Bonfire", caption: "A bonfire as the evening comes on." },
  ...(
    [
      ["food-welcome", "Welcome drink"],
      ["food-idli", "Idli"],
      ["food-dosa", "Dosa"],
      ["food-biryani", "Biryani"],
      ["food-starters", "Grills"],
      ["food-hightea", "High tea"],
      ["food-noodles", "Noodles"],
      ["food-pasta", "Pasta"],
      ["food-pizza", "Pizza"],
      ["food-sushi", "Sushi"],
      ["food-plates", "Small plates"],
    ] as const
  ).map(([id, title]) => ({
    id,
    title,
    caption: "From our table.",
  })),
];

const stayIds = /^(glass-house|rouge|villa)/;

const activityIds = new Set<MediaId>(["rope-bridge", "ropes-palms", "pool-wide", "bonfire"]);

const categoryOf = (id: MediaId): GalleryCategory => {
  if (stayIds.test(id)) return "Stays";
  if (id.startsWith("lake-")) return "Lake";
  if (id.startsWith("food-")) return "Food";
  return activityIds.has(id) ? "Activities" : "Grounds";
};

export const galleryItems: readonly GalleryItem[] = items.map((item) => ({
  ...item,
  category: categoryOf(item.id),
}));

const teaser: readonly MediaId[] = [
  "glass-house-exterior",
  "lake-sunset-hills",
  "rouge-night",
  "rope-bridge",
  "lake-palms",
  "glass-house-interior",
  "rouge-exterior",
  "lake-pink-dusk",
  "stone-steps",
  "lake-reflections",
  "pool-wide",
];

export const teaserItems: readonly GalleryItem[] = teaser.flatMap(
  (id) => galleryItems.find((item) => item.id === id) ?? [],
);
