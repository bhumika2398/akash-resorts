// Builds web-ready copies of the owner's media. Originals are only ever read.
// Usage: npm run media            (images + manifest)
//        npm run media -- --video (also re-encode video loops; needs ffmpeg)
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { extendHero } from "./hero-extend.mjs";
import { wideWater } from "./water-wide.mjs";
import { fillPool } from "./pool-water.mjs";

const SRC = "public/images";
const OUT = "public/media";
const VIDEO_OUT = "public/videos";
const OG_OUT = "public/og";
const TMP = "node_modules/.cache/media";
for (const dir of [OUT, VIDEO_OUT, OG_OUT, TMP]) mkdirSync(dir, { recursive: true });

const g = (f) => `${SRC}/gallery/${f}`;
const d = (f) => `${SRC}/dining/${f}`;
const bg = (f) => `${SRC}/background images/${f}`;
const stay = (f) => `${SRC}/stays/${f}`;
// Openly licensed mood photography, not of the resort. Credits: src/data/photo-credits.json
const mood = (f) => `${SRC}/atmosphere/${f}.jpg`;

// HLG (HDR) phone footage needs tone mapping before it looks right on the web.
const TONEMAP =
  "zscale=tin=arib-std-b67:min=bt2020nc:pin=bt2020:t=linear:npl=203,format=gbrpf32le," +
  "zscale=p=bt709,tonemap=tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p";
const HDR = new Set(["20261203_181228.mp4", "20261203_181526.mp4"]);

