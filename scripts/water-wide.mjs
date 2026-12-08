// The welcome picture is tall and narrow. For wide screens, lay three pieces of the same
// water side by side with soft joins, so it is never stretched.
import sharp from "sharp";

export async function wideWater(source) {
  const W = 736;
  const H = 1040;
  const JOIN = 200;
  const piece = async (top, flop, fade) => {
    let image = sharp(source).extract({ left: 0, top, width: W, height: H });
    if (flop) image = image.flop();
    const rgb = await image.removeAlpha().toBuffer();
    if (!fade) return rgb;
    const mask = Buffer.from(
      `<svg width="${W}" height="${H}"><linearGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${JOIN / W}" stop-color="#fff"/></linearGradient><rect width="${W}" height="${H}" fill="url(#g)"/></svg>`,
    );
    return sharp(rgb).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  };
  const step = W - JOIN;
  return sharp({ create: { width: step * 2 + W, height: H, channels: 3, background: "#0b1a2a" } })
    .composite([
      { input: await piece(268, true, false), left: 0, top: 0 },
      { input: await piece(0, false, true), left: step, top: 0 },
      { input: await piece(150, true, true), left: step * 2, top: 0 },
    ])
    .png()
    .toBuffer();
}
