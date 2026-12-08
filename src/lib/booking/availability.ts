// No calendar is connected yet, so every date is "on request" and the site never says
// that something is free. Replace this with a CRM lookup when there is one.
export type Availability = "on-request" | "available" | "full";

// A CRM version takes the slug and the two dates.
export async function checkAvailability(): Promise<Availability> {
  return "on-request";
}
