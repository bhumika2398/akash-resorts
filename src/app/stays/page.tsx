import StaysView from "@/components/commerce/StaysView";
import PageHero from "@/components/layout/PageHero";
import { EXTRA_BED } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Stays among the trees in Channapatna",
  description:
    "Stay at Akash Lavish Resort: Maison de Verre, La Maison Rouge or Le Rocher Villa, from ₹2,500 a night near Mysore.",
  path: "/stays",
  og: "stays",
});

export default function StaysPage() {
  return (
    <>
      <PageHero
        image="bg-stays"
        title="Stays"
        lead="Choose your own check-in and check-out dates, in glass, in brick or up among the trees."
        trail={[{ name: "Stays", path: "/stays" }]}
      />
      <section className="section">
        <div className="wrap">
          <StaysView />
          <p className="fine after">
            Extra bed: {rupees(EXTRA_BED)} per person. Add-ons are charged separately.
          </p>
        </div>
      </section>
    </>
  );
}
