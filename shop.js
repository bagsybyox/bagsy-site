/*
  Bagsy shop logic: what each link opens, which pieces a line shows,
  and what to suggest next. No page code here, so it can be tested on its own.
*/
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.BagsyShop = factory();
})(typeof self !== "undefined" ? self : this, function () {
  function slug(text) {
    return String(text).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function decode(text) {
    try { return decodeURIComponent(text); } catch (e) { return ""; }
  }

  function home(target, filter) {
    return { view: "home", filter: filter || null, target: target || null };
  }

  var SECTIONS = { "shop": "shop", "how-to-order": "how", "promise": "promise" };

  /* Links:
     #/                home
     #/shop            home, at the shop
     #/shop/<line>     home, at the shop, showing one line
     #/promise         home, at our promise
     #/how-to-order    home, at the steps
     #/<product id>    product page */
  function parseRoute(hash, products, lines) {
    var path = decode(String(hash || "").replace(/^#\/?/, ""));
    if (SECTIONS.hasOwnProperty(path)) return home(SECTIONS[path]);
    if (path.indexOf("shop/") === 0) {
      var wanted = path.slice(5);
      var known = lines.some(function (name) { return slug(name) === wanted; });
      return home("shop", known ? wanted : null);
    }
    var product = products.filter(function (p) { return p.id === path; })[0];
    return product ? { view: "product", product: product } : home();
  }

  function filterProducts(products, filter) {
    if (!filter) return products.slice();
    return products.filter(function (p) { return slug(p.collection || "") === filter; });
  }

  function related(product, products, count) {
    var others = products.filter(function (p) { return p.id !== product.id; });
    var same = others.filter(function (p) { return p.collection === product.collection; });
    var rest = others.filter(function (p) { return p.collection !== product.collection; });
    return same.concat(rest).slice(0, count);
  }

  return { slug: slug, parseRoute: parseRoute, filterProducts: filterProducts, related: related };
});
