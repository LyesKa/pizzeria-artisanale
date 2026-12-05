document.addEventListener("DOMContentLoaded", () => {
  if (typeof MENU_ARTISANALE === "undefined") return;

  const listBlanche = document.getElementById("liste-sauce-blanche");
  const listRouge = document.getElementById("liste-sauce-rouge");
  const populaireGrid = document.getElementById("populaires-grid");
  const searchInput = document.getElementById("menu-search");
  const filterBtns = document.querySelectorAll("[data-filter]");
  const countBlanche = document.getElementById("count-blanche");
  const countRouge = document.getElementById("count-rouge");
  const emptyState = document.getElementById("menu-empty");

  function createPizzaItem(pizza, baseType) {
    const article = document.createElement("article");
    article.className = "menu-item";
    article.dataset.base = baseType;

    const header = document.createElement("div");
    header.className = "menu-item-header";

    const titleWrap = document.createElement("div");
    titleWrap.className = "menu-item-title-wrap";

    const title = document.createElement("h3");
    title.className = "menu-item-name";
    title.textContent = pizza.nom;
    titleWrap.appendChild(title);

    if (pizza.populaire) {
      const badge = document.createElement("span");
      badge.className = "badge-maison";
      badge.textContent = "Appréciée";
      titleWrap.appendChild(badge);
    }

    const dots = document.createElement("span");
    dots.className = "menu-item-dots";
    dots.setAttribute("aria-hidden", "true");

    const price = document.createElement("span");
    price.className = "menu-item-price";
    price.textContent = pizza.prix;

    header.appendChild(titleWrap);
    header.appendChild(dots);
    header.appendChild(price);
    article.appendChild(header);

    if (pizza.ingredients && pizza.ingredients.trim() !== "") {
      const desc = document.createElement("p");
      desc.className = "menu-item-ingredients";
      desc.textContent = pizza.ingredients;
      article.appendChild(desc);
    }

    if (pizza.note) {
      const note = document.createElement("p");
      note.className = "menu-item-note";
      note.textContent = pizza.note;
      article.appendChild(note);
    }

    return article;
  }

  if (listBlanche && listRouge) {
    let activeCategory = "all";
    let query = "";

    function normalize(str) {
      return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    }

    function renderMenu() {
      const q = normalize(query.trim());
      listBlanche.innerHTML = "";
      listRouge.innerHTML = "";

      const colBlanche = document.getElementById("col-sauce-blanche");
      const colRouge = document.getElementById("col-sauce-rouge");

      const filteredBlanche = MENU_ARTISANALE.blanche.pizzas.filter((p) => {
        if (!q) return true;
        return normalize(p.nom).includes(q) || normalize(p.ingredients || "").includes(q);
      });

      const filteredRouge = MENU_ARTISANALE.rouge.pizzas.filter((p) => {
        if (!q) return true;
        return normalize(p.nom).includes(q) || normalize(p.ingredients || "").includes(q);
      });

      filteredBlanche.forEach((p) => listBlanche.appendChild(createPizzaItem(p, "blanche")));
      filteredRouge.forEach((p) => listRouge.appendChild(createPizzaItem(p, "rouge")));

      if (countBlanche) countBlanche.textContent = `${filteredBlanche.length} recette${filteredBlanche.length > 1 ? "s" : ""}`;
      if (countRouge) countRouge.textContent = `${filteredRouge.length} recette${filteredRouge.length > 1 ? "s" : ""}`;

      if (colBlanche) {
        colBlanche.style.display =
          (activeCategory === "all" || activeCategory === "blanche") && filteredBlanche.length > 0 ? "" : "none";
      }
      if (colRouge) {
        colRouge.style.display =
          (activeCategory === "all" || activeCategory === "rouge") && filteredRouge.length > 0 ? "" : "none";
      }

      const totalVisible =
        ((activeCategory === "all" || activeCategory === "blanche") ? filteredBlanche.length : 0) +
        ((activeCategory === "all" || activeCategory === "rouge") ? filteredRouge.length : 0);

      if (emptyState) {
        emptyState.hidden = totalVisible > 0;
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        query = e.target.value;
        renderMenu();
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        activeCategory = btn.dataset.filter;
        renderMenu();
      });
    });

    renderMenu();
  }

  if (populaireGrid) {
    const baseHref = populaireGrid.dataset.menuHref || "pages/menu.html";
    const selection = [
      ...MENU_ARTISANALE.rouge.pizzas.filter((p) => p.populaire).map((p) => ({ ...p, base: "Sauce rouge" })),
      ...MENU_ARTISANALE.blanche.pizzas.filter((p) => p.populaire).map((p) => ({ ...p, base: "Sauce blanche" }))
    ].slice(0, 6);

    selection.forEach((pizza) => {
      const card = document.createElement("article");
      card.className = "popular-card";

      const top = document.createElement("div");
      top.className = "popular-card-top";

      const tag = document.createElement("span");
      tag.className = `base-pill ${pizza.base === "Sauce rouge" ? "base-rouge" : "base-blanche"}`;
      tag.textContent = pizza.base;

      const price = document.createElement("span");
      price.className = "popular-card-price";
      price.textContent = pizza.prix;

      top.appendChild(tag);
      top.appendChild(price);

      const title = document.createElement("h3");
      title.className = "popular-card-title";
      title.textContent = pizza.nom;

      const desc = document.createElement("p");
      desc.className = "popular-card-desc";
      desc.textContent =
        pizza.ingredients && pizza.ingredients.trim() !== ""
          ? pizza.ingredients
          : "Recette traditionnelle de la maison.";

      const link = document.createElement("a");
      link.href = baseHref;
      link.className = "popular-card-link";
      link.textContent = "Voir toute la carte →";

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(link);
      populaireGrid.appendChild(card);
    });
  }
});
