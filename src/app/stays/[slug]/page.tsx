import Link from "next/link";
import { notFound } from "next/navigation";
import { AddonProvider } from "@/components/commerce/AddonContext";
import Carousel from "@/components/commerce/Carousel";
import StayBooking from "@/components/commerce/StayBooking";
import JsonLd from "@/components/seo/JsonLd";
import StayDetails from "@/components/commerce/StayDetails";
import { getStay, stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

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
            <a href="#book" className="btn btn-solid book-jump">
              Check dates and book
            </a>
            <StayDetails stay={stay} />
          </div>
          <aside id="book" className="detail-side" aria-label={`Book ${stay.name}`} data-lenis-prevent>
            <StayBooking stay={stay} />
          </aside>
        </div>
        </AddonProvider>
      </div>
    </section>
  );
}
