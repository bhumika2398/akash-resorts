import credits from "@/data/photo-credits.json";
import LegalPage from "@/components/layout/LegalPage";
import { CHILD_RULE, packages } from "@/lib/booking/catalog";
import { resort } from "@/data/resort";
import { EXTRA_BED } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms and conditions",
  description: "Booking terms for packages and stays at Akash Lavish Resort.",
  path: "/terms",
  og: "terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms and conditions" path="/terms" lead="What applies when you send a booking request.">
      <h2>A request, not a booking</h2>
      <p>
        Sending your cart or a message does not reserve anything. Your visit or stay is booked only
        when the resort replies and agrees it with you. Prices shown here are an estimate that the
        resort confirms.
      </p>
      <h2>Payment</h2>
      <p>No payment is taken on this website. The resort tells you how to pay when it replies.</p>
      <h2>Your details in a request</h2>
      <p>
        Please give a correct name, phone number, email address and headcount. If the numbers or
        dates change, tell the resort, as the price may change with them.
      </p>
      <h2>Children</h2>
      <p>{CHILD_RULE}</p>
      <h2>Minimum headcount</h2>
      <p>
        {packages[0].name} needs at least {packages[0].min} participants.
      </p>
      <h2>Stays and extra beds</h2>
      <p>
        Each stay has a guest limit shown on its page. An extra bed costs {rupees(EXTRA_BED)} per
        person. The staycation rate is a one-night rate for guests who book an activity package.
      </p>
      <h2>Add-ons</h2>
      <p>
        Water sports and trekking are charged separately. Their prices are given on request and are
        not part of the estimate.
      </p>
      <h2>Confirmed at booking</h2>
      <p>
        Cancellation, refunds, check-in and check-out times, taxes and safety limits for activities
        are confirmed at booking.
      </p>
      <h2 id="photographs">Photographs</h2>
      <p>
        The pictures on package cards, most activity cards and some page backgrounds show a mood or
        an activity and were not taken at the resort. The Gallery and stay pages show the property.
        These pictures come from Wikimedia Commons, resized and cropped:
      </p>
      <ul className="credits">
        {credits.map((c) => (
          <li key={c.page}>
            <a href={c.page} target="_blank" rel="noreferrer">
              {c.title}
            </a>{" "}
            by {c.author}, {c.license}
          </li>
        ))}
      </ul>
      <h2>Questions</h2>
      <p>
        Call {resort.phone} or write to {resort.email}.
      </p>
    </LegalPage>
  );
}
