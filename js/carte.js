/* L'ARTISANALE — Affichage de la carte à partir de js/data.js */
(function () {
  "use strict";
  var S = window.SITE, root = document.getElementById("carteRoot"), fr = document.getElementById("featuredRoot");
  if (!S) return;
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(v) { return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(v); }

  if (fr) {
    fr.innerHTML = '<ul class="fc-grid">' + S.featured.map(function (f, i) {
      var cat = S.menu.filter(function (c) { return c.id === f.cat; })[0];
      var p = cat && cat.items.filter(function (x) { return x.name === f.name; })[0];
      if (!p) return "";
      return '<li class="fc fc--' + esc(cat.id) + ' reveal" style="--d:' + (i % 3) * 80 + 'ms"><span class="fc__tag">' + esc(cat.title) + "</span><h3>" + esc(p.name) + "</h3>" + (p.desc ? "<p>" + esc(p.desc) + "</p>" : "") + '<p class="fc__price">' + money(p.price) + "</p></li>";
    }).join("") + "</ul>";
  }
  if (!root) return;
  root.innerHTML = '<div class="menu-cols">' + S.menu.map(function (cat) {
    return '<section class="menu-col menu-col--' + esc(cat.id) + '" aria-labelledby="cat-' + esc(cat.id) + '">' +
      '<h2 id="cat-' + esc(cat.id) + '" class="menu-col__title">' + esc(cat.title) + "</h2>" +
      '<ul class="menu-list">' + cat.items.map(function (p) {
        return '<li class="mi reveal"><div class="mi__row"><h3 class="mi__name">' + esc(p.name) + '</h3><span class="mi__dots" aria-hidden="true"></span><span class="mi__price">' + money(p.price) + "</span></div>" +
          (p.desc ? '<p class="mi__desc">' + esc(p.desc) + "</p>" : "") + "</li>";
      }).join("") + "</ul></section>";
  }).join("") + "</div>";
})();
