#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const RESEARCH = path.join(ROOT, "research");
const WIKI = path.join(RESEARCH, "wiki");
const SITE_SRC = path.join(ROOT, "site");
const OUT = path.join(ROOT, "_site");

const TYPE_DIRS = {
  synthesis: path.join(WIKI, "syntheses"),
  source: path.join(WIKI, "sources"),
  entity: path.join(WIKI, "entities"),
  concept: path.join(WIKI, "concepts"),
};

const EXPECTED_COUNTS = {
  synthesis: 7,
  source: 93,
  entity: 49,
  concept: 11,
};

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function rimraf(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
}

function copyFile(from, to) {
  ensureDir(path.dirname(to));
  fs.copyFileSync(from, to);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "section";
}

function uniqueId(base, used) {
  let id = base;
  let n = 2;
  while (used.has(id)) {
    id = `${base}-${n}`;
    n += 1;
  }
  used.add(id);
  return id;
}

function listMarkdown(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs
    .readdirSync(dirPath)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => path.join(dirPath, name));
}

function firstHeading(markdown) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : "";
}

function extractStatus(markdown) {
  const match = markdown.match(/^Status:\s*(.+)$/m);
  return match ? match[1].trim() : "";
}

function statusKind(status) {
  const upper = status.toUpperCase();
  if (upper.includes("CONTESTED")) return "contested";
  if (upper.startsWith("DROP") || /\bDROP\b/.test(upper)) return "drop";
  if (upper.includes("KEEP")) return "keep";
  return "keep";
}

function stripMarkdown(markdown) {
  return markdown
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#+\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseIndexCatalog(markdown) {
  const catalog = {
    source: [],
    concept: [],
    entity: [],
    synthesis: [],
  };
  let current = null;
  const sectionMap = {
    Sources: "source",
    Concepts: "concept",
    Entities: "entity",
    Syntheses: "synthesis",
  };

  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^##\s+(.+)$/);
    if (heading) {
      current = sectionMap[heading[1].trim()] || null;
      continue;
    }
    if (!current) continue;
    const entry = line.match(/^- (.+?) — \[\[([^\]]+)\]\] — (.+)$/);
    if (!entry) continue;
    catalog[current].push({
      title: entry[1].trim(),
      slug: entry[2].trim(),
      summary: entry[3].trim(),
    });
  }
  return catalog;
}

