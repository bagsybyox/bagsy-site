const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const html = read("index.html");

function catalogue() {
  const window = {};
  new Function("window", read("products.js"))(window);
  return window;
}

test("the browser tab icon is a bag, linked as files that exist", () => {
  const links = [...html.matchAll(/<link rel="(icon|apple-touch-icon)"[^>]*href="([^"]+)"/g)].map((m) => m[2]);
  assert.deepEqual(links, ["/favicon.ico", "/favicon.svg", "/apple-touch-icon.png"]);
  links.forEach((href) => assert.ok(fs.existsSync(path.join(root, href)), href + " is missing"));
  assert.match(read("favicon.svg"), /<title>Bagsy bag<\/title>/);
});

test("the fallback icons are real image files at the sizes browsers ask for", () => {
  const ico = fs.readFileSync(path.join(root, "favicon.ico"));
  assert.equal(ico.readUInt16LE(2), 1, "not an icon file");
  const sizes = Array.from({ length: ico.readUInt16LE(4) }, (_, i) => ico.readUInt8(6 + i * 16));
  assert.deepEqual(sizes, [16, 32, 48]);
  const png = fs.readFileSync(path.join(root, "apple-touch-icon.png"));
  assert.equal(png.readUInt32BE(16), 180);
  assert.equal(png.readUInt32BE(20), 180);
});

test("every listed piece has its own drawing", () => {
  const art = require("../art.js");
  const drawings = catalogue().BAGSY_PRODUCTS.map((p) => {
    const pieces = art.pieces(p);
    assert.equal(pieces.length, p.shape === "pair" ? 2 : 1, p.id);
    return pieces.join("");
  });
  assert.equal(new Set(drawings).size, drawings.length, "two pieces share a drawing");
});

test("a new piece without a drawing still gets a plain pin in its own colour", () => {
  const art = require("../art.js");
  assert.match(art.pieces({ id: "brand-new", shape: "pin", face: "#123456" })[0], /#123456/);
  assert.equal(art.pieces({ id: "brand-new-pair", shape: "pair", face: "#111111", face2: "#222222" }).length, 2);
});

test("nothing costs more than 199 rupees", () => {
  catalogue().BAGSY_PRODUCTS.forEach((p) => assert.ok(p.price > 0 && p.price <= 199, p.id));
});

test("no shipped file uses an em dash", () => {
  ["index.html", "products.js", "order.js", "shop.js", "art.js", "favicon.svg"].forEach((file) => {
    assert.equal(read(file).includes("\u2014"), false, file);
  });
});

test("the bag drawing carries the Bagsy label and can be cropped", () => {
  const art = require("../art.js");
  const bag = art.bag("150 200 400 400");
  assert.match(bag, /viewBox="150 200 400 400"/);
  assert.match(bag, />Bagsy<\/text>/);
});

test("two bags on one page never share an id", () => {
  const art = require("../art.js");
  const id = (svg) => svg.match(/<pattern id="([^"]+)"/)[1];
  assert.notEqual(id(art.bag()), id(art.bag()));
});

test("the header, menu, and footer all use the one bag logo", () => {
  const symbols = html.match(/<symbol id="logo"[\s\S]*?<\/symbol>/g) || [];
  assert.equal(symbols.length, 1, "the logo should be drawn once and reused");
  assert.doesNotMatch(symbols[0], /<text/, "the logo must not depend on a web font");
  assert.match(symbols[0], /currentColor/, "the bag should take the colour of its surroundings");
  const marks = [...html.matchAll(/<(a|span) class="brand"([^>]*)>([\s\S]*?)<\/\1>/g)];
  assert.equal(marks.length, 3);
  marks.forEach((m) => assert.match(m[3], /<use href="#logo"/));
  const links = marks.filter((m) => m[1] === "a");
  assert.equal(links.length, 2);
  links.forEach((m) => assert.match(m[2], /aria-label="Bagsy home"/));
});

test("the footer credits acathyiel with a link to the portfolio", () => {
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)[0];
  const credit = footer.match(/Created by <a ([^>]*)>acathyiel<\/a>/);
  assert.ok(credit, "credit line is missing from the footer");
  assert.match(credit[1], /href="https:\/\/acathyiel\.github\.io\/"/);
  assert.match(credit[1], /target="_blank"/, "the shop should stay open behind the portfolio");
  assert.match(credit[1], /rel="noopener"/);
});
