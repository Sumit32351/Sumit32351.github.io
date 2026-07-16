# Sumit Chadgal — Personal Website

A fast, dependency-free personal site: part **knowledge hub** (resources & concepts organized by
topic) and part **portfolio/CV** (projects and resume). Built with plain HTML, CSS, and JS — no
build step — and deployed on GitHub Pages.

**Live site:** https://Sumit32351.github.io

## Structure

```
index.html          Home / landing
resources.html      Topic hub — cards grouped by topic, linking to articles
projects.html       Portfolio grid
resume.html         Experience, skills, education + PDF download
articles/
  _template.html    Copy this to create a new article
  example-topic.html  Sample article
404.html            Custom not-found page
assets/
  css/style.css     All styling + light/dark theming (CSS variables)
  js/main.js        Theme toggle + mobile nav
  img/              Images and favicon.svg
  resume.pdf        (add your own) downloadable CV
```

## Editing content

Everything marked with *italic grey placeholder text* (an `<mark class="ph">` in the HTML) is meant
to be replaced with your real content. Search the project for `class="ph"` to find them all. Key
things to fill in:

- **Bio / role** — `index.html` hero and `resume.html` summary.
- **Social links** — the footer on every page (email, GitHub, LinkedIn). Update the `href`s; they
  currently point at placeholders (`github.com/Sumit32351`, an empty LinkedIn URL).
- **Projects** — `projects.html` cards (name, description, tags, demo/source links).
- **Resume** — `resume.html`, and drop a `resume.pdf` into `assets/` for the download button.

## Adding a resource article

1. Copy `articles/_template.html` to `articles/your-slug.html`.
2. Fill in the `<title>`, description, headline, date, and body.
3. Add a card on `resources.html` linking to your new file.

The header and footer are copy-pasted into each page (there's no templating without a build step),
so if you change the nav or footer, update it across all pages to keep them consistent.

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
