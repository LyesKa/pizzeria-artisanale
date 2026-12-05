/* L'ARTISANALE — Affichage de la carte à partir de js/data.js */
(function () {
  "use strict";
  var S = window.SITE, root = document.getElementById("carteRoot");
  if (!root || !S) return;
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(v) { return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(v); }

  root.innerHTML = '<div class="menu-cols">' + S.menu.map(function (cat) {
    return '<section class="menu-col menu-col--' + esc(cat.id) + '" aria-labelledby="cat-' + esc(cat.id) + '">' +
      '<h2 id="cat-' + esc(cat.id) + '" class="menu-col__title">' + esc(cat.title) + "</h2>" +
      '<ul class="menu-list">' + cat.items.map(function (p) {
        return '<li class="mi reveal"><div class="mi__row"><h3 class="mi__name">' + esc(p.name) + '</h3><span class="mi__dots" aria-hidden="true"></span><span class="mi__price">' + money(p.price) + "</span></div>" +
          (p.desc ? '<p class="mi__desc">' + esc(p.desc) + "</p>" : "") + "</li>";
      }).join("") + "</ul></section>";
  }).join("") + "</div>";
})();
