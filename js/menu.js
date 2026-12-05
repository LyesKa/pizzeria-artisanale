/* L'ARTISANALE — Navigation : en-tête dynamique et menu mobile accessible */
(function () {
  "use strict";
  var header = document.getElementById("header"), toggle = document.getElementById("navToggle"), nav = document.getElementById("nav");
  if (!header || !toggle || !nav) return;

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 24); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    nav.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("nav-lock", open);
    if (open) { var first = nav.querySelector("a"); if (first) first.focus(); } else { toggle.focus(); }
  }
  toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a") && nav.classList.contains("is-open")) { setOpen(false); } });

  document.addEventListener("keydown", function (e) {
    if (!nav.classList.contains("is-open")) return;
    if (e.key === "Escape") { setOpen(false); return; }
    if (e.key === "Tab") {
      var f = [toggle].concat([].slice.call(nav.querySelectorAll("a")));
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia("(min-width: 56.25em)").addEventListener("change", function (m) { if (m.matches && nav.classList.contains("is-open")) { nav.classList.remove("is-open"); document.documentElement.classList.remove("nav-lock"); toggle.setAttribute("aria-expanded", "false"); } });

  /* Lien actif selon la section visible */
  if ("IntersectionObserver" in window) {
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting && links[x.target.id]) { Object.keys(links).forEach(function (k) { links[k].removeAttribute("aria-current"); }); links[x.target.id].setAttribute("aria-current", "true"); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
