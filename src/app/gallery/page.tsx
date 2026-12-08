import GalleryView from "@/components/gallery/GalleryView";
import EnquiryForm from "@/components/forms/EnquiryForm";
import PageHero from "@/components/layout/PageHero";
import TestimonialBook from "@/components/stories/TestimonialBook";
import { resort } from "@/data/resort";
import { stays } from "@/lib/booking/catalog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery and guest stories",
  description:
    "Pictures of the stays, the lake, the activities, the grounds and food at Akash Lavish Resort, and what guests have written.",
  path: "/gallery",
  og: "gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="bg-gallery"
        title="Gallery"
        lead="Drag the pictures, tap one to open it, and read what guests wrote."
        trail={[{ name: "Gallery", path: "/gallery" }]}
      />
      <section className="gallery-page dark">
        <GalleryView />
      </section>
      <section className="section" id="guest-stories">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>Guest stories</h2>
              <p className="lead">Reviews our guests have left on Google, in their own words.</p>
            </div>
            <a
              className="btn btn-line"
              href={resort.googleListing}
              target="_blank"
              rel="noopener noreferrer"
            >
              Read our Google reviews
            </a>
          </div>
          <TestimonialBook />
        </div>
      </section>
      <section className="section shade" id="share">
        <div className="wrap split">
          <div className="stack">
            <h2>Share your story</h2>
            <p>Stayed or spent a day with us? Tell us how it went.</p>
          </div>
          <EnquiryForm kind="story" stayOptions={["Day visit", ...stays.map((s) => s.name)]} />
        </div>
      </section>
    </>
  );
}
