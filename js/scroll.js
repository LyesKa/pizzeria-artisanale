/* ==========================================================================
   L'ARTISANALE — Animations liées au défilement
   Une seule boucle requestAnimationFrame, uniquement transform/opacity (fluide sur mobile).
   Tout est désactivé si le visiteur préfère moins de mouvement.
   ========================================================================== */
(function () {
  "use strict";
  var A = window.Art;
  if (!A) return;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var ease = function (t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---- Pizza en couches (section épinglée) ---- */
  var pin = $("#pin"), pinSvg = $("#pinSvg");
  var L = {}, S = window.SITE || {};
  var shots = ((S.photos && S.photos.build) || []).filter(Boolean), photoMode = false, shotImgs = [], shotBox = null;
  if (pin && pinSvg && shots.length >= 2) {
    photoMode = true;
    $(".pin__art").innerHTML = '<div class="pin__photos" id="pinPhotos">' + shots.map(function (src) { return '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async">'; }).join("") + "</div>";
    shotBox = $("#pinPhotos"); shotImgs = $$("img", shotBox);
  } else if (pin && pinSvg) {
    var parts = A.parts("italienne");
    L.crust = $("#pinCrust"); L.sauce = $("#pinSauce"); L.cheese = $("#pinCheese"); L.tops = $("#pinTops");
    L.crust.innerHTML = parts.crust; L.sauce.innerHTML = parts.sauce; L.cheese.innerHTML = parts.cheese; L.tops.innerHTML = parts.tops;
  }
  if (reduce) return; /* contenu statique : la pizza reste complète, les textes sont tous visibles */

  document.documentElement.classList.add("anim");

  /* ---- Titres découpés mot à mot ---- */
  var splitIO = "IntersectionObserver" in window ? new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-in"); splitIO.unobserve(x.target); } });
  }, { threshold: 0.2 }) : null;
  $$("main h1, main .band h2, main .section__head h2, main .reviews h2, main .contact__info h2").forEach(function (el) {
    var txt = el.textContent.trim(), i = 0;
    el.setAttribute("aria-label", txt);
    el.classList.add("split");
    el.innerHTML = txt.split(/\s+/).map(function (w) { return '<span class="w" aria-hidden="true"><span style="--i:' + (i++) + '">' + esc(w) + "</span></span>"; }).join(" ");
    if (splitIO) splitIO.observe(el); else el.classList.add("is-in");
  });

  /* ---- Compteur « 1990 » ---- */
  $$("[data-count]").forEach(function (el) {
    var to = +el.getAttribute("data-count"), from = to - 60;
    el.textContent = from;
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      var t0 = performance.now();
      (function step(t) {
        var k = ease((t - t0) / 1600);
        el.textContent = Math.round(from + (to - from) * k);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }, { threshold: 0.6 });
    io.observe(el);
  });

  /* ---- Éléments décoratifs du hero ---- */
  var hero = $(".hero"), heroPizza = $("#heroPizza"), bits = [];
  if (hero) {
    var wrap = document.createElement("div");
    wrap.className = "hero__bits"; wrap.setAttribute("aria-hidden", "true");
    /* [type, x bureau %, y bureau %, x mobile %, y mobile %, taille rem, vitesse, rotation, vitesse rot., masqué sur mobile] */
    [["basil",  5, 11, 80, 11.5, 3.0, .10,  20, .04, 0],
     ["basil", 41,  7,  3, 73,   2.6, .07, 130, .05, 0],
     ["cherry", 30, 87, 12, 79,  2.4, .16,   0, .05, 0],
     ["olive", 13, 91, 25, 81,   1.7, .20,   0, .03, 0],
     ["olive", 22, 10, 89, 19,   1.5, .12,   0, .03, 0],
     ["cherry", 47, 88,  0,  0,  1.9, .18,  25, .04, 1]].forEach(function (b, i) {
      var el = document.createElement("span");
      el.className = "bit" + (b[9] ? " bit--lg" : "");
      el.style.cssText = "--bx:" + b[1] + "%;--by:" + b[2] + "%;--bmx:" + b[3] + "%;--bmy:" + b[4] + "%;--s:" + b[5] + "rem";
      el.innerHTML = A.bit(b[0], b[7]);
      wrap.appendChild(el);
      bits.push({ el: el, s: b[6], r: b[7], rs: b[8] * 8, mx: (i % 2 ? -1 : 1) * (14 + i * 3) });
    });
    hero.appendChild(wrap);
  }

  /* ---- Bandeau défilant ---- */
  var rows = $$(".marquee__row").map(function (row) {
    var item = row.firstElementChild;
    for (var i = 0; i < 3; i++) row.appendChild(item.cloneNode(true));
    return { el: row, item: item, dir: +row.getAttribute("data-dir") || 1 };
  });

  /* ---- Barre de progression avec mini-pizza qui roule ---- */
  var prog = document.createElement("div");
  prog.className = "progress"; prog.setAttribute("aria-hidden", "true");
  prog.innerHTML = '<div class="progress__bar"></div><div class="progress__pizza">' + A.pizza("margherita") + "</div>";
  document.body.appendChild(prog);
  var bar = prog.firstChild, roll = prog.lastChild;

  /* ---- Parallaxe : éléments visibles uniquement ---- */
  var par = [];
  if ("IntersectionObserver" in window) {
    var parIO = new IntersectionObserver(function (en) {
      en.forEach(function (x) { var i = par.indexOf(x.target); if (x.isIntersecting && i < 0) par.push(x.target); else if (!x.isIntersecting && i >= 0) par.splice(i, 1); });
    }, { rootMargin: "20% 0px" });
    $$("[data-par]").forEach(function (el) { parIO.observe(el); });
  }

  /* ---- Section épinglée ---- */
  var steps = $$(".pin__step"), dots = $$(".pin__dots span"), cur = 0;
  function layer(g, t, from) { var e = ease(t); g.style.opacity = e.toFixed(3); g.style.transform = "scale(" + (from + (1 - from) * e).toFixed(3) + ")"; }
  function updatePin(vh) {
    var r = pin.getBoundingClientRect();
    if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
    var p = clamp(-r.top / (r.height - vh), 0, 1);
    if (photoMode) {
      shotImgs.forEach(function (im, i) { if (i) im.style.opacity = ease((p - (i / shotImgs.length) * 0.85) / 0.12).toFixed(3); });
      shotBox.style.transform = "rotate(" + (p * 60).toFixed(1) + "deg)";
    } else {
    layer(L.crust, p / 0.16, 0.6); layer(L.sauce, (p - 0.18) / 0.2, 0.2);
    layer(L.cheese, (p - 0.42) / 0.2, 0.5); layer(L.tops, (p - 0.66) / 0.22, 0.4);
    pinSvg.style.transform = "rotate(" + (p * 150).toFixed(1) + "deg) scale(" + (0.92 + 0.08 * ease(p / 0.3)).toFixed(3) + ")";
    }
    var s = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
    if (s !== cur) { cur = s; steps.forEach(function (el, i) { el.classList.toggle("is-active", i === s); }); dots.forEach(function (el, i) { el.classList.toggle("is-active", i === s); }); }
  }

  /* ---- Boucle principale ---- */
  var mx = 0, my = 0, ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight, vw = window.innerWidth;
    var max = document.documentElement.scrollHeight - vh, p = max > 0 ? clamp(y / max, 0, 1) : 0;
    bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    roll.style.transform = "translate3d(" + (p * (vw - 26)).toFixed(1) + "px,0,0) rotate(" + (y * 0.45).toFixed(1) + "deg)";

    if (hero && y < vh * 1.5) {
      var hp = Math.min(y / vh, 1.5);
      if (heroPizza) {
        heroPizza.style.setProperty("--rot", (y * 0.07).toFixed(1) + "deg");
        heroPizza.style.setProperty("--sc", (1 - hp * 0.1).toFixed(3));
        heroPizza.style.setProperty("--ty", (hp * 50).toFixed(1) + "px");
        heroPizza.style.setProperty("--px", (-mx * 26).toFixed(1) + "px");
      }
      bits.forEach(function (b) {
        b.el.style.transform = "translate3d(" + (mx * b.mx).toFixed(1) + "px," + (-y * b.s + my * b.mx).toFixed(1) + "px,0) rotate(" + (b.r + y * b.rs * 0.05).toFixed(1) + "deg)";
      });
    }
    rows.forEach(function (row) {
      var w = row.item.offsetWidth; if (!w) return;
      var o = (y * 0.55) % w;
      row.el.style.transform = "translate3d(" + (row.dir > 0 ? -o : o - w).toFixed(1) + "px,0,0)";
    });
    if (pin) updatePin(vh);
    par.forEach(function (el) {
      var r = el.getBoundingClientRect(), amp = +el.getAttribute("data-par") || 10;
      var o = clamp((r.top + r.height / 2 - vh / 2) / (vh / 2), -1, 1);
      el.style.setProperty("--py", (-o * amp).toFixed(1) + "px");
    });
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  if (fine) {
    window.addEventListener("pointermove", function (e) { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; if (window.scrollY < window.innerHeight * 1.5) request(); }, { passive: true });
    /* Boutons « magnétiques » */
    document.addEventListener("pointermove", function (e) {
      var b = e.target.closest && e.target.closest(".btn--primary");
      if (!b) return;
      var r = b.getBoundingClientRect();
      b.style.setProperty("--mx", ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + "px");
      b.style.setProperty("--my", ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1) + "px");
    }, { passive: true });
    document.addEventListener("pointerout", function (e) { var b = e.target.closest && e.target.closest(".btn--primary"); if (b) { b.style.removeProperty("--mx"); b.style.removeProperty("--my"); } });
  }
  update();
})();
