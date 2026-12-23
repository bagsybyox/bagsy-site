const test = require("node:test");
const assert = require("node:assert/strict");
const shop = require("../shop.js");

const products = [
  { id: "match-day", name: "Match day", collection: "Nods" },
  { id: "sun-and-moon", name: "Sun and moon", collection: "Halves" },
  { id: "key-clip", name: "Key clip", collection: "Undercover" },
  { id: "encore", name: "Encore", collection: "Nods" }
];
const lines = ["Nods", "Halves", "Undercover"];
const route = (hash) => shop.parseRoute(hash, products, lines);

test("the plain address opens the home page at the top", () => {
  assert.deepEqual(route(""), { view: "home", filter: null, target: null });
  assert.deepEqual(route("#/"), { view: "home", filter: null, target: null });
});

test("a line link opens the shop filtered to that line", () => {
  assert.deepEqual(route("#/shop"), { view: "home", filter: null, target: "shop" });
  assert.deepEqual(route("#/shop/halves"), { view: "home", filter: "halves", target: "shop" });
});

test("an unknown line shows the whole shop instead of an empty one", () => {
  assert.deepEqual(route("#/shop/hats"), { view: "home", filter: null, target: "shop" });
});

test("section links scroll to their section", () => {
  assert.equal(route("#/promise").target, "promise");
  assert.equal(route("#/how-to-order").target, "how");
});

test("a product link opens that product", () => {
  const r = route("#/key-clip");
  assert.equal(r.view, "product");
  assert.equal(r.product.name, "Key clip");
});

test("a broken link falls back to the home page", () => {
  assert.equal(route("#/no-such-thing").view, "home");
  assert.equal(route("#/%E0%A4%A").view, "home");
});

test("filtering by line keeps only that line, in the listed order", () => {
  assert.deepEqual(shop.filterProducts(products, "nods").map((p) => p.id), ["match-day", "encore"]);
  assert.equal(shop.filterProducts(products, null).length, 4);
});

test("related pieces come from the same line first and never repeat the piece itself", () => {
  assert.deepEqual(shop.related(products[0], products, 3).map((p) => p.id), ["encore", "sun-and-moon", "key-clip"]);
});
