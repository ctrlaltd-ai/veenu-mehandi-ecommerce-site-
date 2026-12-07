/* Loads the live catalogue (data/catalog.json) that the admin panel publishes.
   Runs before app.js. If the file cannot be read, the built-in products.js / config.js are used. */
(function () {
  try {
    var x = new XMLHttpRequest();
    x.open("GET", "data/catalog.json?t=" + Math.floor(Date.now() / 60000), false);   // same-origin, small file
    x.send(null);
    if (x.status !== 200) return;
    var d = JSON.parse(x.responseText);
    if (d.store) {
      // the order endpoint can only be changed in config.js, never from the admin panel
      Object.keys(d.store).forEach(function (k) { if (k !== "orderEndpoint" && k !== "orderEmailEndpoint") window.STORE[k] = d.store[k]; });
    }
    if (d.categories && d.categories.length) window.CATEGORIES = d.categories;
    if (d.products && d.products.length) {
      window.ALL_PRODUCTS = d.products;
      window.PRODUCTS = d.products.filter(function (p) { return !p.hidden && p.variants && p.variants.length; });
    }
    window.TEXTS = d.texts || {};
    var t = d.theme || {}; window.THEME = t; var r = document.documentElement.style;
    if (/^#[0-9a-f]{6}$/i.test(t.rose || "")) { r.setProperty("--rose", t.rose); r.setProperty("--rose-d", t.rose); }
    if (/^#[0-9a-f]{6}$/i.test(t.olive || "")) { r.setProperty("--olive", t.olive); r.setProperty("--olive-d", t.olive); }
    if (/^#[0-9a-f]{6}$/i.test(t.cream || "")) { r.setProperty("--brand-cream", t.cream); }
  } catch (e) { /* keep built-in data */ }
})();