/** [id, source, alt, options] */
const photos = [
  // Stills from the owner's videos
  [
    "lake-dusk-fronds",
    g("20261203_181228.mp4"),
    "Palm fronds framing the still lake and a dark hill ridge at dusk",
    { at: 1.0 },
  ],
  [
    "lake-sunset-hills",
    g("20261203_173637.mp4"),
    "Golden evening sky over the lake, with a wooded hill and a boat near the far shore",
    { at: 1.5 },
  ],
  [
    "lake-palms",
    g("20261203_173251.mp4"),
    "The lake and a low green hill seen through hanging coconut palm leaves",
    { at: 3.9 },
  ],
  [
    "lake-reflections",
    g("20261203_173300.mp4"),
    "Reeds and resting water birds reflected in the pale evening lake",
    { at: 0.5 },
  ],
  [
    "lake-pink-dusk",
    g("20261203_181526.mp4"),
    "Pink and violet dusk settling over the lake and its grassy edge",
    { at: 1.0 },
  ],
  [
    "palm-grove",
    g("20261203_173038.mp4"),
    "Coconut palms and a mango tree on red earth, with the lake just beyond",
    { at: 0.5 },
  ],
  [
    "stone-steps",
    g("20261203_173546.mp4"),
    "Stone steps climbing between a palm trunk and dense green trees",
    { at: 0.4, crop: { left: 0, top: 2300, width: 4320, height: 4300 }, warm: true },
  ],
  ["mango-lawn", g("20261203_173605.mp4"), "A shaded lawn beneath low mango branches", { at: 0.9 }],
  [
    "ropes-palms",
    g("20261203_173121.mp4"),
    "Rope course lines strung between tall palms against the evening sky",
    { at: 0.8 },
  ],
  // Photographs
  [
    "garden-path",
    g("20261203_171545.jpg"),
    "A red-earth path through the garden, shaded by mango and palm trees",
  ],
  [
    "rope-bridge",
    g("20261203_173312.jpg"),
    "A bridge of separate wooden planks hung on ropes between palms and young trees",
  ],
  [
    "rouge-exterior",
    stay("La Maison Rouge/ftc1.png"),
    "La Maison Rouge, red brick under a Mangalore tile roof behind a mango tree", { mark: [-80, 0] }],
  [
    "rouge-bedroom",
    stay("La Maison Rouge/ftc2.png"),
    "La Maison Rouge bedroom with a white double bed, brick walls and a tiled roof overhead", { mark: [-60, -62] }],
  [
    "rouge-table",
    stay("La Maison Rouge/ftc3.png"),
    "A round wooden table with two chairs inside brick-walled La Maison Rouge", { mark: [-72, 44] }],
  [
    "rouge-night",
    stay("La Maison Rouge/Tropical Cottage Under Twilight Palms.png"),
    "La Maison Rouge at nightfall, its window and porch lamp glowing under dark palms", { mark: [-80, 0] }],
  [
    "villa-exterior",
    stay("Le Rocher Villa/lake-villa.png"),
    "Le Rocher Villa raised on stilts above a rocky bank among mango and palm trees", { mark: [-80, 0], lift: true }],
  [
    "glass-house-exterior",
    stay("maison de verre/mdv1.png"),
    "Maison de Verre, a tall A-frame glass house with a dark tiled roof under a blue sky",
  ],
  [
    "glass-house-interior",
    stay("maison de verre/mdv2.png"),
    "Inside Maison de Verre, a white bed facing a triangular window onto green fields and hills",
  ],
  // Dining
  ["food-dosa", d("dosa.png"), "A crisp rolled dosa on a banana leaf with chutneys and sambar", { mark: [0, -80], crop: { left: 14, top: 14, width: 1380, height: 740 } }],
  ["food-idli", d("idli.png"), "Steamed idlis on a banana leaf with chutneys and sambar", { mark: [0, -80] }],
  ["food-biryani", d("chicken iriyani.png"), "Chicken biryani in a copper pot with a bowl of raita", { mark: [-20, 78] }],
  ["food-starters", d("chicken and seafood  starters.webp"), "A platter of grilled chicken and seafood skewers", { mark: [-80, 0] }],
  ["food-pizza", d("pizza.webp"), "A pizza with mozzarella and fresh basil", { mark: [-80, 0] }],
  ["food-pasta", d("pasta.webp"), "Seafood pasta with prawns and clams in a blue bowl", { mark: [-80, 0] }],
  ["food-noodles", d("noodles.png"), "Stir-fried noodles with vegetables and mushrooms", { mark: [0, -80] }],
  ["food-sushi", d("sushi.png"), "Sushi rolls and nigiri on a dark slate", { mark: [0, -80], crop: { left: 598, top: 120, width: 597, height: 640 } }],
  ["food-hightea", d("hightea.png"), "A tiered high tea stand beside a cooked breakfast on a wooden table", { mark: [-82, 0] }],
  ["food-welcome", d("welcomedrink.png"), "A chilled fruit welcome drink with mint and lemongrass", { mark: [-80, 0] }],
  // The printed numbers are painted out.
  ["food-plates", d("ialiandish.png"), "Four plates: salmon, beetroot salad, vegetable ribbons and small bites", { mark: [-74, 0], patch: [[356, 43, 24, 46, 4], [1128, 104, 24, 46, 8], [771, 327, 20, -42, -8], [300, 648, 20, -46, -10], [812, 419, 20, -44, -14]] }],
  // Activities
  ["bonfire", g("bonfire.webp"), "A bonfire burning at dusk with benches around it", { mark: [-80, 0] }],
  ["pool", g("20261203_174036.jpg"), "The blue-tiled swimming pool and its steps among coconut palms", { water: true }],
  // Activities, mood photography
  ["act-zipline", mood("act-zipline"), "A person gliding along a zip line among trees"],
  ["act-vine", mood("act-vine"), "A climber stepping across hanging wooden rungs"],
  ["act-hanging-bridge", mood("act-hanging-bridge"), "A long hanging bridge over a green valley"],
  ["act-burma-bridge", mood("act-burma-bridge"), "Walkers crossing a narrow bridge high among trees"],
  ["act-beam", mood("act-beam"), "A climber balancing on a high line against the sky"],
  ["act-thrill", mood("act-thrill"), "Platforms and walkways of an adventure course in a forest"],
  ["act-cricket", mood("act-cricket"), "A batter and fielders on a green cricket ground"],
  ["act-badminton", mood("act-badminton"), "A badminton racket and shuttlecock"],
  ["act-throwball", mood("act-throwball"), "A yellow throwball ready for play"],
  ["act-volleyball", mood("act-volleyball"), "Volleyball players in silhouette against an orange evening"],
  ["act-swim", mood("act-swim"), "Palm reflections on clear blue pool water"],
  ["act-boating", mood("act-boating"), "Small boats on a still lake"],
  ["act-kayaking", mood("act-kayaking"), "A person paddling a kayak on open water"],
  ["act-banana", mood("act-banana"), "Riders on a banana boat"],
  ["act-standing", mood("act-standing"), "A water skier standing on the wake behind a boat"],
  ["act-speedboat", mood("act-speedboat"), "A speedboat crossing a lake past a rocky islet"],
  ["act-jetski", mood("act-jetski"), "A jet ski rider in silhouette on golden water"],
  ["act-trekking", mood("act-trekking"), "Walkers on a trail through tall bamboo"],
  // Package covers
  ["mood-horizon-mirror", mood("horizon-mirror"), "Clouds and a pale sky mirrored across still water to the horizon"],
  ["mood-horizon-island", mood("horizon-island"), "An orange sunset behind the silhouette of a small wooded island"],
  ["mood-horizon-boat", mood("horizon-boat"), "A low golden sun laying a path of light past a small boat"],
  ["mood-dawn-kayak", mood("dawn-kayak"), "A lone paddler in amber morning mist"],
  ["mood-dawn-mist", mood("dawn-mist"), "Morning mist lifting off a quiet lake with reeds"],
  ["mood-dusk-hills", mood("dusk-hills"), "A rose-coloured evening sky over hills and calm water"],
  ["mood-evening-boats", mood("evening-boats"), "Rowing boats under a clouded sunset sky"],
  ["mood-evening-fire", mood("evening-fire"), "A wood fire glowing in the dark"],
  ["mood-evening-row", mood("evening-row"), "A rowing boat crossing rippled water in soft evening light"],
  ["mood-golden-leaves", mood("golden-leaves"), "The low sun shining through a hanging branch of leaves"],
  ["mood-golden-forest", mood("golden-forest"), "Warm light falling between the trunks of a woodland"],
  ["mood-golden-palms", mood("golden-palms"), "A red sun setting behind a stand of coconut palms"],
];

