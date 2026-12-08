import type { MetadataRoute } from "next";
import { packages } from "@/lib/booking/catalog";
import { stays } from "@/lib/booking/catalog";
import { siteUrl } from "@/lib/seo";

const pages = [
  "",
  "/packages",
  "/packages/staycation",
  "/stays",
  "/about",
  "/adventure",
  "/dining",
  "/gallery",
  "/faq",
  "/contact",
  "/terms",
  "/privacy",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages,
    ...packages.map((p) => `/packages/${p.slug}`),
    ...stays.map((s) => `/stays/${s.slug}`),
  ].map((path) => ({ url: `${siteUrl}${path}` }));
}