function parseBrief(markdown) {
  const topic = (markdown.match(/^Topic:\s*(.+)$/m) || [])[1] || "CIA Techniques and Training";
  const scopeMatch = markdown.match(/## Scope\n\n?([\s\S]*?)(?=\n## )/) || markdown.match(/Scope:\s*([\s\S]*?)(?=\n## )/);
  let scope = "";
  if (markdown.includes("Scope:")) {
    const start = markdown.indexOf("Scope:");
    const end = markdown.indexOf("## Questions");
    scope = markdown.slice(start, end === -1 ? undefined : end).replace(/^Scope:\s*/, "").trim();
  } else if (scopeMatch) {
    scope = scopeMatch[1].trim();
  }
  const questions = [];
  const qBlock = markdown.split("## Questions")[1] || "";
  const qText = qBlock.split("## ")[0] || "";
  const qRe = /^(\d+)\.\s+(.+)$/gm;
  let match;
  while ((match = qRe.exec(qText))) {
    questions.push({ number: match[1], text: match[2].trim() });
  }
  const evidence = ((markdown.split("## Evidence")[1] || "").trim());
  return { topic, scope, questions, evidence, markdown };
}

function renderInline(text, ctx) {
  const slots = [];
  const stash = (html) => {
    const token = `\u0000${slots.length}\u0000`;
    slots.push(html);
    return token;
  };

  let out = escapeHtml(text);

  out = out.replace(/`([^`]+)`/g, (_, code) => stash(`<code>${code}</code>`));

  out = out.replace(/\[\[([^\]]+)\]\]/g, (_, raw) => {
    const slug = raw.split("|")[0].trim();
    const page = ctx.pagesBySlug.get(slug);
    if (!page) {
      ctx.unresolved.push(slug);
      return stash(`<span class="unresolved" title="Unresolved wiki link">[[${escapeHtml(slug)}]]</span>`);
    }
    const label = escapeHtml(page.title || slug);
    return stash(
      `<a class="wiki-link" href="#/p/${encodeURIComponent(slug)}" data-slug="${escapeHtml(slug)}">${label}</a>`
    );
  });

  out = out.replace(/https?:\/\/[^\s<]+/g, (url) => {
    let href = url;
    let trail = "";
    while (/[.,;:)]$/.test(href)) {
      trail = href.slice(-1) + trail;
      href = href.slice(0, -1);
    }
    return stash(
      `<a href="${href}" rel="noopener noreferrer">${href}</a>${trail}`
    );
  });

  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  out = out.replace(/\b(KEEP|CONTESTED|DROP|SUPERSEDED)\b/g, (word) => {
    const kind = word === "KEEP" ? "keep" : word === "DROP" ? "drop" : "contested";
    return `<span class="badge ${kind}">${word}</span>`;
  });

  out = out.replace(/\u0000(\d+)\u0000/g, (_, index) => slots[Number(index)]);
  return out;
}

function isTableDivider(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

function renderLog(markdown, ctx) {
  const items = markdown
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  return {
    html:
      '<ol class="log-list">' +
      items.map((line) => `<li>${renderInline(line, ctx)}</li>`).join("\n") +
      "</ol>",
    headings: [],
  };
}

function renderMarkdown(markdown, ctx) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  const headings = [];
  const usedIds = new Set();
  let i = 0;
  let sawTitle = false;

  const flushParagraph = (buffer) => {
    if (!buffer.length) return;
    const text = buffer.join(" ").trim();
    if (!text) return;
    if (/^Status:\s*/.test(text)) {
      html.push(`<p class="status-line">${renderInline(text, ctx)}</p>`);
    } else {
      html.push(`<p>${renderInline(text, ctx)}</p>`);
    }
  };

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      if (level === 1 && !sawTitle) {
        sawTitle = true;
        i += 1;
        continue;
      }
      const id = uniqueId(slugify(text), usedIds);
      headings.push({ level, text, id });
      html.push(`<h${level} id="${id}">${renderInline(text, ctx)}</h${level}>`);
      i += 1;
      continue;
    }

    if (isTableDivider(lines[i + 1] || "") && line.includes("|")) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      const thead = `<thead><tr>${headers
        .map((cell) => `<th>${renderInline(cell, ctx)}</th>`)
        .join("")}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map(
          (row) =>
            `<tr>${row.map((cell) => `<td>${renderInline(cell, ctx)}</td>`).join("")}</tr>`
        )
        .join("")}</tbody>`;
      html.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length) {
        if (!lines[i].trim()) {
          let peek = i + 1;
          while (peek < lines.length && !lines[peek].trim()) peek += 1;
          if (peek < lines.length && /^\s*[-*]\s+/.test(lines[peek])) {
            i = peek;
            continue;
          }
          break;
        }
        if (!/^\s*[-*]\s+/.test(lines[i])) break;
        items.push(lines[i].replace(/^\s*[-*]\s+/, ""));
        i += 1;
      }
      html.push(
        `<ul>${items.map((item) => `<li>${renderInline(item, ctx)}</li>`).join("")}</ul>`
      );
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length) {
        if (!lines[i].trim()) {
          let peek = i + 1;
          while (peek < lines.length && !lines[peek].trim()) peek += 1;
          if (peek < lines.length && /^\s*\d+\.\s+/.test(lines[peek])) {
            i = peek;
            continue;
          }
          break;
        }
        if (!/^\s*\d+\.\s+/.test(lines[i])) break;
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ""));
        i += 1;
      }
      html.push(
        `<ol>${items.map((item) => `<li>${renderInline(item, ctx)}</li>`).join("")}</ol>`
      );
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i += 1;
      }
      html.push(`<blockquote><p>${renderInline(quote.join(" "), ctx)}</p></blockquote>`);
      continue;
    }

    const para = [line.trim()];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !/^>\s?/.test(lines[i]) &&
      !(lines[i].includes("|") && isTableDivider(lines[i + 1] || ""))
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    flushParagraph(para);
  }

  return { html: html.join("\n"), headings };
}

function collectAllowlistedFiles() {
  const files = [];

  const briefPath = path.join(RESEARCH, "research-brief.md");
  if (!fs.existsSync(briefPath)) {
    throw new Error("Allowlisted file missing: research/research-brief.md");
  }
  files.push({
    abs: briefPath,
    rel: "research/research-brief.md",
    kind: "brief",
    type: "brief",
    slug: "research-brief",
  });

  const indexPath = path.join(WIKI, "index.md");
  if (!fs.existsSync(indexPath)) {
    throw new Error("Allowlisted file missing: research/wiki/index.md");
  }
  files.push({
    abs: indexPath,
    rel: "research/wiki/index.md",
    kind: "index",
    type: "index",
    slug: "index",
  });

  const logPath = path.join(WIKI, "log.md");
  if (fs.existsSync(logPath)) {
    files.push({
      abs: logPath,
      rel: "research/wiki/log.md",
      kind: "log",
      type: "log",
      slug: "log",
    });
  }

  for (const [type, dirPath] of Object.entries(TYPE_DIRS)) {
    const markdownFiles = listMarkdown(dirPath);
    if (markdownFiles.length !== EXPECTED_COUNTS[type]) {
      throw new Error(
        `Expected ${EXPECTED_COUNTS[type]} ${type} pages, found ${markdownFiles.length}`
      );
    }
    for (const abs of markdownFiles) {
      files.push({
        abs,
        rel: path.relative(ROOT, abs).split(path.sep).join("/"),
        kind: "wiki",
        type,
        slug: path.basename(abs, ".md"),
      });
    }
  }

  return files;
}

function buildCorpus() {
  const files = collectAllowlistedFiles();
  const pagesBySlug = new Map();
  const unresolved = [];

  for (const file of files) {
    const markdown = readText(file.abs);
    const title =
      file.kind === "log"
        ? "Wiki log"
        : firstHeading(markdown) || file.slug;
    pagesBySlug.set(file.slug, {
      slug: file.slug,
      title,
      type: file.type,
    });
  }

  const indexMarkdown = readText(path.join(WIKI, "index.md"));
  const catalog = parseIndexCatalog(indexMarkdown);
  const catalogBySlug = new Map();
  for (const entries of Object.values(catalog)) {
    for (const entry of entries) catalogBySlug.set(entry.slug, entry);
  }

  const pages = [];
  for (const file of files) {
    const markdown = readText(file.abs);
    const ctx = { pagesBySlug, unresolved };
    const rendered = file.kind === "log" ? renderLog(markdown, ctx) : renderMarkdown(markdown, ctx);
    const catalogEntry = catalogBySlug.get(file.slug);
    const status = extractStatus(markdown);
    const title =
      file.kind === "log" ? "Wiki log" : firstHeading(markdown) || file.slug;
    pages.push({
      slug: file.slug,
      title,
      type: file.type,
      kind: file.kind,
      path: file.rel,
      status,
      statusKind: status ? statusKind(status) : "",
      summary: catalogEntry ? catalogEntry.summary : "",
      headings: rendered.headings,
      html: rendered.html,
      text: stripMarkdown(markdown),
      bytes: Buffer.byteLength(markdown, "utf8"),
    });
  }

  const brief = parseBrief(readText(path.join(RESEARCH, "research-brief.md")));

  return {
    generatedAt: new Date().toISOString(),
    title: "CIA Techniques and Training",
    counts: {
      syntheses: pages.filter((page) => page.type === "synthesis").length,
      sources: pages.filter((page) => page.type === "source").length,
      entities: pages.filter((page) => page.type === "entity").length,
      concepts: pages.filter((page) => page.type === "concept").length,
      pages: pages.length,
    },
    brief: {
      topic: brief.topic,
      scope: brief.scope,
      questions: brief.questions,
      evidence: brief.evidence,
    },
    catalog,
    pages,
    unresolved: [...new Set(unresolved)],
  };
}

function writeIndexHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CIA Techniques and Training</title>
  <meta name="description" content="Public-record desk compiled from the research wiki on CIA techniques and training.">
  <link rel="icon" href="./assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="./assets/styles.css">
</head>
<body>
  <a class="skip-link" href="#/" id="skip-link">Skip to content</a>
  <header class="masthead">
    <div class="banner">
      <span>Public record desk</span>
      <span>Compiled from research/wiki</span>
    </div>
    <div class="topbar">
      <a class="brand" href="#/">
        <span class="brand-kicker">Declassified research file</span>
        <span class="brand-title">CIA Techniques and Training</span>
      </a>
      <form class="search-wrap" id="search-form" role="search">
        <label class="visually-hidden" for="search-input">Search the record</label>
        <input id="search-input" type="search" placeholder="Search syntheses, sources, entities, concepts" autocomplete="off">
      </form>
      <div class="toolbar">
        <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
        <button class="icon-btn" id="theme-toggle" type="button" aria-label="Toggle dark mode">Theme</button>
      </div>
    </div>
    <nav class="site-nav" id="site-nav" aria-label="Primary">
      <a href="#/" data-nav="home">Desk</a>
      <a href="#/brief" data-nav="brief">Brief</a>
      <a href="#/syntheses" data-nav="syntheses">Syntheses</a>
      <a href="#/sources" data-nav="sources">Sources</a>
      <a href="#/entities" data-nav="entities">Entities</a>
      <a href="#/concepts" data-nav="concepts">Concepts</a>
      <a href="#/index" data-nav="index">Index</a>
      <a href="#/log" data-nav="log">Log</a>
    </nav>
  </header>
  <div class="shell" id="shell">
    <main id="main" tabindex="-1"></main>
    <aside class="toc" id="toc" hidden></aside>
  </div>
  <footer class="site-footer">
    <p>This site publishes the compiled wiki in <code>research/</code>. It does not add claims beyond those files.</p>
    <p>Questions, statuses, and locators are taken from the research brief and wiki pages.</p>
  </footer>
  <noscript>
    <p class="error">This desk needs JavaScript to open the compiled wiki pages.</p>
  </noscript>
  <script src="./assets/app.js"></script>
</body>
</html>
`;
}

