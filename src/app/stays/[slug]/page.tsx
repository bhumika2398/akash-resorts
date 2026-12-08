import Link from "next/link";
import { notFound } from "next/navigation";
import { AddonProvider, SharedAddons } from "@/components/commerce/AddonContext";
import StayActivities from "@/components/commerce/StayActivities";
import Carousel from "@/components/commerce/Carousel";
import StayBooking from "@/components/commerce/StayBooking";
import JsonLd from "@/components/seo/JsonLd";
import CheckList from "@/components/ui/CheckList";
import FactTiles from "@/components/ui/FactTiles";
import IconList from "@/components/ui/IconList";
import SectionNav from "@/components/ui/SectionNav";
import { EXTRA_BED, getStay, stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "amenities", label: "Amenities" },
  { id: "activities", label: "Activities" },
  { id: "addons", label: "Add-ons" },
  { id: "know", label: "Good to know" },
];

export const dynamicParams = false;
export const generateStaticParams = () => stays.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: PageProps<"/stays/[slug]">) {
  const stay = getStay((await params).slug);
  if (!stay) return {};
  return buildMetadata({
    title: `${stay.name}, ${rupees(stay.rate)} a night`,
    description: `${stay.line} ${stay.occupancy} at Akash Lavish Resort, Channapatna near Mysore.`,
    path: `/stays/${stay.slug}`,
    og: stay.slug,
  });
}

export default async function StayPage({ params }: PageProps<"/stays/[slug]">) {
  const stay = getStay((await params).slug);
  if (!stay) notFound();
  const trail = [
    { name: "Stays", path: "/stays" },
    { name: stay.name, path: `/stays/${stay.slug}` },
  ];

  return (
    <section className="section top">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <div className="wrap">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/stays">Stays</Link>
            </li>
            <li>
              <span aria-current="page">{stay.name}</span>
            </li>
          </ol>
        </nav>
        <h1 className="stay-title">
          <strong>{stay.name}</strong>
        </h1>
        <AddonProvider>
        <div className="detail">
          <div className="detail-main">
            <Carousel
              images={stay.images}
              name={stay.name}
              sizes="(max-width: 900px) 100vw, 760px"
              eager
              thumbs
            />
            <p className="lead">{stay.description}</p>
            <SectionNav label={`About ${stay.name}`} items={SECTIONS} />

            <section id="overview" className="block">
              <h2>Overview</h2>
              <FactTiles
                items={[
                  { icon: "guests", label: "Guests", value: stay.occupancy },
                  { icon: "tag", label: "Per night", value: rupees(stay.rate) },
                  ...(stay.staycation
                    ? [
                        {
                          icon: "calendar" as const,
                          label: "One night with a package",
                          value: rupees(stay.staycation),
                        },
                      ]
                    : []),
                  { icon: "bed", label: "Extra bed", value: `${rupees(EXTRA_BED)} per person` },
                  { icon: "clock", label: "Check-in and out", value: "Confirmed at booking" },
                ]}
              />
              <h3>In the room</h3>
              <IconList items={stay.features} />
            </section>

            <section id="amenities" className="block">
              <h2>Amenities</h2>
              {stay.amenities.length ? (
                <IconList items={stay.amenities} />
              ) : (
                <p>
                  We&rsquo;ll confirm the amenities for {stay.name} on call or{" "}
                  <Link href="/contact">WhatsApp</Link>, so you know exactly what to expect.
                </p>
              )}
            </section>

            <section id="activities" className="block">
              <h2>Activities</h2>
              <StayActivities stay={stay} />
            </section>

            <section id="addons" className="block">
              <h2>Add-ons</h2>
              <p className="fine">
                Charged extra, with the price on request. Tap to add, then use Add to cart.
              </p>
              <SharedAddons />
            </section>

            <section id="know" className="block">
              <h2>Good to know</h2>
              <CheckList items={stay.goodToKnow} />
            </section>
          </div>
          <aside className="detail-side" aria-label={`Book ${stay.name}`}>
            <StayBooking stay={stay} />
          </aside>
        </div>
        </AddonProvider>
      </div>
    </section>
  );
}
