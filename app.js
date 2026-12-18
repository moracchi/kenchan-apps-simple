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
    medal: { emoji: "🪙", label: "メダル" },
    action: { emoji: "⚡", label: "アクション" },
    music: { emoji: "🎵", label: "おんがく" },
    drive: { emoji: "🚗", label: "ドライブ" },
    math: { emoji: "🔢", label: "そすう・かず" },
    calc: { emoji: "🧮", label: "でんたく" },
    tool: { emoji: "🧰", label: "ツール" }
  };

  // デバイス枠の種類ごとのラベル（日本語）
  const DEVICE_META = {
    handheld: { label: "ゲームき" },
    phone: { label: "スマホ" },
    laptop: { label: "ノートPC" },
    desktop: { label: "PCモニター" },
    tablet: { label: "タブレット" }
  };

  // カテゴリごとに相性のよいデバイス候補（一覧で見た目が偏らないように順番に割り当て）
  const CATEGORY_DEVICE_POOL = {
    medal: ["handheld", "desktop", "phone"],
    action: ["phone", "desktop", "handheld", "laptop"],
    music: ["phone", "handheld", "tablet"],
    birthday: ["tablet", "phone", "laptop"],
    drive: ["desktop", "laptop", "tablet"],
    school: ["laptop", "handheld", "tablet", "desktop", "phone"],
    math: ["tablet", "laptop", "desktop", "handheld", "phone"],
    calc: ["tablet", "phone", "laptop", "desktop"],
    tool: ["phone", "tablet", "desktop", "laptop"]
  };

  const DEFAULT_DEVICE_POOL = ["laptop", "phone", "tablet", "handheld", "desktop"];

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
   * アプリごとに表示するデバイス枠タイプを決定する
   * apps.js 側で device が明示指定されていればそれを優先し、
   * 未指定時はカテゴリ別の候補から隣り合うカードと被りにくいものを選ぶ
   */
  function resolveDeviceType(app, index, prevDevice, categoryCounters) {
    if (app.device && DEVICE_META[app.device]) {
      return app.device;
    }
    const pool = CATEGORY_DEVICE_POOL[app.category] || DEFAULT_DEVICE_POOL;
    const count = categoryCounters[app.category] || 0;
    categoryCounters[app.category] = count + 1;

    let chosen = pool[count % pool.length];
    if (chosen === prevDevice && pool.length > 1) {
      chosen = pool[(count + 1) % pool.length];
    }
    if (chosen === prevDevice) {
      chosen = DEFAULT_DEVICE_POOL[(index + 1) % DEFAULT_DEVICE_POOL.length];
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
        screen.appendChild(createEl("span", "device-glare"));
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
   * デバイス種別ごとの立体ガジェット枠（ノートPC・スマホ・タブレット・ゲーム機・PCモニター）を生成する
   */
  function createDeviceFrame(deviceType, app, index) {
    const frame = createEl("div", "device-frame device-" + deviceType);
    const screen = createScreenContent(app, index);

    if (deviceType === "laptop") {
      // ノートPC：上部ベゼル（Webカメラ＋LED）＋液晶＋アルミキーボード台座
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

      frame.appendChild(lid);
      frame.appendChild(base);
    } else if (deviceType === "phone") {
      // 横持ちスマホ：丸みのある本体＋ノッチピル＋画面下ホームバー
      const body = createEl("div", "phone-body");
      const island = createEl("span", "phone-island");
      island.setAttribute("aria-hidden", "true");
      const homeBar = createEl("span", "phone-home-bar");
      homeBar.setAttribute("aria-hidden", "true");
      screen.appendChild(homeBar);

      body.appendChild(island);
      body.appendChild(screen);
      frame.appendChild(body);
    } else if (deviceType === "desktop") {
      // デスクトップPCモニター：ミニブラウザバー付き画面＋スタンド
      const monitor = createEl("div", "desktop-monitor");
      const bar = createEl("div", "browser-bar");
      bar.setAttribute("aria-hidden", "true");

      const dots = createEl("span", "browser-dots");
      dots.appendChild(createEl("i", "dot-r"));
      dots.appendChild(createEl("i", "dot-y"));
      dots.appendChild(createEl("i", "dot-g"));

      const urlPill = createEl("span", "browser-url");
      bar.appendChild(dots);
      bar.appendChild(urlPill);

      const viewport = createEl("div", "desktop-viewport");
      viewport.appendChild(bar);
      viewport.appendChild(screen);

      const chin = createEl("div", "desktop-chin");
      chin.setAttribute("aria-hidden", "true");
      chin.appendChild(createEl("span", "desktop-power-led"));

      monitor.appendChild(viewport);
      monitor.appendChild(chin);

      const stand = createEl("div", "desktop-stand");
      stand.setAttribute("aria-hidden", "true");
      stand.appendChild(createEl("span", "desktop-neck"));
      stand.appendChild(createEl("span", "desktop-foot"));

      frame.appendChild(monitor);
      frame.appendChild(stand);
    } else if (deviceType === "handheld") {
      // 携帯ゲーム機：左右のカラフルコントローラー＋中央スクリーン
      const leftPad = createEl("div", "joycon joycon-left");
      leftPad.setAttribute("aria-hidden", "true");
      leftPad.appendChild(createEl("span", "jc-stick"));
      const dpad = createEl("span", "jc-dpad");
      dpad.appendChild(createEl("i"));
      dpad.appendChild(createEl("i"));
      dpad.appendChild(createEl("i"));
      dpad.appendChild(createEl("i"));
      leftPad.appendChild(dpad);

      const center = createEl("div", "handheld-center");
      center.appendChild(screen);

      const rightPad = createEl("div", "joycon joycon-right");
      rightPad.setAttribute("aria-hidden", "true");
      const buttons = createEl("span", "jc-abxy");
      buttons.appendChild(createEl("i", "btn-a"));
      buttons.appendChild(createEl("i", "btn-b"));
      buttons.appendChild(createEl("i", "btn-x"));
      buttons.appendChild(createEl("i", "btn-y"));
      rightPad.appendChild(buttons);
      rightPad.appendChild(createEl("span", "jc-stick"));

      frame.appendChild(leftPad);
      frame.appendChild(center);
      frame.appendChild(rightPad);
    } else {
      // タブレット（iPad風）：スリムベゼル＋カメラ＋ホームボタン風アクセント
      const body = createEl("div", "tablet-body");
      const cam = createEl("span", "tablet-camera");
      cam.setAttribute("aria-hidden", "true");
      const screenWrap = createEl("div", "tablet-screen-wrap");
      screenWrap.appendChild(screen);
      const home = createEl("span", "tablet-home");
      home.setAttribute("aria-hidden", "true");

      body.appendChild(cam);
      body.appendChild(screenWrap);
      body.appendChild(home);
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
    const devMeta = DEVICE_META[deviceType] || DEVICE_META.tablet;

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
    const categoryCounters = {};
    let prevDevice = "";

    cardItems = allApps.map(function (app, index) {
      const deviceType = resolveDeviceType(app, index, prevDevice, categoryCounters);
      prevDevice = deviceType;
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
