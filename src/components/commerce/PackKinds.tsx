import Link from "next/link";
import Icon from "@/components/ui/Icon";

/** The two kinds of package. */
export default function PackKinds({ active }: { active: "activity" | "staycation" }) {
  return (
    <nav className="kinds" aria-label="Kind of package">
      <Link href="/packages" aria-current={active === "activity" ? "page" : undefined}>
        <Icon name="zipline" size={22} />
        <span>
          <strong>Activity packages</strong>
          <small>A day or an evening at the resort</small>
        </span>
      </Link>
      <Link href="/packages/staycation" aria-current={active === "staycation" ? "page" : undefined}>
        <Icon name="bed" size={22} />
        <span>
          <strong>Staycation packages</strong>
          <small>Activities and one night’s stay</small>
        </span>
      </Link>
    </nav>
  );
}
