(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const categories = Array.isArray(window.APP_CATEGORIES) ? window.APP_CATEGORIES : [];
  const allApps = (Array.isArray(window.KENCHAN_APPS) ? window.KENCHAN_APPS : []).filter(
    function (app) {
      return app && !app.hidden && isSafeUrl(app.url);
    }
  );

  // カテゴリごとのアイコン絵文字と表示名マップ
  const CATEGORY_META = {
    all: { emoji: "✨", label: "ぜんぶ" },
    birthday: { emoji: "🎂", label: "たんじょうび" },
    school: { emoji: "🏫", label: "がっこう" },
    sanpo: { emoji: "🪐", label: "おさんぽ" },
    medal: { emoji: "🪙", label: "メダル" },
    action: { emoji: "⚡", label: "アクション" },
    music: { emoji: "🎵", label: "おんがく" },
    train: { emoji: "🚃", label: "でんしゃ" },
    drive: { emoji: "🚗", label: "ドライブ" },
    math: { emoji: "🔢", label: "そすう・かず" },
    calc: { emoji: "🧮", label: "でんたく" },
    tool: { emoji: "🧰", label: "ツール" }
  };

  // デバイス枠の種類ごとの表示ラベル（iPad・ノートPC の2種類）
  const DEVICE_META = {
    ipad: { label: "iPad" },
    laptop: { label: "ノートPC" }
  };

  // カテゴリごとの標準デバイス傾向（2列・3列・4列でも偏らないように自動調整と併用）
  const CATEGORY_PREFERRED_DEVICE = {
    sanpo: "laptop",
    medal: "ipad",
    action: "laptop",
    music: "ipad",
    birthday: "ipad",
    train: "ipad",
    drive: "laptop",
    school: "laptop",
    math: "ipad",
    calc: "ipad",
    tool: "laptop"
  };

  // カテゴリIDからラベルを引くための辞書を構築
  const categoryLabelMap = {};
  categories.forEach(function (cat) {
    if (cat && cat.id) {
      categoryLabelMap[cat.id] = cat.label || cat.id;
    }
  });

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

  /**
   * 外部リンクとして安全なHTTP/HTTPS URLか検証する
   */
  function isSafeUrl(value) {
    if (typeof value !== "string" || !value.trim()) return false;
    try {
      const parsed = new URL(value, window.location.href);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (_) {
      return false;
    }
  }

  /**
   * HTML要素をクラス名・テキスト付きで生成するヘルパー
   */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  /**
   * 再生・起動ボタン用の矢印SVGアイコンを生成する
   */
  function createPlayIcon() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "card-cta-icon");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M5.2 3.4L12.2 8L5.2 12.6V3.4Z");
    path.setAttribute("fill", "currentColor");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.2");
    path.setAttribute("stroke-linejoin", "round");

    svg.appendChild(path);
    return svg;
  }

  /**
   * 画像読み込み失敗時の代替プレースホルダーを生成する
   */
  function createFallbackThumb(title) {
    const fallback = createEl("div", "card-thumb-fallback", (title || "?").trim().charAt(0));
    fallback.setAttribute("aria-hidden", "true");
    return fallback;
  }

  /**
   * アプリごとに表示するデバイス枠（ipad / laptop）を決定する
   * apps.js で明示指定があれば優先し、未指定時はカテゴリ傾向をベースに
   * 同じデバイスが3連続以上しないようバランスよく割り当てる
   */
  function resolveDeviceType(app, index, state) {
    if (app.device === "ipad" || app.device === "tablet") {
      return "ipad";
    }
    if (app.device === "laptop" || app.device === "pc") {
      return "laptop";
    }

    // カテゴリごとの交互傾向をベースに、同じデバイスが3連続にならないよう調整
    const catCount = state.categoryCounts[app.category] || 0;
    state.categoryCounts[app.category] = catCount + 1;

    const base = CATEGORY_PREFERRED_DEVICE[app.category] || (index % 2 === 0 ? "ipad" : "laptop");
    let chosen = catCount % 2 === 0 ? base : base === "ipad" ? "laptop" : "ipad";

    if (state.lastDevice === chosen && state.streak >= 2) {
      chosen = chosen === "ipad" ? "laptop" : "ipad";
    }

    if (state.lastDevice === chosen) {
      state.streak += 1;
    } else {
      state.lastDevice = chosen;
      state.streak = 1;
    }

    return chosen;
  }

  /**
   * デバイス画面の中身（アプリ画像＋ガラス反射）を生成する
   */
  function createScreenContent(app, index) {
    const screen = createEl("div", "device-screen");

    if (app.image) {
      const img = document.createElement("img");
      const sep = app.image.indexOf("?") === -1 ? "?" : "&";
      img.src = config.assetVersion
        ? app.image + sep + "v=" + encodeURIComponent(config.assetVersion)
        : app.image;
      img.alt = (app.title || "アプリ") + " の画面";
      img.width = 1024;
      img.height = 640;
      img.decoding = "async";
      img.loading = index < 8 ? "eager" : "lazy";
      if (index < 6) {
        img.fetchPriority = "high";
      }
      img.addEventListener("error", function () {
        screen.textContent = "";
        screen.appendChild(createFallbackThumb(app.title));
        const glare = createEl("span", "device-glare");
        glare.setAttribute("aria-hidden", "true");
        screen.appendChild(glare);
      });
      screen.appendChild(img);
    } else {
      screen.appendChild(createFallbackThumb(app.title));
    }

    const glare = createEl("span", "device-glare");
    glare.setAttribute("aria-hidden", "true");
    screen.appendChild(glare);

    return screen;
  }

  /**
   * デバイス種別ごとの立体ガジェット枠（iPad・ノートPC）を生成する
   */
  function createDeviceFrame(deviceType, app, index) {
    const frame = createEl("div", "device-frame device-" + deviceType);
    const screen = createScreenContent(app, index);

    if (deviceType === "laptop") {
      // ノートPC：Webカメラ＆LED付きベゼル＋液晶＋アルミキーボード台座＋底面ゴム足
      const lid = createEl("div", "laptop-lid");
      const camBar = createEl("div", "laptop-camera");
      camBar.setAttribute("aria-hidden", "true");
      camBar.appendChild(createEl("span", "cam-lens"));
      camBar.appendChild(createEl("span", "cam-led"));
      lid.appendChild(camBar);
      lid.appendChild(screen);

      const base = createEl("div", "laptop-base");
      base.setAttribute("aria-hidden", "true");
      base.appendChild(createEl("span", "laptop-notch"));

      const feet = createEl("div", "laptop-feet");
      feet.setAttribute("aria-hidden", "true");
      feet.appendChild(createEl("span", "laptop-foot"));
      feet.appendChild(createEl("span", "laptop-foot"));

      frame.appendChild(lid);
      frame.appendChild(base);
      frame.appendChild(feet);
    } else {
      // iPad（横持ち）：アルミ外枠＋上辺中央フロントカメラ＋画面下ホームインジケーターバー
      const body = createEl("div", "ipad-body");
      const camBar = createEl("div", "ipad-camera");
      camBar.setAttribute("aria-hidden", "true");
      camBar.appendChild(createEl("span", "ipad-sensor"));
      camBar.appendChild(createEl("span", "ipad-lens"));

      const homeBar = createEl("span", "ipad-home-bar");
      homeBar.setAttribute("aria-hidden", "true");
      screen.appendChild(homeBar);

      body.appendChild(camBar);
      body.appendChild(screen);
      frame.appendChild(body);
    }

    return frame;
  }

  /**
   * アプリカード1枚分のDOMを構築する
   */
  function createCard(app, index, deviceType) {
    const catId = app.category || "tool";
    const catMeta = CATEGORY_META[catId] || { emoji: "🎮", label: catId };
    const catLabel = categoryLabelMap[catId] || catMeta.label;
    const devMeta = DEVICE_META[deviceType] || DEVICE_META.ipad;

    const li = createEl("li", "app-item");
    li.dataset.category = catId;
    li.dataset.device = deviceType;

    const link = createEl("a", "app-card");
    link.href = app.url;
    if (openInNewTab) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    // デバイス展示ステージ
    const stage = createEl("div", "card-stage");
    const deviceFrame = createDeviceFrame(deviceType, app, index);
    stage.appendChild(deviceFrame);

    // 情報エリア
    const body = createEl("div", "card-body");

    // カテゴリバッジ＋デバイス種別ラベル
    const metaRow = createEl("div", "card-meta");
    const badge = createEl("span", "card-badge");
    const badgeEmoji = createEl("span", "card-badge-emoji", catMeta.emoji);
    badgeEmoji.setAttribute("aria-hidden", "true");
    badge.appendChild(badgeEmoji);
    badge.appendChild(document.createTextNode(catLabel));

    const deviceTag = createEl("span", "card-device-tag", devMeta.label);
    metaRow.appendChild(badge);
    metaRow.appendChild(deviceTag);
    body.appendChild(metaRow);

    // タイトル
    const head = createEl("div", "card-head");
    const title = createEl("h2", "card-title", app.title || "");
    head.appendChild(title);
    body.appendChild(head);

    if (app.subtitle) {
      body.appendChild(createEl("p", "card-subtitle", app.subtitle));
    }

    if (app.description) {
      body.appendChild(createEl("p", "card-desc", app.description));
    }

    // 下部アクション行（カード全面タップ可能であることを直感的に伝える）
    const cardFooter = createEl("div", "card-footer");
    const cta = createEl("span", "card-cta");
    cta.appendChild(createEl("span", "card-cta-label", catId === "calc" || catId === "tool" ? "つかう" : "あそぶ"));
    cta.appendChild(createPlayIcon());
    cardFooter.appendChild(cta);
    body.appendChild(cardFooter);

    link.appendChild(stage);
    link.appendChild(body);
    li.appendChild(link);
    return li;
  }

  /**
   * カテゴリ絞り込みタブを描画する
   */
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
      const meta = CATEGORY_META[cat.id] || { emoji: "⭐", label: cat.label };
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-btn" + (cat.id === activeCategory ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", cat.id === activeCategory ? "true" : "false");
      btn.dataset.category = cat.id;

      const emojiSpan = createEl("span", "cat-emoji", meta.emoji);
      emojiSpan.setAttribute("aria-hidden", "true");
      btn.appendChild(emojiSpan);
      btn.appendChild(createEl("span", "cat-label", cat.label));

      btn.addEventListener("click", function () {
        if (activeCategory === cat.id) return;
        activeCategory = cat.id;
        updateCategorySelection();
        applyCategoryFilter(true);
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
    const state = {
      categoryCounts: {},
      lastDevice: "",
      streak: 0
    };

    cardItems = allApps.map(function (app, index) {
      const deviceType = resolveDeviceType(app, index, state);
      const item = createCard(app, index, deviceType);
      fragment.appendChild(item);
      return item;
    });

    gridEl.textContent = "";
    gridEl.appendChild(fragment);
  }

  function applyCategoryFilter(animate) {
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
        if (animate) {
          item.classList.remove("is-entering");
          // アニメーションを再発火させるためのリフロー
          void item.offsetWidth;
          item.classList.add("is-entering");
        }
      }
    });

    if (countEl) {
      countEl.textContent = visibleCount + "こ";
    }
  }

  renderCategories();
  buildGrid();
  applyCategoryFilter(false);
})();
