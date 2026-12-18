/* UnknownTech — rendering, cart drawer, quick view, theme & language */
(function () {
  "use strict";

  var UT = window.UT;
  var t = UT.t;
  var money = UT.money;

  var state = { data: null, cat: "all", q: "", sort: "featured" };
  var shopBound = false;
  var lastFocus = null;
  var quickColor = "";
  var quickProduct = null;
  var checkingOrder = false;
  var orderStatus = "";

  /* ---------- icons ---------- */

  var I = {
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2.5 3h2.2l2.4 11.1a1.6 1.6 0 0 0 1.6 1.3h9a1.6 1.6 0 0 0 1.6-1.3L21 7H6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    shield: '<path d="M12 3l7 3v5.5c0 4.3-2.9 7.7-7 9.5-4.1-1.8-7-5.2-7-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
    truck: '<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    wallet: '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20"/><circle cx="17.5" cy="14.5" r="1.2"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    phone: '<path d="M6.6 3h2.2l1.6 4-2 1.3a12 12 0 0 0 5.3 5.3l1.3-2 4 1.6v2.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.7" fill="currentColor"/>',
    wa: '<path fill="currentColor" stroke="none" d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.4-1.41a9.86 9.86 0 0 0 4.64 1.18h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.03-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.22-8.24 8.22zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.12.17 1.72 2.63 4.17 3.69.58.25 1.04.4 1.39.51.59.19 1.12.16 1.54.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.28z"/>',

    gpu: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="7.5" cy="12" r="2.6"/><circle cx="15" cy="12" r="2.6"/><path d="M2 18v2M20 18v2"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/>',
    motherboard: '<rect x="3" y="3" width="18" height="18" rx="2"/><rect x="6" y="6" width="6" height="6" rx="1"/><path d="M15 6h3v5h-3zM6 15h8v4H6z"/>',
    ram: '<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 17v3M10 17v3M14 17v3M18 17v3M6 11h3M11 11h3M16 11h2"/>',
    storage: '<rect x="2" y="8" width="20" height="9" rx="2"/><circle cx="18" cy="12.5" r="1"/><path d="M5 12.5h9"/>',
    psu: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="8" cy="12" r="3"/><path d="M15 10h4M15 14h4"/>',
    case: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="8" r="2.4"/><path d="M9 15h6M9 18h6"/>',
    cooling: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
    monitor: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M9 21h6M12 17v4"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h12"/>',
    mouse: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="4" height="6" rx="1.5"/><rect x="18" y="14" width="4" height="6" rx="1.5"/>',
    prebuilt: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h8"/><circle cx="12" cy="16" r="2.5"/>'
  };

  function icon(name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (I[name] || I.box) + "</svg>";
  }

  /* ---------- helpers ---------- */

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isAr() { return UT.i18n.lang === "ar"; }
  function pick(en, ar) { return isAr() && ar ? ar : en; }

  function catLabel(cat) {
    if (!cat) return "";
    return pick(cat.label, cat.label_ar);
  }

  function pName(p) { return pick(p.name, p.name_ar); }
  function pShort(p) { return pick(p.short, p.short_ar); }

  function imgOf(p, d) {
    var src = (p.images && p.images[0]) ? p.images[0] : "";
    var cat = d.catMap[p.category];
    if (!src) src = "assets/img/products/" + ((cat && cat.icon) || "gpu") + ".svg";
    /* Catalog paths may be site-absolute ("/assets/…"). Pages serves this
       project from a sub-path, so normalise to a path relative to the page. */
    return String(src).replace(/^\/+/, "");
  }

  function colorOf(p, id) {
    if (!p || !p.colors) return null;
    for (var i = 0; i < p.colors.length; i++) if (p.colors[i].id === id) return p.colors[i];
    return null;
  }

  function colorName(c) { return c ? pick(c.name, c.name_ar) : ""; }

  function colorImg(p, c, d) {
    return (c && c.image) ? String(c.image).replace(/^\/+/, "") : imgOf(p, d);
  }

  function availLabel(a) {
    if (a === "preorder") return t("availability.preorder");
    if (a === "sold_out") return t("availability.sold_out");
    return t("availability.in_stock");
  }

  function availClass(a) {
    if (a === "preorder") return "flag-pre";
    if (a === "sold_out") return "flag-out";
    return "flag-ok";
  }

  function savePct(p) {
    return p.old_price && p.old_price > p.price
      ? Math.round((1 - p.price / p.old_price) * 100)
      : 0;
  }

  function toast(msg) {
    var wrap = document.getElementById("toastWrap");
    if (!wrap) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    el.innerHTML = icon("check") + "<span>" + esc(msg) + "</span>";
    wrap.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }

  /* ---------- product card ---------- */

  function productCard(p, d, eager) {
    var img = imgOf(p, d);
    var out = p.availability === "sold_out";
    var save = savePct(p);
    var badge = pick(p.badge, p.badge_ar);
    var dots = (p.colors || []).length
      ? '<div class="card-swatches" role="group" aria-label="' + esc(t("product.chooseColour")) + '">' +
          p.colors.map(function (c) {
            var title = esc(colorName(c));
            return '<button class="card-swatch" type="button" data-quick-color="' + esc(p.id) + "|" + esc(c.id) + '" ' +
              'style="--swatch:' + esc(c.hex) + '" aria-label="' + title + '" title="' + title + '"></button>';
          }).join("") + "</div>"
      : "";

    var rightFlag = save
      ? '<span class="flag flag-save">−' + save + "%</span>"
      : (badge ? '<span class="flag flag-tag">' + esc(badge) + "</span>" : "");

    var oldPrice = p.old_price && p.old_price > p.price
      ? '<s class="price-old">' + money(p.old_price) + "</s>" : "";

    return (
      '<article class="pcard">' +
        '<button class="pcard-media" type="button" data-quick="' + esc(p.id) + '" ' +
          'aria-label="' + esc(t("product.view") + ": " + pName(p)) + '">' +
          '<img src="' + esc(img) + '" alt="' + esc(pName(p)) + '" width="600" height="450" ' +
            (eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">' +
          '<span class="pcard-badges">' +
            '<span class="flag ' + availClass(p.availability) + '">' + esc(availLabel(p.availability)) + "</span>" +
            rightFlag +
          "</span>" +
        "</button>" +
        '<div class="pcard-body">' +
          '<p class="pcard-brand">' + esc(p.brand) + "</p>" +
          '<h3 class="pcard-name"><button type="button" data-quick="' + esc(p.id) + '">' + esc(pName(p)) + "</button></h3>" +
          '<p class="pcard-meta">' + esc(pShort(p)) + "</p>" +
          dots +
          '<div class="pcard-foot">' +
            '<span class="price"><span class="price-now">' + money(p.price) + "</span>" + oldPrice + "</span>" +
            (out
              ? '<button class="add-btn" type="button" disabled aria-label="' + esc(t("product.soldOut")) + '">' + icon("minus") + "</button>"
              : '<button class="add-btn" type="button" data-add="' + esc(p.id) + '" aria-label="' + esc(t("product.add") + ": " + pName(p)) + '">' + icon("plus") + "</button>") +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function buildCard(p, d) {
    var img = imgOf(p, d);
    var out = p.availability === "sold_out";
    var specs = (p.specs || []).map(function (s) {
      var label = pick(s.label, s.label_ar);
      return "<li><span>" + esc(label) + "</span><b>" + esc(s.value) + "</b></li>";
    }).join("");

    return (
      '<article class="build-card">' +
        '<div class="build-media"><img src="' + esc(img) + '" alt="' + esc(pName(p)) + '" ' +
          'width="640" height="480" loading="lazy" decoding="async"></div>' +
        '<div class="build-body">' +
          '<span class="flag ' + availClass(p.availability) + '" style="align-self:flex-start">' +
            esc(availLabel(p.availability)) + "</span>" +
          "<h3>" + esc(pName(p)) + "</h3>" +
          '<p class="pcard-meta" style="display:block;-webkit-line-clamp:unset">' + esc(pShort(p)) + "</p>" +
          '<ul class="build-specs">' + specs + "</ul>" +
          '<div class="build-foot">' +
            '<span class="price"><span class="price-now">' + money(p.price) + "</span></span>" +
            '<span style="display:flex;gap:8px;flex-wrap:wrap">' +
              '<button class="btn btn-ghost btn-sm" type="button" data-quick="' + esc(p.id) + '">' +
                esc(t("product.specs")) + "</button>" +
              (out
                ? '<button class="btn btn-primary btn-sm" type="button" disabled>' + esc(t("product.soldOut")) + "</button>"
                : '<button class="btn btn-primary btn-sm" type="button" data-add="' + esc(p.id) + '">' + esc(t("product.add")) + "</button>") +
            "</span>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  /* ---------- pages ---------- */

  function renderHome() {
    var d = state.data;
    var heroEl = document.getElementById("heroBuild");
    var flagship = d.byId["pro-build-4070"] || d.products.filter(function (p) { return p.category === "prebuilt"; })[0];

    if (heroEl && flagship) {
      var specs = (flagship.specs || []).slice(0, 3).map(function (s) {
        return "<li><span>" + esc(pick(s.label, s.label_ar)) + "</span><b>" + esc(s.value) + "</b></li>";
      }).join("");

      heroEl.innerHTML =
        '<div class="hero-panel-top">' +
          '<span class="eyebrow">' + esc(t("heroCard.label")) + "</span>" +
          '<span class="flag ' + availClass(flagship.availability) + '">' + esc(availLabel(flagship.availability)) + "</span>" +
        "</div>" +
        '<div class="hero-panel-media"><img src="' + esc(imgOf(flagship, d)) + '" alt="' + esc(pName(flagship)) + '" width="640" height="400" loading="eager" fetchpriority="high" decoding="async"></div>' +
        '<p class="hero-panel-name">' + esc(pName(flagship)) + "</p>" +
        '<ul class="hero-specs">' + specs + "</ul>" +
        '<div class="hero-panel-foot">' +
          '<span class="price"><span class="price-now">' + money(flagship.price) + "</span></span>" +
          '<button class="btn btn-primary btn-sm" type="button" data-add="' + esc(flagship.id) + '">' + esc(t("product.add")) + "</button>" +
        "</div>";
    }

    var catGrid = document.getElementById("catGrid");
    if (catGrid) {
      catGrid.innerHTML = d.categories.filter(function (c) { return c.home; }).map(function (c) {
        var href = c.id === "prebuilt" ? "prebuilts.html" : "shop.html?cat=" + encodeURIComponent(c.id);
        var count = d.products.filter(function (p) { return p.category === c.id; }).length;
        return (
          '<a class="cat-tile" href="' + href + '">' +
            '<span class="cat-ico">' + icon(c.icon) + "</span>" +
            '<span><span class="cat-name">' + esc(catLabel(c)) + "</span>" +
            '<span class="cat-meta">' + count + " " + esc(t("shop.results")) + "</span></span>" +
          "</a>"
        );
      }).join("");
    }

    var featured = document.getElementById("featuredGrid");
    if (featured) {
      var list = d.products.filter(function (p) { return p.featured && p.category !== "prebuilt"; }).slice(0, 4);
      if (!list.length) list = d.products.slice(0, 4);
      featured.innerHTML = list.map(function (p, i) { return productCard(p, d, i < 2); }).join("");
    }

    var teaser = document.getElementById("buildTeaser");
    if (teaser) {
      var others = d.products.filter(function (p) {
        return p.category === "prebuilt" && (!flagship || p.id !== flagship.id);
      });
      var pickTeaser = others[0] || flagship;
      if (pickTeaser) teaser.innerHTML = buildCard(pickTeaser, d);
    }

    document.querySelectorAll("[data-wa], [data-wa-text]").forEach(function (a) {
      var msg = a.getAttribute("data-wa-text") || "";
      a.setAttribute("href", UT.cart.waLink(d.site.whatsapp, msg));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });
    document.querySelectorAll("[data-phone]").forEach(function (el) {
      el.textContent = d.site.phone_display || "";
    });
    document.querySelectorAll("[data-hours]").forEach(function (el) {
      el.textContent = pick(d.site.hours, d.site.hours_ar);
    });
    document.querySelectorAll("[data-location]").forEach(function (el) {
      el.textContent = pick(d.site.location, d.site.location_ar);
    });
  }

  // Models are often written with or without spaces: RTX 5060 Ti / RTX5060TI.
  function searchText(value) {
    return String(value || "").normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ");
  }

  function modelSearchKey(value) {
    return value.replace(/[\s\-\u2010-\u2015]/g, "");
  }

  function paintShop() {
    var d = state.data;
    if (!d) return;
    var grid = document.getElementById("shopGrid");
    var countEl = document.getElementById("resultCount");
    if (!grid) return;

    var q = searchText(state.q);
    var model = modelSearchKey(q);
    var modelQuery = model.length >= 4 && /[a-z]/.test(model) && /[0-9]/.test(model);
    var list = d.products.filter(function (p) {
      if (state.cat !== "all" && p.category !== state.cat) return false;
      if (!q) return true;
      var fields = [p.name, p.name_ar, p.brand, p.short, p.short_ar,
        d.catMap[p.category] ? catLabel(d.catMap[p.category]) : ""].map(searchText);
      return fields.join(" ").indexOf(q) !== -1 ||
        (modelQuery && fields.some(function (field) { return modelSearchKey(field).indexOf(model) !== -1; }));
    });

    if (state.sort === "priceAsc") list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === "priceDesc") list.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === "nameAsc") list.sort(function (a, b) { return pName(a).localeCompare(pName(b)); });
    else list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });

    if (countEl) countEl.textContent = list.length + " " + t("shop.results");

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty" style="grid-column:1/-1">' + icon("search") +
          "<h2>" + esc(t("shop.empty")) + "</h2><p>" + esc(t("shop.emptyBody")) + "</p>" +
          '<p style="margin-top:14px"><button class="btn btn-ghost btn-sm" type="button" id="clearFilters">' +
            esc(t("shop.clear")) + "</button></p>" +
        "</div>";
      return;
    }

    grid.innerHTML = list.map(function (p, i) { return productCard(p, d, i < 4); }).join("");
  }

  function paintChips() {
    var d = state.data;
    var wrap = document.getElementById("catChips");
    if (!d || !wrap) return;
    var items = [{ id: "all", label: t("shop.all"), label_ar: t("shop.all") }].concat(d.categories);
    wrap.innerHTML = items.map(function (c) {
      return '<button class="chip" type="button" data-cat="' + esc(c.id) + '" aria-pressed="' +
        (state.cat === c.id ? "true" : "false") + '">' + esc(c.id === "all" ? c.label : catLabel(c)) + "</button>";
    }).join("");
  }

  function bindShop() {
    if (shopBound) return;
    shopBound = true;

    var qEl = document.getElementById("searchInput");
    var sortEl = document.getElementById("sortSel");
    var chips = document.getElementById("catChips");
    var grid = document.getElementById("shopGrid");

    if (qEl) {
      var timer;
      qEl.addEventListener("input", function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          state.q = qEl.value;
          paintShop();
        }, 110);
      });
    }

    if (sortEl) {
      sortEl.addEventListener("change", function () {
        state.sort = sortEl.value;
        paintShop();
      });
    }

    if (chips) {
      /* On narrow screens the row scrolls sideways; a vertical wheel over it
         should move the row instead of the page. */
      chips.addEventListener("wheel", function (e) {
        if (chips.scrollWidth <= chips.clientWidth) return;
        if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
        var before = chips.scrollLeft;
        chips.scrollLeft += e.deltaY;
        if (chips.scrollLeft !== before) e.preventDefault();
      }, { passive: false });

      chips.addEventListener("click", function (e) {
        var b = e.target.closest("[data-cat]");
        if (!b) return;
        state.cat = b.getAttribute("data-cat");
        paintChips();
        paintShop();
        syncUrl();
      });
    }

    if (grid) {
      grid.addEventListener("click", function (e) {
        if (e.target.closest("#clearFilters")) {
          state.q = "";
          state.cat = "all";
          state.sort = "featured";
          if (qEl) qEl.value = "";
          if (sortEl) sortEl.value = "featured";
          paintChips();
          paintShop();
          syncUrl();
        }
      });
    }
  }

  function syncUrl() {
    if (!history.replaceState) return;
    var params = new URLSearchParams();
    if (state.cat !== "all") params.set("cat", state.cat);
    if (state.q) params.set("q", state.q);
    var qs = params.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  function readUrl() {
    var params = new URLSearchParams(location.search);
    if (params.get("cat")) state.cat = params.get("cat");
    if (params.get("q")) state.q = params.get("q");
  }

  function renderPrebuilts() {
    var d = state.data;
    var wrap = document.getElementById("buildsGrid");
    if (!wrap) return;
    var list = d.products.filter(function (p) { return p.category === "prebuilt"; });
    wrap.innerHTML = list.map(function (p) { return buildCard(p, d); }).join("");
  }

  /* Hero copy is editable in Pages CMS (data/site.json). Empty fields fall
     back to the dictionary text already rendered by data-i18n. */
  function applyHeroCopy() {
    var site = state.data && state.data.site;
    if (!site) return;
    var fields = {
      "hero.title1": "hero_title1",
      "hero.title2": "hero_title2",
      "hero.body": "hero_body"
    };
    Object.keys(fields).forEach(function (key) {
      var el = document.querySelector('[data-i18n="' + key + '"]');
      if (!el) return;
      var name = fields[key];
      var value = pick(site[name], site[name + "_ar"]);
      if (value && String(value).trim()) el.textContent = value;
    });
  }

  function renderPage() {
    if (!state.data) return;
    var page = document.body.getAttribute("data-page");
    if (page === "home") renderHome();
    else if (page === "shop") { paintChips(); paintShop(); }
    else if (page === "prebuilts") renderPrebuilts();
    else if (page === "contact" || page === "notfound") syncWa();
    applyHeroCopy();
  }

  function syncWa() {
    var d = state.data;
    if (!d) return;
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      var msg = a.getAttribute("data-wa-text") || "";
      a.setAttribute("href", UT.cart.waLink(d.site.whatsapp, msg));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });
    document.querySelectorAll("[data-phone]").forEach(function (el) { el.textContent = d.site.phone_display || ""; });
    document.querySelectorAll("[data-hours]").forEach(function (el) { el.textContent = pick(d.site.hours, d.site.hours_ar); });
    document.querySelectorAll("[data-location]").forEach(function (el) { el.textContent = pick(d.site.location, d.site.location_ar); });
    document.querySelectorAll("[data-email]").forEach(function (el) {
      var email = d.site.email || "";
      el.setAttribute("href", "mailto:" + email);
      var label = el.querySelector("[data-email-text]");
      if (label) label.textContent = email;
      else if (!el.children.length) el.textContent = email;
    });
    document.querySelectorAll("[data-instagram]").forEach(function (el) {
      el.setAttribute("href", d.site.instagram || "#");
    });
  }

  /* ---------- cart drawer ---------- */

  function ensureChrome() {
    if (document.getElementById("drawerRoot")) return;

    var root = document.createElement("div");
    root.id = "drawerRoot";
    root.innerHTML =
      '<div class="overlay" id="overlay"></div>' +
      '<aside class="drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartTitle">' +
        '<div class="drawer-head">' +
          '<h2 id="cartTitle">' + esc(t("cart.title")) + '<span class="drawer-count" id="cartCount"></span></h2>' +
          '<button class="icon-btn" type="button" id="cartClose" aria-label="' + esc(t("a11y.close")) + '">' + icon("close") + "</button>" +
        "</div>" +
        '<div class="drawer-body"><p class="cart-line-meta" id="cartStockNotice" role="status"></p><div id="cartBody"></div></div>' +
        '<form class="drawer-foot" id="cartFoot" novalidate>' +
          '<div class="total-row"><span>' + esc(t("cart.subtotal")) + '</span><strong id="cartTotal">$0</strong></div>' +
          '<div class="field-row">' +
            '<div class="field"><label for="cartName">' + esc(t("cart.name")) + "</label>" +
              '<input id="cartName" name="name" autocomplete="name" placeholder="' + esc(t("cart.namePh")) + '"></div>' +
            '<div class="field"><label for="cartCity">' + esc(t("cart.city")) + "</label>" +
              '<input id="cartCity" name="city" autocomplete="address-level2" placeholder="' + esc(t("cart.cityPh")) + '"></div>' +
          "</div>" +
          '<div class="field"><label for="cartNote">' + esc(t("cart.note")) + "</label>" +
            '<textarea id="cartNote" name="note" rows="2" placeholder="' + esc(t("cart.notePh")) + '"></textarea></div>' +
          '<button class="btn btn-wa btn-block btn-sm" type="submit" id="checkoutBtn">' + icon("wa") +
            "<span>" + esc(t("cart.checkout")) + "</span></button>" +
          '<button class="btn btn-ghost btn-block btn-sm" type="button" id="copyBtn">' + esc(t("cart.copy")) + "</button>" +
          '<div class="field" id="cartManualCopy" hidden style="display:none"><label for="cartManualText">' + esc(t("cart.manualCopy")) + '</label><textarea id="cartManualText" rows="4" readonly></textarea></div>' +
          '<p class="drawer-note">' + esc(t("cart.legal")) + "</p>" +
        "</form>" +
      "</aside>" +
      '<div class="toast-wrap" id="toastWrap" aria-live="polite"></div>' +
      '<div id="modalRoot"></div>';

    document.body.appendChild(root);

    document.getElementById("overlay").addEventListener("click", closeCart);
    document.getElementById("cartClose").addEventListener("click", closeCart);
    document.getElementById("cartFoot").addEventListener("submit", function (e) {
      e.preventDefault();
      checkout();
    });
    document.getElementById("copyBtn").addEventListener("click", copyOrder);
    document.getElementById("cartBody").addEventListener("click", onCartClick);
    document.getElementById("drawerRoot").addEventListener("keydown", onDrawerKey);

    restoreDetails();
    ["cartName", "cartCity", "cartNote"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", saveDetails);
    });
  }

  function cartOpen() {
    var drawer = document.getElementById("cartDrawer");
    return !!(drawer && drawer.classList.contains("is-open"));
  }

  function openCart() {
    ensureChrome();
    lastFocus = document.activeElement;
    paintCart();
    document.getElementById("overlay").classList.add("is-open");
    document.getElementById("cartDrawer").classList.add("is-open");
    document.body.style.overflow = "hidden";
    setTimeout(function () {
      var f = document.getElementById("cartClose");
      if (f) f.focus();
    }, 30);
  }

  function closeCart() {
    var drawer = document.getElementById("cartDrawer");
    if (!drawer) return;
    drawer.classList.remove("is-open");
    document.getElementById("overlay").classList.remove("is-open");
    document.body.style.overflow = "";
    if (!document.querySelector(".modal.is-open")) {
      document.body.style.overflow = "";
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onDrawerKey(e) {
    if (e.key === "Escape") {
      if (document.querySelector(".modal.is-open")) closeQuick();
      else closeCart();
      return;
    }
    if (e.key !== "Tab") return;
    var drawer = document.getElementById("cartDrawer");
    if (!drawer || !drawer.classList.contains("is-open")) return;
    var f = Array.prototype.filter.call(
      drawer.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'),
      function (el) { return !el.disabled && el.getClientRects().length; }
    );
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function onCartClick(e) {
    var step = e.target.closest("[data-step]");
    if (step) {
      var id = step.getAttribute("data-step");
      var color = step.getAttribute("data-color") || "";
      var dir = Number(step.getAttribute("data-dir"));
      var line = UT.cart.lines().filter(function (l) {
        return l.id === id && (l.color || "") === color;
      })[0];
      if (line) UT.cart.setQty(id, line.qty + dir, color);
      return;
    }
    var rm = e.target.closest("[data-remove]");
    if (rm) {
      UT.cart.remove(rm.getAttribute("data-remove"), rm.getAttribute("data-color") || "");
      toast(t("cart.removedToast"));
      return;
    }
  }

  function paintCart() {
    var d = state.data;
    var body = document.getElementById("cartBody");
    var foot = document.getElementById("cartFoot");
    var totalEl = document.getElementById("cartTotal");
    var countEl = document.getElementById("cartCount");
    var checkoutBtn = document.getElementById("checkoutBtn");
    if (!body) return;

    var allLines = d ? UT.cart.resolve(d.products, true) : [];
    var lines = d ? UT.cart.resolve(d.products) : [];
    var stockNotice = document.getElementById("cartStockNotice");
    var copyBtn = document.getElementById("copyBtn");
    var qtyTotal = UT.cart.count();

    if (stockNotice) {
      var notice = allLines.length > lines.length ? t("cart.unavailable") : "";
      if (orderStatus) notice = (notice ? notice + " " : "") + t(orderStatus);
      if (stockNotice.textContent !== notice) stockNotice.textContent = notice;
      stockNotice.hidden = !notice;
    }
    hideManualCopy();

    if (countEl) countEl.textContent = qtyTotal ? "· " + qtyTotal + " " + t("cart.items") : "";
    if (totalEl) totalEl.textContent = money(UT.cart.subtotal(lines));
    if (foot) foot.style.display = lines.length ? "" : "none";
    if (checkoutBtn) checkoutBtn.disabled = checkingOrder || !lines.length;
    if (copyBtn) copyBtn.disabled = checkingOrder || !lines.length;

    if (!allLines.length) {
      body.innerHTML =
        '<div class="drawer-empty">' + icon("cart") +
          "<h3>" + esc(t("cart.empty")) + "</h3>" +
          "<p>" + esc(t("cart.emptyBody")) + "</p>" +
          '<a class="btn btn-ghost btn-sm" href="shop.html" style="margin-top:12px">' + esc(t("cart.browse")) + "</a>" +
        "</div>";
      return;
    }

    body.innerHTML = allLines.map(function (line) {
      var p = line.product;
      var soldOut = p.availability === "sold_out";
      var c = colorOf(p, line.color);
      var cname = colorName(c);
      var key = esc(p.id) + '" data-color="' + esc(line.color);
      return (
        '<div class="cart-line">' +
          '<div class="cart-thumb"><img src="' + esc(colorImg(p, c, d)) + '" alt="" width="132" height="112" loading="lazy" decoding="async"></div>' +
          "<div>" +
            '<div class="cart-line-name">' + esc(pName(p)) + "</div>" +
            (cname ? '<div class="cart-line-variant">' + esc(cname) + "</div>" : "") +
            '<div class="cart-line-meta">' + (soldOut ? esc(t("availability.sold_out")) : money(p.price) + " × " + line.qty) + "</div>" +
            (p.availability === "preorder" ? '<div class="cart-line-meta">' + esc(t("availability.preorder")) + "</div>" : "") +
            '<div class="cart-line-actions">' +
              (soldOut ? "" : '<div class="stepper">' +
                '<button type="button" data-step="' + key + '" data-dir="-1" aria-label="' + esc(t("cart.qty")) + ' −">' + icon("minus") + "</button>" +
                "<span>" + line.qty + "</span>" +
                '<button type="button" data-step="' + key + '" data-dir="1" aria-label="' + esc(t("cart.qty")) + ' +" ' +
                  (line.qty >= UT.cart.MAX_QTY ? "disabled" : "") + ">" + icon("plus") + "</button>" +
              "</div>") +
              '<button type="button" class="cart-remove" data-remove="' + key + '">' + esc(t("cart.remove")) + "</button>" +
            "</div>" +
          "</div>" +
          '<div class="cart-line-price">' + (soldOut ? "" : money(line.total)) + "</div>" +
        "</div>"
      );
    }).join("");
  }

  function paintHeaderCount() {
    var n = UT.cart.count();
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = n > 99 ? "99+" : String(n);
      if (n) el.removeAttribute("hidden");
      else el.setAttribute("hidden", "");
    });
  }

  function saveDetails() {
    try {
      localStorage.setItem("ut.details", JSON.stringify({
        name: document.getElementById("cartName").value,
        city: document.getElementById("cartCity").value,
        note: document.getElementById("cartNote").value
      }));
    } catch (e) {}
  }

  function restoreDetails() {
    try {
      var raw = localStorage.getItem("ut.details");
      if (!raw) return;
      var d = JSON.parse(raw);
      if (d.name) document.getElementById("cartName").value = d.name;
      if (d.city) document.getElementById("cartCity").value = d.city;
      if (d.note) document.getElementById("cartNote").value = d.note;
    } catch (e) {}
  }

  function orderFingerprint(lines) {
    return JSON.stringify(lines.map(function (line) {
      return [line.product.id, line.product.price, line.product.availability, line.color, line.qty];
    }));
  }

  function prepareOrder(action, keepBusy) {
    if (checkingOrder) return;
    var previous = state.data;
    var orderable = previous ? UT.cart.resolve(previous.products) : [];
    if (!orderable.length) { toast(t("cart.emptyToast")); return; }
    var before = orderFingerprint(orderable);
    var savedCart = JSON.stringify(UT.cart.lines());

    checkingOrder = true;
    orderStatus = "cart.stockChecking";
    paintCart();

    UT.catalog(true).then(function (data) {
      state.data = data;
      var lines = UT.cart.resolve(data.products);
      var changed = before !== orderFingerprint(lines) ||
        JSON.stringify(UT.cart.lines()) !== savedCart;

      // A cart changed during the check gets a chance to review its new subtotal.
      if (changed || !lines.length || !cartOpen()) {
        checkingOrder = false;
        orderStatus = changed ? "cart.stockChanged" : "";
        paintCart();
        return;
      }

      var details = {
        name: document.getElementById("cartName").value,
        city: document.getElementById("cartCity").value,
        note: document.getElementById("cartNote").value
      };
      var text = UT.cart.orderText(lines, details, UT.i18n.lang);
      if (!text) { checkingOrder = false; orderStatus = ""; paintCart(); return; }
      checkingOrder = !!keepBusy;
      orderStatus = "";
      paintCart();
      action(data, text);
    }).catch(function () {
      checkingOrder = false;
      orderStatus = "cart.stockRetry";
      paintCart();
    });
  }

  function checkout() {
    prepareOrder(function (data, text) {
      // A noopener popup can open successfully while returning null.
      // A single same-tab navigation works without guessing if a popup opened.
      window.location.assign(UT.cart.waLink(data.site.whatsapp, text));
    }, true);
  }

  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    checkingOrder = false;
    orderStatus = "";
    paintCart();
  });

  function copyOrder() {
    prepareOrder(function (_, text) {
      function done() { toast(t("cart.copied")); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }

  function hideManualCopy() {
    var box = document.getElementById("cartManualCopy");
    if (!box || box.hidden) return;
    box.hidden = true;
    box.style.display = "none";
    document.getElementById("cartManualText").value = "";
  }

  function fallbackCopy(text, done) {
    var box = document.getElementById("cartManualCopy");
    var field = document.getElementById("cartManualText");
    if (!box || !field) return;
    box.hidden = false;
    box.style.display = "";
    field.value = text;
    field.focus();
    field.select();
    try {
      if (document.execCommand("copy")) { hideManualCopy(); done(); }
    } catch (e) { /* Keep the selected order available for manual copy. */ }
  }

  /* ---------- quick view ---------- */

  function openQuick(id, colorId) {
    var d = state.data;
    if (!d) return;
    var p = d.byId[id];
    if (!p) return;

    lastFocus = document.activeElement;
    quickProduct = p;
    quickColor = colorOf(p, colorId) ? colorId : ((p.colors && p.colors[0]) ? p.colors[0].id : "");

    var out = p.availability === "sold_out";
    var oldPrice = p.old_price && p.old_price > p.price ? '<s class="price-old">' + money(p.old_price) + "</s>" : "";
    var specs = (p.specs || []).map(function (s) {
      return "<li><span>" + esc(pick(s.label, s.label_ar)) + "</span><b>" + esc(s.value) + "</b></li>";
    }).join("");

    function quickAskText() {
      var c = colorOf(p, quickColor);
      return (isAr() ? "استفسار عن: " : "Question about: ") + pName(p) + (c ? " — " + colorName(c) : "");
    }

    var colors = p.colors || [];
    var variants = colors.length
      ? '<div class="variant-block" role="group" aria-label="' + esc(t("product.chooseColour")) + '">' +
          '<span class="variant-label">' + esc(t("product.colour")) + "</span>" +
          '<div class="swatch-row">' + colors.map(function (c) {
            var title = esc(colorName(c));
            return '<button class="swatch" type="button" data-color="' + esc(c.id) + '" aria-pressed="' +
              (quickColor === c.id ? "true" : "false") + '" style="--swatch:' + esc(c.hex) + '" ' +
              'aria-label="' + title + '" title="' + title + '"></button>';
          }).join("") + "</div>" +
          '<span class="variant-name" id="quickColourName">' + esc(colorName(colorOf(p, quickColor))) + "</span>" +
        "</div>"
      : "";

    var root = document.getElementById("modalRoot");
    root.innerHTML =
      '<div class="modal" id="quickModal">' +
        '<div class="modal-backdrop" data-close-modal></div>' +
        '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="quickTitle">' +
          '<button class="modal-close" type="button" data-close-modal aria-label="' + esc(t("a11y.close")) + '">' + icon("close") + "</button>" +
          '<div class="modal-media"><img id="quickImage" src="' + esc(colorImg(p, colorOf(p, quickColor), d)) + '" alt="' + esc(pName(p)) + '" width="640" height="480" decoding="async"></div>' +
          '<div class="modal-body">' +
            '<span class="modal-brand">' + esc(p.brand) + " · " + esc(catLabel(d.catMap[p.category])) + "</span>" +
            '<h2 class="modal-title" id="quickTitle">' + esc(pName(p)) + "</h2>" +
            '<div class="modal-price"><span class="price-now">' + money(p.price) + "</span>" + oldPrice +
              '<span class="flag ' + availClass(p.availability) + '" style="margin-inline-start:auto">' + esc(availLabel(p.availability)) + "</span></div>" +
            '<p class="pcard-meta" style="display:block;-webkit-line-clamp:unset">' + esc(pShort(p)) + "</p>" +
            '<ul class="spec-list">' + specs + "</ul>" +
            variants +
            '<div class="modal-actions">' +
              (out
                ? '<button class="btn btn-primary" type="button" disabled>' + esc(t("product.soldOut")) + "</button>"
                : '<button class="btn btn-primary" type="button" data-add="' + esc(p.id) + '">' + esc(t("product.add")) + "</button>") +
              '<a class="btn btn-ghost" id="quickAsk" href="' + esc(UT.cart.waLink(d.site.whatsapp, quickAskText())) + '" ' +
                'target="_blank" rel="noopener">' + esc(t("product.ask")) + "</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>";

    var modal = document.getElementById("quickModal");
    void modal.offsetWidth;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";

    root.querySelectorAll("[data-close-modal]").forEach(function (el) {
      el.addEventListener("click", closeQuick);
    });
    root.querySelectorAll(".swatch").forEach(function (b) {
      b.addEventListener("click", function () {
        quickColor = b.getAttribute("data-color");
        root.querySelectorAll(".swatch").forEach(function (s) {
          s.setAttribute("aria-pressed", s === b ? "true" : "false");
        });
        var c = colorOf(p, quickColor);
        var nameEl = document.getElementById("quickColourName");
        if (nameEl) nameEl.textContent = colorName(c);
        var imgEl = document.getElementById("quickImage");
        if (imgEl) imgEl.src = colorImg(p, c, d);
        var ask = document.getElementById("quickAsk");
        if (ask) ask.href = UT.cart.waLink(d.site.whatsapp, quickAskText());
      });
    });
    var closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) setTimeout(function () { closeBtn.focus(); }, 30);
  }

  function closeQuick() {
    var modal = document.getElementById("quickModal");
    if (!modal) return;
    modal.classList.remove("is-open");
    setTimeout(function () {
      var root = document.getElementById("modalRoot");
      if (root) root.innerHTML = "";
      if (!cartOpen()) document.body.style.overflow = "";
    }, 200);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- add to cart ---------- */

  function addToCart(id, color) {
    var d = state.data;
    if (!d) return;
    var p = d.byId[id];
    if (!p) return;
    if (p.availability === "sold_out") { toast(t("product.soldOut")); return; }

    var result = UT.cart.add(id, 1, color || "");
    if (result === "max") { toast(t("cart.maxToast")); return; }
    toast(t("cart.addedToast"));
    if (document.querySelector(".modal.is-open")) closeQuick();
    openCart();
  }

  /* ---------- theme & chrome ---------- */

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("ut.theme", theme); } catch (e) {}
  }

  function bindChrome() {
    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    }

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-set-lang");
        if (lang !== UT.i18n.lang) UT.i18n.apply(lang);
      });
    });

    var menuBtn = document.getElementById("menuToggle");
    if (menuBtn) {
      menuBtn.addEventListener("click", function () {
        var open = document.body.classList.toggle("menu-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.querySelectorAll(".mobile-menu a").forEach(function (a) {
        a.addEventListener("click", function () {
          document.body.classList.remove("menu-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    var openBtns = document.querySelectorAll("[data-open-cart]");
    openBtns.forEach(function (b) { b.addEventListener("click", openCart); });

    var header = document.getElementById("siteHeader");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 6);
        var bar = document.querySelector(".shop-bar");
        if (bar) bar.classList.toggle("is-stuck", window.scrollY > 120);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (document.querySelector(".modal.is-open")) closeQuick();
        else if (cartOpen()) closeCart();
      }
    });

    document.addEventListener("click", function (e) {
      var add = e.target.closest("[data-add]");
      if (add) {
        e.preventDefault();
        var inModal = !!add.closest("#quickModal");
        addToCart(add.getAttribute("data-add"), inModal ? quickColor : "");
        return;
      }
      var dot = e.target.closest("[data-quick-color]");
      if (dot) {
        e.preventDefault();
        var parts = dot.getAttribute("data-quick-color").split("|");
        openQuick(parts[0], parts[1]);
        return;
      }
      var quick = e.target.closest("[data-quick]");
      if (quick) {
        e.preventDefault();
        openQuick(quick.getAttribute("data-quick"));
      }
    });
  }

  /* ---------- boot ---------- */

  function boot() {
    UT.i18n.init();

    ensureChrome();
    bindChrome();

    document.addEventListener("ut:cart", function () {
      paintHeaderCount();
      if (cartOpen()) paintCart();
    });

    document.addEventListener("ut:lang", function () {
      if (!state.data) return;
      /* Drawer chrome carries translated labels, so rebuild it on switch. */
      var root = document.getElementById("drawerRoot");
      if (root) { root.remove(); ensureChrome(); }
      paintCart();
      renderPage();
      paintHeaderCount();
    });

    paintHeaderCount();

    if (document.body.getAttribute("data-page") === "shop") {
      readUrl();
      bindShop();
      var qEl = document.getElementById("searchInput");
      if (qEl && state.q) qEl.value = state.q;
    }

    UT.catalog().then(function (data) {
      state.data = data;
      if (cartOpen()) paintCart();
      renderPage();
      syncWa();
      paintHeaderCount();
      if (document.body.getAttribute("data-page") === "shop") {
        paintChips();
        paintShop();
      }
    }).catch(function (err) {
      console.error(err);
      document.querySelectorAll("[data-catalog]").forEach(function (el) {
        el.innerHTML = '<div class="empty" style="grid-column:1/-1">' + icon("box") +
          "<h2>Catalog unavailable</h2><p>Products could not be loaded. If you opened this file directly, " +
          "serve it over a local web server or view the live site.</p></div>";
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