function verify(corpus) {
  const required = [
    path.join(OUT, "index.html"),
    path.join(OUT, ".nojekyll"),
    path.join(OUT, "assets", "styles.css"),
    path.join(OUT, "assets", "app.js"),
    path.join(OUT, "assets", "favicon.svg"),
    path.join(OUT, "data", "corpus.json"),
  ];
  for (const filePath of required) {
    if (!fs.existsSync(filePath)) {
      throw new Error(`Build verification failed: missing ${path.relative(ROOT, filePath)}`);
    }
  }

  const html = readText(path.join(OUT, "index.html"));
  if (!html.includes('href="./assets/styles.css"') || !html.includes('src="./assets/app.js"')) {
    throw new Error("Build verification failed: asset paths must be relative ./ paths");
  }
  if (html.includes('href="/') || html.includes('src="/')) {
    throw new Error("Build verification failed: absolute asset paths are not allowed");
  }

  if (corpus.counts.syntheses !== 7) throw new Error("Expected 7 syntheses");
  if (corpus.counts.sources !== 93) throw new Error("Expected 93 sources");
  if (corpus.counts.entities !== 49) throw new Error("Expected 49 entities");
  if (corpus.counts.concepts !== 11) throw new Error("Expected 11 concepts");
  if (corpus.unresolved.length) {
    throw new Error(`Unresolved wiki links: ${corpus.unresolved.join(", ")}`);
  }

  const structured = corpus.pages.find((page) => page.slug === "structured-techniques");
  if (!structured || structured.bytes < 120000 || structured.html.length < 50000) {
    throw new Error("structured-techniques synthesis did not compile fully");
  }
  if (!structured.headings.length) {
    throw new Error("structured-techniques is missing section headings");
  }

  const requiredSlugs = [
    "analyst-training",
    "heuer-biases",
    "myths",
    "structured-techniques",
    "research-brief",
    "index",
  ];
  for (const slug of requiredSlugs) {
    if (!corpus.pages.some((page) => page.slug === slug)) {
      throw new Error(`Missing compiled page: ${slug}`);
    }
  }
}

function main() {
  rimraf(OUT);
  ensureDir(OUT);
  ensureDir(path.join(OUT, "assets"));
  ensureDir(path.join(OUT, "data"));

  const corpus = buildCorpus();
  fs.writeFileSync(path.join(OUT, "index.html"), writeIndexHtml());
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
  fs.writeFileSync(path.join(OUT, "data", "corpus.json"), JSON.stringify(corpus));
  copyFile(path.join(SITE_SRC, "assets", "styles.css"), path.join(OUT, "assets", "styles.css"));
  copyFile(path.join(SITE_SRC, "assets", "app.js"), path.join(OUT, "assets", "app.js"));
  copyFile(path.join(SITE_SRC, "assets", "favicon.svg"), path.join(OUT, "assets", "favicon.svg"));

  verify(corpus);

  console.log(
    `Built ${corpus.counts.pages} pages into _site/ (` +
      `${corpus.counts.syntheses} syntheses, ${corpus.counts.sources} sources, ` +
      `${corpus.counts.entities} entities, ${corpus.counts.concepts} concepts)`
  );
}

main();
