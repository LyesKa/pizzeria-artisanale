document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".site-nav");

  // Header subtle elevation on scroll
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile navigation drawer
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("is-open", !expanded);
      document.body.classList.toggle("nav-open", !expanded);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        document.body.classList.remove("nav-open");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
        document.body.classList.remove("nav-open");
        navToggle.focus();
      }
    });
  }

  // Live opening status in Marseille timezone
  const statusEls = document.querySelectorAll("[data-open-status]");
  if (statusEls.length > 0) {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("fr-FR", {
        timeZone: "Europe/Paris",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);

      const weekday = (parts.find((p) => p.type === "weekday")?.value || "").toLowerCase();
      const hour = parseInt(parts.find((p) => p.type === "hour")?.value || "0", 10);
      const minute = parseInt(parts.find((p) => p.type === "minute")?.value || "0", 10);
      const totalMinutes = hour * 60 + minute;

      const isMonday = weekday.startsWith("lun");
      const isOpen = !isMonday && totalMinutes >= 11 * 60 && totalMinutes < 23 * 60;

      statusEls.forEach((el) => {
        el.classList.toggle("is-open", isOpen);
        el.classList.toggle("is-closed", !isOpen);
        el.textContent = isOpen
          ? "Four allumé · Ouvert jusqu'à 23h00"
          : isMonday
          ? "Fermé le lundi · Réouverture mardi à 11h00"
          : "Fermé actuellement · Ouvert du mardi au dimanche (11h – 23h)";
      });
    } catch (err) {
      statusEls.forEach((el) => {
        el.textContent = "Mardi – Dimanche : 11h00 – 23h00 · Fermé le lundi";
      });
    }
  }

  // Highlight current day row in hours table
  const dayRows = document.querySelectorAll("[data-day-index]");
  if (dayRows.length > 0) {
    try {
      const now = new Date();
      const parisDate = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Paris" }));
      const todayIdx = parisDate.getDay();
      dayRows.forEach((row) => {
        if (parseInt(row.dataset.dayIndex, 10) === todayIdx) {
          row.classList.add("is-today");
        }
      });
    } catch (e) {}
  }

  // Staggered reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
});
