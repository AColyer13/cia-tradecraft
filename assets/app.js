(function () {
  "use strict";

  const TYPE_LABELS = {
    synthesis: "Synthesis",
    source: "Source",
    entity: "Entity",
    concept: "Concept",
    brief: "Brief",
    index: "Index",
    log: "Log",
  };

  const TYPE_ROUTES = {
    syntheses: "synthesis",
    sources: "source",
    entities: "entity",
    concepts: "concept",
  };

  const state = {
    corpus: null,
    pagesBySlug: new Map(),
    theme: "light",
    catalogFilter: "",
    searchType: "all",
  };

  const els = {
    main: document.getElementById("main"),
    toc: document.getElementById("toc"),
    shell: document.getElementById("shell"),
    nav: document.getElementById("site-nav"),
    navToggle: document.getElementById("nav-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    searchForm: document.getElementById("search-form"),
    searchInput: document.getElementById("search-input"),
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pageTitleForSlug(slug) {
    const page = state.pagesBySlug.get(slug);
    return page ? page.title : slug;
  }

  function replaceWikiLinks(text) {
    return String(text || "").replace(/\[\[([^\]]+)\]\]/g, function (_, raw) {
      return pageTitleForSlug(raw.split("|")[0].trim());
    });
  }

  function stripLite(text) {
    return replaceWikiLinks(text).replace(/\*([^*]+)\*/g, "$1");
  }

  function renderLite(text) {
    let out = escapeHtml(replaceWikiLinks(text));
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return out;
  }

  function clipSummary(text, limit) {
    const plain = stripLite(text || "");
    if (plain.length <= limit) return renderLite(text || "");
    return escapeHtml(plain.slice(0, limit).trim()) + "…";
  }

  function pluralLabel(type) {
    if (type === "synthesis") return "Syntheses";
    if (type === "source") return "Sources";
    if (type === "entity") return "Entities";
    if (type === "concept") return "Concepts";
    return TYPE_LABELS[type] || type;
  }

  function pageHref(slug) {
    return "#/p/" + encodeURIComponent(slug);
  }

  function currentRoute() {
    const raw = (location.hash || "#/").replace(/^#/, "") || "/";
    const [pathPart, queryPart] = raw.split("?");
    const parts = pathPart.split("/").filter(Boolean);
    const params = new URLSearchParams(queryPart || "");
    return { parts, params, path: "/" + parts.join("/") };
  }

  function setTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("cia-desk-theme", state.theme);
    els.themeToggle.textContent = state.theme === "dark" ? "Light" : "Dark";
  }

  function initTheme() {
    const saved = localStorage.getItem("cia-desk-theme");
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
      return;
    }
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }

  function setNav(name) {
    els.nav.querySelectorAll("a").forEach(function (link) {
      if (link.getAttribute("data-nav") === name) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    els.nav.classList.remove("open");
    els.navToggle.setAttribute("aria-expanded", "false");
  }

  function badge(page) {
    if (!page.statusKind) return "";
    const label = page.statusKind === "contested" ? "Contested" : page.statusKind === "drop" ? "Drop" : "Keep";
    return '<span class="badge ' + page.statusKind + '">' + label + "</span>";
  }

  function hideToc() {
    els.toc.hidden = true;
    els.toc.innerHTML = "";
    els.shell.classList.remove("has-toc");
  }

  function showToc(page) {
    const headings = (page.headings || []).filter(function (heading) {
      return heading.level === 2 || heading.level === 3;
    });
    if (headings.length < 3) {
      hideToc();
      return;
    }
    els.toc.hidden = false;
    els.shell.classList.add("has-toc");
    els.toc.innerHTML =
      "<h2>On this page</h2><ol>" +
      headings
        .map(function (heading) {
          return (
            '<li><a href="#/p/' +
            encodeURIComponent(page.slug) +
            '" data-target="' +
            escapeHtml(heading.id) +
            '">' +
            escapeHtml(heading.text) +
            "</a></li>"
          );
        })
        .join("") +
      "</ol>";
    els.toc.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        const target = document.getElementById(link.getAttribute("data-target"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderHome() {
    const brief = state.corpus.brief;
    const counts = state.corpus.counts;
    const syntheses = state.corpus.pages
      .filter(function (page) { return page.type === "synthesis"; })
      .sort(function (a, b) { return a.title.localeCompare(b.title); });

    els.main.innerHTML =
      '<section class="hero">' +
      '<p class="kicker">Research brief</p>' +
      "<h1>" + escapeHtml(brief.topic) + "</h1>" +
      '<p class="lede">' + renderLite(brief.scope) + "</p>" +
      '<div class="counts">' +
      '<span class="count">' + counts.syntheses + " syntheses</span>" +
      '<span class="count">' + counts.sources + " sources</span>" +
      '<span class="count">' + counts.entities + " entities</span>" +
      '<span class="count">' + counts.concepts + " concepts</span>" +
      "</div>" +
      '<ol class="questions">' +
      brief.questions
        .map(function (question) {
          return "<li><strong>Question " + escapeHtml(question.number) + ".</strong> " + renderLite(question.text) + "</li>";
        })
        .join("") +
      "</ol>" +
      "</section>" +
      '<section style="margin-top:1.2rem">' +
      '<p class="kicker">Syntheses</p>' +
      '<div class="grid">' +
      syntheses
        .map(function (page) {
          return (
            '<article class="hero-card"><a class="card-link" href="' +
            pageHref(page.slug) +
            '"><div class="meta-row">' +
            badge(page) +
            '</div><h2>' +
            escapeHtml(page.title) +
            "</h2><p>" +
            clipSummary(page.summary || page.status, 280) +
            "</p></a></article>"
          );
        })
        .join("") +
      "</div></section>";
    hideToc();
    setNav("home");
    document.title = "CIA Techniques and Training";
  }

  function catalogPages(type) {
    return state.corpus.pages
      .filter(function (page) { return page.type === type; })
      .sort(function (a, b) { return a.title.localeCompare(b.title); });
  }

  function renderCatalog(routeName) {
    const type = TYPE_ROUTES[routeName];
    const pages = catalogPages(type);
    const query = state.catalogFilter.trim().toLowerCase();
    const filtered = pages.filter(function (page) {
      if (!query) return true;
      return (page.title + " " + page.summary + " " + page.status + " " + page.slug)
        .toLowerCase()
        .includes(query);
    });

    els.main.innerHTML =
      '<section class="hero">' +
      '<p class="kicker">Catalog</p>' +
      "<h1>" + escapeHtml(routeName.charAt(0).toUpperCase() + routeName.slice(1)) + "</h1>" +
      "<p>" + pages.length + " compiled " + routeName + " from the wiki index and page files.</p>" +
      '<div class="filters">' +
      '<input id="catalog-filter" type="search" placeholder="Filter this catalog" value="' +
      escapeHtml(state.catalogFilter) +
      '">' +
      "</div></section>" +
      '<div class="catalog-list" style="margin-top:1rem">' +
      (filtered.length
        ? filtered
            .map(function (page) {
              return (
                '<article class="catalog-card"><a class="card-link" href="' +
                pageHref(page.slug) +
                '"><div class="meta-row">' +
                badge(page) +
                '<span class="file-no">' +
                escapeHtml(page.slug) +
                "</span></div><h2>" +
                escapeHtml(page.title) +
                "</h2><p>" +
                clipSummary(page.summary || page.status, 320) +
                "</p></a></article>"
              );
            })
            .join("")
        : '<p class="empty">No pages match that filter.</p>') +
      "</div>";

    const input = document.getElementById("catalog-filter");
    input.addEventListener("input", function () {
      state.catalogFilter = input.value;
      renderCatalog(routeName);
      const again = document.getElementById("catalog-filter");
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });

    hideToc();
    setNav(routeName);
    document.title = routeName.charAt(0).toUpperCase() + routeName.slice(1) + " · CIA Techniques and Training";
  }

  function renderArticle(slug) {
    const page = state.pagesBySlug.get(slug);
    if (!page) {
      els.main.innerHTML = '<p class="error">No compiled page exists for <code>' + escapeHtml(slug) + "</code>.</p>";
      hideToc();
      setNav("");
      document.title = "Missing page · CIA Techniques and Training";
      return;
    }

    const parentNav =
      page.type === "synthesis" ? "syntheses" :
      page.type === "source" ? "sources" :
      page.type === "entity" ? "entities" :
      page.type === "concept" ? "concepts" :
      page.type === "brief" ? "brief" :
      page.type === "index" ? "index" :
      page.type === "log" ? "log" : "";

    els.main.innerHTML =
      '<article class="article">' +
      '<header class="article-header">' +
      '<div class="meta-row">' +
      '<span class="chip">' + escapeHtml(TYPE_LABELS[page.type] || page.type) + "</span>" +
      badge(page) +
      '<span class="file-no">' + escapeHtml(page.path) + "</span>" +
      "</div>" +
      "<h1>" + escapeHtml(page.title) + "</h1>" +
      "</header>" +
      page.html +
      "</article>";

    showToc(page);
    setNav(parentNav);
    document.title = page.title + " · CIA Techniques and Training";
    window.scrollTo(0, 0);
  }

  function highlight(text, query) {
    const safe = escapeHtml(stripLite(text));
    if (!query) return safe;
    const pattern = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(pattern, "ig"), function (match) {
      return "<mark>" + match + "</mark>";
    });
  }

  function snippet(text, query) {
    const plain = stripLite(text);
    const lower = plain.toLowerCase();
    const index = lower.indexOf(query.toLowerCase());
    if (index === -1) return plain.slice(0, 220);
    const start = Math.max(0, index - 80);
    const end = Math.min(plain.length, index + query.length + 140);
    return (start > 0 ? "…" : "") + plain.slice(start, end) + (end < plain.length ? "…" : "");
  }

  function renderSearch(query) {
    const q = (query || "").trim();
    els.searchInput.value = q;
    const type = state.searchType;
    let results = [];
    if (q) {
      const needle = q.toLowerCase();
      results = state.corpus.pages.filter(function (page) {
        if (type !== "all" && page.type !== type) return false;
        return (page.title + " " + page.summary + " " + page.status + " " + page.text + " " + page.slug)
          .toLowerCase()
          .includes(needle);
      });
    }

    const filters = ["all", "synthesis", "source", "entity", "concept"]
      .map(function (value) {
        const label = value === "all" ? "All" : pluralLabel(value);
        return (
          '<button type="button" data-type="' +
          value +
          '" aria-pressed="' +
          (state.searchType === value ? "true" : "false") +
          '">' +
          label +
          "</button>"
        );
      })
      .join("");

    els.main.innerHTML =
      '<section class="hero">' +
      '<p class="kicker">Full-text search</p>' +
      "<h1>Search the record</h1>" +
      "<p>" +
      (q
        ? results.length + " page" + (results.length === 1 ? "" : "s") + " match “" + escapeHtml(q) + "”."
        : "Enter a term to search titles, statuses, and compiled page text.") +
      "</p>" +
      '<div class="filters" id="search-filters">' + filters + "</div>" +
      "</section>" +
      '<div class="catalog-list" style="margin-top:1rem">' +
      (q
        ? results.length
          ? results
              .map(function (page) {
                return (
                  '<article class="catalog-card search-hit"><a class="card-link" href="' +
                  pageHref(page.slug) +
                  '"><div class="meta-row">' +
                  '<span class="chip">' +
                  escapeHtml(TYPE_LABELS[page.type] || page.type) +
                  "</span>" +
                  badge(page) +
                  "</div><h2>" +
                  highlight(page.title, q) +
                  "</h2><p>" +
                  highlight(snippet(page.summary || page.text, q), q) +
                  "</p></a></article>"
                );
              })
              .join("")
          : '<p class="empty">No pages match that search.</p>'
        : "") +
      "</div>";

    document.getElementById("search-filters").addEventListener("click", function (event) {
      const button = event.target.closest("button[data-type]");
      if (!button) return;
      state.searchType = button.getAttribute("data-type");
      renderSearch(q);
    });

    hideToc();
    setNav("");
    document.title = (q ? "Search: " + q : "Search") + " · CIA Techniques and Training";
  }

  function render() {
    if (!state.corpus) return;
    const route = currentRoute();
    const head = route.parts[0] || "";

    if (!head) {
      renderHome();
      return;
    }
    if (head === "brief") {
      renderArticle("research-brief");
      return;
    }
    if (head === "index") {
      renderArticle("index");
      return;
    }
    if (head === "log") {
      renderArticle("log");
      return;
    }
    if (TYPE_ROUTES[head]) {
      renderCatalog(head);
      return;
    }
    if (head === "p" && route.parts[1]) {
      renderArticle(decodeURIComponent(route.parts[1]));
      return;
    }
    if (head === "search") {
      renderSearch(route.params.get("q") || "");
      return;
    }
    if (document.activeElement !== els.searchInput) {
      els.searchInput.value = "";
    }
    els.main.innerHTML = '<p class="error">That desk route is not in the compiled record.</p>';
    hideToc();
    setNav("");
  }

  function bind() {
    els.themeToggle.addEventListener("click", function () {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });
    els.navToggle.addEventListener("click", function () {
      const open = els.nav.classList.toggle("open");
      els.navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    const skip = document.getElementById("skip-link");
    if (skip) {
      skip.addEventListener("click", function (event) {
        event.preventDefault();
        els.main.focus();
      });
    }
    els.searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const q = els.searchInput.value.trim();
      location.hash = q ? "#/search?q=" + encodeURIComponent(q) : "#/search";
    });
    els.searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        els.searchForm.requestSubmit();
      }
    });
    window.addEventListener("hashchange", render);
  }

  function boot() {
    initTheme();
    bind();
    fetch("./data/corpus.json")
      .then(function (response) {
        if (!response.ok) throw new Error("Could not load compiled corpus");
        return response.json();
      })
      .then(function (corpus) {
        state.corpus = corpus;
        corpus.pages.forEach(function (page) {
          state.pagesBySlug.set(page.slug, page);
        });
        if (!location.hash) location.hash = "#/";
        render();
      })
      .catch(function (error) {
        els.main.innerHTML = '<p class="error">' + escapeHtml(error.message) + "</p>";
      });
  }

  boot();
})();
