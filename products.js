/*
  Bagsy products.
  Edit this list to add, remove, or change what shows on the site.

  id          short name used in the link, for example bagsy.site/#/fern
  name        product name shown on the site
  type        what it is, shown under the name and in the order email
  collection  used for the filter buttons above the grid
  size, finish, back   shown on the product page
  price       number in rupees (for example 149), or null to show "Price soon"
  image       path to a photo (for example "images/fern.jpg"), or "" for an empty pin
  face        colour of the empty pin until there is a photo
  blurb       one or two lines about the product
*/
/*
  Collections, in the order they appear on the page and in the menu.
  Every product's "collection" should match one of these names.
*/
window.BAGSY_COLLECTIONS = [
  { name: "Cozy", blurb: "Small comforts for everyday bags." },
  { name: "Nature", blurb: "Leaves, rain, and a little sunshine." },
  { name: "Words", blurb: "Let your bag say it for you." }
];

window.BAGSY_PRODUCTS = [
  {
    id: "chai-break",
    name: "Chai break",
    type: "Badge pin",
    collection: "Cozy",
    size: "44 mm",
    finish: "Glossy",
    back: "Safety pin",
    price: null,
    image: "",
    face: "#C9A27E",
    blurb: "For the friend who plans their whole day around the 4 pm cup."
  },
  {
    id: "little-moon",
    name: "Little moon",
    type: "Badge pin",
    collection: "Cozy",
    size: "44 mm",
    finish: "Glossy",
    back: "Safety pin",
    price: null,
    image: "",
    face: "#D8CBBB",
    blurb: "A quiet crescent for night owls and late library hours."
  },
  {
    id: "mixtape",
    name: "Mixtape",
    type: "Badge pin",
    collection: "Cozy",
    size: "58 mm",
    finish: "Matte",
    back: "Safety pin",
    price: null,
    image: "",
    face: "#B88B67",
    blurb: "A small nod to the songs you keep on repeat."
  },
  {
    id: "fern",
    name: "Fern",
    type: "Badge pin",
    collection: "Nature",
    size: "44 mm",
    finish: "Glossy",
    back: "Safety pin",
    price: null,
    image: "",
    face: "#A9AE93",
    blurb: "Leafy and calm, for bags that go on weekend walks."
  },
  {
    id: "monsoon",
    name: "Monsoon",
    type: "Badge pin",
    collection: "Nature",
    size: "58 mm",
    finish: "Glossy",
    back: "Safety pin",
    price: null,
    image: "",
    face: "#8E9A8B",
    blurb: "Grey skies, green streets, and a bag that has seen every rain."
  },
  {
    id: "sunny-side",
    name: "Sunny side",
    type: "Badge pin",
    collection: "Nature",
    size: "44 mm",
    finish: "Glossy",
    back: "Safety pin",
    price: null,
    image: "",
    face: "#E3C48F",
    blurb: "A bit of morning light for heavy-bag days."
  },
  {
    id: "hello-there",
    name: "Hello there",
    type: "Badge pin",
    collection: "Words",
    size: "44 mm",
    finish: "Matte",
    back: "Safety pin",
    price: null,
    image: "",
    face: "#EFE6DA",
    blurb: "A friendly hello for whoever sits next to you in class."
  },
  {
    id: "not-today",
    name: "Not today",
    type: "Badge pin",
    collection: "Words",
    size: "58 mm",
    finish: "Matte",
    back: "Safety pin",
    price: null,
    image: "",
    face: "#C49A8A",
    blurb: "For the days your bag can say what you are thinking."
  }
];
