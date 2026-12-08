import Link from "next/link";
import Icon from "@/components/ui/Icon";
import IconList from "@/components/ui/IconList";
import { included } from "@/lib/booking/catalog";
import type { Stay } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";

/** What a stay guest can add by booking an activity package. */
export default function StayActivities({ stay }: { stay: Stay }) {
  return (
    <>
      <IconList items={[...included.adventure, ...included.games, ...included.pool]} />
      <p className="fine">
        These come with our activity packages.
        {stay.staycation &&
          ` Book one and this stay is ${rupees(stay.staycation)} for one night.`}
      </p>
      <Link href={stay.staycation ? "/packages/staycation" : "/packages"} className="more-link">
        {stay.staycation ? "See staycation packages" : "See activity packages"}
        <Icon name="right" size={16} />
      </Link>
    </>
  );
}
