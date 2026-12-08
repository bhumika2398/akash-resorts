import EnquiryForm from "@/components/forms/EnquiryForm";
import PageHero from "@/components/layout/PageHero";
import LazyMap from "@/components/map/LazyMap";
import Icon, { type IconName } from "@/components/ui/Icon";
import { resort } from "@/data/resort";
import { stays } from "@/lib/booking/catalog";
import { buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Contact and how to get here",
  description:
    "Call +91 98864 21299, WhatsApp or email Akash Lavish Resort in Channapatna near Mysore, and get directions.",
  path: "/contact",
  og: "contact",
});

const ways: readonly [IconName, string, string, string][] = [
  ["phone", "Call", resort.phone, resort.phoneHref],
  ["chat", "WhatsApp", "Message the team", whatsappLink()],
  ["mail", "Email", resort.email, `mailto:${resort.email}`],
  ["pin", "Directions", resort.address || resort.location, resort.googleListing],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="bg-contact"
        title="Say hello"
        lead="Call, message or write. Ask for a call back and tell us when you hope to come."
        trail={[{ name: "Contact", path: "/contact" }]}
      />
      <section className="section">
        <div className="wrap split">
          <ul className="contact-list">
            {ways.map(([icon, label, value, href]) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                >
                  <Icon name={icon} size={22} />
                  <span>
                    <small>{label}</small>
                    <strong>{value}</strong>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="stack">
            <h2>Ask for a call back</h2>
            <EnquiryForm stayOptions={["Day-out package", ...stays.map((s) => s.name)]} />
          </div>
        </div>
      </section>
      <section className="section shade" id="getting-here">
        <div className="wrap split">
          <div className="stack">
            <h2>How do I get here?</h2>
            <p>
              The resort is in {resort.location}. Channapatna lies between Bengaluru and Mysuru. Open
              our Google listing and start navigation from there; if the last stretch is unclear,
              call and we will guide you in.
            </p>
            <a
              className="btn btn-solid"
              href={resort.googleListing}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </div>
          <LazyMap />
        </div>
      </section>
    </>
  );
}
