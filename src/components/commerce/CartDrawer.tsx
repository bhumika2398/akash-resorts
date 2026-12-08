"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { quote, rupees } from "@/lib/pricing";
import { setDrawer, useCart, useDrawer, useToday } from "@/lib/store";
import CartLines from "./CartLines";

export default function CartDrawer() {
  const open = useDrawer();
  const cart = useCart();
  const today = useToday();
  const dialog = useRef<HTMLDialogElement>(null);
  const result = quote(cart, today);
  const close = () => setDrawer(false);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    if (!open && node.open) node.close();
    document.documentElement.classList.toggle("locked", open);
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="drawer"
      aria-label="Your cart"
      data-lenis-prevent
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div className="drawer-inner">
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button type="button" className="text-button" onClick={close} autoFocus>
            Close
          </button>
        </div>
        {result.items.length === 0 ? (
          <div className="drawer-empty">
            <p>Nothing here yet. Choose a day out or a night among the trees.</p>
            <div className="actions">
              <Link href="/packages" className="btn btn-solid" onClick={close}>
                See packages
              </Link>
              <Link href="/stays" className="btn btn-line" onClick={close}>
                See stays
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="drawer-body">
              <CartLines items={result.items} today={today} onNavigate={close} />
            </div>
            <div className="drawer-foot">
              <p className="total">
                <span>
                  Estimate<small>Confirmed by the resort</small>
                </span>
                <strong>{rupees(result.total)}</strong>
              </p>
              <Link href="/checkout" className="btn btn-solid btn-block" onClick={close}>
                Request booking
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
