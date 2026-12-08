import Link from "next/link";
import PackKinds from "@/components/commerce/PackKinds";
import StaycationView from "@/components/commerce/StaycationView";
import GoodToKnow from "@/components/commerce/GoodToKnow";
import PageHero from "@/components/layout/PageHero";
import { stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Staycation packages: activities and a night's stay",
  description:
    "Book an activity package and stay the night: Maison de Verre at ₹3,000 or La Maison Rouge at ₹2,000, at Akash Lavish Resort near Mysore.",
  path: "/packages/staycation",
  og: "stays",
});

export default function StaycationPage() {
  const others = stays.filter((s) => !s.staycation);
  return (
    <>
      <PageHero
        image="bg-staycation"
        title="Staycation packages"
        lead="Do the activities by day, then keep the night. The stay is cheaper when you book both."
        trail={[
          { name: "Packages", path: "/packages" },
          { name: "Staycation", path: "/packages/staycation" },
        ]}
      />
      <section className="section">
        <div className="wrap">
          <PackKinds active="staycation" />
          <StaycationView />
          {others.map((stay) => (
            <p key={stay.slug} className="fine after">
              <strong>{stay.name}</strong> has no staycation rate. Book it at {rupees(stay.rate)} a
              night and add any activity package: <Link href={`/stays/${stay.slug}`}>view stay</Link>.
            </p>
          ))}
        </div>
      </section>
      <GoodToKnow />
    </>
  );
}
