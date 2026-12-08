import Link from "next/link";
import LazyGrounds from "@/components/grounds/LazyGrounds";
import About from "@/components/home/About";
import ActivityShowcase from "@/components/home/ActivityShowcase";
import Hero from "@/components/home/Hero";
import Landing from "@/components/home/Landing";
import StayShowcase from "@/components/home/StayShowcase";
import JsonLd from "@/components/seo/JsonLd";
import Accordion from "@/components/ui/Accordion";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import { faqPreview } from "@/data/faq";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Akash Lavish Resort | Lake view resort in Channapatna near Mysore",
  description:
    "Forest and lake view resort in Channapatna near Mysore: day-out and evening activity packages from ₹1,500, and stays from ₹2,500 a night.",
  path: "/",
  og: "home",
});

const more = (href: string, label: string) => (
  <Link href={href} className="more-link" prefetch={false}>
    {label}
    <Icon name="right" size={18} />
  </Link>
);

export default function HomePage() {
  return (
    <>
      <Landing />
      <Hero />
      <About />

      <section className="section" id="map">
        <div className="wrap">
          <div className="section-head">
            <h2>Find your way around</h2>
            {more("/contact#getting-here", "Getting here")}
          </div>
          <LazyGrounds />
        </div>
      </section>

      <section className="section shade">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Stay by the lake</h2>
              <p className="lead">Add an activity package and one night costs less.</p>
            </div>
            {more("/stays", "All stays")}
          </div>
          <StayShowcase />
        </div>
      </section>

      <section className="section activities-home">
        <ActivityShowcase />
      </section>

      <section className="vista">
        <Photo id="lake-pink-dusk" sizes="100vw" parallax />
        <div className="vista-text">
          <h2>Evenings belong to the lake</h2>
          <p>Still water, a wooded hill and the sky turning pink.</p>
        </div>
      </section>

      <section className="section shade">
        <div className="wrap split">
          <div className="stack">
            <h2>Before you come</h2>
            {more("/faq", "All questions")}
          </div>
          <Accordion items={faqPreview} />
        </div>
        <JsonLd data={faqJsonLd(faqPreview)} />
      </section>
    </>
  );
}
