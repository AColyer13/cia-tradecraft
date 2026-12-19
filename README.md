# CIA Techniques and Training

A public-record research desk for what official and declassified sources say about CIA analytic training, structured techniques, and claims that outrun the documents. The Next.js app is a skeleton: a home page and a layout. The notes live in `research/` and are not served by the app.

The record in scope includes CIA’s FOIA and CREST reading room, *Studies in Intelligence*, Richards Heuer’s *Psychology of Intelligence Analysis* (1999), the 2009 *Tradecraft Primer*, Sherman Kent’s essays, the 1944 OSS *Simple Sabotage Field Manual*, CIA careers and training pages, the Church Committee reports, the Senate Select Committee on Intelligence’s 2014 study, and memoirs cleared by the Publications Review Board (memoir-tier only).

## Run locally

```bash
npm install
npm run dev
```

Open the home page at the URL the dev server prints. Production build:

```bash
npm run build
npm start
```

## GitHub Pages

The public desk is a zero-dependency static site compiled from `research/`. Node.js built-in modules are enough:

```bash
node scripts/build.js
```

That writes `_site/`, including `_site/.nojekyll`. Open `_site/index.html` through a local static server. Hash routes such as `#/p/structured-techniques` keep the site working under `https://acolyer13.github.io/cia-tradecraft/`.

## Research

`research/AGENTS.md` is the method. `research/program.md` is `DRAFT` / `BLOCKED`. The scripts in `research/lab/` are unconfigured, exit 2, and are not part of the app. Do not run them and do not add sources to `research/raw/`.

`research/research-brief.md` states the questions. Compiled notes, once filed, are in `research/wiki/`.
