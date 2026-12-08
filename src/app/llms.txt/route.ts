// Plain-text facts for assistants and crawlers, built from the same data as the pages.
import { addons, CHILD_RULE, included, mealsText, packages } from "@/lib/booking/catalog";
import { resort } from "@/data/resort";
import { EXTRA_BED, stays } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${resort.name}`,
    `> ${resort.summary}`,
    "## Activity packages (per person, INR)",
    ...packages.map(
      (p) =>
        `- ${p.name}: ${p.time}; adult ${rupees(p.adult)}, child ${rupees(p.child)}; ${mealsText(p)}${
          p.min ? `; minimum ${p.min} people` : ""
        }`,
    ),
    CHILD_RULE,
    `Included in every package: ${included.adventure.join(", ")}; pool; ${included.games.join(", ")}.`,
    `Add-ons, price on request: ${addons.map((a) => a.name).join(", ")}.`,
    "## Stays",
    ...stays.map(
      (s) =>
        `- ${s.name}: ${rupees(s.rate)} per night; ${s.occupancy}${
          s.staycation ? `; ${rupees(s.staycation)} for one night with a package` : ""
        }${s.amenities.length ? `; ${s.amenities.join(", ")}` : ""}`,
    ),
    `Extra bed: ${rupees(EXTRA_BED)} per person.`,
    "## Booking",
    "The website sends booking requests. The resort replies to agree dates; nothing is reserved before that.",
    "Cancellation, refunds, check-in times, taxes and safety limits are confirmed at booking.",
    "## Contact",
    `- Location: ${resort.location}, India`,
    `- Phone and WhatsApp: ${resort.phone}`,
    `- Email: ${resort.email}`,
    `- Directions: ${resort.googleListing}`,
    "## Pages",
    ...["/packages", "/stays", "/adventure", "/dining", "/faq", "/contact"].map(
      (path) => `- ${siteUrl}${path}`,
    ),
  ].join("\n");
  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
