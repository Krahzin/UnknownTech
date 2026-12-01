/* UnknownTech — catalog loading, cart state, WhatsApp checkout */
(function () {
  "use strict";

  var UT = window.UT = window.UT || {};
  var cache = null;
  var MAX_QTY = 10;
  var KEY = "ut.cart.v1";

  /* ---------- data ---------- */

  function getJSON(path) {
    return fetch(path, { cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status + " · " + path);
      return res.json();
    });
  }

  function validProduct(p) {
    return p && typeof p.id === "string" && p.id &&
           typeof p.name === "string" && p.name &&
           isFinite(Number(p.price));
  }

  function listOf(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    return [];
  }

  function catalog() {
    if (cache) return Promise.resolve(cache);
    return Promise.all([
      getJSON("data/products.json"),
      getJSON("data/categories.json"),
      getJSON("data/site.json")
    ]).then(function (res) {
      var products = listOf(res[0]).filter(validProduct).map(function (p) {
        return {
          id: p.id,
          name: p.name,
          name_ar: p.name_ar || "",
          brand: p.brand || "",
          category: p.category || "other",
          price: Number(p.price),
          old_price: p.old_price ? Number(p.old_price) : null,
          availability: p.availability || "in_stock",
          badge: p.badge || "",
          badge_ar: p.badge_ar || "",
          featured: !!p.featured,
          images: Array.isArray(p.images) ? p.images.filter(Boolean) : [],
          short: p.short || "",
          short_ar: p.short_ar || "",
          specs: Array.isArray(p.specs) ? p.specs : []
        };
      });

      var categories = listOf(res[1]).slice().sort(function (a, b) {
        return (a.order || 99) - (b.order || 99);
      });

      var catMap = {};
      categories.forEach(function (c) { catMap[c.id] = c; });

      cache = {
        products: products,
        categories: categories,
        catMap: catMap,
        site: res[2] || {},
        byId: products.reduce(function (acc, p) { acc[p.id] = p; return acc; }, {})
      };
      return cache;
    });
  }

  /* ---------- cart state ---------- */

  function readCart() {
    try {
      var raw = localStorage.getItem(KEY);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) return [];
      return arr
        .filter(function (line) {
          return line && typeof line.id === "string" && isFinite(Number(line.qty)) && Number(line.qty) > 0;
        })
        .map(function (line) {
          return { id: line.id, qty: Math.min(MAX_QTY, Math.max(1, Math.floor(Number(line.qty)))) };
        });
    } catch (e) {
      return [];
    }
  }

  var cart = readCart();

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
    document.dispatchEvent(new CustomEvent("ut:cart"));
  }

  function count() {
    return cart.reduce(function (n, line) { return n + line.qty; }, 0);
  }

  function findLine(id) {
    for (var i = 0; i < cart.length; i++) if (cart[i].id === id) return cart[i];
    return null;
  }

  function add(id, qty) {
    qty = Math.max(1, Math.floor(Number(qty) || 1));
    var line = findLine(id);
    if (line) {
      if (line.qty >= MAX_QTY) return "max";
      line.qty = Math.min(MAX_QTY, line.qty + qty);
    } else {
      if (cart.length >= 40) return "max";
      cart.push({ id: id, qty: Math.min(MAX_QTY, qty) });
    }
    persist();
    return "ok";
  }

  function setQty(id, qty) {
    var line = findLine(id);
    if (!line) return;
    qty = Math.floor(Number(qty) || 0);
    if (qty <= 0) {
      remove(id);
      return;
    }
    line.qty = Math.min(MAX_QTY, qty);
    persist();
  }

  function remove(id) {
    cart = cart.filter(function (line) { return line.id !== id; });
    persist();
  }

  function clear() {
    cart = [];
    persist();
  }

  /* Resolve saved ids against the live catalog. Anything that no longer
     exists is dropped, and the price always comes from the catalog — never
     from localStorage or the DOM. */
  function resolve(products) {
    return cart.map(function (line) {
      var p = null;
      for (var i = 0; i < products.length; i++) if (products[i].id === line.id) { p = products[i]; break; }
      if (!p) return null;
      return { product: p, qty: line.qty, total: p.price * line.qty };
    }).filter(Boolean);
  }

  function subtotal(lines) {
    return lines.reduce(function (sum, line) { return sum + line.total; }, 0);
  }

  /* ---------- WhatsApp ---------- */

  function orderText(lines, details, lang) {
    var isAr = lang === "ar";
    var rows = lines.map(function (line) {
      var name = isAr && line.product.name_ar ? line.product.name_ar : line.product.name;
      return line.qty + "× " + name + " — " + UT.money(line.total);
    });

    var out = [];
    out.push(isAr ? "*طلب جديد* — UnknownTech" : "*New order* — UnknownTech");
    out.push("");
    out = out.concat(rows);
    out.push("");
    out.push((isAr ? "*المجموع: " : "*Total: ") + UT.money(subtotal(lines)) + "*");

    var name = (details.name || "").trim();
    var city = (details.city || "").trim();
    var note = (details.note || "").trim();
    if (name || city || note) out.push("");
    if (name) out.push((isAr ? "الاسم: " : "Name: ") + name);
    if (city) out.push((isAr ? "المنطقة: " : "City: ") + city);
    if (note) out.push((isAr ? "ملاحظة: " : "Note: ") + note);

    return out.join("\n");
  }

  function waLink(number, text) {
    var digits = String(number || "").replace(/[^\d]/g, "");
    var msg = String(text || "").trim();
    return "https://wa.me/" + digits + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }

  window.addEventListener("storage", function (e) {
    if (e.key !== KEY) return;
    cart = readCart();
    document.dispatchEvent(new CustomEvent("ut:cart"));
  });

  UT.catalog = catalog;
  UT.cart = {
    MAX_QTY: MAX_QTY,
    lines: function () { return cart.slice(); },
    count: count,
    add: add,
    setQty: setQty,
    remove: remove,
    clear: clear,
    resolve: resolve,
    subtotal: subtotal,
    orderText: orderText,
    waLink: waLink
  };

  document.dispatchEvent(new CustomEvent("ut:cart"));
})();
