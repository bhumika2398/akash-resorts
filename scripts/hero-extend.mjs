// Gives the portrait glass house photograph a screen-filling shape. The house itself is
// untouched and complete. The added surroundings are built from clean patches of the same
// photograph (sky and ground), plus a tree line from another photograph of these grounds.
import sharp from "sharp";

/**
 * A soft left and right edge for the photograph: wide across the sky, where a join would
 * show, and narrow lower down, so no part of the house fades away.
 */
async function softSides(source) {
  const { width: w, height: h } = await sharp(source).metadata();
  const sky = 170;
  const low = 26;
  const points = [
    [sky, -99], [w - sky, -99], [w - sky, h * 0.34], [w - low, h * 0.55], [w - low, h + 99],
    [low, h + 99], [low, h * 0.55], [sky, h * 0.34],
  ];
  const mask = Buffer.from(
    `<svg width="${w}" height="${h}"><filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${sky / 4} 20"/></filter>` +
      `<polygon filter="url(#b)" fill="#fff" points="${points.join(" ")}"/></svg>`,
  );
  return sharp(source).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
}

/** Fades a picture out along its edges. The sizes are feather widths in pixels. */
async function feather(input, { left = 0, right = 0, top = 0, bottom = 0 }) {
  const { width, height } = await sharp(input).metadata();
  const ramp = (across, start, end, size) =>
    Buffer.from(
      `<svg width="${width}" height="${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="${across ? 1 : 0}" y2="${across ? 0 : 1}">` +
        `<stop offset="0" stop-color="#fff" stop-opacity="${start ? 0 : 1}"/><stop offset="${start / size}" stop-color="#fff"/>` +
        `<stop offset="${1 - end / size}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="${end ? 0 : 1}"/>` +
        `</linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
    );
  return sharp(input)
    .ensureAlpha()
    .composite([
      { input: ramp(true, left, right, width), blend: "dest-in" },
      { input: ramp(false, top, bottom, height), blend: "dest-in" },
    ])
    .png()
    .toBuffer();
}

/** A patch of the photograph, given in fractions of its size. */
async function patch(source, [x, y, w, h]) {
  const meta = await sharp(source).metadata();
  return sharp(source)
    .extract({
      left: Math.round(x * meta.width),
      top: Math.round(y * meta.height),
      width: Math.round(w * meta.width),
      height: Math.round(h * meta.height),
    })
    .png()
    .toBuffer();
}

/** Repeats a patch across a width, mirroring every other copy so the joins do not show. */
async function band(piece, width, height, tile, blur) {
  const plain = await sharp(piece).resize(tile, height, { fit: "fill" }).png().toBuffer();
  const mirrored = await sharp(plain).flop().png().toBuffer();
  const copies = Math.ceil(width / tile);
  const row = await sharp({
    create: { width: copies * tile, height, channels: 4, background: "#00000000" },
  })
    .composite(
      Array.from({ length: copies }, (_, i) => ({
        input: i % 2 ? plain : mirrored,
        left: i * tile,
        top: 0,
      })),
    )
    .png()
    .toBuffer();
  const cut = await sharp(row).extract({ left: 0, top: 0, width, height }).png().toBuffer();
  return sharp(cut).blur(blur).png().toBuffer();
}

async function landscape(source, greenery) {
  const { width: w, height: h } = await sharp(source).metadata();
  const width = Math.round((h * 16) / 9);

  const skyPatch = await patch(source, [0, 0.12, 0.14, 0.38]);
  const sky = await sharp(skyPatch)
    .resize(width, Math.round(h * 0.72), { fit: "fill" })
    .blur(14)
    .png()
    .toBuffer();
  // A real tree line from the same grounds, brightened to match the day.
  const canopy = await patch(greenery, [0, 0, 1, 0.46]);
  const half = Math.ceil(width / 2);
  const treeHeight = Math.round(h * 0.36);
  const stand = await sharp(canopy)
    .resize(half, treeHeight, { fit: "cover" })
    .modulate({ brightness: 1.22, saturation: 1.12 })
    .blur(3.5)
    .png()
    .toBuffer();
  const flopped = await sharp(stand).flop().png().toBuffer();
  const row = await sharp({
    create: { width: half * 2, height: treeHeight, channels: 4, background: "#00000000" },
  })
    .composite([
      { input: stand, left: 0, top: 0 },
      { input: flopped, left: half, top: 0 },
    ])
    .png()
    .toBuffer();
  const trees = await feather(
    await sharp(row).extract({ left: 0, top: 0, width, height: treeHeight }).png().toBuffer(),
    { top: 190, bottom: 60 },
  );
  const ground = await feather(
    await band(await patch(source, [0.55, 0.91, 0.45, 0.09]), width, Math.round(h * 0.3), 640, 6),
    { top: 110 },
  );
  const house = await softSides(source);

  return sharp({ create: { width, height: h, channels: 3, background: "#7ea4cf" } })
    .composite([
      { input: sky, left: 0, top: 0 },
      { input: trees, left: 0, top: Math.round(h * 0.43) },
      { input: ground, left: 0, top: h - Math.round(h * 0.3) },
      { input: house, left: Math.round((width - w) / 2), top: 0 },
    ])
    .png()
    .toBuffer();
}

/** One outer strip, stretched over the new space above or below and softened. */
async function strip(source, box, width, height) {
  const piece = await sharp(source).extract(box).png().toBuffer();
  const stretched = await sharp(piece).resize(width, height, { fit: "fill" }).png().toBuffer();
  return sharp(stretched).blur(44).png().toBuffer();
}

/** On tall screens the house sits low, leaving sky for the headline. */
async function portrait(source) {
  const { width: w, height: h } = await sharp(source).metadata();
  const height = Math.round(w * 2.05);
  const y = Math.round((height - h) * 0.62);
  const first = y + 300;
  const last = height - y - h + 300;
  const top = await strip(source, { left: 0, top: 0, width: w, height: 24 }, w, first);
  const bottom = await strip(source, { left: 0, top: h - 60, width: w, height: 60 }, w, last);
  const house = await feather(source, { top: 250, bottom: 250 });
  return sharp({ create: { width: w, height, channels: 3, background: "#6f8f6a" } })
    .composite([
      { input: top, left: 0, top: 0 },
      { input: bottom, left: 0, top: height - last },
      { input: house, left: 0, top: y },
    ])
    .png()
    .toBuffer();
}

export const extendHero = (source, shape, greenery) =>
  shape === "wide" ? landscape(source, greenery) : portrait(source);
