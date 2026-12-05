document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const progressBar = document.querySelector(".scroll-progress-bar");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".site-nav");

  // Header elevation & reading progress bar
  const onScroll = () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 18);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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

  // Live opening status in Marseille timezone (Europe/Paris)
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

  // Privacy-friendly Google Maps loader on click
  document.querySelectorAll("[data-load-map]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wrap = btn.closest(".map-consent-box");
      if (!wrap) return;
      const src = btn.dataset.mapSrc;
      const title = btn.dataset.mapTitle || "Carte Google Maps de L'Artisanale";
      const iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = title;
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      wrap.innerHTML = "";
      wrap.classList.add("is-loaded");
      wrap.appendChild(iframe);
    });
  });

  // Gallery Lightbox with keyboard navigation & captions
  const galleryTriggers = Array.from(document.querySelectorAll("[data-gallery-item]"));
  const lightbox = document.getElementById("gallery-lightbox");
  if (galleryTriggers.length > 0 && lightbox) {
    const lbImg = lightbox.querySelector(".lightbox-img");
    const lbTitle = lightbox.querySelector(".lightbox-title");
    const lbCaption = lightbox.querySelector(".lightbox-caption");
    const lbCounter = lightbox.querySelector(".lightbox-counter");
    const btnClose = lightbox.querySelector("[data-lb-close]");
    const btnPrev = lightbox.querySelector("[data-lb-prev]");
    const btnNext = lightbox.querySelector("[data-lb-next]");
    let currentIndex = 0;
    let lastFocused = null;

    function openLightbox(idx) {
      currentIndex = (idx + galleryTriggers.length) % galleryTriggers.length;
      const item = galleryTriggers[currentIndex];
      const img = item.querySelector("img");
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbTitle.textContent = item.dataset.title || "";
      lbCaption.textContent = item.dataset.caption || "";
      lbCounter.textContent = `${currentIndex + 1} / ${galleryTriggers.length}`;
      lastFocused = document.activeElement;
      lightbox.hidden = false;
      document.body.classList.add("nav-open");
      if (btnClose) btnClose.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove("nav-open");
      if (lastFocused) lastFocused.focus();
    }

    galleryTriggers.forEach((btn, idx) => {
      btn.addEventListener("click", () => openLightbox(idx));
    });

    if (btnClose) btnClose.addEventListener("click", closeLightbox);
    if (btnPrev) btnPrev.addEventListener("click", () => openLightbox(currentIndex - 1));
    if (btnNext) btnNext.addEventListener("click", () => openLightbox(currentIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
      if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
    });
  }

  // Subtle Hero Peel Parallax on Pointer Move (desktop only, respects reduced-motion)
  const heroStage = document.querySelector(".hero-media");
  const heroFrame = document.querySelector(".hero-photo-frame");
  if (heroStage && heroFrame && window.matchMedia("(pointer: fine)").matches) {
    heroStage.addEventListener("mousemove", (e) => {
      const rect = heroStage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      heroFrame.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    heroStage.addEventListener("mouseleave", () => {
      heroFrame.style.transform = "translate3d(0, 0, 0)";
    });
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
