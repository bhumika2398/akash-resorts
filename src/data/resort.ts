// Real facts only. Anything unknown stays empty (see INFO-NEEDED.md).
export interface Resort {
  name: string;
  locality: string;
  region: string;
  location: string;
  /** Street address. Leave empty until the owner supplies it. */
  address: string;
  phone: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  googleListing: string;
  mapEmbed: string;
  facilities: readonly string[];
  /** One consistent factual description, reused on Home, About, JSON-LD and llms.txt. */
  summary: string;
}

export const resort: Resort = {
  name: "Akash Lavish Resort",
  locality: "Channapatna",
  region: "Karnataka",
  location: "Channapatna near Mysore, Karnataka",
  address: "",
  phone: "+91 98864 21299",
  phoneHref: "tel:+919886421299",
  whatsappNumber: "919886421299",
  email: "Akashlavishresort@gmail.com",
  googleListing: "https://share.google/vmwKyiRshF5ORPoO5",
  mapEmbed:
    "https://www.google.com/maps?q=Akash+Lavish+Resort,+Channapatna,+Karnataka&output=embed",
  facilities: [],
  summary:
    "Akash Lavish Resort is a forest property with a lake view in Channapatna near Mysore, Karnataka. Guests come for day-out and evening activity packages, or stay in Maison de Verre, La Maison Rouge or Le Rocher Villa.",
};
