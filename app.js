(function () {
  "use strict";

  var allSoftware = [];
  var selectedCategory = "";
  var selectedStatus = "all";
  var selectedView = "grid";
  var visibleCount = 100;
  var pageSize = 100;

  var searchInput = document.getElementById("search-input");
  var filterSearchInput = document.getElementById("filter-search-input");
  var platformFilter = document.getElementById("platform-filter");
  var sortFilter = document.getElementById("sort-filter");
  var categoryChips = document.getElementById("category-chips");
  var statusTabs = document.getElementById("status-tabs");
  var softwareGrid = document.getElementById("software-grid");
  var resultCount = document.getElementById("result-count");
  var activeFilters = document.getElementById("active-filters");
  var loadMoreWrap = document.getElementById("load-more-wrap");
  var errorState = document.getElementById("error-state");
  var viewGridButton = document.getElementById("view-grid");
  var viewTableButton = document.getElementById("view-table");
  var reloadButton = document.getElementById("reload-catalog");
  var themeToggle = document.getElementById("theme-toggle");

  var appMetadata = {
    "decode-photo": { number: "01", role: "Editor de imagens", cleanName: "Photo", accent: "#3b82f6", iconBg: "#0f2042", icon: "decode-photo.png", appClass: "app-decode-photo", cmd: "cd apps/decode-photo && cargo run --release" },
    "decode-vector": { number: "02", role: "Ilustração vetorial", cleanName: "Vector", accent: "#ff6b4a", iconBg: "#3d1e15", icon: "decode-vector.png", appClass: "app-decode-vector", cmd: "cd apps/decode-vector && cargo run --release" },
    "decode-film": { number: "03", role: "Editor de vídeo", cleanName: "Film", accent: "#a855f7", iconBg: "#2d1645", icon: "decode-film.png", appClass: "app-decode-film", cmd: "cd apps/decode-film && cargo run --release" },
    "decode-light": { number: "04", role: "Biblioteca de fotos e RAW", cleanName: "Light", accent: "#f59e0b", iconBg: "#382305", icon: "decode-light.png", appClass: "app-decode-light", cmd: "cd apps/decode-light && cargo run --release" },
    "decode-pdf": { number: "05", role: "Banco de trabalho PDF", cleanName: "PDF", accent: "#00d2ff", iconBg: "#062b36", icon: "decode-pdf.png", appClass: "app-decode-pdf", cmd: "cd apps/decode-pdf && cargo run --release" },
    "decode-effect": { number: "06", role: "Motion graphics e VFX", cleanName: "Effect", accent: "#ff3b88", iconBg: "#3b0c1e", icon: "decode-effect.png", appClass: "app-decode-effect", cmd: "cd apps/decode-effect && cargo run --release" },
    "decode-design": { number: "07", role: "Diagramação e publicação", cleanName: "Design", accent: "#8b5cf6", iconBg: "#231545", icon: "decode-design.png", appClass: "app-decode-design", cmd: "cd apps/decode-design && cargo run --release" },
    "decode-fig": { number: "08", role: "Design de interfaces", cleanName: "Fig", accent: "#00e599", iconBg: "#053322", icon: "decode-fig.png", appClass: "app-decode-fig", cmd: "cd apps/decode-fig && cargo run --release" },
    "decode-sound": { number: "09", role: "Estação de áudio digital", cleanName: "Sound", accent: "#38bdf8", iconBg: "#082838", icon: "decode-sound.png", appClass: "app-decode-sound", cmd: "cd apps/decode-sound && cargo run --release" },
    "decode-word": { number: "10", role: "Processador de texto", cleanName: "Word", accent: "#60a5fa", iconBg: "#112242", icon: "decode-word.png", appClass: "app-decode-word", cmd: "cd apps/decode-word && cargo run --release" },
    "decode-deck": { number: "11", role: "Apresentações", cleanName: "Deck", accent: "#f43f5e", iconBg: "#380d17", icon: "decode-deck.png", appClass: "app-decode-deck", cmd: "cd apps/decode-deck && cargo run --release" },
    "decode-cad": { number: "12", role: "CAD e desenho técnico", cleanName: "CAD", accent: "#14b8a6", iconBg: "#092e29", icon: "decode-cad.png", appClass: "app-decode-cad", cmd: "git clone https://github.com/Kaiqueaurelio/decodecad.git && cd decodecad && cargo run --release" },
    "decode-grid": { number: "13", role: "Planilhas e dados", cleanName: "Grid", accent: "#22c55e", iconBg: "#093315", icon: "decode-grid.png", appClass: "app-decode-grid", cmd: "cd apps/decode-grid && cargo run --release" },
    "decode-craft": { number: "14", role: "Estúdio de IA generativa", cleanName: "Craft", accent: "#a855f7", iconBg: "#2e1065", icon: "decode-craft.png", appClass: "app-decode-craft", cmd: "cd apps/decode-craft && cargo run --release" },
    "decode-craftx": { number: "15", role: "Plataforma multimodal de IA", cleanName: "CraftX", accent: "#ec4899", iconBg: "#500724", icon: "decode-craftx.png", appClass: "app-decode-craftx", cmd: "cd apps/decode-craftx && cargo run --release" },
    "decode-clip": { number: "16", role: "Vídeo e IA", cleanName: "Clip", accent: "#06b6d4", iconBg: "#083344", icon: "decode-clip.png", appClass: "app-decode-clip", cmd: "cd apps/decode-clip && ./start.sh" },
    "decode-ani": { number: "17", role: "Animação 2D", cleanName: "Ani", accent: "#f97316", iconBg: "#431407", icon: "decode-ani.svg", appClass: "app-decode-ani", cmd: "git clone https://github.com/Kaiqueaurelio/decode-ani.git && cd decode-ani && cargo run --release" },
    "decode-texture": { number: "18", role: "Pintura de textura 3D", cleanName: "Texture", accent: "#0ea5e9", iconBg: "#082f49", icon: "decode-texture.svg", appClass: "app-decode-texture", cmd: "git clone https://github.com/Kaiqueaurelio/decode-texture.git && cd decode-texture && cargo run --release" },
    "decode-material": { number: "19", role: "Materiais procedurais", cleanName: "Material", accent: "#b45309", iconBg: "#451a03", icon: "decode-material.svg", appClass: "app-decode-material", cmd: "git clone https://github.com/Kaiqueaurelio/decode-material.git && cd decode-material && cargo run --release" },
    "decode-anything": { number: "20", role: "Exploração e criação de software", cleanName: "Anything", accent: "#6366f1", iconBg: "#1e1b4b", icon: "decode-anything.svg", appClass: "app-decode-anything", cmd: "git clone https://github.com/Kaiqueaurelio/decode-anything.git && cd decode-anything && cargo run --release" },
    "decode-loop": { number: "21", role: "Produção musical", cleanName: "Loop", accent: "#db2777", iconBg: "#500724", icon: "decode-loop.svg", appClass: "app-decode-loop", cmd: "git clone https://github.com/Kaiqueaurelio/decode-loop.git && cd decode-loop && cargo run --release" },
    "decode-stencil": { number: "22", role: "Preparação de corte", cleanName: "Stencil", accent: "#65a30d", iconBg: "#1a2e05", icon: "decode-stencil.svg", appClass: "app-decode-stencil", cmd: "git clone https://github.com/Kaiqueaurelio/decode-stencil.git && cd decode-stencil && cargo run --release" },
    "decode-font": { number: "23", role: "Gerenciador de fontes", cleanName: "Font", accent: "#94a3b8", iconBg: "#0f172a", icon: "decode-font.svg", appClass: "app-decode-font", cmd: "git clone https://github.com/Kaiqueaurelio/decode-font.git && cd decode-font && cargo run --release" },
    "decode-launcher": { number: "24", role: "Instalador e atualizador da suíte", cleanName: "Launcher", accent: "#fbbf24", iconBg: "#382905", icon: "decode-launcher.png", appClass: "app-decode-launcher", cmd: "cd launcher && cargo run --release -p decode-launcher" }
  };


  var appColors = {
    "decode-photo": "#2f7bf5", "decode-vector": "#e8573f", "decode-film": "#8b5cf6",
    "decode-light": "#f2a516", "decode-pdf": "#12a58a", "decode-effect": "#e0368f",
    "decode-design": "#7bb51c", "decode-fig": "#02da96", "decode-sound": "#14a9c4",
    "decode-word": "#4c6ef5", "decode-deck": "#f26b1d", "decode-cad": "#14a3c7",
    "decode-grid": "#1f9d55", "decode-craft": "#a855f7", "decode-craftx": "#ec4899",
    "decode-clip": "#06b6d4", "decode-ani": "#f97316", "decode-texture": "#0ea5e9",
    "decode-material": "#b45309", "decode-anything": "#6366f1", "decode-loop": "#db2777",
    "decode-stencil": "#65a30d", "decode-font": "#94a3b8", "decode-launcher": "#2d81ff"
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function safeUrl(value) {
    try {
      var parsed = new URL(value);
      return parsed.protocol === "https:" ? parsed.href : "";
    } catch (error) {
      return "";
    }
  }

  function getCategories() {
    var counts = {};
    allSoftware.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return Object.keys(counts)
      .sort(function (a, b) { return a.localeCompare(b, "pt-BR"); })
      .map(function (name) {
        return { name: name, count: counts[name] };
      });
  }

  function renderCategories() {
    if (!categoryChips) return;
    var categories = getCategories();
    var html = '<button class="category-chip ' + (selectedCategory === "" ? "active" : "") + '" type="button" data-category="">Todas <span class="chip-count">' + allSoftware.length + '</span></button>';
    categories.forEach(function (category) {
      html += '<button class="category-chip ' + (selectedCategory === category.name ? "active" : "") + '" type="button" data-category="' + escapeHtml(category.name) + '">' + escapeHtml(category.name) + '<span class="chip-count">' + category.count + '</span></button>';
    });
    categoryChips.innerHTML = html;

    var statTotal = document.getElementById("stat-total");
    if (statTotal) statTotal.textContent = String(allSoftware.length);
    var statCategories = document.getElementById("stat-categories");
    if (statCategories) statCategories.textContent = String(categories.length);
  }

  function statusMatches(item, status) {
    var stage = String(item.stage || "");
    if (status === "alpha") return /alpha/i.test(stage);
    if (status === "development") return /desenvolvimento/i.test(stage);
    if (status === "featured") return Boolean(item.featured);
    if (status === "utility") return item.kind === "Launcher";
    return true;
  }

  function renderStatusTabs() {
    if (!statusTabs) return;
    var statuses = [
      { id: "all", label: "ALL", count: allSoftware.length },
      { id: "alpha", label: "ALPHA", count: allSoftware.filter(function (i) { return statusMatches(i, "alpha"); }).length },
      { id: "development", label: "EM DESENVOLVIMENTO", count: allSoftware.filter(function (i) { return statusMatches(i, "development"); }).length },
      { id: "featured", label: "DESTAQUES", count: allSoftware.filter(function (i) { return statusMatches(i, "featured"); }).length },
      { id: "utility", label: "UTILITÁRIO", count: allSoftware.filter(function (i) { return statusMatches(i, "utility"); }).length }
    ];
    statusTabs.innerHTML = statuses.map(function (status) {
      return '<button type="button" class="status-tab ' + (selectedStatus === status.id ? "active" : "") + '" data-status="' + status.id + '" aria-pressed="' + String(selectedStatus === status.id) + '"><span>' + status.label + '</span><b>' + status.count + '</b></button>';
    }).join("");
  }

  var detectedOs = "linux";
  function detectUserPlatform() {
    var p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "";
    p = p.toLowerCase();
    if (p.indexOf("win") !== -1) return "windows";
    if (p.indexOf("mac") !== -1 || p.indexOf("iphone") !== -1 || p.indexOf("ipad") !== -1) return "macos";
    return "linux";
  }

  function getActiveOs() {
    var val = platformFilter ? platformFilter.value : "";
    if (val === "Windows") return "windows";
    if (val === "macOS") return "macos";
    if (val === "Linux") return "linux";
    return detectedOs;
  }

  function chooseAsset(item, os) {
    var BASE = "https://github.com/Kaiqueaurelio/decode-open-source-hub/releases/latest";
    var platformLinks = {
      windows: item.downloadWindowsExe || item.downloadWindows,
      macos: item.downloadMacOS,
      linux: item.downloadLinux
    };
    var url = platformLinks[os];

    // Never synthesize an asset filename: releases may not contain that package.
    // Use an explicitly configured download, otherwise send the user to the
    // release page where they can choose a real asset.
    if (url) {
      return {
        label: os === "windows" && item.downloadWindowsExe
          ? "↓ Baixar .exe (Windows)"
          : "↓ Baixar " + (os === "macos" ? "macOS" : os === "windows" ? "Windows" : "Linux"),
        url: url,
        version: "latest"
      };
    }

    if (!item.installers) {
      return { label: "Ver código-fonte", url: item.sourceUrl || BASE, version: "latest" };
    }
    return {
      label: "Ver instaladores",
      url: item.downloadUrl || BASE,
      version: "latest"
    };
  }

  function renderPlatformOptions() {
    if (!platformFilter) return;
    detectedOs = detectUserPlatform();
    var platforms = [];
    allSoftware.forEach(function (item) {
      (item.platforms || []).forEach(function (platform) {
        if (platforms.indexOf(platform) === -1) platforms.push(platform);
      });
    });
    platforms.sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
    var old = platformFilter.value;
    var html = '<option value="">Todas as plataformas</option>' + platforms.map(function (platform) {
      var isDetected = (platform.toLowerCase() === detectedOs);
      var label = platform + (isDetected ? " (Seu Sistema)" : "");
      return '<option value="' + escapeHtml(platform) + '">' + escapeHtml(label) + '</option>';
    }).join("");
    platformFilter.innerHTML = html;
    platformFilter.value = old || "";
  }

  function normalizeText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function getSearchTerms() {
    var fVal = filterSearchInput ? filterSearchInput.value : "";
    var sVal = searchInput ? searchInput.value : "";
    var raw = (fVal || sVal || "").trim();
    if (!raw) return [];
    return normalizeText(raw).split(/\s+/).filter(function (t) { return t.length > 0; });
  }

  function currentSearch() {
    var terms = getSearchTerms();
    return terms.join(" ");
  }

  function calculateScore(item, terms) {
    if (!terms.length) return 0;
    var nameNorm = normalizeText(item.name);
    var taglineNorm = normalizeText(item.tagline);
    var descNorm = normalizeText(item.description);
    var catNorm = normalizeText(item.category);
    var slugNorm = normalizeText(item.slug);
    var tagsNorm = normalizeText((item.tags || []).join(" "));

    var totalScore = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i];
      var matched = false;

      if (nameNorm.indexOf(t) !== -1) {
        totalScore += 35;
        if (nameNorm.indexOf(t) === 0 || nameNorm.indexOf(" " + t) !== -1) totalScore += 15;
        matched = true;
      }
      if (slugNorm.indexOf(t) !== -1) {
        totalScore += 25;
        matched = true;
      }
      if (tagsNorm.indexOf(t) !== -1) {
        totalScore += 20;
        matched = true;
      }
      if (taglineNorm.indexOf(t) !== -1) {
        totalScore += 12;
        matched = true;
      }
      if (catNorm.indexOf(t) !== -1) {
        totalScore += 10;
        matched = true;
      }
      if (descNorm.indexOf(t) !== -1) {
        totalScore += 6;
        matched = true;
      }

      if (!matched) return -1; // AND logic: every term must match somewhere
    }
    return totalScore;
  }

  function highlightMatches(text, terms) {
    if (!text) return "";
    var escaped = escapeHtml(text);
    if (!terms || !terms.length) return escaped;

    terms.forEach(function (term) {
      if (term.length < 2) return;
      var cleanTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      var re = new RegExp("(" + cleanTerm + ")", "gi");
      escaped = escaped.replace(re, '<mark class="search-match">$1</mark>');
    });
    return escaped;
  }

  function getFiltered() {
    var terms = getSearchTerms();
    var platform = platformFilter ? platformFilter.value : "";

    var scored = [];
    allSoftware.forEach(function (item) {
      var score = calculateScore(item, terms);
      if (terms.length > 0 && score < 0) return;
      if (selectedCategory && item.category !== selectedCategory) return;
      if (platform && (item.platforms || []).indexOf(platform) === -1) return;
      if (selectedStatus !== "all" && !statusMatches(item, selectedStatus)) return;
      scored.push({ item: item, score: score });
    });

    var sort = sortFilter ? sortFilter.value : "lineup";
    scored.sort(function (a, b) {
      if (terms.length > 0 && (sort === "featured" || sort === "lineup")) {
        return b.score - a.score;
      }
      if (sort === "lineup") return allSoftware.indexOf(a.item) - allSoftware.indexOf(b.item);
      if (sort === "name") return a.item.name.localeCompare(b.item.name, "pt-BR");
      if (sort === "name-desc") return b.item.name.localeCompare(a.item.name, "pt-BR");
      if (sort === "category") {
        var cat = a.item.category.localeCompare(b.item.category, "pt-BR");
        return cat || a.item.name.localeCompare(b.item.name, "pt-BR");
      }
      return Number(Boolean(b.item.featured)) - Number(Boolean(a.item.featured)) || a.item.name.localeCompare(b.item.name, "pt-BR");
    });

    return scored.map(function (s) { return s.item; });
  }

  function renderFiltersSummary() {
    if (!activeFilters) return;
    var labels = [];
    if (selectedCategory) labels.push(selectedCategory);
    if (platformFilter && platformFilter.value) labels.push(platformFilter.value);
    var statusLabel = { "alpha": "Alpha", "development": "Em desenvolvimento", "featured": "Destaques", "utility": "Utilitário" }[selectedStatus];
    if (statusLabel) labels.push(statusLabel);
    if (currentSearch()) labels.push("Busca: " + currentSearch());
    activeFilters.innerHTML = labels.map(function (label) {
      return '<span class="active-filter">' + escapeHtml(label) + '</span>';
    }).join("");
  }

  function getHeroImg(item) {
    return item && item.hero ? item.hero : "";
  }

  function getIconImg(item) {
    if (item && item.icon) return item.icon;
    var meta = item ? appMetadata[item.slug] : null;
    return "assets/app-icons/" + ((meta && meta.icon) || ((item && item.slug) + ".png"));
  }

  function getLegacyIcon(slug) {
    // Preserve for tests and fallback
    return "assets/app-icons/" + slug + ".png";
  }

  function cardMarkup(item, index) {
    var meta = appMetadata[item.slug] || {
      number: item.number || String(index + 1).padStart(2, "0"),
      role: item.category,
      cleanName: item.name.replace(/^Decode\s*/, ""),
      accent: "#2d81ff",
      iconBg: "#112242",
      icon: item.slug + ".png",
      appClass: "app-" + item.slug,
      cmd: "cargo run --release"
    };
    var iconSrc = getIconImg(item);
    var heroSrc = getHeroImg(item);
    var accentColor = meta.accent || "#2d81ff";
    var searchTerms = getSearchTerms();
    var media = heroSrc
      ? '<img class="card-hero-img" src="' + escapeHtml(heroSrc) + '" alt="Tela do ' + escapeHtml(item.name) + '" loading="lazy">'
      : '<span class="card-hero-fallback" style="background:' + (meta.iconBg || "#112242") + ';"><img class="card-hero-icon" src="' + escapeHtml(iconSrc) + '" alt="" loading="lazy"></span>';
    var availability = item.installers ? "Instaladores prontos" : "Código-fonte";
    return '<article class="software-card ' + meta.appClass + '" id="card-' + item.slug + '" data-slug="' + item.slug + '">'
      + '<div class="card-eyebrow"><span class="card-number" style="background:' + accentColor + ';">' + escapeHtml(meta.number) + '</span>'
      + '<span class="card-category">' + escapeHtml(item.category || meta.role) + '</span>'
      + '<a class="card-github-link" href="' + escapeHtml(item.sourceUrl) + '" target="_blank" rel="noopener noreferrer">GITHUB ↗</a></div>'
      + '<button type="button" class="card-media" data-open-modal="' + item.slug + '" aria-label="Explorar ' + escapeHtml(item.name) + '">' + media + '</button>'
      + '<div class="card-main-content">'
      + '  <div class="card-icon-box" style="background:' + (meta.iconBg || "rgba(255,255,255,0.06)") + '; border-color:' + accentColor + '33;">'
      + '    <img class="card-app-icon-img" src="' + escapeHtml(iconSrc) + '" alt="" loading="lazy">'
      + '  </div>'
      + '  <div class="card-title-group">'
      + '    <h3 class="card-title"><span class="brand-prefix">Decode</span><span class="craft-suffix" style="color:' + accentColor + ';">' + highlightMatches(meta.cleanName, searchTerms) + '</span></h3>'
      + '    <p class="card-tagline">' + highlightMatches(item.tagline || "", searchTerms) + '</p>'
      + '  </div>'
      + '</div>'
      + '<p class="card-meta-line"><span class="card-stage">' + escapeHtml(item.stage || "") + '</span>'
      + '<span class="card-availability">' + availability + '</span>'
      + (item.platforms || []).map(function (platform) { return '<span class="card-platform">' + escapeHtml(platform) + '</span>'; }).join("") + '</p>'
      + '<div class="card-action-bar">'
      + '  <button type="button" class="card-btn-explore" data-open-modal="' + item.slug + '">Explorar ' + escapeHtml(item.name) + ' →</button>'
      + '</div>'
      + '</article>';
  }

  function rowMarkup(item) {
    var meta = appMetadata[item.slug] || {
      number: "00",
      role: item.category,
      upstream: item.name,
      appClass: "app-" + item.slug
    };

    var iconSrc = getIconImg(item);
    var legacySrc = getLegacyIcon(item.slug);
    var currentOs = getActiveOs();
    var asset = chooseAsset(item, currentOs);

    return '<div class="software-row ' + meta.appClass + '" data-slug="' + item.slug + '">'
      + '<div class="table-app-cell">'
      + '  <img class="table-app-icon-img" src="' + iconSrc + '" alt="" loading="lazy" onerror="this.src=\'' + legacySrc + '\'">'
      + '  <div>'
      + '    <h3 class="table-title">' + highlightMatches(item.name, getSearchTerms()) + '</h3>'
      + '    <p class="table-tagline">' + highlightMatches(item.tagline || "", getSearchTerms()) + '</p>'
      + '  </div>'
      + '</div>'
      + '<div class="table-category">' + escapeHtml(item.category || "") + '</div>'
      + '<div class="table-status"><span class="pill-item pill-highlight">' + escapeHtml(item.stage || "") + '</span></div>'
      + '<div class="table-platforms">' + escapeHtml((item.platforms || []).join(" · ")) + '</div>'
      + '<div class="table-links">'
      + '  <a class="table-action-link table-action-download" href="' + escapeHtml(asset.url) + '" target="_blank" rel="noopener noreferrer">↓ Baixar</a>'
      + '  <button type="button" class="table-action-link" data-open-modal="' + item.slug + '">Detalhes ↗</button>'
      + '  <a class="table-action-link" href="' + escapeHtml(item.sourceUrl) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>'
      + '</div>'
      + '</div>';
  }

  function nextUpCardMarkup() {
    return '<div class="next-up-card">'
      + '<p class="hud-label text-faint">Em Breve</p>'
      + '<h3>Mais ferramentas <span>a caminho</span>.</h3>'
      + '<p>Diga o que construir a seguir, teste as compilações iniciais e acompanhe o desenvolvimento no GitHub da Decode Analytics.</p>'
      + '<div class="mt-auto" style="margin-top:auto; padding-top:24px;">'
      + '  <a class="next-up-btn" href="https://github.com/Kaiqueaurelio/decode-open-source-hub" target="_blank" rel="noopener noreferrer">'
      + '    <svg aria-hidden="true" width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>'
      + '    <span>Participe no GitHub</span>'
      + '  </a>'
      + '</div>'
      + '</div>';
  }

  function openModal(slug) {
    var item = allSoftware.find(function (i) { return i.slug === slug; });
    if (!item) return;
    var meta = appMetadata[slug] || {
      number: "00",
      role: item.category,
      upstream: item.name,
      cmd: "cargo run --release"
    };

    var modal = document.getElementById("app-modal");
    if (!modal) return;

    document.getElementById("modal-title").textContent = item.name;
    document.getElementById("modal-role").textContent = meta.number + " · " + meta.role + " · Suíte Decode";
    document.getElementById("modal-desc").textContent = item.description;
    var licenseEl = document.getElementById("modal-license");
    if (licenseEl) {
      var licenseText = item.license === "Ver repositório"
        ? "Licença: ainda não definida — uso e redistribuição não autorizados além da leitura do código."
        : "Licença: " + item.license + " — avisos e atribuição no repositório.";
      licenseEl.textContent = "";
      licenseEl.appendChild(document.createTextNode(licenseText + " "));
      if (item.licenseUrl) {
        var licenseLink = document.createElement("a");
        licenseLink.href = item.licenseUrl;
        licenseLink.target = "_blank";
        licenseLink.rel = "noopener noreferrer";
        licenseLink.textContent = "Ver licença ↗";
        licenseEl.appendChild(licenseLink);
      }
    }
    document.getElementById("modal-cmd").textContent = meta.cmd;
    var heroImg = document.getElementById("modal-hero-img");
    if (heroImg) {
      var heroSrc = getHeroImg(item);
      heroImg.src = heroSrc;
      heroImg.alt = heroSrc ? "Tela do " + item.name : "";
      heroImg.hidden = !heroSrc;
    }
    document.getElementById("modal-icon-img").src = getIconImg(item);
    document.getElementById("modal-github-link").href = item.sourceUrl;
    var currentOs = getActiveOs();
    var asset = chooseAsset(item, currentOs);
    var downloadBtn = document.getElementById("modal-download-link");
    if (downloadBtn) {
      downloadBtn.href = asset.url;
      downloadBtn.textContent = asset.label;
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    var modal = document.getElementById("app-modal");
    if (!modal) return;
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  function wireModalTriggers() {
    document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        openModal(btn.getAttribute("data-open-modal"));
      });
    });
  }

  function render() {
    var filtered = getFiltered();
    var toShow = filtered.slice(0, visibleCount);

    if (resultCount) {
      resultCount.textContent = filtered.length === allSoftware.length
        ? filtered.length + " programas"
        : filtered.length + " de " + allSoftware.length + " programas";
    }

    renderFiltersSummary();

    if (!softwareGrid) return;

    softwareGrid.classList.toggle("table-view", selectedView === "table");

    if (!filtered.length) {
      softwareGrid.innerHTML = '<div class="empty-state"><h3>Nenhum aplicativo encontrado</h3><p>Tente outra busca ou remova algum filtro.</p><button type="button" id="empty-clear" class="clear-button" style="margin-top:12px;">Limpar filtros</button></div>';
      if (loadMoreWrap) loadMoreWrap.hidden = true;
      var emptyClear = document.getElementById("empty-clear");
      if (emptyClear) emptyClear.addEventListener("click", clearFilters);
      return;
    }

    if (selectedView === "table") {
      softwareGrid.innerHTML = '<div class="table-heading"><span>APP</span><span>CATEGORIA</span><span>STATUS</span><span>PLATAFORMAS</span><span>AÇÕES</span></div>'
        + toShow.map(rowMarkup).join("");
    } else {
      var cardsHtml = toShow.map(function (item, idx) {
        return cardMarkup(item, allSoftware.indexOf(item));
      }).join("");

      if (toShow.length === allSoftware.length || selectedCategory === "") {
        cardsHtml += nextUpCardMarkup();
      }

      softwareGrid.innerHTML = cardsHtml;
    }

    wireModalTriggers();

    if (loadMoreWrap) {
      loadMoreWrap.hidden = filtered.length <= visibleCount;
      var loadMoreBtn = document.getElementById("load-more");
      if (loadMoreBtn && filtered.length > visibleCount) {
        loadMoreBtn.textContent = "Mostrar mais programas (" + (filtered.length - visibleCount) + ") ↓";
      }
    }
  }

  function syncSearch(value) {
    if (searchInput) searchInput.value = value;
    if (filterSearchInput) filterSearchInput.value = value;
    visibleCount = pageSize;
    render();
  }

  function clearFilters() {
    selectedCategory = "";
    selectedStatus = "all";
    if (searchInput) searchInput.value = "";
    if (filterSearchInput) filterSearchInput.value = "";
    if (platformFilter) platformFilter.value = "";
    if (sortFilter) sortFilter.value = "lineup";
    visibleCount = pageSize;
    renderCategories();
    renderStatusTabs();
    render();
  }

  function setCategory(category) {
    selectedCategory = category || "";
    visibleCount = pageSize;
    renderCategories();
    render();
    var lineupSec = document.getElementById("lineup") || document.getElementById("catalogo");
    if (lineupSec) lineupSec.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function setView(view) {
    selectedView = view === "table" ? "table" : "grid";
    if (viewGridButton) {
      viewGridButton.classList.toggle("active", selectedView === "grid");
      viewGridButton.setAttribute("aria-pressed", String(selectedView === "grid"));
    }
    if (viewTableButton) {
      viewTableButton.classList.toggle("active", selectedView === "table");
      viewTableButton.setAttribute("aria-pressed", String(selectedView === "table"));
    }
    render();
  }

  function setupTheme() {
    var stored = localStorage.getItem("decode-theme");
    if (stored === "dark" || stored === "light") {
      document.documentElement.setAttribute("data-theme", stored);
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme");
        var isDark = current === "dark" || (!current && window.matchMedia("(prefers-color-scheme: dark)").matches);
        var next = isDark ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("decode-theme", next);
      });
    }
  }

  function setupEvents() {
    // Global Keyboard Shortcuts (Notes-app style search)
    var isMac = /mac|iphone|ipad/i.test(navigator.userAgent || "");
    var kbdBadge = document.getElementById("search-kbd");
    if (kbdBadge) {
      kbdBadge.textContent = isMac ? "⌘K" : "Ctrl K";
    }

    document.addEventListener("keydown", function (e) {
      var isK = e.key && e.key.toLowerCase() === "k";
      var isCmdOrCtrl = e.metaKey || e.ctrlKey;
      var isSlash = e.key === "/";
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      var isEditable = tag === "input" || tag === "textarea" || (e.target && e.target.isContentEditable);

      if ((isCmdOrCtrl && isK) || (isSlash && !isEditable)) {
        e.preventDefault();
        var targetInput = searchInput || filterSearchInput;
        if (targetInput) {
          targetInput.focus();
          targetInput.select();
        }
      } else if (e.key === "Escape") {
        if (searchInput && document.activeElement === searchInput) {
          searchInput.value = "";
          syncSearch("");
          searchInput.blur();
        }
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", function (e) { syncSearch(e.target.value); });
    }
    if (filterSearchInput) {
      filterSearchInput.addEventListener("input", function (e) { syncSearch(e.target.value); });
    }
    var searchForm = document.getElementById("search-form");
    if (searchForm) {
      searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var lineup = document.getElementById("lineup") || document.getElementById("catalogo");
        if (lineup) lineup.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    if (platformFilter) {
      platformFilter.addEventListener("change", function () {
        visibleCount = pageSize;
        render();
      });
    }
    if (sortFilter) {
      sortFilter.addEventListener("change", function () {
        visibleCount = pageSize;
        render();
      });
    }

    if (statusTabs) {
      statusTabs.addEventListener("click", function (e) {
        var btn = e.target.closest(".status-tab");
        if (!btn) return;
        selectedStatus = btn.getAttribute("data-status") || "all";
        visibleCount = pageSize;
        renderStatusTabs();
        render();
      });
    }

    if (categoryChips) {
      categoryChips.addEventListener("click", function (e) {
        var btn = e.target.closest(".category-chip");
        if (!btn) return;
        setCategory(btn.getAttribute("data-category") || "");
      });
    }

    var clearBtn = document.getElementById("clear-filters");
    if (clearBtn) clearBtn.addEventListener("click", clearFilters);

    if (viewGridButton) viewGridButton.addEventListener("click", function () { setView("grid"); });
    if (viewTableButton) viewTableButton.addEventListener("click", function () { setView("table"); });

    if (reloadButton) {
      reloadButton.addEventListener("click", function () {
        loadCatalog();
      });
    }

    var loadMoreBtn = document.getElementById("load-more");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () {
        visibleCount += pageSize;
        render();
      });
    }

    var settingsModal = document.getElementById("settings-modal");
    var openSettings = document.getElementById("open-settings-modal");
    if (openSettings && settingsModal) {
      openSettings.addEventListener("click", function () {
        settingsModal.style.display = "flex";
        settingsModal.classList.add("active");
      });
      ["settings-close", "settings-done-btn"].forEach(function (id) {
        var btn = document.getElementById(id);
        if (btn) btn.addEventListener("click", function () {
          settingsModal.style.display = "none";
          settingsModal.classList.remove("active");
        });
      });
    }

    var modalClose = document.getElementById("modal-close");
    if (modalClose) modalClose.addEventListener("click", closeModal);
    var modalBackdrop = document.getElementById("app-modal");
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", function (e) {
        if (e.target === modalBackdrop) closeModal();
      });
    }

    var copyBtn = document.getElementById("copy-cmd");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var cmd = document.getElementById("modal-cmd").textContent;
        navigator.clipboard.writeText(cmd).then(function () {
          copyBtn.textContent = "COPIADO!";
          setTimeout(function () { copyBtn.textContent = "COPIAR"; }, 1800);
        });
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  }

  function loadCatalog() {
    if (errorState) errorState.hidden = true;

    function applyCatalog(data) {
      allSoftware = data;
      renderCategories();
      renderStatusTabs();
      renderPlatformOptions();
      render();
      if (errorState) {
        errorState.hidden = false;
        errorState.textContent = "Sem conexão: exibindo o último catálogo salvo.";
        errorState.setAttribute("role", "status");
      }
    }

    fetch("data/software.json", { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP error " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("Catálogo vazio ou inválido.");
        }
        allSoftware = data;
        try {
          localStorage.setItem("decode-catalog-cache", JSON.stringify(data));
          localStorage.setItem("decode-catalog-cache-time", new Date().toISOString());
        } catch (storageError) {
          console.warn("Não foi possível salvar cache do catálogo:", storageError);
        }
        renderCategories();
        renderStatusTabs();
        renderPlatformOptions();
        render();
        if (errorState) {
          errorState.hidden = true;
          errorState.textContent = "";
        }
      })
      .catch(function (err) {
        console.error("Falha ao carregar catálogo:", err);
        var cached = null;
        try {
          cached = JSON.parse(localStorage.getItem("decode-catalog-cache") || "null");
        } catch (storageError) {
          console.warn("Cache do catálogo indisponível:", storageError);
        }
        if (Array.isArray(cached) && cached.length > 0) {
          applyCatalog(cached);
          return;
        }
        allSoftware = [];
        if (errorState) {
          errorState.hidden = false;
          errorState.textContent = "Não foi possível carregar o catálogo. Verifique sua conexão e tente novamente.";
          errorState.setAttribute("role", "alert");
        }
        if (softwareGrid) softwareGrid.innerHTML = "";
        if (loadMoreWrap) loadMoreWrap.hidden = true;
        if (resultCount) resultCount.textContent = "Catálogo indisponível";
      });
  }

  // Expose global functions for testing / automation if needed
  window.setView = setView;
  window.renderStatusTabs = renderStatusTabs;

  // Initialize
  document.addEventListener("DOMContentLoaded", function () {
    setupTheme();
    setupEvents();
    loadCatalog();
  });
})();
