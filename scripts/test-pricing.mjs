// Checks the price calculator: npm test
import assert from "node:assert/strict";
import test from "node:test";
import { cleanCart, quote } from "../src/lib/pricing.ts";

const today = "2026-12-08";
const pack = (extra = {}) => ({
  id: "p",
  type: "package",
  slug: "golden-hour-escape",
  date: "2026-12-20",
  adults: 2,
  children: 1,
  infants: 1,
  addons: [],
  ...extra,
});
const stay = (extra = {}) => ({
  id: "s",
  type: "stay",
  slug: "maison-de-verre",
  checkIn: "2026-12-20",
  checkOut: "2026-12-21",
  guests: 2,
  extraBeds: 0,
  addons: [],
  ...extra,
});

test("adults and children are charged, under 6 is free", () => {
  const q = quote([pack()], today);
  assert.equal(q.total, 2 * 1500 + 900);
  assert.equal(q.ready, true);
});

test("each package has its own prices", () => {
  const price = (slug) => quote([pack({ slug, adults: 5, children: 2 })], today).total;
  assert.equal(price("endless-horizon-escape"), 5 * 2000 + 2 * 1200);
  assert.equal(price("dawn-to-dusk-escape"), 5 * 1800 + 2 * 1080);
  assert.equal(price("7-hour-escape"), 5 * 1600 + 2 * 960);
  assert.equal(price("golden-hour-escape"), 5 * 1500 + 2 * 900);
});

test("five person minimum, under 6 not counted", () => {
  const slug = "endless-horizon-escape";
  assert.equal(quote([pack({ slug, adults: 3, children: 1, infants: 4 })], today).ready, false);
  assert.equal(quote([pack({ slug, adults: 3, children: 2, infants: 0 })], today).ready, true);
});

test("past dates and backwards ranges are blocked", () => {
  assert.equal(quote([pack({ date: "2026-12-07" })], today).ready, false);
  assert.equal(quote([stay({ checkIn: "2026-12-07" })], today).ready, false);
  assert.equal(quote([stay({ checkOut: "2026-12-20" })], today).ready, false);
  assert.equal(quote([stay({ checkOut: "2026-12-19" })], today).ready, false);
});

test("nights and extra beds", () => {
  const q = quote([stay({ checkOut: "2026-12-23", extraBeds: 2 })], today);
  assert.equal(q.total, 3 * 3500 + 2 * 650 * 3);
});

test("staycation rate follows the activity package", () => {
  assert.equal(quote([stay()], today).total, 3500);
  const both = quote([stay(), pack()], today);
  assert.equal(both.items[0].total, 3000);
  assert.equal(both.items[0].staycation, true);
  assert.equal(quote([stay({ slug: "la-maison-rouge" }), pack()], today).items[0].total, 2000);
});

test("no staycation rate for longer stays or the villa", () => {
  assert.equal(quote([stay({ checkOut: "2026-12-22" }), pack()], today).items[0].total, 7000);
  const villa = quote([stay({ slug: "le-rocher-villa" }), pack()], today);
  assert.equal(villa.items[0].total, 5500);
});

test("guest limits", () => {
  const ok = (slug, guests) => quote([stay({ slug, guests })], today).ready;
  assert.equal(ok("maison-de-verre", 4), true);
  assert.equal(ok("maison-de-verre", 5), false);
  assert.equal(ok("la-maison-rouge", 4), false);
  assert.equal(ok("le-rocher-villa", 6), true);
  assert.equal(ok("le-rocher-villa", 5), false);
});

test("add-ons are listed but never priced, and bad input is dropped", () => {
  const q = quote(cleanCart([pack({ addons: ["jet-ski", "free-money"], total: 1 })]), today);
  assert.deepEqual(q.items[0].addons, ["Jet ski"]);
  assert.equal(q.total, 3900);
  assert.deepEqual(cleanCart([{ type: "package", slug: "nope" }, null, 5]), []);
  assert.equal(cleanCart([pack({ adults: -4 })])[0].adults, 0);
});
