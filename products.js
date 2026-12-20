/*
  Bagsy products.
  Edit this list to add, remove, or change what shows on the site.
  Prices follow the term project deck: single pin 79, Undercover 129,
  Nods charm 149, Halves pair 199. Nothing goes above 199.

  Every piece must pass our five checks before it is listed:
  1 no logo, no character face, no brand name
  2 clasp survives 50 open-and-close cycles
  3 colour stays on when rubbed
  4 fits Nods, Halves, or Undercover
  5 costs us 40 rupees or less, so the price holds

  id          short name used in the link, for example bagsy.site/#/match-day
  name        product name shown on the site
  type        what it is, shown under the name and in the order email
  collection  Nods, Halves, or Undercover (see BAGSY_COLLECTIONS below)
  shape       "pin" (round), "charm" (rounded tag), or "pair" (two pieces)
  comesAs     what arrives, shown on the product page
  price       number in rupees, or null to show "Price soon"
  image       path to a photo (for example "images/match-day.jpg"), or "" for a placeholder
  face, face2 placeholder colours until there is a photo (face2 is the second piece of a pair)
  blurb       the reason to wear it, in a line or two
*/

/* The three lines, in the order they appear on the page and in the menu. */
window.BAGSY_COLLECTIONS = [
  { name: "Nods", quote: "It's just a fandom thing.", blurb: "Pins and charms for the things you love, with no logos and no character faces." },
  { name: "Halves", quote: "Someone gave it to me.", blurb: "Pairs on a card that snaps in two. Keep one, give one." },
  { name: "Undercover", quote: "It's actually useful.", blurb: "Charms that do a job, so your bag looks good and works harder." }
];

window.BAGSY_PRODUCTS = [
  {
    id: "match-day",
    name: "Match day",
    type: "Badge pin",
    collection: "Nods",
    shape: "pin",
    comesAs: "One badge pin on a Bagsy card",
    price: 79,
    image: "",
    face: "#E3C48F",
    blurb: "For every last-over finish. No team logo, just the feeling."
  },
  {
    id: "spoiler-alert",
    name: "Spoiler alert",
    type: "Badge pin",
    collection: "Nods",
    shape: "pin",
    comesAs: "One badge pin on a Bagsy card",
    price: 79,
    image: "",
    face: "#C49A8A",
    blurb: "For the friend who has already seen the finale."
  },
  {
    id: "final-boss",
    name: "Final boss",
    type: "Badge pin",
    collection: "Nods",
    shape: "pin",
    comesAs: "One badge pin on a Bagsy card",
    price: 79,
    image: "",
    face: "#8E9A8B",
    blurb: "For the gamer who always finishes what they start."
  },
  {
    id: "sun-and-moon",
    name: "Sun and moon",
    type: "Pin pair",
    collection: "Halves",
    shape: "pair",
    comesAs: "Two badge pins on a Halves card that snaps in two",
    price: 199,
    image: "",
    face: "#E3C48F",
    face2: "#D8CBBB",
    blurb: "For the early riser and the night owl who still get along."
  },
  {
    id: "mini-can",
    name: "Mini can",
    type: "Charm",
    collection: "Nods",
    shape: "charm",
    comesAs: "One charm with a tested clasp, on a Bagsy card",
    price: 149,
    image: "",
    face: "#C9A27E",
    blurb: "A tiny fizzy-drink can for the one who never skips the cold drink."
  },
  {
    id: "sanitizer-holder",
    name: "Sanitizer holder",
    type: "Utility charm",
    collection: "Undercover",
    shape: "charm",
    comesAs: "One holder charm with a tested clasp, on a Bagsy card",
    price: 129,
    image: "",
    face: "#A9AE93",
    blurb: "Keeps a mini sanitizer on your bag, where you can actually find it."
  },
  {
    id: "encore",
    name: "Encore",
    type: "Charm",
    collection: "Nods",
    shape: "charm",
    comesAs: "One charm with a tested clasp, on a Bagsy card",
    price: 149,
    image: "",
    face: "#D8CBBB",
    blurb: "A mini mic for the ones who know every lyric at the concert."
  },
  {
    id: "chai-and-biscuit",
    name: "Chai and biscuit",
    type: "Pin pair",
    collection: "Halves",
    shape: "pair",
    comesAs: "Two badge pins on a Halves card that snaps in two",
    price: 199,
    image: "",
    face: "#B88B67",
    face2: "#E3C48F",
    blurb: "One for you, one for the friend you share every break with."
  },
  {
    id: "lock-and-key",
    name: "Lock and key",
    type: "Charm pair",
    collection: "Halves",
    shape: "pair",
    comesAs: "Two charms on a Halves card that snaps in two",
    price: 199,
    image: "",
    face: "#C9A27E",
    face2: "#8E9A8B",
    blurb: "Two charms that only make sense together."
  },
  {
    id: "lip-balm-holder",
    name: "Lip balm holder",
    type: "Utility charm",
    collection: "Undercover",
    shape: "charm",
    comesAs: "One holder charm with a tested clasp, on a Bagsy card",
    price: 129,
    image: "",
    face: "#C49A8A",
    blurb: "Clips your lip balm to your strap so it stops vanishing."
  },
  {
    id: "key-clip",
    name: "Key clip",
    type: "Utility charm",
    collection: "Undercover",
    shape: "charm",
    comesAs: "One mini carabiner on a Bagsy card",
    price: 129,
    image: "",
    face: "#B88B67",
    blurb: "A small carabiner for keys, earphones, or whatever you keep losing."
  }
];
