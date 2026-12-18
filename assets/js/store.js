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

  function slug(v) {
    return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "default";
  }

  function colorsOf(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(function (c) {
      return c && typeof c.name === "string" && c.name.trim();
    }).map(function (c) {
      var hex = String(c.hex || "").trim();
      if (!/^#[0-9a-f]{3,8}$/i.test(hex)) hex = "#8892a4";
      return {
        id: slug(c.id || c.name),
        name: c.name.trim(),
        name_ar: c.name_ar || "",
        hex: hex,
        image: typeof c.image === "string" ? c.image : ""
      };
    });
  }

  function catalog(refresh) {
    if (cache && refresh !== true) return Promise.resolve(cache);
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
          colors: colorsOf(p.colors),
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
          return {
            id: line.id,
            color: typeof line.color === "string" ? line.color : "",
            qty: Math.min(MAX_QTY, Math.max(1, Math.floor(Number(line.qty))))
          };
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

  function findLine(id, color) {
    color = color || "";
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id && (cart[i].color || "") === color) return cart[i];
    }
    return null;
  }

  function add(id, qty, color) {
    qty = Math.max(1, Math.floor(Number(qty) || 1));
    color = color || "";
    var line = findLine(id, color);
    if (line) {
      if (line.qty >= MAX_QTY) return "max";
      line.qty = Math.min(MAX_QTY, line.qty + qty);
    } else {
      if (cart.length >= 40) return "max";
      cart.push({ id: id, color: color, qty: Math.min(MAX_QTY, qty) });
    }
    persist();
    return "ok";
  }

  function setQty(id, qty, color) {
    var line = findLine(id, color);
    if (!line) return;
    qty = Math.floor(Number(qty) || 0);
    if (qty <= 0) {
      remove(id, color);
      return;
    }
    line.qty = Math.min(MAX_QTY, qty);
    persist();
  }

  function remove(id, color) {
    color = color || "";
    cart = cart.filter(function (line) {
      return !(line.id === id && (line.color || "") === color);
    });
    persist();
  }

  function clear() {
    cart = [];
    persist();
  }

  /* Resolve saved ids against the live catalog. Anything that no longer
     exists is dropped, and the price always comes from the catalog — never
     from localStorage or the DOM. */
  function resolve(products, includeUnavailable) {
    return cart.map(function (line) {
      var p = null;
      for (var i = 0; i < products.length; i++) if (products[i].id === line.id) { p = products[i]; break; }
      if (!p || (!includeUnavailable && p.availability === "sold_out")) return null;
      var color = "";
      if (p.colors && p.colors.length) {
        var chosen = null;
        for (var j = 0; j < p.colors.length; j++) {
          if (p.colors[j].id === line.color) { chosen = p.colors[j]; break; }
        }
        color = (chosen || p.colors[0]).id;
      }
      return { product: p, color: color, qty: line.qty, total: p.price * line.qty };
    }).filter(Boolean);
  }

  function subtotal(lines) {
    return lines.reduce(function (sum, line) { return sum + line.total; }, 0);
  }

  /* ---------- WhatsApp ---------- */

  function orderText(lines, details, lang) {
    lines = lines.filter(function (line) { return line.product.availability !== "sold_out"; });
    if (!lines.length) return "";
    var isAr = lang === "ar";
    var rows = lines.map(function (line) {
      var name = isAr && line.product.name_ar ? line.product.name_ar : line.product.name;
      var chosen = null;
      if (line.color && line.product.colors) {
        for (var i = 0; i < line.product.colors.length; i++) {
          if (line.product.colors[i].id === line.color) { chosen = line.product.colors[i]; break; }
        }
      }
      var cname = chosen ? (isAr && chosen.name_ar ? chosen.name_ar : chosen.name) : "";
      var preorder = line.product.availability === "preorder" ? (isAr ? " (طلب مسبق)" : " (Preorder)") : "";
      return line.qty + "× " + name + (cname ? " · " + cname : "") + preorder + " — " + UT.money(line.total);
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
