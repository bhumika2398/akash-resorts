import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";
import type { MediaId } from "@/data/media";

const orbs: readonly [MediaId, string][] = [
  ["rouge-night", "/stays/la-maison-rouge"],
  ["bonfire", "/gallery"],
  ["pool-wide", "/adventure"],
  ["food-biryani", "/dining"],
];

const doors: readonly { href: string; image: MediaId; icon: "bed" | "zipline" | "utensils"; title: string; text: string }[] = [
  { href: "/stays", image: "glass-house-interior", icon: "bed", title: "Stay the night", text: "Glass, brick, or raised among the trees." },
  { href: "/adventure", image: "ropes-palms", icon: "zipline", title: "Climb and splash", text: "Ropes, games and the pool in every package." },
  { href: "/dining", image: "food-starters", icon: "utensils", title: "Eat well", text: "From a welcome drink to dinner after dark." },
];

export default function About() {
  return (
    <>
      <section className="about" id="about">
        <div className="wrap about-grid">
          <Reveal className="about-photo">
            <Photo id="about-bloom" sizes="(max-width: 899px) 100vw, 620px" parallax />
          </Reveal>
          <Reveal className="about-text">
            <h2>About us</h2>
            <p className="about-lead">A green property that ends at the water.</p>
            <p>
              Akash Lavish Resort is a forest property with a lake view in Channapatna, the town known
              for its lacquered wooden toys, between Bengaluru and Mysuru.
            </p>
            <p>
              Coconut palms stand over mango trees, red earth paths run between them and stone steps
              climb the thicker parts. Come for a day on the ropes and in the pool, or stay and keep
              the sunset to yourself.
            </p>
            <Link href="/about" className="btn btn-solid" prefetch={false}>
              Read about the place
              <Icon name="right" size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="orbit">
        <div className="orbit-head">
          {orbs.map(([image, href], i) => (
            <Link key={image} href={href} className={`orb orb-${i + 1}`} prefetch={false}>
              <Photo id={image} sizes="140px" />
              <span className="visually-hidden">Open {href.split("/").pop()?.replace(/-/g, " ")}</span>
            </Link>
          ))}
          <Reveal className="orbit-text">
            <h2>Everything for a day by the lake</h2>
            <p>Adventure, the pool, meals and a bed for the night, all on one property.</p>
            <div className="actions">
              <Link href="/packages" className="btn btn-light" prefetch={false}>
                View packages
                <Icon name="right" size={16} />
              </Link>
              <Link href="/gallery" className="btn btn-glass" prefetch={false}>
                View the gallery
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="wrap orbit-cards">
          {doors.map((door) => (
            <Tilt key={door.href}>
              <Link href={door.href} className="orbit-card" prefetch={false}>
                <Photo id={door.image} sizes="(max-width: 700px) 100vw, 400px" decorative />
                <span>
                  <Icon name={door.icon} size={22} />
                  <b>{door.title}</b>
                  <small>{door.text}</small>
                </span>
              </Link>
            </Tilt>
          ))}
        </div>
      </section>
    </>
  );
}
