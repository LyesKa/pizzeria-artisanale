/* ==========================================================================
   L'ARTISANALE — ILLUSTRATIONS GÉNÉRÉES EN SVG (aucune image à charger)
   Elles servent de visuels de remplacement jusqu'à l'ajout de vraies photos.
   ========================================================================== */
(function () {
  "use strict";
  var INK = "#2B1D16";

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function f(p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }

  /* Forme organique « dessinée à la main » (spline fermée) */
  function blob(cx, cy, r, j, rand, n) {
    n = n || 14;
    var pts = [], i, a, k;
    for (i = 0; i < n; i++) { a = (i / n) * Math.PI * 2; k = r * (1 + (rand() - 0.5) * j); pts.push([cx + Math.cos(a) * k, cy + Math.sin(a) * k]); }
    var d = "M" + f(pts[0]);
    for (i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += "C" + f([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + " " +
           f([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + " " + f(p2);
    }
    return d + "Z";
  }
  function scatter(n, rand, rmax, gap) {
    var pts = [], tries = 0;
    while (pts.length < n && tries < 500) {
      tries++;
      var a = rand() * 6.2832, r = Math.sqrt(rand()) * rmax, p = [100 + Math.cos(a) * r, 100 + Math.sin(a) * r];
      if (pts.every(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) > gap; })) pts.push(p);
    }
    return pts;
  }
  function tr(p, rot) { return ' transform="translate(' + p[0].toFixed(1) + " " + p[1].toFixed(1) + ") rotate(" + rot.toFixed(0) + ')"'; }
  var S = ' stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"';

  /* Garnitures : chaque fonction reçoit un point et un générateur aléatoire */
  var top = {
    basil: function (p, r) { return '<g' + tr(p, r() * 360) + '><path d="M0-9C7-6 7 6 0 10C-7 6-7-6 0-9Z" fill="#5E6A2E"' + S + '/><path d="M0-6V8" stroke="' + INK + '" stroke-width="1" fill="none"/></g>'; },
    tomato: function (p, r) { return '<g' + tr(p, r() * 360) + '><circle r="7.5" fill="#D2492A"' + S + '/><path d="M-3 0Q0-4 3 0" fill="none" stroke="#F7F0E3" stroke-width="1.3"/></g>'; },
    cherry: function (p, r) { return '<g' + tr(p, r() * 360) + '><circle r="7.5" fill="#D2352A"' + S + '/><circle cx="-2.5" cy="-2.5" r="1.8" fill="#F7F0E3" opacity=".75"/><path d="M0-7.5C1-11 4-12 6-11" fill="none" stroke="#5E6A2E" stroke-width="1.6" stroke-linecap="round"/></g>'; },
    olive: function (p) { return '<g transform="translate(' + p[0].toFixed(1) + " " + p[1].toFixed(1) + ')"><circle r="4.2" fill="#3E3B1F"' + S + '/><circle r="1.3" fill="#F7F0E3"/></g>'; },
    ham: function (p, r) { return '<path d="' + blob(p[0], p[1], 8, 0.4, r, 8) + '" fill="#E9A5A0"' + S + '/>'; },
    mush: function (p, r) { return '<g' + tr(p, r() * 360) + '><path d="M-8 2A8 8 0 0 1 8 2Z" fill="#EAD9BC"' + S + '/><rect x="-2.5" y="2" width="5" height="5" rx="1.5" fill="#F4EAD3"' + S + '/></g>'; },
    merguez: function (p, r) { return '<g' + tr(p, r() * 360) + '><circle r="7.5" fill="#8C2F1E"' + S + '/><circle cx="-2" cy="-2" r="1" fill="#E58B5A"/><circle cx="2.5" cy="1.5" r="1" fill="#E58B5A"/></g>'; },
    potato: function (p, r) { return '<g' + tr(p, r() * 360) + '><ellipse rx="9" ry="6.5" fill="#F0DDA3"' + S + '/></g>'; },
    lardon: function (p, r) { return '<rect x="-6" y="-2.2" width="12" height="4.4" rx="1.5" fill="#D98F83"' + S + tr(p, r() * 360) + '/>'; },
    aubergine: function (p, r) { return '<g' + tr(p, r() * 360) + '><circle r="8.5" fill="#5A3A5C"' + S + '/><circle r="5" fill="#A58AA6"/></g>'; },
    mince: function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.4" fill="#6B3A22"/>'; },
    curl: function (p, r) { return '<g' + tr(p, r() * 360) + '><path d="M-7 2Q0-8 7 2" fill="none" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M-7 2Q0-8 7 2" fill="none" stroke="#FBF0C8" stroke-width="1.8" stroke-linecap="round"/></g>'; }
  };
  /* Recettes d'illustration (à ne pas confondre avec la composition réelle des pizzas) */
  var recipes = {
    margherita:  { base: "tomato", cheese: 7,  items: [["basil", 6]] },
    italienne:   { base: "tomato", cheese: 6,  items: [["tomato", 5], ["basil", 6], ["olive", 6]] },
    reine:       { base: "tomato", cheese: 6,  items: [["ham", 7], ["mush", 7], ["olive", 3]] },
    tartiflette: { base: "cream",  cheese: 4,  items: [["potato", 9], ["lardon", 8]] },
    merguez:     { base: "tomato", cheese: 6,  items: [["merguez", 8], ["olive", 6]] },
    moussaka:    { base: "tomato", cheese: 5,  items: [["aubergine", 7], ["mince", 18]] },
    parmesane:   { base: "tomato", cheese: 9,  items: [["curl", 8], ["basil", 5]] }
  };

  function pizzaParts(variant) {
    var rc = recipes[variant] || recipes.margherita, r = rng(hash(variant)), s = "", i;
    s += '<path d="' + blob(100, 100, 93, 0.05, r, 18) + '" fill="#DDA95E"' + S + '/>';
    for (i = 0; i < 16; i++) { var a = r() * 6.28, rr = 84 + r() * 6; s += '<ellipse cx="' + (100 + Math.cos(a) * rr).toFixed(1) + '" cy="' + (100 + Math.sin(a) * rr).toFixed(1) + '" rx="3.2" ry="1.7" fill="#8A4E22" opacity=".55" transform="rotate(' + (a * 57.3 + 90).toFixed(0) + " " + (100 + Math.cos(a) * rr).toFixed(1) + " " + (100 + Math.sin(a) * rr).toFixed(1) + ')"/>'; }
    var crust = s; s = "";
    s += '<path d="' + blob(100, 100, 76, 0.07, r, 16) + '" fill="' + (rc.base === "cream" ? "#F2E6C4" : "#C4552F") + '"' + S + '/>';
    var sauce = s; s = "";
    /* Fromage : une nappe régulière à l'intérieur de la sauce, légèrement dorée par endroits */
    s += '<path d="' + blob(100, 100, 55, 0.05, r, 16) + '" fill="#F6E0A0"/>';
    scatter(rc.cheese + 2, r, 36, 22).forEach(function (p) { s += '<path d="' + blob(p[0], p[1], 8 + r() * 3, 0.3, r, 9) + '" fill="#FBEBB8"/>'; });
    for (i = 0; i < 12; i++) { var ga = r() * 6.28, gr = Math.sqrt(r()) * 46; s += '<ellipse cx="' + (100 + Math.cos(ga) * gr).toFixed(1) + '" cy="' + (100 + Math.sin(ga) * gr).toFixed(1) + '" rx="3.4" ry="2" fill="#E3B65C" opacity=".45" transform="rotate(' + (r() * 180).toFixed(0) + " " + (100 + Math.cos(ga) * gr).toFixed(1) + " " + (100 + Math.sin(ga) * gr).toFixed(1) + ')"/>'; }
    var cheese = s; s = "";
    rc.items.forEach(function (it) {
      scatter(it[1], r, 44, it[0] === "mince" ? 6 : 15).forEach(function (p) { s += top[it[0]](p, r); });
    });
    return { crust: crust, sauce: sauce, cheese: cheese, tops: s };
  }
  function pizzaInner(variant) { var p = pizzaParts(variant); return p.crust + p.sauce + p.cheese + p.tops; }
  function bit(name, rot) { return '<svg viewBox="-13 -13 26 26" style="overflow:visible" aria-hidden="true" focusable="false">' + top[name]([0, 0], function () { return rot / 360; }) + "</svg>"; }

  function pizza(variant, opts) {
    opts = opts || {};
    return '<svg class="art art--pizza' + (opts.cls ? " " + opts.cls : "") + '" viewBox="0 0 200 200" aria-hidden="true" focusable="false">' + pizzaInner(variant) + "</svg>";
  }

  /* Scènes de la galerie (viewBox 400 × 400, recadrées par le conteneur) */
  var scenes = {
    dough: function () {
      var r = rng(7), s = '<rect width="400" height="400" fill="#EADCC2"/>';
      s += '<rect x="30" y="90" width="340" height="250" rx="18" fill="#D9C29B"' + S + '/>';
      s += '<path d="' + blob(200, 215, 92, 0.12, r, 14) + '" fill="#F6EBCF"' + S + '/>';
      s += '<path d="M150 190Q200 160 245 195" fill="none" stroke="#E2D1A9" stroke-width="5" stroke-linecap="round"/>';
      s += '<g transform="rotate(-18 200 300)"><rect x="70" y="288" width="260" height="24" rx="12" fill="#C99A5C"' + S + '/><rect x="46" y="292" width="30" height="16" rx="8" fill="#B07F43"' + S + '/><rect x="324" y="292" width="30" height="16" rx="8" fill="#B07F43"' + S + '/></g>';
      for (var i = 0; i < 40; i++) s += '<circle cx="' + (50 + r() * 300).toFixed(0) + '" cy="' + (100 + r() * 230).toFixed(0) + '" r="' + (1 + r() * 2).toFixed(1) + '" fill="#FBF6EA" opacity=".8"/>';
      return s;
    },
    ingredients: function () {
      var s = '<rect width="400" height="400" fill="#C9CF9E"/>';
      [[120, 150, 62], [255, 120, 52], [215, 260, 58]].forEach(function (t) {
        s += '<circle cx="' + t[0] + '" cy="' + t[1] + '" r="' + t[2] + '" fill="#D2492A"' + S + '/><path d="M' + (t[0] - 14) + " " + (t[1] - t[2] + 4) + "l14 12 14-12-8 18-12 0z\" fill=\"#5E6A2E\"" + S + "/>";
        s += '<path d="M' + (t[0] - t[2] * 0.5) + " " + (t[1] + 4) + "Q" + (t[0] - t[2] * 0.3) + " " + (t[1] + t[2] * 0.5) + " " + t[0] + " " + (t[1] + t[2] * 0.55) + '" fill="none" stroke="#F7F0E3" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
      });
      s += '<circle cx="310" cy="285" r="46" fill="#FBF6EA"' + S + '/><path d="M285 270Q300 258 316 262" fill="none" stroke="#E6DCC4" stroke-width="5" stroke-linecap="round"/>';
      [[70, 290, -30], [105, 330, 20], [60, 335, 70], [330, 190, 40]].forEach(function (b) {
        s += '<g transform="translate(' + b[0] + " " + b[1] + ") rotate(" + b[2] + ') scale(2.1)"><path d="M0-9C7-6 7 6 0 10C-7 6-7-6 0-9Z" fill="#5E6A2E"' + S.replace("1.6", "1") + '/><path d="M0-6V8" stroke="' + INK + '" stroke-width=".6" fill="none"/></g>';
      });
      return s;
    },
    four: function () {
      var s = '<rect width="400" height="400" fill="#3A281D"/>';
      s += '<path d="M60 380V200A140 140 0 0 1 340 200V380Z" fill="#B34E2A"' + S + '/>';
      for (var y = 0; y < 8; y++) for (var x = 0; x < 6; x++) s += '<rect x="' + (62 + x * 46 + (y % 2) * 23) + '" y="' + (150 + y * 28) + '" width="42" height="24" rx="3" fill="none" stroke="#8E3A1C" stroke-width="2"/>';
      s += '<path d="M110 380V230A90 90 0 0 1 290 230V380Z" fill="#1C110B"' + S + '/>';
      s += '<path d="M200 370C150 350 160 300 190 270C190 300 215 300 210 255C250 290 262 345 200 370Z" fill="#F0872B"' + S + '/><path d="M200 366C176 352 182 325 198 308C200 326 216 326 214 300C234 322 236 352 200 366Z" fill="#FFD25E"/>';
      s += '<g transform="rotate(-24 330 330)"><rect x="320" y="60" width="16" height="250" rx="6" fill="#C99A5C"' + S + '/><ellipse cx="328" cy="322" rx="38" ry="30" fill="#D9C29B"' + S + '/></g>';
      return s;
    },
    facade: function () {
      var s = '<rect width="400" height="400" fill="#E9D8B4"/><rect x="0" y="330" width="400" height="70" fill="#CDB68A"/>';
      s += '<rect x="50" y="80" width="300" height="270" fill="#F7F0E3"' + S + '/>';
      s += '<rect x="75" y="108" width="250" height="44" rx="4" fill="#2B1D16"/><text x="200" y="139" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="26" font-style="italic" font-weight="700" fill="#F7F0E3">L\'Artisanale</text>';
      for (var i = 0; i < 8; i++) s += '<path d="M' + (50 + i * 37.5) + " 160h37.5v34a18.75 18.75 0 0 1-37.5 0z\" fill=\"" + (i % 2 ? "#F7F0E3" : "#B34E2A") + '"' + S + "/>";
      s += '<rect x="82" y="225" width="108" height="125" rx="3" fill="#C9CF9E"' + S + '/><circle cx="136" cy="288" r="22" fill="#F9E7A6" opacity=".9"/>';
      s += '<rect x="226" y="225" width="64" height="125" rx="30" ry="30" fill="#5E6A2E"' + S + '/><circle cx="276" cy="290" r="3.5" fill="#F7F0E3"/>';
      s += '<g transform="translate(332 300)"><ellipse cx="0" cy="40" rx="24" ry="6" fill="#00000022"/><rect x="-14" y="0" width="28" height="40" rx="8" fill="#8E3A1C"' + S + '/><path d="M0 0C-24-30 24-40 0-70C40-40-20-30 0 0Z" fill="#5E6A2E"' + S + '/></g>';
      return s;
    },
    ambiance: function () {
      var s = '<rect width="400" height="400" fill="#D9C29B"/>';
      s += '<path d="M200 0V120" stroke="' + INK + '" stroke-width="3"/><path d="M130 175A70 70 0 0 1 270 175Z" fill="#B34E2A"' + S + '/><circle cx="200" cy="182" r="86" fill="#FBE3A0" opacity=".35"/><circle cx="200" cy="182" r="11" fill="#FFF1C2"/>';
      s += '<rect x="30" y="290" width="340" height="24" rx="12" fill="#8E3A1C"' + S + '/><rect x="190" y="314" width="20" height="86" fill="#6E2C14"' + S + '/>';
      s += '<svg x="105" y="215" width="190" height="95" viewBox="0 0 200 100"><g transform="scale(1 .5) translate(0 0)">' + pizzaInner("reine") + "</g></svg>";
      s += '<path d="M60 290l-6-60h30l-6 60z" fill="#FBF6EA" opacity=".8"' + S + '/><path d="M340 290l6-60h-30l6 60z" fill="#FBF6EA" opacity=".8"' + S + "/>";
      return s;
    }
  };

  function scene(kind, variant) {
    if (kind === "pizza") {
      return '<svg class="art art--scene" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="400" height="400" fill="' + (variant === "merguez" ? "#C9CF9E" : "#EADCC2") + '"/><g transform="translate(20 20) scale(1.8)">' + pizzaInner(variant || "margherita") + "</g></svg>";
    }
    return '<svg class="art art--scene" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + (scenes[kind] || scenes.dough)() + "</svg>";
  }

  /* Tampon circulaire du hero (texte sur un cercle) */
  function stamp() {
    return '<svg viewBox="0 0 160 160" class="stamp__svg" aria-hidden="true" focusable="false"><defs><path id="stampPath" d="M80 80m-58 0a58 58 0 1 1 116 0a58 58 0 1 1-116 0"/></defs>' +
      '<circle cx="80" cy="80" r="77" fill="#F7F0E3" stroke="' + INK + '" stroke-width="2"/><circle cx="80" cy="80" r="40" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="2 4"/>' +
      '<text font-family="Fraunces,Georgia,serif" font-size="13" font-weight="600" fill="' + INK + '"><textPath href="#stampPath" textLength="358" lengthAdjust="spacing">Depuis 1990 · Saint-Loup · Marseille · </textPath></text>' +
      '<g transform="translate(80 80)"><circle r="22" fill="#DDA95E" stroke="' + INK + '" stroke-width="2"/><path d="M0 0L-22 0M0 0L15-16M0 0L15 16" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/><circle cx="7" cy="-4" r="3" fill="#B34E2A"/><circle cx="8" cy="9" r="3" fill="#5E6A2E"/></g></svg>';
  }

  window.Art = { pizza: pizza, scene: scene, stamp: stamp, parts: pizzaParts, bit: bit };
})();
