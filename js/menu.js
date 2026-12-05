document.addEventListener("DOMContentLoaded", () => {
  if (typeof MENU_ARTISANALE === "undefined") return;

  const listBlanche = document.getElementById("liste-sauce-blanche");
  const listRouge = document.getElementById("liste-sauce-rouge");
  const populaireGrid = document.getElementById("populaires-grid");
  const searchInput = document.getElementById("menu-search");
  const clearSearchBtn = document.getElementById("clear-search");
  const filterBtns = document.querySelectorAll("[data-filter]");
  const quickTagBtns = document.querySelectorAll("[data-quick-tag]");
  const countBlanche = document.getElementById("count-blanche");
  const countRouge = document.getElementById("count-rouge");
  const emptyState = document.getElementById("menu-empty");
  const resetMenuBtn = document.getElementById("reset-menu-btn");

  function createPizzaItem(pizza, baseType, index) {
    const article = document.createElement("article");
    article.className = "menu-item";
    article.dataset.base = baseType;
    article.style.animationDelay = `${Math.min(index * 26, 300)}ms`;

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
      badge.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg> Classique`;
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

    function updateQuickTagsUI() {
      const qNorm = normalize(query.trim());
      quickTagBtns.forEach((btn) => {
        const tagNorm = normalize(btn.dataset.quickTag || "");
        btn.classList.toggle("is-active", qNorm !== "" && qNorm === tagNorm);
      });
      if (clearSearchBtn) {
        clearSearchBtn.hidden = query.trim() === "";
      }
    }

    function renderMenu() {
      const q = normalize(query.trim());
      listBlanche.innerHTML = "";
      listRouge.innerHTML = "";

      const colBlanche = document.getElementById("col-sauce-blanche");
      const colRouge = document.getElementById("col-sauce-rouge");
      const menuGrid = document.querySelector(".menu-columns");

      const filteredBlanche = MENU_ARTISANALE.blanche.pizzas.filter((p) => {
        if (!q) return true;
        return normalize(p.nom).includes(q) || normalize(p.ingredients || "").includes(q);
      });

      const filteredRouge = MENU_ARTISANALE.rouge.pizzas.filter((p) => {
        if (!q) return true;
        return normalize(p.nom).includes(q) || normalize(p.ingredients || "").includes(q);
      });

      filteredBlanche.forEach((p, idx) => listBlanche.appendChild(createPizzaItem(p, "blanche", idx)));
      filteredRouge.forEach((p, idx) => listRouge.appendChild(createPizzaItem(p, "rouge", idx)));

      if (countBlanche) countBlanche.textContent = `${filteredBlanche.length} recette${filteredBlanche.length > 1 ? "s" : ""}`;
      if (countRouge) countRouge.textContent = `${filteredRouge.length} recette${filteredRouge.length > 1 ? "s" : ""}`;

      const showBlanche = (activeCategory === "all" || activeCategory === "blanche") && filteredBlanche.length > 0;
      const showRouge = (activeCategory === "all" || activeCategory === "rouge") && filteredRouge.length > 0;

      if (colBlanche) colBlanche.style.display = showBlanche ? "" : "none";
      if (colRouge) colRouge.style.display = showRouge ? "" : "none";
      if (menuGrid) {
        menuGrid.classList.toggle("is-single-col", (showBlanche && !showRouge) || (!showBlanche && showRouge));
      }

      const totalVisible = (showBlanche ? filteredBlanche.length : 0) + (showRouge ? filteredRouge.length : 0);
      if (emptyState) {
        emptyState.hidden = totalVisible > 0;
      }

      updateQuickTagsUI();
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        query = e.target.value;
        renderMenu();
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener("click", () => {
        query = "";
        searchInput.value = "";
        renderMenu();
        searchInput.focus();
      });
    }

    quickTagBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.dataset.quickTag || "";
        if (normalize(query.trim()) === normalize(val)) {
          query = "";
          if (searchInput) searchInput.value = "";
        } else {
          query = val;
          if (searchInput) searchInput.value = val;
        }
        renderMenu();
      });
    });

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

    if (resetMenuBtn) {
      resetMenuBtn.addEventListener("click", () => {
        query = "";
        if (searchInput) searchInput.value = "";
        activeCategory = "all";
        filterBtns.forEach((b) => {
          const isAll = b.dataset.filter === "all";
          b.classList.toggle("is-active", isAll);
          b.setAttribute("aria-pressed", String(isAll));
        });
        renderMenu();
      });
    }

    renderMenu();
  }

  // Homepage signature selection with interactive base tabs
  if (populaireGrid) {
    const baseHref = populaireGrid.dataset.menuHref || "pages/menu.html";
    const homeTabs = document.querySelectorAll("[data-home-tab]");

    const allPopular = [
      ...MENU_ARTISANALE.rouge.pizzas.filter((p) => p.populaire).map((p) => ({ ...p, base: "Sauce rouge", baseKey: "rouge" })),
      ...MENU_ARTISANALE.blanche.pizzas.filter((p) => p.populaire).map((p) => ({ ...p, base: "Sauce blanche", baseKey: "blanche" }))
    ];

    function renderHomeCards(filterKey = "all") {
      populaireGrid.innerHTML = "";
      const items = filterKey === "all"
        ? allPopular.slice(0, 6)
        : allPopular.filter((p) => p.baseKey === filterKey);

      items.forEach((pizza, idx) => {
        const card = document.createElement("article");
        card.className = "popular-card";
        card.style.animationDelay = `${idx * 65}ms`;

        const top = document.createElement("div");
        top.className = "popular-card-top";

        const tag = document.createElement("span");
        tag.className = `base-pill ${pizza.baseKey === "rouge" ? "base-rouge" : "base-blanche"}`;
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

        const footer = document.createElement("div");
        footer.className = "popular-card-footer";

        const link = document.createElement("a");
        link.href = baseHref;
        link.className = "popular-card-link";
        link.innerHTML = `Voir sur la carte <span aria-hidden="true">→</span>`;

        footer.appendChild(link);
        card.appendChild(top);
        card.appendChild(title);
        card.appendChild(desc);
        card.appendChild(footer);
        populaireGrid.appendChild(card);
      });
    }

    homeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        homeTabs.forEach((t) => {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        renderHomeCards(tab.dataset.homeTab);
      });
    });

    renderHomeCards("all");
  }
});
