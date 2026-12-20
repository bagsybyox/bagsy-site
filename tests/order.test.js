// Run with: node --test tests
const test = require("node:test");
const assert = require("node:assert/strict");
const order = require("../order.js");

const fern = { id: "fern", name: "Fern", type: "Badge pin", size: "44 mm" };
const asha = {
  name: "  Asha Rao ",
  phone: "+91 98450 12345",
  address: "12, 3rd Cross\nIndiranagar",
  city: "Bengaluru",
  pin: "560 038"
};

test("the order email goes to the Bagsy inbox with the product, name, and address", () => {
  const email = order.buildOrderEmail({ product: fern, qty: 2, details: asha });
  assert.equal(email.to, "bagsybyox@gmail.com");
  assert.equal(email.subject, "Order: Fern badge pin x 2 for Asha Rao");
  assert.match(email.body, /^Hi Bagsy,/);
  assert.match(email.body, /Fern badge pin \(44 mm\) x 2/);
  assert.match(email.body, /Name: Asha Rao\n/);
  assert.match(email.body, /Phone: 9845012345\n/);
  assert.match(email.body, /Delivery address:\n12, 3rd Cross\nIndiranagar\nBengaluru 560038\n/);
  assert.match(email.body, /Thanks,\nAsha Rao$/);
});

test("a priced item shows the price each and the total", () => {
  const pair = { id: "sun-moon", name: "Sun and moon", type: "Pin pair", price: 199 };
  const email = order.buildOrderEmail({ product: pair, qty: 2, details: asha });
  assert.match(email.body, /Sun and moon pin pair x 2\nPrice: \u20B9199 each, \u20B9398 in total\n/);
  assert.match(email.body, /Please confirm my order and the delivery details\./);
});

test("an item with no price yet asks Bagsy to confirm the price", () => {
  const email = order.buildOrderEmail({ product: fern, qty: 1, details: asha });
  assert.doesNotMatch(email.body, /Price:/);
  assert.match(email.body, /Please confirm the price and delivery\./);
});

test("the phone line is left out when no phone is given", () => {
  const email = order.buildOrderEmail({ product: fern, qty: 1, details: { ...asha, phone: "  " } });
  assert.doesNotMatch(email.body, /Phone:/);
});

test("quantity stays between 1 and 20", () => {
  assert.equal(order.clampQty(0), 1);
  assert.equal(order.clampQty("3"), 3);
  assert.equal(order.clampQty(99), 20);
  assert.equal(order.clampQty("abc"), 1);
});

test("the Gmail link opens a filled-in compose window", () => {
  const email = order.buildOrderEmail({ product: fern, qty: 1, details: asha });
  const url = new URL(order.gmailUrl(email));
  assert.equal(url.origin + url.pathname, "https://mail.google.com/mail/");
  assert.equal(url.searchParams.get("view"), "cm");
  assert.equal(url.searchParams.get("to"), "bagsybyox@gmail.com");
  assert.equal(url.searchParams.get("su"), email.subject);
  assert.equal(url.searchParams.get("body"), email.body);
});

test("the email app link keeps spaces and line breaks intact", () => {
  const email = order.buildOrderEmail({ product: fern, qty: 1, details: asha });
  const link = order.mailtoUrl(email);
  assert.ok(link.startsWith("mailto:bagsybyox@gmail.com?subject="));
  assert.ok(!link.includes("+"), "spaces must be %20, not +, or some email apps show plus signs");
  const query = new URLSearchParams(link.split("?")[1]);
  assert.equal(query.get("subject"), email.subject);
  assert.equal(query.get("body"), email.body);
});

test("name step needs a name", () => {
  assert.ok(order.validate({ name: " " }, ["name"]).name);
  assert.equal(order.validate({ name: "Asha" }, ["name"]).name, undefined);
});

test("address step checks address, city, PIN code, and an optional phone", () => {
  const fields = ["address", "city", "pin", "phone"];
  assert.deepEqual(order.validate(asha, fields), {});
  const errors = order.validate({ address: "", city: "", pin: "56003", phone: "12345" }, fields);
  assert.ok(errors.address);
  assert.ok(errors.city);
  assert.ok(errors.pin);
  assert.ok(errors.phone);
  assert.equal(order.validate({ ...asha, phone: "" }, fields).phone, undefined);
});

test("error messages never use em dashes", () => {
  const errors = order.validate({ name: "", address: "", city: "", pin: "1", phone: "1" }, ["name", "address", "city", "pin", "phone"]);
  for (const message of Object.values(errors)) assert.ok(!message.includes("\u2014"), message);
});
