/* Kedai Galaria — menu, pencarian, hitung mundur, keranjang & WhatsApp */
(function () {
  "use strict";
  var WA = "6285733696564";
  var KEY = "galaria-cart-v1";
  var IMG = "img/menu/";
  var TINT = window.TINTS || {};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rp = function (n) { return "Rp" + n.toLocaleString("id-ID"); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var PLUS = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
  var ICON = {
    "Semua": '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    "Makanan": '<path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/><path d="M9 3c0 2 2 2 2 4M13 3c0 2 2 2 2 4"/>',
    "Andalan": '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    "Kentang Curly": '<path d="M6 10h12l-2 11H8Z"/><path d="M8 10 7 3M11 10V2M14 10l1-7M17 10l1.5-5"/>',
    "Snack Tray": '<path d="M4 4h16l-2 6H6Z"/><path d="M7 10l1.5 11h7L17 10"/><path d="M8 4c1-1.5 2-1.5 3 0 1-1.5 2-1.5 3 0 1-1.5 2-1.5 3 0"/>',
    "Teh": '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>',
    "Mojito": '<path d="M21.7 17.7a1.1 1.1 0 0 1 0 1.6A12 12 0 0 1 4.7 2.4a1.1 1.1 0 0 1 1.6 0z"/><path d="M19.7 15.7A8 8 0 0 1 8.3 4.3"/><path d="m14 10-5.5 5.5"/><path d="M14 17.9V10H6.1"/>',
    "Es Sirup": '<path d="M15.2 22H8.8a2 2 0 0 1-2-1.8L5 3h14l-1.8 17.2a2 2 0 0 1-2 1.8Z"/><path d="M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0"/>',
    "Kopi": '<path d="M10 2v2M14 2v2M6 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/>',
    "Creamy": '<path d="M8 2h8"/><path d="M9 2v2.8a4 4 0 0 1-.7 2.2l-.6 1A4 4 0 0 0 7 10.2V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.8a4 4 0 0 0-.7-2.2l-.6-1A4 4 0 0 1 15 4.8V2"/><path d="M7 15a6.5 6.5 0 0 1 5 0 6.5 6.5 0 0 0 5 0"/>',
    "Susu & Segar": '<path d="m6 8 1.8 12.3a2 2 0 0 0 2 1.7h4.4a2 2 0 0 0 2-1.7L18 8"/><path d="M5 8h14"/><path d="M7 15a6.5 6.5 0 0 1 5 0 6.5 6.5 0 0 0 5 0"/><path d="m12 8 1-6h2"/>'
  };

  /* ---------- Katalog ---------- */
  var catalog = {}, cards = [];
  MENU.makanan.forEach(function (f) {
    f.paket.forEach(function (p) { catalog[f.id + "|" + p[0]] = { nama: f.nama + " (" + p[0] + ")", harga: p[1], img: f.img }; });
  });
  MENU.minuman.forEach(function (g) {
    g.items.forEach(function (it) { catalog[it[2]] = { nama: it[0], harga: it[1], img: it[2], grup: g.grup }; });
  });

  /* ---------- State keranjang ---------- */
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) { if (!catalog[k] || !(cart[k] > 0)) delete cart[k]; });
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  var count = function () { return Object.keys(cart).reduce(function (a, k) { return a + cart[k]; }, 0); };
  var total = function () { return Object.keys(cart).reduce(function (a, k) { return a + cart[k] * catalog[k].harga; }, 0); };
  function setQty(k, q) {
    if (q <= 0) delete cart[k]; else cart[k] = Math.min(q, 99);
    save(); renderCart(); syncCtl(k);
  }

  /* ---------- Kategori ---------- */
  var cats = ["Semua", "Makanan"].concat(MENU.minuman.map(function (g) { return g.grup; }));
  var nOf = function (c) {
    if (c === "Semua") return MENU.makanan.length + MENU.minuman.reduce(function (a, g) { return a + g.items.length; }, 0);
    if (c === "Makanan") return MENU.makanan.length;
    return MENU.minuman.filter(function (g) { return g.grup === c; })[0].items.length;
  };
  var catBox = $("#cats"), bar = $(".cats__bar");
  catBox.innerHTML = cats.map(function (c, i) {
    return '<button class="cat" type="button" aria-pressed="' + (i === 0) + '" data-cat="' + esc(c) + '"><svg aria-hidden="true" viewBox="0 0 24 24">' + ICON[c] + "</svg>" + esc(c) + "<small>" + nOf(c) + "</small></button>";
  }).join("");

  /* ---------- Kartu menu (dirender sekali, lalu difilter) ---------- */
  function ctl(k) {
    var q = cart[k] || 0, n = esc(catalog[k].nama);
    if (!q) return '<button class="add" type="button" data-add="' + k + '" aria-label="Tambah ' + n + ' ke keranjang">' + PLUS + "</button>";
    return '<span class="step"><button type="button" data-dec="' + k + '" aria-label="Kurangi ' + n + '">−</button><output aria-label="Jumlah ' + n + '">' + q +
      '</output><button type="button" data-inc="' + k + '" aria-label="Tambah satu ' + n + '">+</button></span>';
  }
  var html = [];
  MENU.makanan.forEach(function (f) {
    html.push('<article class="card" data-cat="Makanan" data-name="' + esc(f.nama.toLowerCase()) + ' makanan" style="--tint:' + (TINT[f.img] || "#f5f5f5") + '">' +
      '<div class="card__img"><img src="' + IMG + f.img + '.webp" alt="' + esc(f.nama) + '" loading="lazy"></div>' +
      "<h4>" + esc(f.nama) + '</h4><p class="card__cat">Makanan</p>' +
      '<fieldset class="pk"><legend>Pilih isi</legend>' + f.paket.map(function (p, i) {
        return '<label><input type="radio" name="pk-' + f.id + '" value="' + esc(p[0]) + '"' + (i ? "" : " checked") + "><span>" + esc(p[0]) + "</span></label>";
      }).join("") + "</fieldset>" +
      '<div class="card__row"><span class="price" data-price="' + f.id + '">' + rp(f.paket[0][1]) + "</span>" +
      '<button class="add" type="button" data-food="' + f.id + '" aria-label="Tambah ' + esc(f.nama) + ' ke keranjang">' + PLUS + "</button></div></article>");
  });
  MENU.minuman.forEach(function (g) {
    g.items.forEach(function (it) {
      var k = it[2], c = catalog[k];
      html.push('<article class="card" data-cat="' + esc(g.grup) + '" data-name="' + esc(c.nama.toLowerCase() + " " + g.grup.toLowerCase()) + '" style="--tint:' + (TINT[c.img] || "#f5f5f5") + '">' +
        '<div class="card__img"><img src="' + IMG + c.img + '.webp" alt="' + esc(c.nama) + '" loading="lazy"></div>' +
        "<h4>" + esc(c.nama) + '</h4><p class="card__cat">' + esc(g.grup) + "</p>" +
        '<div class="card__row"><span class="price">' + rp(c.harga) + '</span><span data-ctl="' + k + '">' + ctl(k) + "</span></div></article>");
    });
  });
  /* ---------- Pilih rasa: lingkaran bahan (gaya Foodily) ---------- */
  var ICO = {
    soda: '<svg viewBox="0 0 24 24"><path d="M6 6h12l-1.6 14.2a2 2 0 0 1-2 1.8H9.6a2 2 0 0 1-2-1.8Z"/><circle cx="10" cy="15" r="1.2"/><circle cx="14" cy="12" r="1"/><circle cx="12.5" cy="18" r=".9"/><path d="m14 6 2-4"/></svg>',
    ice: '<svg viewBox="0 0 24 24"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg>',
    milk: '<svg viewBox="0 0 24 24"><path d="M9 2h6M9.5 2v3L7 9v11a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9l-2.5-4V2"/><path d="M7 13h10"/></svg>',
    nut: '<svg viewBox="0 0 24 24"><path d="M12 4c4 0 7 3 7 7.5S16 20 12 20s-7-4-7-8.5S8 4 12 4Z"/><path d="M5.5 10h13M12 4V2"/></svg>',
    cream: '<svg viewBox="0 0 24 24"><path d="M5 11h14l-1.5 9h-11Z"/><path d="M7 11a5 5 0 0 1 10 0"/><path d="M12 3v3"/></svg>',
    taro: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="13" rx="7" ry="8"/><path d="M12 5c0-2 1-3 3-3M8 11c2 1 6 1 8 0M8 15c2 1 6 1 8 0"/></svg>'
  };
  // [id, kategori, deskripsi, warna, latar pucat, bahan: [judul, keterangan, gambar | "ico:nama", kelas tambahan]]
  var FLAV = [
    ["mojito-leci", "Mojito", "Sirup leci dicampur Sprite, disajikan dingin.", "#E86A86", "#FFF4F6", [
      ["Sirup leci", "Rasa manis buah leci", "lychee"], ["Sprite", "Soda yang bikin segar", "ico:soda"], ["Es batu", "Disajikan dingin", "ico:ice"]]],
    ["teh-melon", "Teh", "Teh dingin dengan potongan melon hijau.", "#7DB84E", "#F4F9EC", [
      ["Teh", "Teh dingin sebagai dasar", "tealeaf"], ["Potongan melon", "Melon hijau di dalam gelas", "melon"], ["Es batu", "Disajikan dingin", "ico:ice"]]],
    ["taro", "Creamy", "Minuman taro ungu yang lembut, buat yang tidak suka kopi.", "#8E6FC9", "#F6F2FC", [
      ["Rasa taro", "Warna ungu khas taro", "ico:taro"], ["Lembut", "Creamy, tanpa kopi", "ico:cream"], ["Es batu", "Disajikan dingin", "ico:ice"]]],
    ["mojito-strawberry", "Mojito", "Sirup stroberi dicampur Sprite, disajikan dingin.", "#E2475A", "#FFF2F1", [
      ["Sirup stroberi", "Rasa manis stroberi", "strawberry"], ["Sprite", "Soda yang bikin segar", "ico:soda"], ["Es batu", "Disajikan dingin", "ico:ice"]]],
    ["coklat-hazelnut", "Creamy", "Cokelat dan hazelnut, kental dan dingin.", "#9A6440", "#FAF4EE", [
      ["Cokelat", "Rasa cokelat yang kental", "choco"], ["Hazelnut", "Paduan rasa kacang hazelnut", "ico:nut"], ["Es batu", "Disajikan dingin", "ico:ice"]]],
    ["thai-tea", "Creamy", "Teh Thailand dengan susu, disajikan dingin.", "#EE8133", "#FFF5EC", [
      ["Teh Thailand", "Teh khas berwarna oranye", "tealeaf"], ["Susu", "Membuat rasanya lembut", "ico:milk"], ["Es batu", "Disajikan dingin", "ico:ice"]]]
  ];
  var flavTabs = $("#flavTabs"), flavPanel = $("#flavPanel"), flavSec = $(".flav");
  flavTabs.innerHTML = FLAV.map(function (f, i) {
    var c = catalog[f[0]];
    return '<button class="ftab" type="button" role="tab" id="ftab-' + i + '" aria-controls="flavPanel" aria-selected="' + (i ? "false" : "true") + '" tabindex="' + (i ? "-1" : "0") + '" data-f="' + i + '" style="--fc:' + f[3] + '">' +
      '<img src="' + IMG + c.img + '.webp" alt="" loading="lazy"><span>' + esc(c.nama) + "</span></button>";
  }).join("");
  function bubble(b, side, k) {
    var pic = b[2].indexOf("ico:") === 0 ? '<span class="fing__ico">' + ICO[b[2].slice(4)] + "</span>" : '<img class="' + (b[3] || "") + '" src="img/ingr/' + b[2] + '.webp" alt="" loading="lazy">';
    return '<li class="fing fing--' + side + '" style="--i:' + k + '"><span class="fing__dot" aria-hidden="true">' + pic + '</span><span class="fing__txt"><b>' + esc(b[0]) + "</b><small>" + esc(b[1]) + "</small></span></li>";
  }
  var flavCur = -1;
  function flavShow(i, fromUser) {
    if (i === flavCur) return; flavCur = i;
    var f = FLAV[i], c = catalog[f[0]], ing = f[5], half = Math.ceil(ing.length / 2);
    flavSec.style.setProperty("--fc", f[3]); flavSec.style.setProperty("--fbg", f[4]);
    $$(".ftab", flavTabs).forEach(function (t, j) { t.setAttribute("aria-selected", j === i ? "true" : "false"); t.tabIndex = j === i ? 0 : -1; });
    flavPanel.setAttribute("aria-labelledby", "ftab-" + i);
    flavPanel.innerHTML =
      '<div class="flav__stage">' +
        '<ul class="flav__col flav__col--l">' + ing.slice(0, half).map(function (b, k) { return bubble(b, "l", k); }).join("") + "</ul>" +
        '<div class="flav__art"><span class="flav__ring r1"></span><span class="flav__ring r2"></span><span class="flav__ring r3"></span>' +
          '<img class="flav__cup" src="' + IMG + c.img + '.webp" alt="' + esc(c.nama) + '"></div>' +
        '<ul class="flav__col flav__col--r">' + ing.slice(half).map(function (b, k) { return bubble(b, "r", k + half); }).join("") + "</ul>" +
      "</div>" +
      '<div class="flav__buy"><p class="script">' + esc(f[1]) + "</p><h3>" + esc(c.nama) + '</h3><p class="flav__desc">' + esc(f[2]) + '</p>' +
        '<div class="flav__row"><span class="flav__price">' + rp(c.harga) + '</span><button class="btn btn--gold" type="button" data-quick-add="' + f[0] + '">Tambah ke keranjang</button></div></div>';
    if (fromUser) stopAuto();
  }
  flavTabs.addEventListener("click", function (e) { var t = e.target.closest(".ftab"); if (t) flavShow(+t.getAttribute("data-f"), true); });
  flavTabs.addEventListener("keydown", function (e) {
    var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
    e.preventDefault(); var n = (flavCur + d + FLAV.length) % FLAV.length; flavShow(n, true); $("#ftab-" + n).focus();
  });
  // ganti otomatis tiap 5 detik saat terlihat, berhenti setelah pengunjung memilih sendiri
  var autoT = null, autoOn = !reduce, flavVisible = false;
  function stopAuto() { autoOn = false; clearInterval(autoT); }
  function runAuto() { clearInterval(autoT); if (autoOn && flavVisible) autoT = setInterval(function () { flavShow((flavCur + 1) % FLAV.length); }, 5000); }
  flavSec.addEventListener("pointerenter", function () { clearInterval(autoT); });
  flavSec.addEventListener("pointerleave", runAuto);
  flavSec.addEventListener("focusin", function () { clearInterval(autoT); });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { flavVisible = es[0].isIntersecting; if (flavVisible) runAuto(); else clearInterval(autoT); }, { threshold: 0.35 }).observe(flavSec);
  flavShow(0);

  var grid = $("#grid");
  grid.innerHTML = html.join("");
  cards = $$(".card", grid);

  /* ---------- Filter ---------- */
  var state = { cat: "Semua", q: "" };
  var qIn = $("#q"), status = $("#status"), nores = $("#nores");
  function moveBar() {
    var b = $('.cat[aria-pressed="true"]', catBox);
    if (b && bar) bar.style.transform = "translateY(" + b.offsetTop + "px)";
  }
  function applyFilter(animate) {
    var q = state.q.trim().toLowerCase();
    var match = cards.map(function (el) {
      return (state.cat === "Semua" || el.getAttribute("data-cat") === state.cat) && (!q || el.getAttribute("data-name").indexOf(q) > -1);
    });
    var shown = match.filter(Boolean).length;
    var change = function () {
      cards.forEach(function (el, i) { el.hidden = !match[i]; });
      nores.hidden = shown > 0;
    };
    if (animate && window.__animateFilter) window.__animateFilter(cards, change); else change();
    $$(".cat", catBox).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === state.cat)); });
    moveBar();
    status.textContent = shown + " menu" + (state.cat !== "Semua" ? " di " + state.cat : "") + (q ? ' untuk "' + state.q.trim() + '"' : "");
  }
  catBox.addEventListener("click", function (e) {
    var b = e.target.closest(".cat"); if (!b) return;
    state.cat = b.getAttribute("data-cat"); applyFilter(true);
    if (window.innerWidth <= 860) b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
  });
  var qT;
  qIn.addEventListener("input", function () { clearTimeout(qT); qT = setTimeout(function () { state.q = qIn.value; applyFilter(true); }, 160); });
  $("#resetSearch").addEventListener("click", function () { state = { cat: "Semua", q: "" }; qIn.value = ""; applyFilter(true); qIn.focus(); });
  window.addEventListener("resize", moveBar);
  applyFilter(false);

  grid.addEventListener("change", function (e) {
    var r = e.target; if (r.type !== "radio") return;
    var id = r.name.slice(3);
    $('[data-price="' + id + '"]', grid).textContent = rp(catalog[id + "|" + r.value].harga);
  });
  function syncCtl(k) {
    var el = $('[data-ctl="' + k + '"]', grid); if (!el) return;
    var had = el.contains(document.activeElement);
    var which = had && document.activeElement.hasAttribute("data-dec") ? "dec" : "inc";
    el.innerHTML = ctl(k);
    if (had) { var t = $(cart[k] ? "[data-" + which + "]" : "[data-add]", el); if (t) t.focus(); }
  }
  grid.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var k, img = b.closest(".card") && $(".card__img img", b.closest(".card"));
    if ((k = b.getAttribute("data-food"))) {
      k = k + "|" + $('input[name="pk-' + b.getAttribute("data-food") + '"]:checked', grid).value;
      setQty(k, (cart[k] || 0) + 1); added(k, img);
    } else if ((k = b.getAttribute("data-add"))) {
      setQty(k, 1); added(k, img);
      var inc = $('[data-ctl="' + k + '"] [data-inc]', grid); if (inc) inc.focus();
    } else if ((k = b.getAttribute("data-inc"))) { setQty(k, cart[k] + 1); added(k, img, true); }
    else if ((k = b.getAttribute("data-dec"))) setQty(k, cart[k] - 1);
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-quick-add]"); if (!b) return;
    var k = b.getAttribute("data-quick-add");
    var root = b.closest(".slide, .sitem, .offer, .flav__panel");
    var img = root ? $(".slide__cup, .sitem__cup, .offer__img, .flav__cup", root) : null;
    setQty(k, (cart[k] || 0) + 1); added(k, img);
  });

  /* ---------- Hitung mundur jam buka (WIB) ---------- */
  var OPEN = 9, CLOSE = 19;
  var units = { h: $('.clock__d[data-u="h"]'), m: $('.clock__d[data-u="m"]'), s: $('.clock__d[data-u="s"]') };
  var last = {};
  function wib() { var d = new Date(); return new Date(d.getTime() + (d.getTimezoneOffset() + 420) * 60000); }
  function setUnit(u, val) {
    if (last[u] === val) return; last[u] = val;
    var box = units[u], old = box.querySelector("i");
    if (reduce || !old || !old.animate) { box.innerHTML = "<i>" + val + "</i>"; return; }
    var n = document.createElement("i"); n.textContent = val; n.style.position = "absolute"; n.style.left = "0"; n.style.right = "0"; n.style.top = "0";
    box.appendChild(n);
    old.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-100%)", opacity: 0 }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
    n.animate([{ transform: "translateY(100%)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = function () {
      old.remove(); n.style.position = "";
    };
  }
  function tick() {
    var now = wib(), h = now.getHours(), open = h >= OPEN && h < CLOSE;
    var t = new Date(now); t.setSeconds(0, 0); t.setMinutes(0);
    if (open) t.setHours(CLOSE); else { if (h >= CLOSE) t.setDate(t.getDate() + 1); t.setHours(OPEN); }
    var diff = Math.max(0, Math.round((t - now) / 1000));
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    var hh = Math.floor(diff / 3600), mm = Math.floor(diff % 3600 / 60), ss = diff % 60;
    $("#clockState").textContent = open ? "Tutup dalam" : "Buka lagi dalam";
    setUnit("h", p(hh)); setUnit("m", p(mm)); setUnit("s", p(ss));
    $("#clockText").textContent = (open ? "Kedai sedang buka, tutup dalam " : "Kedai sedang tutup, buka lagi dalam ") + hh + " jam " + mm + " menit";
  }
  tick(); setInterval(tick, 1000);
  /* status buka di hero */
  (function heroOpen() {
    var li = $("#heroOpen"), t = $("#heroOpenT"); if (!li) return;
    function upd() { var h = wib().getHours(), open = h >= OPEN && h < CLOSE; li.classList.toggle("is-closed", !open); t.textContent = open ? "Sedang buka" : "Sedang tutup"; }
    upd(); setInterval(upd, 60000);
  })();

  /* ---------- Animasi "terbang ke keranjang" ---------- */
  function target() {
    var cb = $(".cartbar");
    if (!cb.hidden && cb.getBoundingClientRect().width) return $(".cartbar__ic");
    return $(".cartbtn");
  }
  function added(k, img, quiet) {
    if (!quiet) toast(catalog[k].nama + " masuk keranjang");
    if (reduce || !img || !img.animate) return;
    var a = img.getBoundingClientRect(), t = target().getBoundingClientRect();
    var f = document.createElement("img");
    f.src = img.currentSrc || img.src; f.className = "fly"; f.alt = "";
    var w = Math.min(a.width, 100);
    f.style.width = w + "px"; f.style.left = (a.left + a.width / 2 - w / 2) + "px"; f.style.top = (a.top + a.height * .1) + "px";
    document.body.appendChild(f);
    var dx = t.left + t.width / 2 - (a.left + a.width / 2), dy = t.top + t.height / 2 - (a.top + a.height * .1) - 30;
    f.animate([
      { transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 },
      { transform: "translate(" + dx * .5 + "px," + (dy * .5 - 140) + "px) scale(.8) rotate(-18deg)", opacity: 1, offset: .5 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(.15) rotate(14deg)", opacity: .2 }
    ], { duration: 800, easing: "cubic-bezier(.5,0,.6,1)" }).onfinish = function () {
      f.remove();
      [$(".cartbtn"), $(".cartbar__ic")].forEach(function (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); });
    };
  }

  /* ---------- Keranjang ---------- */
  var dlg = $("#cart"), items = $("#cartItems"), empty = $("#cartEmpty"), form = $("#cartForm");
  var send = $("#sendWa"), clear = $("#clearCart"), cbar = $(".cartbar"), nameIn = $("#custName"), noteIn = $("#custNote");
  var opener = null;
  function waUrl() {
    var L = ["Halo Kedai Galaria, saya mau pesan:", ""];
    Object.keys(cart).forEach(function (k, i) { var c = catalog[k]; L.push((i + 1) + ". " + c.nama + " x" + cart[k] + " = " + rp(c.harga * cart[k])); });
    L.push("", "*Total: " + rp(total()) + "*", "", "Nama: " + nameIn.value.trim());
    if (noteIn.value.trim()) L.push("Catatan: " + noteIn.value.trim());
    L.push("", "Terima kasih!");
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(L.join("\n"));
  }
  function renderCart() {
    var keys = Object.keys(cart);
    $$("[data-cart-count]").forEach(function (el) { el.textContent = count(); });
    $$("[data-cart-total]").forEach(function (el) { el.textContent = rp(total()); });
    cbar.hidden = !keys.length; empty.hidden = !!keys.length; form.hidden = !keys.length; clear.hidden = !keys.length;
    if (keys.length) send.removeAttribute("aria-disabled"); else send.setAttribute("aria-disabled", "true");
    send.href = waUrl();
    items.innerHTML = keys.map(function (k) {
      var c = catalog[k], n = esc(c.nama);
      return '<li class="ci"><img src="' + IMG + c.img + '.webp" alt="" loading="lazy"><div><p class="ci__n">' + n + '</p><p class="ci__s">' + rp(c.harga) + " × " + cart[k] + " = <strong>" + rp(c.harga * cart[k]) + "</strong></p></div>" +
        '<span class="step"><button type="button" data-cdec="' + k + '" aria-label="Kurangi ' + n + '">−</button><output aria-label="Jumlah ' + n + '">' + cart[k] + '</output><button type="button" data-cinc="' + k + '" aria-label="Tambah satu ' + n + '">+</button></span></li>';
    }).join("");
  }
  items.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var inc = b.hasAttribute("data-cinc"), k = b.getAttribute(inc ? "data-cinc" : "data-cdec");
    setQty(k, cart[k] + (inc ? 1 : -1));
    var again = $("[data-c" + (inc ? "inc" : "dec") + '="' + k + '"]', items);
    if (again) again.focus(); else if (!Object.keys(cart).length) $("[data-close-cart]", dlg).focus(); else send.focus();
  });
  function openCart(o) {
    opener = o || document.activeElement;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    document.dispatchEvent(new CustomEvent("cart:open"));
  }
  function closeCart() { if (dlg.open) dlg.close(); }
  dlg.addEventListener("close", function () {
    document.dispatchEvent(new CustomEvent("cart:close"));
    if (opener && document.contains(opener)) opener.focus();
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) closeCart(); });
  $$("[data-open-cart]").forEach(function (b) { b.addEventListener("click", function () { openCart(b); }); });
  $$("[data-close-cart]").forEach(function (b) {
    b.addEventListener("click", function () {
      var go = b.hasAttribute("data-goto-menu"); closeCart();
      if (go) { opener = null; document.dispatchEvent(new CustomEvent("goto", { detail: "#menu" })); var h = $("#menu-h"); h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    });
  });
  clear.addEventListener("click", function () {
    var ks = Object.keys(cart); cart = {}; save(); renderCart(); ks.forEach(syncCtl);
    $("[data-close-cart]", dlg).focus();
  });

  /* ---------- Nama: validasi setelah keluar kolom ---------- */
  function nameErr(show) {
    var el = $("#nameErr");
    if (show && !el) {
      el = document.createElement("p"); el.id = "nameErr"; el.className = "err";
      el.textContent = "Tulis namamu supaya kedai tahu pesanan ini milik siapa.";
      nameIn.insertAdjacentElement("afterend", el);
      nameIn.setAttribute("aria-invalid", "true"); nameIn.setAttribute("aria-describedby", "nameErr");
    } else if (!show && el) { el.remove(); nameIn.removeAttribute("aria-invalid"); nameIn.removeAttribute("aria-describedby"); }
  }
  try { nameIn.value = localStorage.getItem("galaria-nama") || ""; } catch (e) {}
  nameIn.addEventListener("blur", function () { if (nameIn.dataset.t && !nameIn.value.trim()) nameErr(true); });
  nameIn.addEventListener("input", function () { nameIn.dataset.t = "1"; if (nameIn.value.trim()) nameErr(false); send.href = waUrl(); });
  noteIn.addEventListener("input", function () { send.href = waUrl(); });
  send.addEventListener("click", function (e) {
    if (!Object.keys(cart).length) { e.preventDefault(); return; }
    var n = nameIn.value.trim();
    if (!n) { e.preventDefault(); nameErr(true); nameIn.focus(); return; }
    try { localStorage.setItem("galaria-nama", n); } catch (er) {}
    send.href = waUrl();
  });

  /* ---------- Toast ---------- */
  var tEl = $("#toast"), tT;
  function toast(m) { tEl.textContent = m; tEl.classList.add("show"); clearTimeout(tT); tT = setTimeout(function () { tEl.classList.remove("show"); }, 1800); }

  renderCart();

  /* ---------- Latar halaman berganti per bagian ---------- */
  (function () {
    var secs = document.querySelectorAll("[data-bg]");
    if (!secs.length || !("IntersectionObserver" in window)) return;
    var root = document.documentElement;
    var last = secs[secs.length - 1].getAttribute("data-bg");
    var active = secs[0].getAttribute("data-bg");
    function apply() {
      // bagian terakhir (footer) pendek: pakai warnanya begitu halaman mentok bawah
      var atEnd = innerHeight + scrollY >= root.scrollHeight - 8;
      root.style.setProperty("--page", atEnd ? last : active);
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) active = e.target.getAttribute("data-bg"); });
      apply();
    }, { rootMargin: "-50% 0px -50% 0px" });
    secs.forEach(function (s) { io.observe(s); });
    addEventListener("scroll", apply, { passive: true });
  })();
})();