// Page backgrounds, in their own colours.
const backgrounds = [
  ["bg-home", bg("bg9.jpeg")],
  ["bg-packages", bg("bg3.jpg")],
  ["bg-staycation", mood("bg-reeds")],
  ["bg-stays", bg("bg4.jpg")],
  ["bg-about", mood("bg-dawn-tree")],
  ["bg-adventure", bg("bg3.png")],
  ["bg-dining", bg("bg1.jpg")],
  ["bg-stories", bg("bg2.jpg")],
  ["bg-faq", mood("bg-misty-tree")],
  ["bg-contact", bg("bg5.jpg")],
  ["bg-gallery", mood("bg-shore")],
  ["bg-legal", mood("bg-gold-birds")],
  ["bg-footer", mood("bg-fog-valley")],
];

const ogSources = {
  home: "lake-dusk-fronds",
  packages: "rope-bridge",
  "endless-horizon-escape": "mood-horizon-mirror",
  "dawn-to-dusk-escape": "mood-dawn-kayak",
  "7-hour-escape": "mood-evening-boats",
  "golden-hour-escape": "mood-golden-leaves",
  stays: "glass-house-exterior",
  "maison-de-verre": "glass-house-interior",
  "la-maison-rouge": "rouge-night",
  "le-rocher-villa": "villa-exterior",
  about: "lake-palms",
  dining: "garden-path",
  adventure: "ropes-palms",
  gallery: "lake-pink-dusk",
  "guest-stories": "rouge-night",
  faq: "lake-reflections",
  contact: "stone-steps",
  terms: "mango-lawn",
  privacy: "stone-steps",
  cookies: "palm-grove",
};

function frame(source, at) {
  const out = `${TMP}/${path.basename(source, ".mp4")}-${at}.png`;
  if (!existsSync(out)) {
    const vf = HDR.has(path.basename(source)) ? ["-vf", TONEMAP] : [];
    execFileSync("ffmpeg", [
      "-v",
      "error",
      "-y",
      "-ss",
      String(at),
      "-i",
      source,
      ...vf,
      "-frames:v",
      "1",
      out,
    ]);
  }
  return out;
}

async function patch(file, spots) {
  let current = await sharp(file).rotate().png().toBuffer();
  for (const [cx, cy, r, dx, dy] of spots) {
    const size = r * 2;
    const mask = Buffer.from(
      `<svg width="${size}" height="${size}"><defs><radialGradient id="g"><stop offset="78%" stop-color="#fff"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="${r}" cy="${r}" r="${r}" fill="url(#g)"/></svg>`,
    );
    const piece = await sharp(current)
      .extract({ left: cx - r + dx, top: cy - r + dy, width: size, height: size })
      .ensureAlpha()
      .composite([{ input: mask, blend: "dest-in" }])
      .png()
      .toBuffer();
    current = await sharp(current).composite([{ input: piece, left: cx - r, top: cy - r }]).png().toBuffer();
  }
  return current;
}

