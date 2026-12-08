"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { setDrawer, useCart } from "@/lib/store";

const LINKS = [
  { href: "/packages", label: "Packages" },
  { href: "/stays", label: "Stays" },
  { href: "/adventure", label: "Adventure" },
  { href: "/dining", label: "Dining" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

const MORE = [
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const count = useCart().length;
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (pathname.startsWith(href) ? "page" : undefined);

  return (
    <>
      <header className="nav">
        <Link href="/" className="nav-logo" aria-label="Akash Lavish Resort, home">
          {/* eslint-disable-next-line @next/next/no-img-element -- small vector */}
          <img src="/icons/logo-light.svg" alt="" width={167} height={40} />
        </Link>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} prefetch={false} aria-current={current(link.href)}>
              {current(link.href) && (
                <m.span
                  layoutId="nav-pill"
                  className="nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
        <div className="nav-end">
          <Link href="/stays" className="btn nav-reserve" prefetch={false}>
            Reserve your stay
          </Link>
          <button
            type="button"
            className="nav-cart"
            aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
            onClick={() => setDrawer(true)}
          >
            <Icon name="cart" size={20} />
            {count > 0 && (
              <span key={count} className="nav-count" aria-hidden="true">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span className="visually-hidden">{open ? "Close menu" : "Menu"}</span>
            <i aria-hidden="true" />
          </button>
        </div>
      </header>
      {open && (
        <nav id="nav-menu" className="nav-menu" aria-label="Main" data-lenis-prevent>
          {[...LINKS, ...MORE].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              aria-current={current(link.href)}
              onClick={() => setOpenOn(null)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
