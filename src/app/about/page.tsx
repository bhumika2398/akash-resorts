import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Backdrop from "@/components/ui/Backdrop";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import VideoBand from "@/components/ui/VideoBand";
import { resort } from "@/data/resort";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About the resort and its setting",
  description:
    "A large forest property with dense greenery, a lake view and sunsets, in Channapatna near Mysore, Karnataka.",
  path: "/about",
  og: "about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="bg-about"
        title="Forest, water, evening sky"
        lead={resort.summary}
        trail={[{ name: "About", path: "/about" }]}
      />
      <section className="section">
        <div className="wrap editorial">
          <Reveal className="stack">
            <h2>What is the property like?</h2>
            <p>
              Large and green. Coconut palms stand over mango trees, red earth paths run between them,
              and stone steps climb through the thicker parts.
            </p>
            <p>
              You are rarely far from shade, and the pool sits out among the palms rather than behind
              a wall.
            </p>
          </Reveal>
          <Photo id="mango-lawn" sizes="(max-width: 800px) 100vw, 620px" className="editorial-photo" />
        </div>
      </section>
      <section className="section tight">
        <div className="wrap editorial flip">
          <Reveal className="stack">
            <h2>What can you see from here?</h2>
            <p>
              The lake, with a wooded hill on the far side. Late in the day the water takes the colour
              of the sky: gold first, then rose, then a deep violet.
            </p>
            <p>
              <Link href="/stays">Stay the night</Link> and you have the whole of it, or come for a{" "}
              <Link href="/packages">day out</Link> that ends with it.
            </p>
          </Reveal>
          <Photo id="lake-reflections" sizes="(max-width: 800px) 100vw, 620px" className="editorial-photo" />
        </div>
      </section>
      <VideoBand
        src="/videos/film.mp4"
        mobileSrc="/videos/film-mobile.mp4"
        poster={<Backdrop id="film-poster" />}
      >
        <h2>Stay for the hour after sunset</h2>
        <p>Filmed from our shore.</p>
      </VideoBand>
    </>
  );
}
