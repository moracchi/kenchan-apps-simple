(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const categories = Array.isArray(window.APP_CATEGORIES) ? window.APP_CATEGORIES : [];
  const allApps = (Array.isArray(window.KENCHAN_APPS) ? window.KENCHAN_APPS : []).filter(
    function (app) {
      return app && !app.hidden && isSafeUrl(app.url);
    }
  );

  const titleEl = document.getElementById("site-title");
  const countEl = document.getElementById("app-count");
  const navEl = document.getElementById("category-nav");
  const gridEl = document.getElementById("app-grid");
  const originalLinkEl = document.getElementById("original-link");
  const footerNoteEl = document.querySelector(".footer-note");

  const openInNewTab = config.openInNewTab !== false;
  let activeCategory = "all";
  let cardItems = [];

  if (config.title) {
    document.title = config.title;
    if (titleEl) titleEl.textContent = config.title;
  }

  if (footerNoteEl && !openInNewTab) {
    footerNoteEl.textContent = "カードをタップしてひらけます";
  }

  if (originalLinkEl) {
    if (config.originalUrl && isSafeUrl(config.originalUrl)) {
      originalLinkEl.href = config.originalUrl;
    } else {
      originalLinkEl.hidden = true;
    }
  }

  function isSafeUrl(value) {
    if (typeof value !== "string" || !value.trim()) return false;
    try {
      const parsed = new URL(value, window.location.href);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (_) {
      return false;
    }
  }

  function createArrowIcon() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "card-arrow");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.8");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");

    svg.appendChild(path);
    return svg;
  }

  function createFallbackThumb(title) {
    const fallback = document.createElement("div");
    fallback.className = "card-thumb-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = (title || "?").trim().charAt(0);
    return fallback;
  }

  function createCard(app, index) {
    const li = document.createElement("li");
    li.className = "app-item";
    li.dataset.category = app.category || "";

    const link = document.createElement("a");
    link.className = "app-card";
    link.href = app.url;
    if (openInNewTab) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    const thumb = document.createElement("div");
    thumb.className = "card-thumb";

    if (app.image) {
      const img = document.createElement("img");
      const sep = app.image.indexOf("?") === -1 ? "?" : "&";
      img.src = config.assetVersion ? app.image + sep + "v=" + encodeURIComponent(config.assetVersion) : app.image;
      img.alt = (app.title || "アプリ") + " の画面";
      img.width = 1024;
      img.height = 640;
      img.decoding = "async";
      img.loading = index < 8 ? "eager" : "lazy";
      if (index < 6) {
        img.fetchPriority = "high";
      }
      img.addEventListener("error", function () {
        thumb.textContent = "";
        thumb.appendChild(createFallbackThumb(app.title));
      });
      thumb.appendChild(img);
    } else {
      thumb.appendChild(createFallbackThumb(app.title));
    }

    const body = document.createElement("div");
    body.className = "card-body";

    const head = document.createElement("div");
    head.className = "card-head";

    const title = document.createElement("h2");
    title.className = "card-title";
    title.textContent = app.title || "";
    head.appendChild(title);
    head.appendChild(createArrowIcon());
    body.appendChild(head);

    if (app.subtitle) {
      const sub = document.createElement("p");
      sub.className = "card-subtitle";
      sub.textContent = app.subtitle;
      body.appendChild(sub);
    }

    if (app.description) {
      const desc = document.createElement("p");
      desc.className = "card-desc";
      desc.textContent = app.description;
      body.appendChild(desc);
    }

    link.appendChild(thumb);
    link.appendChild(body);
    li.appendChild(link);
    return li;
  }

  function renderCategories() {
    if (!navEl) return;
    navEl.textContent = "";

    const usedCategories = new Set(
      allApps.map(function (a) {
        return a.category;
      })
    );

    const visibleCats = categories.filter(function (cat) {
      return cat.id === "all" || usedCategories.has(cat.id);
    });

    if (visibleCats.length <= 1) {
      navEl.hidden = true;
      return;
    }

    visibleCats.forEach(function (cat) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-btn" + (cat.id === activeCategory ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", cat.id === activeCategory ? "true" : "false");
      btn.dataset.category = cat.id;
      btn.textContent = cat.label;

      btn.addEventListener("click", function () {
        if (activeCategory === cat.id) return;
        activeCategory = cat.id;
        updateCategorySelection();
        applyCategoryFilter();
        if (window.scrollY > 0) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });

      navEl.appendChild(btn);
    });
  }

  function updateCategorySelection() {
    if (!navEl) return;
    const buttons = navEl.querySelectorAll(".cat-btn");
    buttons.forEach(function (btn) {
      const isSelected = btn.dataset.category === activeCategory;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", isSelected ? "true" : "false");
    });
  }

  function buildGrid() {
    if (!gridEl) return;
    const fragment = document.createDocumentFragment();
    cardItems = allApps.map(function (app, index) {
      const item = createCard(app, index);
      fragment.appendChild(item);
      return item;
    });
    gridEl.textContent = "";
    gridEl.appendChild(fragment);
  }

  function applyCategoryFilter() {
    let visibleCount = 0;
    cardItems.forEach(function (item) {
      const show = activeCategory === "all" || item.dataset.category === activeCategory;
      item.hidden = !show;
      if (show) {
        visibleCount += 1;
        const img = item.querySelector("img");
        if (img && img.loading === "lazy") {
          img.loading = "eager";
        }
      }
    });

    if (countEl) {
      countEl.textContent = visibleCount + "こ";
    }
  }

  renderCategories();
  buildGrid();
  applyCategoryFilter();
})();