async function load(source, options = {}) {
  const file = source.endsWith(".mp4") ? frame(source, options.at) : source;
  const spots = [...(options.patch ?? [])];
  if (options.mark) {
    // The sparkle sits 120px in from the bottom right corner.
    const meta = await sharp(file).metadata();
    spots.push([meta.width - 120, meta.height - 120, 34, ...options.mark]);
  }
  let image = spots.length ? sharp(await patch(file, spots)) : sharp(file).rotate();
  if (options.crop) image = image.extract(options.crop);
  return image;
}

const blur = async (buffer) =>
  `data:image/webp;base64,${(await sharp(buffer).resize(16).webp({ quality: 40 }).toBuffer()).toString("base64")}`;

async function save(id, pipeline, quality) {
  const { data, info } = await pipeline.webp({ quality }).toBuffer({ resolveWithObject: true });
  writeFileSync(`${OUT}/${id}.webp`, data);
  return {
    src: `/media/${id}.webp`,
    width: info.width,
    height: info.height,
    blur: await blur(data),
  };
}

// ---------- duplicate detection over every original still ----------
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`],
  );

async function dHash(file) {
  const px = await sharp(file)
    .rotate()
    .greyscale()
    .resize(17, 16, { fit: "fill" })
    .raw()
    .toBuffer();
  const bits = [];
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16; x++) bits.push(px[y * 17 + x] > px[y * 17 + x + 1]);
  return bits;
}
const distance = (a, b) => a.reduce((n, bit, i) => n + (bit !== b[i]), 0);
const NEAR = 24; // of 256 bits

async function findDuplicates() {
  const seen = [];
  const report = [];
  const stills = walk(SRC)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    // Prefer the gallery copy as the canonical one.
    .sort(
      (a, b) =>
        Number(b.includes("/gallery/")) - Number(a.includes("/gallery/")) || a.localeCompare(b),
    );
  for (const file of stills) {
    const sha = createHash("sha1").update(readFileSync(file)).digest("hex");
    const hash = await dHash(file);
    const match = seen.find((s) => s.sha === sha || distance(s.hash, hash) <= NEAR);
    if (match) report.push({ file, same: match.file, kind: match.sha === sha ? "exact" : "near" });
    else seen.push({ file, sha, hash });
  }
  return report;
}

// ---------- images ----------
const manifest = {};
const hashes = [];
for (const [id, source, alt, options] of photos) {
  const image = (await load(source, options)).resize({
    width: 2000,
    height: 2000,
    fit: "inside",
    withoutEnlargement: true,
  });
  if (options?.warm) image.modulate({ saturation: 1.22 }).linear(1.07, -6).recomb([[1.05, 0, 0], [0, 1, 0], [0, 0, 0.93]]);
  if (options?.lift) image.linear(1.28, 14).modulate({ saturation: 1.12 });
  const ready = options?.water ? sharp(await fillPool(await image.png().toBuffer())) : image;
  manifest[id] = { ...(await save(id, ready, 74)), alt };
  const hash = await dHash(`${OUT}/${id}.webp`);
  const twin = hashes.find((h) => distance(h.hash, hash) <= NEAR);
  if (twin) throw new Error(`Near-duplicate in the published set: ${id} and ${twin.id}`);
  hashes.push({ id, hash });
}

for (const [id, source] of backgrounds) {
  const image = sharp(source).rotate().resize({ width: 1600, withoutEnlargement: true });
  manifest[id] = { ...(await save(id, image, 76)), alt: "" };
}

const poolWide = sharp(`${OUT}/pool.webp`).extract({ left: 0, top: 760, width: 1500, height: 920 });
manifest["pool-wide"] = { ...(await save("pool-wide", poolWide, 74)), alt: manifest.pool.alt };

// The glass house, filling a wide screen and a tall one, and the picture of the lake for About.
const house = stay("maison de verre/mdv1.png");
for (const [id, shape] of [["hero-house-wide", "wide"], ["hero-house-tall", "tall"]]) {
  manifest[id] = { ...(await save(id, sharp(await extendHero(house, shape, `${OUT}/mango-lawn.webp`)), 80)), alt: manifest["glass-house-exterior"].alt };
}
// The welcome screen (the owner's water picture) and the wide view between sections, kept sharp.
const water = bg("bg5.jpg");
manifest["landing-water"] = { ...(await save("landing-water", sharp(water), 90)), alt: "" };
manifest["landing-water-wide"] = { ...(await save("landing-water-wide", sharp(await wideWater(water)), 90)), alt: "" };
manifest["vista-dusk"] = {
  ...(await save("vista-dusk", sharp(mood("dusk-hills")), 90)),
  alt: "A rose-coloured evening sky over hills and calm water",
};

manifest["about-bloom"] = {
  ...(await save("about-bloom", sharp("public/images/hero/bg9.jpeg").rotate(), 86)),
  alt: "Bougainvillea in bloom against the evening sun",
};

// Hero poster and its pre-blurred twin (cross-faded on scroll).
const poster = (await load(g("20261203_181228.mp4"), { at: 0.05 })).resize({ width: 1920 });
manifest["hero-poster"] = {
  ...(await save("hero-poster", poster, 68)),
  alt: manifest["lake-dusk-fronds"].alt,
};
const posterMobile = (await load(g("20261203_181526.mp4"), { at: 0.05 })).resize({ width: 900 });
manifest["hero-poster-mobile"] = {
  ...(await save("hero-poster-mobile", posterMobile, 68)),
  alt: manifest["lake-pink-dusk"].alt,
};
const soft = await sharp(`${OUT}/hero-poster.webp`).resize({ width: 480 }).blur(9).toBuffer();
manifest["hero-blur"] = { ...(await save("hero-blur", sharp(soft), 50)), alt: "" };
const filmPoster = (await load(g("20261203_173637.mp4"), { at: 0.05 })).resize({ width: 1600 });
manifest["film-poster"] = {
  ...(await save("film-poster", filmPoster, 68)),
  alt: manifest["lake-sunset-hills"].alt,
};

for (const [name, id] of Object.entries(ogSources)) {
  await sharp(`${OUT}/${id}.webp`)
    .resize(1200, 630, { fit: "cover" })
    .jpeg({ quality: 76 })
    .toFile(`${OG_OUT}/${name}.jpg`);
}

writeFileSync("src/data/media.generated.json", JSON.stringify(manifest, null, 2) + "\n");

const duplicates = await findDuplicates();
writeFileSync(
  "docs/media-duplicates.md",
  [
    "# Duplicate originals",
    "",
    "Generated by `npm run media`. Originals are left in place; the site publishes each picture once.",
    "",
    ...duplicates.map((x) => `- ${x.kind}: \`${x.file}\` repeats \`${x.same}\``),
    "",
  ].join("\n"),
);

