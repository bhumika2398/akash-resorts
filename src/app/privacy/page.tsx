import LegalPage from "@/components/layout/LegalPage";
import { resort } from "@/data/resort";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy policy",
  description: "How Akash Lavish Resort handles the details you send through this website.",
  path: "/privacy",
  og: "privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" path="/privacy" lead="What we receive, and what we do with it.">
      <h2>What you send us</h2>
      <p>
        A booking request holds your name, phone number, email address, notes and what is in your
        cart. A message form holds what you type. If you message or call us we receive what you share
        there.
      </p>
      <h2>Why we use it</h2>
      <p>
        To reply to you, arrange your visit and keep a record of what was agreed. We publish a guest
        story only after asking you. We do not sell your details.
      </p>
      <h2>What stays on your device</h2>
      <p>
        Your cart, the dates you picked and your cookie choice are kept in your browser. They are not
        sent to us until you send a request.
      </p>
      <h2>Other services</h2>
      <ul>
        <li>WhatsApp messages are handled by WhatsApp under its own privacy policy.</li>
        <li>Emails pass through email providers.</li>
        {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
          <li>Our forms use Cloudflare Turnstile to keep out automated spam.</li>
        )}
        <li>The map is loaded from Google only if you accept or ask to see it.</li>
        <li>The chat assistant runs in your browser. What you type to it is not sent or stored.</li>
      </ul>
      <h2>How long we keep it</h2>
      <p>Only as long as we need it to deal with your request or stay, or as the law requires.</p>
      <h2>Your choices</h2>
      <p>
        Ask us to show, correct or delete the details we hold about you by writing to {resort.email}{" "}
        or calling {resort.phone}.
      </p>
    </LegalPage>
  );
}
