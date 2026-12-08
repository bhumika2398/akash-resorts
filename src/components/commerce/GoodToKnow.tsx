import Link from "next/link";
import Accordion from "@/components/ui/Accordion";
import { CHILD_RULE, EXTRA_BED, packages } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";

const items = [
  {
    question: "Terms and conditions in short",
    answer: `Sending a request does not reserve anything; your visit is booked only when the resort agrees it with you, and the total shown is an estimate. ${CHILD_RULE} ${packages[0].name} needs at least ${packages[0].min} participants. An extra bed is ${rupees(EXTRA_BED)} per person. Add-ons are priced on request. Cancellation, refunds and taxes are confirmed at booking.`,
  },
  {
    question: "Your privacy in short",
    answer: "We use your name, phone number, email and cart only to reply to you and arrange your visit. We do not sell your details. Your cart stays in your browser until you send it.",
  },
];

/** The terms and privacy points that matter while booking, with the full pages one tap away. */
export default function GoodToKnow() {
  return (
    <section className="section shade">
      <div className="wrap split">
        <div className="stack">
          <h2>Good to know</h2>
          <Link href="/terms" className="more-link" prefetch={false}>
            Full terms and conditions
          </Link>
          <br />
          <Link href="/privacy" className="more-link" prefetch={false}>
            Full privacy policy
          </Link>
        </div>
        <Accordion items={items} />
      </div>
    </section>
  );
}