// ---------- video loops ----------
function loop(out, source, { start = 0, length, slow, size, crf }) {
  const total = length * slow;
  const fade = 1;
  const hdr = HDR.has(path.basename(source)) ? `,${TONEMAP}` : "";
  const chain =
    `[0:v]trim=0:${length},setpts=PTS-STARTPTS,scale=${size}:flags=lanczos${hdr},` +
    `setpts=${slow}*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1,format=yuv420p,split[a][b];` +
    `[a]trim=${fade}:${total},setpts=PTS-STARTPTS,fps=30,settb=AVTB[main];` +
    `[b]trim=0:${fade},setpts=PTS-STARTPTS,fps=30,settb=AVTB[head];` +
    `[main][head]xfade=transition=fade:duration=${fade}:offset=${(total - 2 * fade - 0.05).toFixed(2)}[v]`;
  execFileSync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-y",
      "-ss",
      String(start),
      "-i",
      source,
      "-filter_complex",
      chain,
      "-map",
      "[v]",
      "-an",
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      String(crf),
      "-maxrate",
      "5M",
      "-bufsize",
      "8M",
      "-movflags",
      "+faststart",
      `${VIDEO_OUT}/${out}`,
    ],
    { stdio: "inherit" },
  );
  console.log(out, (statSync(`${VIDEO_OUT}/${out}`).size / 1e6).toFixed(2), "MB");
}

if (process.argv.includes("--video")) {
  const hero = g("20261203_181228.mp4");
  loop("hero.mp4", hero, { length: 2.1, slow: 3, size: "1920:1080", crf: 27 });
  loop("hero-mobile.mp4", g("20261203_181526.mp4"), {
    length: 2.8,
    slow: 2.4,
    size: "720:1280",
    crf: 28,
  });
  loop("film.mp4", g("20261203_173637.mp4"), { length: 3.1, slow: 2, size: "1600:900", crf: 28 });
  loop("film-mobile.mp4", g("20261203_173637.mp4"), {
    length: 3.1,
    slow: 2,
    size: "854:480",
    crf: 29,
  });
}

console.log(`${Object.keys(manifest).length} images, ${duplicates.length} duplicate originals`);
