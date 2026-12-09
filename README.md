# Personal Website

This repository contains the source for `https://lishehao.github.io/`.

## Project data

`data/projects.json` is the single source for project names, one-line summaries,
authorship, stacks, numbers (each with its source), links, room colors and demo
media. The homepage rooms (`portfolio/src/galleryProjects.js`) and the Projects
page (`layouts/projects/list.html`) render from it; repository READMEs and the
GitHub profile README copy their one-line summaries from it. Edit this file first.

## Stack

- Homepage: `portfolio/` — React / Vite Pocket Planet + per-project gallery.
- Case studies and resume retain their existing Hugo URLs. Hidden/draft project
  entries are not promoted into the gallery.
- Build homepage: `npm ci --prefix portfolio && npm run build --prefix portfolio`. The build also
  prerenders the English and Chinese homepages (SSR build of the same components) so
  they paint before the JS arrives; the client hydrates.
- Overlay tracked Pages output: `node portfolio/publish.mjs docs`.
- CI builds Hugo first, then overlays the same gallery into its `public/` artifact.
- Pages currently publishes `main:/docs`; publishing requires committing the
  generated overlay as well as source changes. Never overwrite the resume or
  remove case study directories to update the homepage.

- Static site generator: `Hugo`
- Theme: `PaperMod`
- Deploy target: `GitHub Pages`
- Generated output: `docs/` (legacy tracked publish directory)

## Important Paths

- `hugo.toml` — site configuration, menu, homepage profile block
- `content/about/index.md` — About page content
- `content/projects/` — project pages shown on the site
- `static/images/` — images served as-is
- `static/resume/index.html` — canonical resume page served at `/resume/`
- `themes/PaperMod/` — vendored theme files
- `docs/` — legacy generated site output still tracked for current GitHub Pages publishing
- `.github/workflows/hugo-build.yml` — source-based CI build that outputs `public/`

## Local Development

Preview locally:

```bash
hugo server -D
```

Build production output:

```bash
hugo --gc --minify
```

CI-style source build:

```bash
hugo --gc --minify --destination public
```

## Content Workflow

This site is bilingual: English stays at the root URL, and Chinese is generated under `/zh/`.

For translated pages, use sibling files in the same bundle, for example `index.md` and `index.zh.md`.

### Update homepage profile

Edit `hugo.toml` per language:

- `[languages.en.params.profileMode].title`
- `[languages.en.params.profileMode].subtitle`
- `[languages.zh.params.profileMode].title`
- `[languages.zh.params.profileMode].subtitle`
- shared image path in `imageUrl`

### Update About page

Edit both `content/about/index.md` and `content/about/index.zh.md`.

### Add a new project

Create a new project page with Hugo:

```bash
hugo new content/projects/my-project/index.md
```

Then fill in the generated English file and add a sibling `index.zh.md` if you want the page to be switchable in Chinese.

Recommended fields:

- `title`
- `summary`
- `tags`
- `weight`
- `draft`

Keep project pages focused on:

- what problem the project solves
- what you built
- technical choices / architecture
- outcome, limitations, and links

## Deployment

Current state: this site still publishes from `docs/`, so the normal deploy flow is:

1. Edit source files under `content/`, `static/`, `layouts/`, `assets/`, or `hugo.toml`
2. Rebuild with `hugo --gc --minify`
3. Commit both source changes and updated `docs/`
4. Push to `main`

GitHub Pages then serves the updated files from this repository.

A GitHub Actions build workflow is also included now. It builds the site from source into `public/` on every push and pull request. Once the repository Pages source is switched to GitHub Actions, `docs/` can be removed from version control.

## Maintenance Notes

- Do not edit files inside `docs/` by hand; they are generated.
- The canonical resume URL is `/resume/`; do not create language-specific duplicate resume files.
- `.hugo_build.lock` and local preview artifacts should never be committed.
- `themes/PaperMod/` is tracked directly in this repository, not as a submodule.
- If you change URLs or custom metadata, update `hugo.toml` first.

## License

The site's code (templates, styles, scripts and the `portfolio/` app) is under the
[MIT License](./LICENSE).

These are not covered by it:

- Writing, the resume, photos, illustrations, the Pocket Planet character art and
  demo videos: © Shehao Li, all rights reserved.
- `themes/PaperMod/`: MIT, see [its license](./themes/PaperMod/LICENSE).
- Fonts in `static/fonts/` (Anton, Figtree, Source Serif 4): SIL Open Font License 1.1.

Each project keeps its own license in its repository; `data/projects.json` records it.
