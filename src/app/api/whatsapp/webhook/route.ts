const notImplemented = (): Response =>
  Response.json({ message: "WhatsApp webhook: not implemented" }, { status: 501 });

export async function GET(): Promise<Response> {
  return notImplemented();
}

export async function POST(): Promise<Response> {
  return notImplemented();
}
