"use client";

import { useState } from "react";
import Segmented from "@/components/ui/Segmented";
import Sheet from "@/components/ui/Sheet";
import type { Activity } from "@/data/activities";
import { addonName, getPackage, packages } from "@/lib/booking/catalog";
import { rupees } from "@/lib/pricing";
import { setDrawer, updateItem, useCart } from "@/lib/store";
import { AddonProvider } from "./AddonContext";
import PackageBooking from "./PackageBooking";

/** Book an activity: it comes with a package, so choose one without leaving the page. */
export default function QuickBook({
  activity,
  onClose,
}: {
  activity: Activity;
  onClose: () => void;
}) {
  const [slug, setSlug] = useState(packages[1].slug);
  const cart = useCart();
  const pack = getPackage(slug) ?? packages[0];
  const addon = activity.addon;
  const inCart = cart.find((item) => item.type === "package");

  return (
    <Sheet title={activity.name} onClose={onClose}>
      <p>
        {addon
          ? `${addonName(addon)} is an add-on to any package. Its price is given on request.`
          : "Included in every package. Pick the hours that suit you."}
      </p>
      {addon && inCart && !inCart.addons.includes(addon) && (
        <button
          type="button"
          className="btn btn-solid btn-block"
          onClick={() => {
            updateItem(inCart.id, { addons: [...inCart.addons, addon] });
            onClose();
            setDrawer(true);
          }}
        >
          Add to the package already in your cart
        </button>
      )}
      <Segmented
        label="Choose a package"
        value={slug}
        onChange={setSlug}
        options={packages.map((p) => ({ id: p.slug, label: p.name.replace(" Escape", "") }))}
      />
      <p className="sheet-price">
        <strong>{pack.name}</strong>
        <span>
          {pack.time} · {rupees(pack.adult)} adult · {rupees(pack.child)} child
        </span>
      </p>
      {/* Bubble, not capture: the button must add to the cart before the sheet goes. */}
      <div onClick={(e) => (e.target as HTMLElement).closest(".actions .btn") && onClose()}>
        <AddonProvider key={slug} initial={addon ? [addon] : []}>
          <PackageBooking pack={pack} full />
        </AddonProvider>
      </div>
    </Sheet>
  );
}
