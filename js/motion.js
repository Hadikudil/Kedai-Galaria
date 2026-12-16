/* Kedai Galaria v11 — animasi: intro hero, panggung rasa, menu 3D, scroll */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var nav = $("#nav"), hero = $(".hero");

  /* Navigasi */
  var lastY = 0;
  function onScroll(y) {
    nav.classList.toggle("is-solid", y > 30);
    if (y > 700 && y > lastY + 2 && !nav.contains(document.activeElement)) nav.classList.add("is-hidden");
    if (y < lastY - 2 || y < 700) nav.classList.remove("is-hidden");
    lastY = y;
  }
  var links = $$(".nav__links a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target === hero ? "#top" : "#" + e.target.id;
        links.forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("href") === id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    [hero, $("#rasa"), $("#menu"), $("#tentang"), $("#lokasi")].forEach(function (s) { if (s) io.observe(s); });
  }

  if (reduce || !window.gsap) {
    root.classList.remove("intro");
    window.addEventListener("scroll", function () { onScroll(window.scrollY); }, { passive: true });
    document.addEventListener("goto", function (e) { var t = $(e.detail); if (t) t.scrollIntoView(); });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn: false });

  /* ---------- Scroll halus ---------- */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -80 } });
    lenis.on("scroll", function (e) { ScrollTrigger.update(); onScroll(e.scroll); });
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  } else {
    window.addEventListener("scroll", function () { onScroll(window.scrollY); }, { passive: true });
  }
  document.addEventListener("goto", function (e) { if (lenis) lenis.scrollTo(e.detail, { offset: -80 }); else $(e.detail).scrollIntoView(); });
  document.addEventListener("cart:open", function () { if (lenis) lenis.stop(); });
  document.addEventListener("cart:close", function () { if (lenis) lenis.start(); });

  /* ---------- Pecah judul per kata ---------- */
  function split(h) {
    var t = h.textContent.trim();
    h.setAttribute("aria-label", t);
    h.innerHTML = t.split(/\s+/).map(function (w) { return '<span class="w" aria-hidden="true"><span>' + w + "</span></span>"; }).join(" ");
    return h.querySelectorAll(".w > span");
  }

  /* ---------- Intro hero ---------- */
  root.classList.remove("intro");
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .from(".nav__in > *", { y: -30, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: "transform,opacity" }, 0)
    .from(".hero__frame", { clipPath: "inset(8% 6% 8% 6% round 28px)", opacity: 0, duration: 1.4, ease: "expo.inOut" }, 0)
    .from(".hero__spot", { opacity: 0, scaleY: 0.3, transformOrigin: "50% 0%", duration: 1.6 }, 0.6)
    .from(".hero__kick", { y: 20, opacity: 0, duration: 0.8 }, 0.55)
    .from(".hero__title .l > span", { yPercent: 115, duration: 1.2, stagger: 0.11 }, 0.6)
    .from([".hero__lead", ".hero__cta", ".hero__facts"], { y: 26, opacity: 0, duration: 0.9, stagger: 0.1 }, 1.0)
    .from(".plate", { scale: 0.55, opacity: 0, duration: 1.5 }, 0.6)
    .from(".hero__cup", { y: 180, rotation: 10, scale: 0.8, opacity: 0, duration: 1.7, ease: "elastic.out(1, 0.75)" }, 0.8)
    .from(".orbit", { rotation: -90, scale: 0.7, opacity: 0, duration: 1.8, ease: "expo.out" }, 0.9)
    .fromTo(".orb img", { scale: 0 }, { scale: 1, duration: 0.9, stagger: 0.08, ease: "back.out(2)", clearProps: "transform" }, 1.1)
    .from(".hero__scroll", { opacity: 0, duration: 0.8 }, 1.8);
  gsap.to(".hero__cup", { y: -14, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.6 });

  /* Parallax kursor & scroll di hero */
  if (fine) {
    var frame = $(".hero__frame");
    frame.addEventListener("pointermove", function (e) {
      var r = frame.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(".hero__art", { x: nx * 26, rotationY: nx * 8, rotationX: -ny * 6, transformPerspective: 900, duration: 0.9, ease: "power3" });
      gsap.to(".hero__spot", { x: nx * 40, duration: 1.2, ease: "power3" });
    });
    frame.addEventListener("pointerleave", function () { gsap.to(".hero__art", { x: 0, rotationY: 0, rotationX: 0, duration: 1 }); });
  }
  gsap.to(".hero__frame", { yPercent: 6, scale: 0.97, ease: "none", scrollTrigger: { trigger: ".hero__frame", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__copy", { yPercent: -14, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero__frame", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".plate", { scale: 1.12, ease: "none", scrollTrigger: { trigger: ".hero__frame", start: "top top", end: "bottom top", scrub: true } });

  /* Kartu pilihan pembuka muncul saat discroll */
  gsap.from(".offer", { y: 80, opacity: 0, duration: 1.1, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".offers", start: "top 85%" } });

  /* ---------- Parallax gambar makanan di latar ---------- */
  $$(".bgfood").forEach(function (box) {
    var trig = box.closest(".show") || box.parentElement;
    $$(".bf", box).forEach(function (im, i) {
      var d = (i % 2 ? 1 : -1) * (50 + i * 18);
      gsap.fromTo(im, { y: -d, rotation: -6 }, { y: d, rotation: 6, ease: "none", scrollTrigger: { trigger: trig, start: "top bottom", end: "bottom top", scrub: 1 } });
    });
  });

  /* ---------- Progres ---------- */
  gsap.to(".progress span", { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } });

  /* ---------- Judul section ---------- */
  $$("[data-split]").forEach(function (h) {
    var w = split(h);
    gsap.from(w, { yPercent: 115, rotation: 5, duration: 1.1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 88%" } });
  });
  $$(".head .script, .about .script, .loc .script, .deal .script").forEach(function (el) {
    gsap.from(el, { y: 20, opacity: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
  });
  gsap.from(".orn path", { strokeDasharray: 200, strokeDashoffset: 200, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: ".orn", start: "top 90%" } });

  /* ---------- Pilih rasa: tab muncul bertahap ---------- */
  gsap.from(".ftab", { y: 30, opacity: 0, duration: 0.8, stagger: 0.07, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".flav__tabs", start: "top 88%" } });

  /* ---------- Kartu promo ---------- */
  $$(".offer").forEach(function (o) {
    gsap.fromTo($(".offer__img", o), { yPercent: 10 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: o, start: "top bottom", end: "bottom top", scrub: true } });
  });

  /* ---------- Kartu menu: terbalik 3D saat muncul ---------- */
  ScrollTrigger.batch("#grid .card", {
    start: "top 94%", once: true,
    onEnter: function (b) {
      gsap.from(b, { y: 100, opacity: 0, rotationX: -50, scale: 0.88, transformPerspective: 1000, transformOrigin: "50% 0%", duration: 1.1, stagger: 0.09, ease: "expo.out", clearProps: "transform,opacity" });
      gsap.from(b.map(function (c) { return c.querySelector(".card__img img"); }), { y: 70, scale: 0.6, rotation: function () { return gsap.utils.random(-14, 14); }, duration: 1.3, stagger: 0.09, delay: 0.15, ease: "back.out(1.8)", clearProps: "transform" });
    }
  });
  gsap.from(".cats", { x: -40, opacity: 0, duration: 1, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".shop", start: "top 85%" } });
  if (fine) {
    var gridEl = $("#grid");
    gridEl.addEventListener("pointermove", function (e) {
      var card = e.target.closest(".card"); if (!card) return;
      var box = card.querySelector(".card__img"), r = box.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      card.classList.add("is-tilt");
      box.style.setProperty("--ry", ((x - 0.5) * 18).toFixed(2) + "deg");
      box.style.setProperty("--rx", ((0.5 - y) * 14).toFixed(2) + "deg");
      box.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      box.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    });
    gridEl.addEventListener("pointerout", function (e) {
      var card = e.target.closest(".card"); if (!card || card.contains(e.relatedTarget)) return;
      card.classList.remove("is-tilt");
      var box = card.querySelector(".card__img"); box.style.setProperty("--rx", "0deg"); box.style.setProperty("--ry", "0deg");
    });
  }
  var busy = null;
  window.__animateFilter = function (cards, change) {
    if (busy) busy.progress(1);
    var vis = cards.filter(function (c) { return !c.hidden; }).slice(0, 12);
    busy = gsap.timeline({ onComplete: function () { busy = null; ScrollTrigger.refresh(); } });
    busy.to(vis, { opacity: 0, y: -20, scale: 0.85, rotationY: 35, filter: "blur(6px)", transformPerspective: 900, duration: 0.25, stagger: { each: 0.015, from: "end" }, ease: "power2.in" })
      .add(function () {
        change();
        cards.forEach(function (c) { gsap.set(c, { clearProps: "transform,opacity,filter" }); });
        var now = cards.filter(function (c) { return !c.hidden; }).slice(0, 12);
        gsap.fromTo(now, { opacity: 0, y: 60, rotationY: -50, scale: 0.8, filter: "blur(8px)", transformPerspective: 900 },
          { opacity: 1, y: 0, rotationY: 0, scale: 1, filter: "blur(0px)", duration: 0.75, stagger: 0.05, ease: "back.out(1.4)", clearProps: "transform,opacity,filter" });
        gsap.fromTo(now.map(function (c) { return c.querySelector(".card__img img"); }), { scale: 0.4, rotation: -20 },
          { scale: 1, rotation: 0, duration: 0.9, stagger: 0.05, delay: 0.15, ease: "elastic.out(1, 0.6)", clearProps: "transform" });
      });
  };

  /* ---------- Hitung mundur ---------- */
  var dtl = gsap.timeline({ scrollTrigger: { trigger: ".deal__box", start: "top 75%" } });
  dtl.from(".deal__box", { clipPath: "inset(0 50% 0 50% round 28px)", duration: 1.2, ease: "expo.inOut" })
     .from(".deal__cup", { y: 200, rotation: 20, opacity: 0, duration: 1.2, ease: "elastic.out(1, 0.7)" }, "-=0.4")
     .from(".deal__ing", { scale: 0, rotation: -180, duration: 0.9, stagger: 0.1, ease: "back.out(2)" }, "-=0.9")
     .from(".clock__box", { y: 40, opacity: 0, duration: 0.7, stagger: 0.1, ease: "back.out(1.8)" }, "-=0.8");
  gsap.to(".deal__ing--1", { rotation: "+=25", y: -14, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut" });
  gsap.to(".deal__ing--2", { y: 12, duration: 2.6, yoyo: true, repeat: -1, ease: "sine.inOut" });

  /* ---------- Tentang ---------- */
  $$(".about__photos img").forEach(function (img, i) {
    gsap.fromTo(img, { clipPath: "inset(100% 0 0 0 round 18px)", scale: 1.2 }, { clipPath: "inset(0% 0 0 0 round 18px)", scale: 1, duration: 1.4, delay: i * 0.15, ease: "expo.inOut", scrollTrigger: { trigger: ".about__photos", start: "top 80%" } });
  });
  $$("[data-count]").forEach(function (b) {
    var n = +b.getAttribute("data-count"), o = { v: 0 };
    gsap.to(o, { v: n, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: b, start: "top 90%" }, onUpdate: function () { b.textContent = Math.round(o.v); } });
  });
  gsap.from(".facts li", { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: "back.out(1.6)", scrollTrigger: { trigger: ".facts", start: "top 92%" } });

  /* ---------- Lokasi ---------- */
  gsap.fromTo(".locpic__img img", { scale: 1.5 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".locpic", start: "top bottom", end: "center center", scrub: true } });
  gsap.timeline({ scrollTrigger: { trigger: ".locpic", start: "top 60%" } })
    .from(".pin svg", { y: -160, opacity: 0, duration: 0.9, ease: "bounce.out" })
    .from(".pinlabel", { scale: 0, opacity: 0, duration: 0.5, ease: "back.out(2)" }, "-=0.2");
  gsap.from(".info li", { x: -40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".info", start: "top 85%" } });

  /* ---------- Tombol emas "magnetik" (desktop) ---------- */
  if (fine) {
    $$(".btn--gold").forEach(function (b) {
      var qx = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" }), qy = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
      b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.25); qy((e.clientY - r.top - r.height / 2) * 0.35); });
      b.addEventListener("pointerleave", function () { qx(0); qy(0); });
    });
  }

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
