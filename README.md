# Sumit Chadgal — Personal Website

A fast, dependency-free personal site: a **portfolio/CV** where a project can have its own
in-depth **knowledge book** (an mdBook-style documentation section covering the design, concepts,
and lessons behind it). Built with plain HTML, CSS, and JS — no build step — and deployed on
GitHub Pages.

**Live site:** https://Sumit32351.github.io

## Structure

```
index.html          Home / landing
projects.html       Project list, with room to link each one's knowledge book
resume.html         Experience, skills, education + PDF download
404.html            Custom not-found page
projects/
  example-project/  Template knowledge book (mdBook-style), not linked
    toc.js          Chapter list (drives the sidebar + prev/next order)
    index.html      Introduction
    design.html     Design chapter
    design-data.html, design-tradeoffs.html   sub-sections
    learnings.html  What I learned
assets/
  css/style.css     All styling + light/dark theming (CSS variables)
  js/main.js        Theme toggle + footer year (all pages)
  js/book.js        Renders a book's sidebar, active page, prev/next, arrow-key nav
  img/              Images and favicon.svg
  resume.pdf        Downloadable one-page CV
  resume.tex        LaTeX source for resume.pdf
```

## Editing content

- **Intro, focus areas, skills** — `index.html`.
- **Projects** — `projects.html`, one box per project.
- **Resume** — `resume.html` is the web version. The "Download PDF" button serves
  `assets/resume.pdf`, built from `assets/resume.tex` with `tectonic assets/resume.tex`.
  Update both when something changes.
- **Profile links** — the footer of each page, and the top of `index.html` and `resume.html`.

`projects/example-project/` is a template for write-ups and isn't linked from the site. Text in
*italics* there (`<mark class="ph">` in the HTML) is meant to be replaced.

## Adding a project (with its knowledge book)

1. Copy the `projects/example-project/` folder to `projects/your-slug/`.
2. Edit `toc.js` — set the `title` and list your chapters. Order = reading order; `children`
   become indented sub-sections in the sidebar.
3. Create/rename the chapter `.html` files to match the `href`s in `toc.js`. The sidebar and the
   Previous/Next buttons are generated automatically by `book.js` — you don't hand-maintain them.
4. On `projects.html`, add a link to `projects/your-slug/index.html` in that project's box.

Inside a book you can navigate with the sidebar, the Prev/Next buttons, or the ← → arrow keys.

The main-site header/footer are copy-pasted into each top-level page (no templating without a build
step), so if you change the nav or footer, update it across `index.html`, `projects.html`, and
`resume.html` to keep them consistent.

## Run locally

No tooling needed — open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy (GitHub Pages)

Because the repo is named `Sumit32351.github.io`, it deploys as a **user site**:

1. Create a GitHub repo named exactly `Sumit32351.github.io`.
2. Push this project to the `main` branch.
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch
   `main`, folder `/ (root)`.
4. Wait a minute, then visit https://Sumit32351.github.io.

The `.nojekyll` file tells Pages to serve the files as-is (no Jekyll processing).
