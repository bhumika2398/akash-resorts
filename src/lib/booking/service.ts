// Every booking and enquiry passes through here. Server only.
// A CRM would be written to in `record`, before the email is sent.
import { type EnquiryPayload, toMessage, validateEnquiry } from "../enquiry";
import { cleanCart, quote, rupees } from "../pricing";
import { mailReady, sendMail } from "../server/mail";
import { cleanLine, cleanText } from "../server/security";
import { type Customer, requestText, validateCustomer } from "../summary";

export interface Result {
  status: number;
  body: Record<string, unknown>;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Today at the resort, so a visitor's "today" is never rejected by a UTC server. */
const todayInIndia = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

async function deliver(subject: string, text: string, replyTo: string, extra = {}): Promise<Result> {
  // A normal reply, not a server error: the page offers WhatsApp or email instead.
  if (!mailReady()) return { status: 200, body: { sent: false, reason: "not_configured" } };
  const sent = await sendMail(subject, text, EMAIL.test(replyTo) ? replyTo : undefined);
  return sent
    ? { status: 200, body: { sent: true, ...extra } }
    : { status: 502, body: { error: "send_failed" } };
}

export async function submitBooking(body: Record<string, unknown>): Promise<Result> {
  const input = (body.customer ?? {}) as Record<string, unknown>;
  const customer: Customer = {
    name: cleanLine(input.name, 100),
    phone: cleanLine(input.phone, 30),
    email: cleanLine(input.email, 200),
    notes: cleanText(input.notes, 2000),
  };

  // Prices sent by the browser are ignored: everything is worked out again here.
  const result = quote(cleanCart(body.items), todayInIndia());
  const errors = validateCustomer(customer, body.consent === true);
  if (Object.keys(errors).length || !result.ready) {
    const problems = result.items.flatMap((i) => i.problems);
    return { status: 422, body: { error: "invalid", errors, problems } };
  }

  // Online payment would start here: create a Razorpay order for result.total * 100 paise.
  return deliver(
    `Booking request from ${customer.name} (${rupees(result.total)})`,
    requestText(result, customer),
    customer.email,
    { total: result.total },
  );
}

export async function submitEnquiry(body: Record<string, unknown>): Promise<Result> {
  const data: EnquiryPayload = {
    kind: body.kind === "story" ? "story" : "enquiry",
    name: cleanLine(body.name, 100),
    phone: cleanLine(body.phone, 30),
    email: cleanLine(body.email, 200),
    stay: cleanLine(body.stay, 60),
    dates: cleanLine(body.dates, 100),
    guests: cleanLine(body.guests, 60),
    message: cleanText(body.message, 3000),
  };
  const errors = validateEnquiry(data);
  if (Object.keys(errors).length) return { status: 422, body: { error: "invalid", errors } };

  return deliver(
    `${data.kind === "story" ? "Guest story" : "Enquiry"} from ${data.name}`,
    toMessage(data),
    data.email ?? "",
  );
}
