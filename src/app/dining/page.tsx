import Link from "next/link";
import Course, { type Meal } from "@/components/dining/Course";
import PageHero from "@/components/layout/PageHero";
import { resort } from "@/data/resort";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Dining: breakfast, lunch, high tea and dinner",
  description:
    "Food at Akash Lavish Resort near Mysore: South Indian breakfast, biryani, grills, noodles, pasta, pizza, sushi, high tea and welcome drinks.",
  path: "/dining",
  og: "dining",
});

const meals: readonly Meal[] = [
  {
    name: "Welcome drink",
    line: "Something cold in your hand as you arrive.",
    dishes: [["Welcome drink", "food-welcome"]],
  },
  {
    name: "Breakfast",
    line: "South Indian, hot from the steamer and the pan.",
    dishes: [
      ["Dosa", "food-dosa"],
      ["Idli", "food-idli"],
    ],
  },
  {
    name: "Lunch",
    line: "A pot opened at the table, after a morning on the ropes.",
    dishes: [["Biryani", "food-biryani"]],
  },
  {
    name: "High tea",
    line: "A pause while the light turns gold over the water.",
    dishes: [["High tea", "food-hightea"]],
  },
  {
    name: "Dinner",
    line: "A long table after dark.",
    dishes: [
      ["Grills and seafood", "food-starters"],
      ["Noodles", "food-noodles"],
      ["Pasta", "food-pasta"],
      ["Pizza", "food-pizza"],
      ["Sushi", "food-sushi"],
      ["Small plates", "food-plates"],
    ],
  },
];

export default function DiningPage() {
  return (
    <>
      <PageHero
        image="bg-dining"
        title="Dining"
        lead="From a welcome drink to dinner after dark, with the lake close by."
        trail={[{ name: "Dining", path: "/dining" }]}
      />
      <div className="courses">
        {meals.map((meal, i) => (
          <Course key={meal.name} meal={meal} first={i === 0} />
        ))}
      </div>
      <section className="section shade">
        <div className="wrap stack">
          <h2>Planning a meal?</h2>
          <p>
            Meals come with our activity packages, and Maison de Verre includes breakfast. For
            today&rsquo;s menu or dietary needs, call or WhatsApp{" "}
            <a href={resort.phoneHref}>{resort.phone}</a>.
          </p>
          <Link href="/packages" className="btn btn-solid">
            Choose a package
          </Link>
        </div>
      </section>
    </>
  );
}
