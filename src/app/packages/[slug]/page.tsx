import Link from "next/link";
import { notFound } from "next/navigation";
import { AddonProvider, SharedAddons } from "@/components/commerce/AddonContext";
import Carousel from "@/components/commerce/Carousel";
import DayLine from "@/components/commerce/DayLine";
import PackageBooking from "@/components/commerce/PackageBooking";
import PageHero from "@/components/layout/PageHero";
import FactTiles from "@/components/ui/FactTiles";
import IconList from "@/components/ui/IconList";
import SectionNav from "@/components/ui/SectionNav";
import { CHILD_RULE, getPackage, included, packages } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { buildMetadata } from "@/lib/seo";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "activities", label: "Activities" },
  { id: "inclusions", label: "Meals" },
  { id: "addons", label: "Add-ons" },
  { id: "terms", label: "Good to know" },
];

export const dynamicParams = false;
export const generateStaticParams = () => packages.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">) {
  const pack = getPackage((await params).slug);
  if (!pack) return {};
  return buildMetadata({
    title: `${pack.name}, ${pack.time}`,
    description: `${pack.line} ${rupees(pack.adult)} per adult, ${rupees(pack.child)} per child (6 to 14), at Akash Lavish Resort near Mysore.`,
    path: `/packages/${pack.slug}`,
    og: pack.slug,
  });
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const pack = getPackage((await params).slug);
  if (!pack) notFound();

  return (
    <>
      <PageHero
        image="bg-packages"
        title={pack.name}
        lead={pack.line}
        trail={[
          { name: "Packages", path: "/packages" },
          { name: pack.name, path: `/packages/${pack.slug}` },
        ]}
      />
      <section className="section">
        <AddonProvider>
        <div className="wrap detail">
          <div className="detail-main">
            <Carousel
              images={pack.images}
              name={pack.name}
              sizes="(max-width: 900px) 100vw, 760px"
              eager
              thumbs
            />
            <DayLine from={pack.from} to={pack.to} time={pack.time} />
            <SectionNav label={`About ${pack.name}`} items={SECTIONS} />

            <section id="overview" className="block">
              <h2>Overview</h2>
              <FactTiles
                items={[
                  { icon: "clock", label: "Time", value: pack.time },
                  { icon: "guests", label: "Adult", value: rupees(pack.adult) },
                  { icon: "child", label: "Child, 6 to 14", value: rupees(pack.child) },
                  {
                    icon: "tag",
                    label: "Minimum",
                    value: pack.min ? `${pack.min} people` : "No minimum",
                  },
                ]}
              />
            </section>

            <section id="activities" className="block">
              <h2>Adventure and activities</h2>
              <h3>On the ropes</h3>
              <IconList items={included.adventure} />
              <h3>Outdoor games</h3>
              <IconList items={included.games} />
              <h3>Pool and lake</h3>
              <IconList items={[...included.pool, ...included.views]} />
            </section>

            <section id="inclusions" className="block">
              <h2>Meals and inclusions</h2>
              {pack.meals.length ? (
                <IconList items={pack.meals} />
              ) : (
                <p>Meals are shared at the time of booking.</p>
              )}
              <p className="fine">The adventure course, pool and outdoor games are part of the day.</p>
            </section>

            <section id="addons" className="block">
              <h2>Add-ons</h2>
              <p className="fine">
                Charged extra, with the price on request. Tap to add, then use Add to cart.
              </p>
              <SharedAddons />
            </section>

            <section id="terms" className="block">
              <h2>Good to know</h2>
              <p>{CHILD_RULE}</p>
              {pack.min && <p>This package needs at least {pack.min} participants.</p>}
              <p>
                Sending a request is not a booking until the resort replies. Cancellation, refunds,
                taxes and safety limits are confirmed at booking. See the{" "}
                <Link href="/terms">terms</Link>.
              </p>
            </section>
          </div>
          <aside className="detail-side" aria-label="Book this package">
            <PackageBooking pack={pack} full />
          </aside>
        </div>
        </AddonProvider>
      </section>
    </>
  );
}
