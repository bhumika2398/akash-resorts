"use client";

import { type FormEvent, useState } from "react";
import { resort } from "@/data/resort";
import { formatDate } from "@/lib/dates";
import { type EnquiryPayload, toMessage, validateEnquiry } from "@/lib/enquiry";
import { whatsappLink } from "@/lib/whatsapp";
import Turnstile from "./Turnstile";

interface EnquiryFormProps {
  kind?: "enquiry" | "story";
  stayOptions?: readonly string[];
  defaultStay?: string;
}

type Status =
  | { state: "idle" | "sending" | "sent" }
  | { state: "fallback" | "error"; whatsapp: string; email: string };

export default function EnquiryForm({
  kind = "enquiry",
  stayOptions = [],
  defaultStay = "",
}: EnquiryFormProps) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempt, setAttempt] = useState(0);
  const story = kind === "story";

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as unknown as EnquiryPayload;
    data.kind = kind;
    const { checkin, checkout } = data as EnquiryPayload & { checkin?: string; checkout?: string };
    data.dates = [
      checkin && `from ${formatDate(checkin)}`,
      checkout && `to ${formatDate(checkout)}`,
    ]
      .filter(Boolean)
      .join(" ");
    const { adults, children } = data as EnquiryPayload & { adults?: string; children?: string };
    data.guests = [
      adults && `${adults} ${adults === "1" ? "adult" : "adults"}`,
      children && children !== "0" && `${children} ${children === "1" ? "child" : "children"}`,
    ]
      .filter(Boolean)
      .join(", ");
    const problems: Record<string, string> = { ...validateEnquiry(data) };
    if (checkin && checkout && checkout <= checkin) {
      problems.checkout = "Check-out must be after check-in.";
    }
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus({ state: "sending" });
    setErrors({});
    const fallback = {
      whatsapp: whatsappLink(toMessage(data)),
      email: `mailto:${resort.email}?subject=${encodeURIComponent(story ? "My stay" : "Enquiry")}&body=${encodeURIComponent(toMessage(data))}`,
    };
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result: { sent?: boolean; reason?: string } = await response.json().catch(() => ({}));
      setAttempt((n) => n + 1);
      if (result.sent) {
        form.reset();
        setStatus({ state: "sent" });
      } else {
        // Email not set up: hand the message to WhatsApp instead.
        setStatus({
          state: result.reason === "not_configured" ? "fallback" : "error",
          ...fallback,
        });
      }
    } catch {
      setStatus({ state: "error", ...fallback });
    }
  };

  const describe = (name: string) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${kind}-${name}-error` : undefined,
  });
  const problem = (name: string) =>
    errors[name] && (
      <em className="warn" id={`${kind}-${name}-error`}>
        {errors[name]}
      </em>
    );
  const field = (
    name: string,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div>
      <label className="field">
        <span>
          {label}
          {props.required && <span aria-hidden="true"> *</span>}
        </span>
        <input name={name} {...describe(name)} {...props} />
      </label>
      {problem(name)}
    </div>
  );
  const select = (name: string, label: string, options: readonly string[], initial = "") => (
    <label className="field">
      <span>{label}</span>
      <select name={name} defaultValue={initial}>
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
  const count = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => String(from + i));

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field-pair">
        {field("name", "Your name", { autoComplete: "name", required: true })}
        {field("phone", "Phone number", {
          type: "tel",
          autoComplete: "tel",
          inputMode: "tel",
          required: true,
        })}
      </div>
      <div className={stayOptions.length > 0 ? "field-pair" : undefined}>
        {field("email", "Email", { type: "email", autoComplete: "email" })}
        {stayOptions.length > 0 &&
          select("stay", story ? "Where you stayed" : "Interested in", stayOptions, defaultStay)}
      </div>
      {!story && (
        <>
          <div className="field-pair">
            {field("checkin", "Check-in date", { type: "date" })}
            {field("checkout", "Check-out date", { type: "date" })}
          </div>
          <div className="field-pair">
            {select("adults", "Adults", count(1, 20))}
            {select("children", "Children", count(0, 10))}
          </div>
        </>
      )}
      <div>
        <label className="field">
          <span>
            {story ? "Your story" : "Message"}
            <span aria-hidden="true"> *</span>
          </span>
          <textarea name="message" rows={4} required {...describe("message")} />
        </label>
        {problem("message")}
      </div>
      {story && (
        <p className="fine">
          By sending this you agree that we may contact you about publishing it with your name.
        </p>
      )}
      <Turnstile attempt={attempt} />
      {/* Honeypot: people never see it, bots tend to fill it. */}
      <input
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px" }}
      />
      <div data-avoid-float>
        <button type="submit" className="btn btn-solid" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : story ? "Share your story" : "Send message"}
        </button>
      </div>
      <div role="status" aria-live="polite">
        {status.state === "sent" && (
          <p className="notice">Thank you. Your message has been emailed to the team.</p>
        )}
        {(status.state === "fallback" || status.state === "error") && (
          <div className="notice stack">
            <p>
              <strong>Your message has not been sent yet.</strong>{" "}
              {status.state === "fallback"
                ? "Send it on WhatsApp or from your own email, with the details already filled in."
                : "Something went wrong. Please use WhatsApp or email instead."}
            </p>
            <div className="actions" data-avoid-float>
              <a
                className="btn btn-solid"
                href={status.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                Send on WhatsApp
              </a>
              <a className="btn btn-line" href={status.email}>
                Send by email
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
