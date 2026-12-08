import PageHero from "@/components/layout/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import Accordion from "@/components/ui/Accordion";
import Tabs from "@/components/ui/Tabs";
import { faqGroups } from "@/data/faq";
import { resort } from "@/data/resort";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Questions and answers",
  description:
    "Packages, stays, booking, activities and getting here: short answers about Akash Lavish Resort in Channapatna.",
  path: "/faq",
  og: "faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        image="bg-faq"
        title="Questions and answers"
        trail={[{ name: "FAQ", path: "/faq" }]}
      />
      <section className="section">
        <div className="wrap narrow">
          <Tabs
            label="Question topics"
            items={faqGroups.map((group) => ({
              id: group.id,
              label: group.label,
              content: <Accordion items={group.items} />,
            }))}
          />
          <p className="after">
            Something else?{" "}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp
            </a>{" "}
            or call <a href={resort.phoneHref}>{resort.phone}</a>.
          </p>
        </div>
      </section>
      <JsonLd data={faqJsonLd(faqGroups.flatMap((g) => g.items))} />
    </>
  );
}
