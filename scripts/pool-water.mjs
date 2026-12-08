// The owner's pool photograph was taken before filling. At the owner's request, water is painted
// into the published copy only; the original file is never changed.
// Coordinates are for the picture at 1500 x 2000.
import sharp from "sharp";

/** The openings of the three visible basins, just below their rims. */
const BASINS = [
  [[300, 1313], [390, 1300], [545, 1278], [852, 1236], [1046, 1245], [1047, 1264], [1072, 1276], [1130, 1291], [1200, 1300], [1300, 1306], [1345, 1297], [1236, 1327], [1100, 1359], [1000, 1385], [900, 1413], [800, 1441], [714, 1463], [520, 1450], [296, 1430]],
  [[1094, 1250], [1230, 1257], [1440, 1266], [1468, 1261], [1360, 1284], [1236, 1282], [1140, 1271], [1100, 1261]],
  [[0, 1348], [47, 1348], [47, 1400], [0, 1398]],
];

export async function fillPool(input) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;

  const polygons = BASINS.map((p) => `<polygon points="${p.map((q) => q.join(",")).join(" ")}" fill="#fff"/>`).join("");
  const shape = await sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#000"/>${polygons}</svg>`),
  )
    .greyscale()
    .raw()
    .toBuffer();

  // Only the blue tiles take water, so trunks and the pillar stay in front.
  const tiles = Buffer.alloc(w * h);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 3];
    const b = data[i * 3 + 2];
    const x = i % w;
    const open = x > 570 && x < 1225; // nothing stands in front of this stretch
    tiles[i] = shape[i] > 127 && (open || b - r > 14) ? 255 : 0;
  }
  // Close the pale grout between tiles, then soften the edge.
  const closed = await sharp(tiles, { raw: { width: w, height: h, channels: 1 } })
    .blur(2.4)
    .threshold(80)
    .blur(0.8)
    .extractChannel(0)
    .raw()
    .toBuffer();

  const out = Buffer.from(data);
  const sample = (x, y, c) => {
    const px = Math.max(0, Math.min(w - 1, Math.round(x)));
    const py = Math.max(0, Math.min(h - 1, Math.round(y)));
    return data[(py * w + px) * 3 + c];
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  for (let y = 1230; y < 1470; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const alpha = closed[i] / 255;
      if (!alpha) continue;
      const depth = Math.max(0, Math.min(1, (y - 1235) / 215)); // far to near
      const scale = 0.55 + depth; // ripples grow towards the camera
      const wave =
        Math.sin((x * 0.055 + Math.sin(y * 0.09) * 2.2) / scale + y * 0.21) +
        0.6 * Math.sin((x * 0.023 - y * 0.34) / scale + 1.7) +
        0.4 * Math.sin((x * 0.11 + y * 0.06) / scale);
      const dx = wave * 3.5 * scale;
      // The far rim, used to mirror the garden into the water.
      const rim = x < 852 ? 1278 - ((x - 545) * 42) / 307 : x < 1046 ? 1240 : 1285;
      const mirrorY = rim - (y - rim) * 2.4 - 40;
      for (let c = 0; c < 3; c++) {
        const water = lerp([150, 196, 205][c], [34, 118, 152][c], Math.sqrt(depth));
        const below = sample(x + dx, y + wave * 2, c); // steps showing through
        const above = sample(x + dx * 2, mirrorY + wave * 5, c);
        let value = lerp(water, below * [0.75, 1.15, 1.2][c], 0.3 + depth * 0.12);
        value = lerp(value, above, 0.34 * (1 - depth * 0.65));
        const glint = Math.max(0, wave - 1.05) * (55 - depth * 25);
        value += wave * 6 + glint;
        // A thin bright line where the water meets the tiles above it.
        const edge = closed[i - w * 3] < 90 && depth < 0.85 ? 26 : 0;
        out[i * 3 + c] = Math.max(0, Math.min(255, lerp(data[i * 3 + c], value + edge, alpha * 0.96)));
      }
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 3 } }).png().toBuffer();
}
