import type { Metadata } from "next";
import Checkout from "@/components/commerce/Checkout";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Request your booking | Akash Lavish Resort",
  description: "Send your packages and stays to Akash Lavish Resort as a booking request.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHero
        image="bg-legal"
        title="Request your booking"
        trail={[{ name: "Checkout", path: "/checkout" }]}
      />
      <section className="section">
        <div className="wrap">
          <Checkout />
        </div>
      </section>
    </>
  );
}
