"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "@/components/ui/Icon";
import { setDrawer, useCart } from "@/lib/store";

const TABS: readonly { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Home", icon: "leaf" },
  { href: "/packages", label: "Packages", icon: "zipline" },
  { href: "/stays", label: "Stays", icon: "bed" },
  { href: "/gallery", label: "Gallery", icon: "window" },
];

/** Thumb-height navigation on phones. */
export default function AppBar() {
  const pathname = usePathname();
  const count = useCart().length;
  return (
    <nav className="appbar" aria-label="Quick links">
      {TABS.map((tab) => {
        const here = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
        return (
          <Link key={tab.href} href={tab.href} prefetch={false} data-here={here || undefined}>
            <Icon name={tab.icon} size={20} />
            {tab.label}
          </Link>
        );
      })}
      <button type="button" onClick={() => setDrawer(true)}>
        <Icon name="cart" size={20} />
        Cart
        {count > 0 && <i>{count}</i>}
      </button>
    </nav>
  );
}
