"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useSettled } from "@/hooks/useSettled";
import { useDrawer } from "@/lib/store";

const CartDrawer = dynamic(() => import("@/components/commerce/CartDrawer"), { ssr: false });
const Floating = dynamic(() => import("@/components/chat/Floating"), { ssr: false });
const CookieBanner = dynamic(() => import("@/components/cookie/CookieBanner"), { ssr: false });

/** Extras that are not needed to read the page: the cart loads when first opened. */
export default function Deferred() {
  const ready = useSettled(7000);
  const open = useDrawer();
  const [cartLoaded, setCartLoaded] = useState(false);
  if (open && !cartLoaded) setCartLoaded(true);
  return (
    <>
      {cartLoaded && <CartDrawer />}
      {ready && (
        <>
          <Floating />
          <CookieBanner />
        </>
      )}
    </>
  );
}
