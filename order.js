/*
  Bagsy order email.
  Turns a product and the customer's name and address into a ready-to-send
  email, plus links that open it in Gmail or in the customer's email app.
  Used by index.html, and by tests/order.test.js.
*/
(function (root) {
  var EMAIL = "bagsybyox@gmail.com";
  var MAX_QTY = 20;

  function clean(value) {
    return String(value == null ? "" : value).trim();
  }

  function digits(value) {
    return clean(value).replace(/\D/g, "");
  }

  function normalizePhone(value) {
    var d = digits(value);
    if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    return d;
  }

  function normalizePin(value) {
    return digits(value);
  }

  function addressLines(value) {
    return clean(value)
      .split(/\r?\n/)
      .map(function (line) { return line.trim(); })
      .filter(Boolean);
  }

  function clampQty(value) {
    var n = parseInt(value, 10);
    if (!isFinite(n) || n < 1) return 1;
    return Math.min(n, MAX_QTY);
  }

  var checks = {
    name: function (d) {
      return clean(d.name).length >= 2 ? "" : "Enter your name so we know who the order is for.";
    },
    address: function (d) {
      return addressLines(d.address).length ? "" : "Enter your house number, street, and area.";
    },
    city: function (d) {
      return clean(d.city) ? "" : "Enter your city or town.";
    },
    pin: function (d) {
      return /^[1-9]\d{5}$/.test(normalizePin(d.pin)) ? "" : "Enter your 6-digit PIN code.";
    },
    phone: function (d) {
      if (!clean(d.phone)) return "";
      return /^\d{10}$/.test(normalizePhone(d.phone)) ? "" : "Enter a 10-digit phone number, or leave it blank.";
    }
  };

  /* Returns { field: message } for each listed field that needs fixing. */
  function validate(details, fields) {
    var errors = {};
    (fields || Object.keys(checks)).forEach(function (field) {
      var message = checks[field] ? checks[field](details || {}) : "";
      if (message) errors[field] = message;
    });
    return errors;
  }

  function rupees(amount) {
    return "\u20B9" + Math.round(amount).toLocaleString("en-IN");
  }

  function productLabel(product) {
    var type = clean(product.type).toLowerCase();
    return clean(product.name) + (type ? " " + type : "");
  }

  function buildOrderEmail(input) {
    var product = input.product || {};
    var qty = clampQty(input.qty);
    var d = input.details || {};
    var name = clean(d.name);
    var phone = normalizePhone(d.phone);
    var label = productLabel(product);
    var size = clean(product.size);

    var priced = typeof product.price === "number" && isFinite(product.price);

    var lines = [
      "Hi Bagsy,",
      "",
      "I'd like to order:",
      label + (size ? " (" + size + ")" : "") + " x " + qty
    ];
    if (priced) lines.push("Price: " + rupees(product.price) + " each, " + rupees(product.price * qty) + " in total");
    lines.push("", "Name: " + name);
    if (phone) lines.push("Phone: " + phone);
    lines.push("Delivery address:");
    lines = lines.concat(addressLines(d.address));
    lines.push(clean(d.city) + " " + normalizePin(d.pin));
    lines.push(
      "",
      priced ? "Please confirm my order and the delivery details." : "Please confirm the price and delivery.",
      "",
      "Thanks,",
      name
    );

    return {
      to: EMAIL,
      subject: "Order: " + label + " x " + qty + " for " + name,
      body: lines.join("\n")
    };
  }

  function gmailUrl(email) {
    return "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" + encodeURIComponent(email.to) +
      "&su=" + encodeURIComponent(email.subject) +
      "&body=" + encodeURIComponent(email.body);
  }

  function mailtoUrl(email) {
    return "mailto:" + email.to +
      "?subject=" + encodeURIComponent(email.subject) +
      "&body=" + encodeURIComponent(email.body);
  }

  var api = {
    EMAIL: EMAIL,
    MAX_QTY: MAX_QTY,
    clampQty: clampQty,
    validate: validate,
    buildOrderEmail: buildOrderEmail,
    gmailUrl: gmailUrl,
    mailtoUrl: mailtoUrl
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BagsyOrder = api;
})(this);
