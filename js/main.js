/* L'ARTISANALE — Interactions principales */
(function () {
  "use strict";
  var S = window.SITE, A = window.Art;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function hm(t) { return t.replace(":", "h"); }

  /* ---- Hero : pizza dessinée, tampon, rotation au défilement ---- */
  var hp = $("#heroPizza"), st = $("#heroStamp");
  if (hp) hp.innerHTML = '<div class="hero__spin">' + A.pizza("italienne") + "</div>";
  if (st) st.innerHTML = A.stamp();

  /* ---- Illustrations des sections ---- */
  document.querySelectorAll("[data-art]").forEach(function (el) { el.innerHTML = A.scene(el.getAttribute("data-art"), el.getAttribute("data-variant")); });

  /* ---- Horaires et statut d'ouverture (heure de Paris) ---- */
  function parisNow() {
    var o = {};
    new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    return { dow: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[o.weekday], min: (+o.hour) * 60 + (+o.minute) };
  }
  function mins(t) { var a = t.split(":"); return +a[0] * 60 + +a[1]; }
  function status() {
    var n = parisNow(), byDow = {};
    S.hours.forEach(function (h) { byDow[h.dow] = h; });
    var t = byDow[n.dow];
    if (t && t.open) {
      if (n.min >= mins(t.open) && n.min < mins(t.close)) return { open: true, text: "Ouvert · jusqu'à " + hm(t.close) };
      if (n.min < mins(t.open)) return { open: false, text: "Fermé · ouvre à " + hm(t.open) };
    }
    for (var i = 1; i <= 7; i++) {
      var d = byDow[(n.dow + i) % 7];
      if (d && d.open) return { open: false, text: "Fermé · ouvre " + (i === 1 ? "demain" : d.day.toLowerCase()) + " à " + hm(d.open) };
    }
    return { open: false, text: "Fermé" };
  }
  var hoursEl = $("#hours");
  if (hoursEl) {
    var today = parisNow().dow;
    hoursEl.innerHTML = S.hours.map(function (h) {
      return '<li' + (h.dow === today ? ' class="is-today" aria-current="date"' : "") + "><span>" + h.day + "</span><span>" + (h.open ? hm(h.open) + " – " + hm(h.close) : "Fermé") + "</span></li>";
    }).join("");
  }
  var s = status();
  document.querySelectorAll("[data-status]").forEach(function (el) { el.textContent = s.text; el.classList.toggle("is-open", s.open); });

  /* ---- Avis ---- */
  var rv = $("#reviewQuote");
  if (rv && S.reviews.length) {
    var r = S.reviews[0];
    rv.innerHTML = "<blockquote><p>« " + esc(r.text) + " »</p><footer>" + esc(r.author) + " · " + esc(r.source) + ", " + esc(r.date) + "</footer></blockquote>";
  }
  var rg = $("#reviewGrid");
  if (rg) rg.innerHTML = (S.reviewSlots || []).map(function (r) {
    var real = !!r.text;
    return '<article class="rc' + (real ? "" : " rc--sample") + '">' + (real ? "" : '<span class="rc__badge">Exemple d\'avis à remplacer par de vrais avis Google</span>') +
      '<p class="rc__stars" aria-hidden="true">★★★★★</p><p class="rc__text">' + (real ? esc(r.text) : "Ici, le texte d'un avis Google réel, copié depuis la fiche de la pizzeria.") + '</p><p class="rc__meta">' + esc(r.author || "Prénom N.") + " · " + esc(r.date || "Date") + "</p></article>";
  }).join("");
  var th = $("#themes");
  if (th) th.innerHTML = S.themes.map(function (t) { return "<li><h3>" + esc(t.label) + "</h3><p>" + esc(t.text) + "</p></li>"; }).join("");
  var wh = $("#whyThemes");
  if (wh) wh.innerHTML = S.themes.map(function (t, i) { return '<li class="why__item reveal" style="--d:' + i * 90 + 'ms"><h3>' + esc(t.label) + "</h3><p>" + esc(t.text) + "</p></li>"; }).join("");

  /* ---- Galerie + lightbox ---- */
  var gal = $("#galleryGrid"), box = $("#lightbox");
  if (gal) {
    gal.innerHTML = S.gallery.map(function (g, i) {
      var inner = g.src ? '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy" decoding="async">' : A.scene(g.kind, g.variant);
      return '<li class="g ' + g.cls + '"><button type="button" data-i="' + i + '" aria-label="Agrandir : ' + esc(g.alt) + '">' + inner + '<span class="g__cap">' + esc(g.caption) + "</span></button></li>";
    }).join("");
  }
  if (gal && box && typeof box.showModal === "function") {
    var idx = 0, opener = null, fig = $("#lbFigure"), cap = $("#lbCaption");
    var show = function (i) {
      idx = (i + S.gallery.length) % S.gallery.length;
      var g = S.gallery[idx];
      fig.innerHTML = g.src ? '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '">' : A.scene(g.kind, g.variant);
      if (!g.src) fig.setAttribute("role", "img"), fig.setAttribute("aria-label", g.alt); else fig.removeAttribute("role"), fig.removeAttribute("aria-label");
      cap.textContent = g.caption + " (" + (idx + 1) + "/" + S.gallery.length + ")";
    };
    gal.addEventListener("click", function (e) { var b = e.target.closest("button[data-i]"); if (!b) return; opener = b; show(+b.getAttribute("data-i")); box.showModal(); });
    $("#lbPrev").addEventListener("click", function () { show(idx - 1); });
    $("#lbNext").addEventListener("click", function () { show(idx + 1); });
    $("#lbClose").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("close", function () { if (opener) opener.focus(); });
    box.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
  }

  /* ---- Carte Google Maps chargée au clic (rapidité et vie privée) ---- */
  var mb = $("#mapBtn");
  if (mb) mb.addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = S.embedUrl; f.title = "Carte : Pizzeria L'Artisanale, 33 boulevard de Saint-Loup, Marseille"; f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
    mb.parentNode.replaceChild(f, mb);
  });

  /* ---- Apparition au défilement ---- */
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("is-in"); }); }
  else {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
