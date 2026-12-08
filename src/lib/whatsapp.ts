import { resort } from "@/data/resort";

export const DEFAULT_MESSAGE = `Hello ${resort.name}, I would like to ask about a visit.`;

export const whatsappLink = (message: string = DEFAULT_MESSAGE): string =>
  `https://wa.me/${resort.whatsappNumber}?text=${encodeURIComponent(message)}`;
