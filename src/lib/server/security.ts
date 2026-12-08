// Checks every form request goes through before any work is done. Server only.

const MAX_BYTES = 20_000;
const WINDOW_MS = 10 * 60 * 1000;
const PER_WINDOW = 8;
const recent = new Map<string, number[]>();

/** One line of text: control characters removed, trimmed and cut to length. */
export const cleanLine = (value: unknown, max: number): string =>
  typeof value === "string"
    ? value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max)
    : "";

/** As above, but keeps line breaks for messages. */
export const cleanText = (value: unknown, max: number): string =>
  typeof value === "string"
    ? value.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, max)
    : "";

const clientIp = (request: Request) =>
  request.headers.get("cf-connecting-ip") ||
  request.headers.get("x-real-ip") ||
  request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
  "unknown";

/** Per server instance. A web application firewall adds a shared limit in front. */
function limited(key: string): boolean {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > PER_WINDOW;
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Cloudflare Turnstile. Skipped until a secret key is set. */
async function human(token: unknown, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(8000),
    });
    return ((await response.json()) as { success?: boolean }).success === true;
  } catch {
    return false;
  }
}

const refuse = (status: number, error: string) => Response.json({ error }, { status });

/** The parsed body of a safe request, or the response that refuses it. */
export async function guard(
  request: Request,
  bucket: string,
): Promise<{ body: Record<string, unknown> } | { refused: Response }> {
  if (!sameOrigin(request)) return { refused: refuse(403, "forbidden") };
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return { refused: refuse(415, "invalid") };
  const ip = clientIp(request);
  if (limited(`${bucket}:${ip}`)) return { refused: refuse(429, "rate_limited") };

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return { refused: refuse(413, "invalid") };
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return { refused: refuse(400, "invalid") };
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return { refused: refuse(400, "invalid") };

  const data = body as Record<string, unknown>;
  // A filled honeypot is a bot.
  if (data.company) return { refused: refuse(400, "invalid") };
  if (!(await human(data.turnstile ?? data["cf-turnstile-response"], ip)))
    return { refused: refuse(403, "bot_check_failed") };
  return { body: data };
}
