export interface EnquiryPayload {
  kind: "enquiry" | "story";
  name: string;
  phone: string;
  email?: string;
  stay?: string;
  dates?: string;
  guests?: string;
  message: string;
  /** Honeypot. Must stay empty. */
  company?: string;
}

export function validateEnquiry(data: EnquiryPayload): Record<string, string> {
  const errors: Record<string, string> = {};
  if (data.name.trim().length < 2) errors.name = "Please tell us your name.";
  if (data.phone.replace(/\D/g, "").length < 8)
    errors.phone = "Please enter a phone number we can reach.";
  if (data.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = "That email address looks incomplete.";
  if (data.message.trim().length < 5) errors.message = "Please write a short message.";
  return errors;
}

export function toMessage(data: EnquiryPayload): string {
  const details = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Stay", data.stay],
    ["Dates", data.dates],
    ["Guests", data.guests],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  const title = data.kind === "story" ? "My story from Akash Lavish Resort" : "Stay enquiry";
  return [title, ...details, "", data.message].join("\n");
}
