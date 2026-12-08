import Link from "next/link";
import Backdrop from "@/components/ui/Backdrop";
import Icon, { type IconName } from "@/components/ui/Icon";
import { resort } from "@/data/resort";
import { whatsappLink } from "@/lib/whatsapp";
import FooterReveal from "./FooterReveal";

const pages = [
  ["/packages", "Packages"],
  ["/stays", "Stays"],
  ["/adventure", "Adventure"],
  ["/dining", "Dining"],
  ["/gallery", "Gallery"],
  ["/gallery#guest-stories", "Guest Stories"],
  ["/about", "About"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

const policies = [
  ["/terms", "Terms and conditions"],
  ["/privacy", "Privacy policy"],
  ["/cookies", "Cookies"],
] as const;

const contacts: readonly [IconName, string, string][] = [
  ["phone", resort.phone, resort.phoneHref],
  ["chat", "WhatsApp", whatsappLink()],
  ["mail", resort.email, `mailto:${resort.email}`],
  ["pin", `Directions to ${resort.locality}`, resort.googleListing],
];

const outside = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function Footer() {
  return (
    <FooterReveal>
      <footer className="footer over-photo">
        <Backdrop id="bg-footer" />
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              {/* eslint-disable-next-line @next/next/no-img-element -- small vector */}
              <img src="/icons/logo-light.svg" alt={resort.name} width={267} height={64} />
              <p>{resort.address || resort.location}</p>
            </div>
            <div className="footer-visit">
              <h2>Reach us</h2>
              <ul>
                {contacts.map(([icon, label, href]) => (
                  <li key={icon}>
                    <a href={href} {...outside(href)}>
                      <Icon name={icon} size={17} />
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <nav aria-label="Pages">
              <h2>Explore</h2>
              <ul className="footer-two">
                {pages.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} prefetch={false}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Policies">
              <h2>Policies</h2>
              <ul>
                {policies.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} prefetch={false}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="footer-end">
            <p>
              © {new Date().getFullYear()} {resort.name}
            </p>
            <p className="footer-credit">
              Designed and developed by{" "}
              <a href="https://www.naazailabs.com/" target="_blank" rel="noopener">
                Naaz AI Labs
              </a>
            </p>
          </div>
        </div>
      </footer>
    </FooterReveal>
  );
}
