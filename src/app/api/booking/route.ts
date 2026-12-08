import { submitBooking } from "@/lib/booking/service";
import { guard } from "@/lib/server/security";

export const runtime = "nodejs";

export async function POST(request: Request): Promise<Response> {
  const checked = await guard(request, "booking");
  if ("refused" in checked) return checked.refused;
  const result = await submitBooking(checked.body);
  return Response.json(result.body, { status: result.status });
}
