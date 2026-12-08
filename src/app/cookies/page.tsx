import CookieChoice from "@/components/cookie/CookieChoice";
import LegalPage from "@/components/layout/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cookies",
  description: "This website sets no tracking cookies. Here is what it does store and why.",
  path: "/cookies",
  og: "cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage title="Cookies" path="/cookies" lead="There is not much to say, which is the point.">
      <h2>Our cookies</h2>
      <p>This website sets no advertising or analytics cookies.</p>
      <h2>What is stored on your device</h2>
      <p>
        Your cart, the dates you picked and your cookie choice are kept in your browser&rsquo;s local
        storage. Clearing your browser data removes them.
      </p>
      <h2>Google Maps</h2>
      <p>
        The map stays unloaded until you accept or press the button to show it. Once loaded, Google
        may set cookies under its own policy.
      </p>
      <h2>Links elsewhere</h2>
      <p>WhatsApp and Google links open those services, which have their own cookie rules.</p>
      <h2>Your choice</h2>
      <CookieChoice />
    </LegalPage>
  );
}
