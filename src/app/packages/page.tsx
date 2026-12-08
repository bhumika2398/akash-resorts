import Link from "next/link";
import PackagesView from "@/components/commerce/PackagesView";
import GoodToKnow from "@/components/commerce/GoodToKnow";
import PageHero from "@/components/layout/PageHero";
import { CHILD_RULE } from "@/lib/booking/catalog";
import { resort } from "@/data/resort";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Day-out and evening packages near Mysore",
  description:
    "Four activity packages at Akash Lavish Resort, Channapatna: ziplining and ropes, pool, games, lake views and meals, from ₹1,500 per adult.",
  path: "/packages",
  og: "packages",
});

export default function PackagesPage() {
  return (
    <>
      <PageHero
        image="bg-packages"
        title="Activity packages"
        lead="A day by the lake, with adventure, meals and the pool."
        trail={[{ name: "Packages", path: "/packages" }]}
      />
      <section className="section">
        <div className="wrap">
          <PackagesView />
          <p className="fine after">
            {CHILD_RULE} Every package includes the adventure course, pool and outdoor games. Water
            sports and trekking are charged extra. Need help choosing?{" "}
            <a href={resort.phoneHref}>Call {resort.phone}</a> or{" "}
            <Link href="/contact">ask for a call back</Link>.
          </p>
        </div>
      </section>
      <GoodToKnow />
    </>
  );
}
