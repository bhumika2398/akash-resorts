"use client";

import Turnstile from "@/components/forms/Turnstile";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { resort } from "@/data/resort";
import { quote, rupees } from "@/lib/pricing";
import { clearCart, useCart, useToday } from "@/lib/store";
import { type Customer, requestText, validateCustomer } from "@/lib/summary";
import { whatsappLink } from "@/lib/whatsapp";
import CartLines from "./CartLines";

type Status = "idle" | "sending" | "sent" | "unsent";

const FIELDS = [
  ["name", "Your name", "text", "name"],
  ["phone", "Phone number", "tel", "tel"],
  ["email", "Email", "email", "email"],
] as const;

export default function Checkout() {
  const cart = useCart();
  const today = useToday();
  const result = quote(cart, today);
  const [customer, setCustomer] = useState<Customer>({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [company, setCompany] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [sentTotal, setSentTotal] = useState(0);

  const text = requestText(result, customer);
  const set = (key: keyof Customer, value: string) => {
    setCustomer((c) => ({ ...c, [key]: value }));
    if (status === "unsent") setStatus("idle");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const problems = validateCustomer(customer, consent);
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (!result.ready) {
      document.querySelector(".cart-lines .warn")?.scrollIntoView({ block: "center" });
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer,
          consent,
          items: cart,
          company,
          turnstile: new FormData(form).get("cf-turnstile-response"),
        }),
      });
      const body: { sent?: boolean } = await response.json().catch(() => ({}));
      if (body.sent) {
        setSentTotal(result.total);
        setStatus("sent");
        clearCart();
      } else {
        setAttempt((n) => n + 1);
        setStatus("unsent");
      }
    } catch {
      setStatus("unsent");
    }
  };

  if (status === "sent")
    return (
      <div className="checkout-done" role="status">
        <h2>Your request has been sent</h2>
        <p>
          The resort has your details and an estimate of {rupees(sentTotal)}. This is a request, not a
          booking yet: they will contact you about your dates.
        </p>
        <Link href="/" className="btn btn-solid">
          Back to home
        </Link>
      </div>
    );

  if (result.items.length === 0)
    return (
      <div className="checkout-done">
        <h2>Your cart is empty</h2>
        <p>Add a package or a stay, then send your request from here.</p>
        <div className="actions">
          <Link href="/packages" className="btn btn-solid">
            See packages
          </Link>
          <Link href="/stays" className="btn btn-line">
            See stays
          </Link>
        </div>
      </div>
    );

  const error = (key: string) =>
    errors[key] && (
      <em className="warn" id={`checkout-${key}`}>
        {errors[key]}
      </em>
    );

  return (
    <div className="checkout">
      <section aria-labelledby="your-request">
        <h2 id="your-request">Your request</h2>
        <CartLines items={result.items} today={today} />
        <p className="total">
          <span>
            Estimate<small>Confirmed by the resort</small>
          </span>
          <strong>{rupees(result.total)}</strong>
        </p>
      </section>
      <form className="checkout-form" onSubmit={submit} noValidate>
        <h2>Your details</h2>
        {FIELDS.map(([key, label, type, auto]) => (
          <div key={key}>
            <label className="field">
              <span>{label}</span>
              <input
                name={key}
                type={type}
                autoComplete={auto}
                required
                value={customer[key]}
                aria-invalid={Boolean(errors[key])}
                aria-describedby={errors[key] ? `checkout-${key}` : undefined}
                onChange={(e) => set(key, e.target.value)}
              />
            </label>
            {error(key)}
          </div>
        ))}
        <label className="field">
          <span>Notes</span>
          <textarea
            name="notes"
            rows={3}
            value={customer.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        </label>
        <label className="consent">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          <span>
            I agree that the resort may contact me about this request, as set out in the{" "}
            <Link href="/privacy">privacy policy</Link> and the{" "}
            <Link href="/terms">terms and conditions</Link>.
          </span>
        </label>
        {error("consent")}
        <input
          name="company"
          className="visually-hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <Turnstile attempt={attempt} />
        <p className="fine">
          This is a booking request. No payment is taken, and nothing is held until the resort
          replies.
        </p>
        {!result.ready && <p className="warn">Fix the points marked in your request first.</p>}
        <div className="actions" data-avoid-float>
          <button type="submit" className="btn btn-solid" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send request"}
          </button>
          {result.ready && (
            <a
              className="btn btn-line"
              href={whatsappLink(text)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send on WhatsApp
            </a>
          )}
        </div>
        <div role="alert">
          {status === "unsent" && (
            <p className="notice">
              <strong>Your request was not sent.</strong> Please use “Send on WhatsApp” to reach{" "}
              {resort.phone}, with everything filled in for you.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
