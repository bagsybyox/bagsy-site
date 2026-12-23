/*
  Drawings that stand in for product photos.
  Each piece is drawn on a 100 x 100 square and matched by its product id.
  A product with an image in products.js uses the photo instead, and a new
  product without a drawing here gets a plain pin in its own colour.
*/
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.BagsyArt = factory();
})(typeof self !== "undefined" ? self : this, function () {
  var INK = "#3E3128", CREAM = "#FFF6EA", METAL = "#B98A57";
  var TOMATO = "#E8743B", MARIGOLD = "#F2B03F", LEAF = "#5E8C61", DENIM = "#4F7CA3", CORAL = "#EE9A8A", NIGHT = "#34486B";

  /* A round button badge: colour, printed design, rim, and a line of shine. */
  function badge(face, design) {
    return '<circle cx="50" cy="50" r="47" fill="' + face + '"/>' + (design || "") +
      '<circle cx="50" cy="50" r="45" fill="none" stroke="#3E3128" stroke-opacity=".22" stroke-width="4"/>' +
      '<path d="M15 40A37 37 0 0 1 37 15" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4.5" stroke-linecap="round"/>';
  }
  /* A hanging charm: split ring on top, then the shape. */
  function charm(shape) {
    return '<circle cx="50" cy="10" r="7.5" fill="none" stroke="' + METAL + '" stroke-width="3"/>' + shape;
  }

  var DRAWINGS = {
    "match-day": [badge(LEAF,
      '<path d="M24 79h52" stroke="#FFF6EA" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>' +
      '<g fill="' + CREAM + '"><rect x="33" y="41" width="6.5" height="38" rx="2.5"/><rect x="45" y="41" width="6.5" height="38" rx="2.5"/><rect x="57" y="41" width="6.5" height="38" rx="2.5"/>' +
      '<rect x="30" y="29" width="13" height="4.5" rx="2" transform="rotate(-24 36 31)"/><rect x="47" y="24" width="13" height="4.5" rx="2" transform="rotate(20 53 26)"/></g>' +
      '<circle cx="74" cy="40" r="9.5" fill="' + TOMATO + '"/><path d="M69 32c5 4 7 10 5.5 17" fill="none" stroke="#FFF6EA" stroke-width="2" stroke-dasharray="2.5 2"/>')],

    "spoiler-alert": [badge(TOMATO,
      '<path d="M31 26h38a10 10 0 0 1 10 10v17a10 10 0 0 1-10 10H51L38 77V63h-7a10 10 0 0 1-10-10V36a10 10 0 0 1 10-10Z" fill="' + CREAM + '"/>' +
      '<path d="M32 38.500h36M32 50.500h21" stroke="' + INK + '" stroke-width="7"/>')],

    "final-boss": [badge(DENIM,
      '<path d="M33 35h34c10 0 15 9 16.5 20C85 65 82 71 76 71c-7 0-9-7-14-10H38c-5 3-7 10-14 10-6 0-9-6-7.5-16C18 44 23 35 33 35Z" fill="' + CREAM + '"/>' +
      '<path d="M35 42v13M28.5 48.500h13" stroke="' + INK + '" stroke-width="5"/>' +
      '<circle cx="62" cy="52" r="4" fill="' + TOMATO + '"/><circle cx="70" cy="45" r="4" fill="' + MARIGOLD + '"/>')],

    "sun-and-moon": [
      badge("#FBE3B0",
        '<g stroke="' + TOMATO + '" stroke-width="5" stroke-linecap="round"><path d="M50 20v7M50 73v7M20 50h7M73 50h7M28.8 28.800l5 5M66.2 66.200l5 5M71.2 28.800l-5 5M33.8 66.200l-5 5"/></g>' +
        '<circle cx="50" cy="50" r="15.5" fill="' + MARIGOLD + '"/>'),
      badge(NIGHT,
        '<path d="M58 25a27 27 0 1 0 17 39A23 23 0 0 1 58 25Z" fill="#FBE3B0"/>' +
        '<path d="M69 30l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2Z" fill="#FFF6EA"/><path d="M60 47l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.200Z" fill="#FFF6EA" fill-opacity=".8"/>')
    ],

    "mini-can": [charm(
      '<path d="M50 17v6" stroke="' + METAL + '" stroke-width="3"/>' +
      '<rect x="33" y="23" width="34" height="70" rx="5" fill="#D9D3CB"/>' +
      '<rect x="29" y="29" width="42" height="58" rx="7" fill="' + MARIGOLD + '"/>' +
      '<path d="M29 72c10-7 17 5 27 0 6-3 10-4 15-2v10a7 7 0 0 1-7 7H36a7 7 0 0 1-7-7Z" fill="' + TOMATO + '"/>' +
      '<circle cx="50" cy="51" r="13" fill="' + CREAM + '"/><circle cx="50" cy="51" r="10" fill="' + LEAF + '"/>' +
      '<path d="M50 41v20M41.3 46l17.4 10M41.3 56l17.4-10" stroke="' + CREAM + '" stroke-width="1.8"/>' +
      '<path d="M35 36v24" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>')],

    "sanitizer-holder": [charm(
      '<path d="M32 62C24 40 36 18 50 18s26 22 18 44" fill="none" stroke="' + LEAF + '" stroke-width="5"/>' +
      '<rect x="42" y="25" width="16" height="11" rx="2.5" fill="' + INK + '"/>' +
      '<rect x="33" y="35" width="34" height="54" rx="9" fill="#CDE4EA"/>' +
      '<circle cx="43" cy="46" r="2.2" fill="#fff"/><circle cx="55" cy="49" r="1.7" fill="#fff"/><circle cx="49" cy="42" r="1.5" fill="#fff"/>' +
      '<path d="M29 55h42v26a12 12 0 0 1-12 12H41a12 12 0 0 1-12-12Z" fill="' + LEAF + '"/>' +
      '<path d="M50 62c5 6 7.5 9.5 7.5 13a7.5 7.5 0 0 1-15 0c0-3.5 2.5-7 7.5-13Z" fill="' + CREAM + '"/>')],

    "encore": [charm(
      '<path d="M50 17v5" stroke="' + METAL + '" stroke-width="3"/>' +
      '<path d="M41 58h18l-3.5 32a5.5 5.5 0 0 1-11 0Z" fill="#4F7CA3"/>' +
      '<circle cx="50" cy="39" r="18" fill="#CFC4B8"/>' +
      '<path d="M36 28l28 23M32.5 36l23 20M44 22.500l23 19M64 28L36 51M67.5 36l-23 20M56 22.500l-23 19" stroke="#8D7F72" stroke-width="1.6"/>' +
      '<rect x="37" y="52" width="26" height="8" rx="4" fill="' + CORAL + '"/><rect x="47.5" y="67" width="5" height="9" rx="2.5" fill="' + MARIGOLD + '"/>')],

    "chai-and-biscuit": [
      badge("#A9C6A4",
        '<path d="M43 30c-4-4 3-6 0-11M55 30c-4-4 3-6 0-11" fill="none" stroke="#FFF6EA" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M32 36h36l-5 40a4 4 0 0 1-4 3.500H41a4 4 0 0 1-4-3.500Z" fill="' + CREAM + '"/>' +
        '<path d="M35 44h30l-3.6 30a3 3 0 0 1-3 2.500H41.600a3 3 0 0 1-3-2.500Z" fill="#B8693A"/>' +
        '<path d="M43.5 46l1.8 29M50 46v29M56.5 46l-1.8 29" stroke="#FFF6EA" stroke-opacity=".45" stroke-width="2"/>'),
      badge(CORAL,
        '<circle cx="50" cy="50" r="26" fill="#EBBE7C"/><circle cx="50" cy="50" r="26" fill="none" stroke="#EBBE7C" stroke-width="7" stroke-dasharray=".1 9.050" stroke-linecap="round"/>' +
        '<g fill="#9A6235"><circle cx="50" cy="50" r="2.6"/><circle cx="50" cy="37" r="2.6"/><circle cx="50" cy="63" r="2.6"/><circle cx="38.7" cy="43.5" r="2.6"/><circle cx="61.3" cy="43.5" r="2.6"/><circle cx="38.7" cy="56.5" r="2.6"/><circle cx="61.3" cy="56.5" r="2.6"/></g>')
    ],

    "lock-and-key": [
      charm(
        '<path d="M35 52V37a15 15 0 0 1 30 0v15" fill="none" stroke="' + METAL + '" stroke-width="7"/>' +
        '<rect x="24" y="48" width="52" height="44" rx="11" fill="' + CORAL + '"/><path d="M31 56v14" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="50" cy="66" r="5.5" fill="' + INK + '"/><path d="M50 68v11" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>'),
      charm(
        '<path d="M50 50v41M52 88h13M52 76h10" stroke="' + DENIM + '" stroke-width="8"/>' +
        '<circle cx="50" cy="36" r="14" fill="none" stroke="' + DENIM + '" stroke-width="9"/>' +
        '<path d="M39 30a13 13 0 0 1 8-7" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" stroke-linecap="round"/>')
    ],

    "lip-balm-holder": [charm(
      '<path d="M36 66C28 42 38 18 50 18s22 24 14 48" fill="none" stroke="#7A5138" stroke-width="5"/>' +
      '<rect x="38" y="25" width="24" height="60" rx="5" fill="' + CREAM + '"/><rect x="38" y="25" width="24" height="27" rx="5" fill="' + CORAL + '"/>' +
      '<path d="M43 30v16" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="32" y="57" width="36" height="36" rx="9" fill="#7A5138"/>' +
      '<rect x="36.5" y="61.5" width="27" height="27" rx="5.5" fill="none" stroke="#E3C29B" stroke-width="1.6" stroke-dasharray="3 2.4"/>')],

    "key-clip": [charm(
      '<path d="M40 25h17a17 17 0 0 1 17 17c0 10-5 15-7 24l-2.5 13a12 12 0 0 1-12 10H43a14 14 0 0 1-14-14V36a11 11 0 0 1 11-11Z" fill="none" stroke="' + DENIM + '" stroke-width="9"/>' +
      '<path d="M29 41v27" stroke="#D9D3CB" stroke-width="7"/><path d="M29 41h.1M29 68h.1" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M44 25h12" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>')]
  };

  /* The drawing for a product: one piece, or two for a pair. */
  function pieces(product) {
    if (DRAWINGS.hasOwnProperty(product.id)) return DRAWINGS[product.id];
    var first = badge(product.face || "#D8CBBB");
    return product.shape === "pair" ? [first, badge(product.face2 || product.face || "#D8CBBB")] : [first];
  }

  /* The brown canvas tote. Pass a viewBox to crop in on part of it. */
  var bags = 0;
  function bag(viewBox) {
    var weave = "bagsy-weave-" + (++bags);
    return '<svg class="bag" viewBox="' + (viewBox || "0 0 700 640") + '" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' +
      '<defs><pattern id="' + weave + '" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1.5h6M1.5 0v6" stroke="#fff" stroke-opacity=".045" stroke-width="1.4"/></pattern></defs>' +
      '<path d="M222 300V130C222 58 276 23 350 23s128 35 128 107v170" fill="none" stroke="#3A2C23" stroke-width="34"/>' +
      '<path d="M84 206h532a16 16 0 0 1 16 14l44 440H24L68 220a16 16 0 0 1 16-14Z" fill="#4A3A2F"/>' +
      '<path d="M84 206h532a16 16 0 0 1 16 14l44 440H24L68 220a16 16 0 0 1 16-14Z" fill="url(#' + weave + ')"/>' +
      '<path d="M70 240h560" stroke="#C9A27E" stroke-opacity=".75" stroke-width="2.4" stroke-dasharray="9 7"/>' +
      '<g fill="#5E4A3B"><path d="M205 206h34v116h-34zM461 206h34v116h-34z"/></g>' +
      '<g fill="none" stroke="#C9A27E" stroke-opacity=".75" stroke-width="2" stroke-dasharray="7 6"><path d="M211 316V130C211 51 270 12 350 12s139 39 139 118v186h-22V130c0-65-49-96-117-96s-117 31-117 96v186Z"/></g>' +
      '<path d="M176 410h348v260H176z" fill="#564436"/><path d="M176 410h348v260H176z" fill="url(#' + weave + ')"/>' +
      '<path d="M186 660V424h328v236" fill="none" stroke="#C9A27E" stroke-opacity=".75" stroke-width="2.4" stroke-dasharray="9 7"/>' +
      '<rect x="293" y="268" width="114" height="56" rx="4" fill="#EFE6DA"/><path d="M300 275v42M400 275v42" stroke="#B98A57" stroke-width="2" stroke-dasharray="4 4"/>' +
      '<text x="350" y="306" text-anchor="middle" font-family="Shrikhand, Georgia, serif" font-size="29" fill="#4A3A2F">Bagsy</text>' +
      "</svg>";
  }

  return { pieces: pieces, bag: bag };
});
