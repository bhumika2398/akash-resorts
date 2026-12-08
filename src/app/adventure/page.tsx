import Link from "next/link";
import ActivityDirectory from "@/components/adventure/ActivityDirectory";
import Grounds from "@/components/grounds/Grounds";
import PageHero from "@/components/layout/PageHero";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Adventure: ziplining, rope course, pool and water sports",
  description:
    "Ziplining, multi-vine, ladder walk, hanging and Burma bridges, high beam, pool and games, with water sports and trekking as add-ons.",
  path: "/adventure",
  og: "adventure",
});

export default function AdventurePage() {
  return (
    <>
      <PageHero
        image="bg-adventure"
        title="Adventure"
        lead="Ropes between the palms, a pool among the trees and the lake beyond."
        trail={[{ name: "Adventure", path: "/adventure" }]}
      />
      <div className="activity-page">
        <ActivityDirectory />
      </div>
      <section className="section shade">
        <div className="wrap stack">
          <h2>Where is everything?</h2>
          <Grounds />
          <p className="fine">
            Age, weight and safety limits are confirmed at booking. Some activity pictures show the
            activity elsewhere: <Link href="/terms#photographs">photo credits</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
