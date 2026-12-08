import type { Metadata } from "next";
import { resort } from "@/data/resort";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/$/,
  "",
);

interface PageSeo {
  title: string;
  description: string;
  path: string;
  /** File name in public/og without extension. */
  og: string;
}

export function buildMetadata({ title, description, path, og }: PageSeo): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${resort.name}`;
  const image = { url: `/og/${og}.jpg`, width: 1200, height: 630, alt: fullTitle };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: resort.name,
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}

export const resortJsonLd = {
  "@context": "https://schema.org",
  "@type": "Resort",
  "@id": `${siteUrl}/#resort`,
  name: resort.name,
  description: resort.summary,
  url: siteUrl,
  telephone: resort.phone,
  email: resort.email,
  image: `${siteUrl}/og/home.jpg`,
  logo: `${siteUrl}/icons/logo-dark.svg`,
  hasMap: resort.googleListing,
  address: {
    "@type": "PostalAddress",
    ...(resort.address && { streetAddress: resort.address }),
    addressLocality: resort.locality,
    addressRegion: resort.region,
    addressCountry: "IN",
  },
};

export const breadcrumbJsonLd = (trail: readonly { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: `${siteUrl}${item.path}`,
  })),
});

export const faqJsonLd = (items: readonly { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});
