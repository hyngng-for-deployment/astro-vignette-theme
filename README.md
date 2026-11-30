<div align="center">

  ## Vignette

  ![Vignette](public/default-og.png)

  **Live Demo:** [Vignette](https://hyngng-for-deployment.github.io/astro-vignette-theme/)

  An understated, typography-first Astro blog theme built for long-form reading, zero runtime CDN dependencies, and content-driven multilingual publishing.

  [![CI][badge-ci]][ci]&nbsp;
  [![License][badge-license]][license]&nbsp;
  [![Astro][badge-astro]][astro]

</div>

## Features

- **Design & UX** — 768px reading measure, desktop viewport frame, light/dark modes, smooth Swup page transitions, and 7 built-in UI locales.
- **Content & Structure** — Personas with dedicated archives, content-driven BCP 47 localization, and auto-generated table of contents.
- **Rich Text** — Shiki syntax highlighting, KaTeX math expressions, lazy-loaded Mermaid diagrams, and GFM with definition lists.
- **Discovery & Syndication** — Pagefind full-text search, per-persona RSS feeds, Giscus comments, and `llms.txt` generation.
- **System & Performance** — Zero runtime CDN dependencies, self-hosted `Reddit Mono` font, Workbox PWA offline caching, analytics integrations, and SEO metadata.

## Documentation

- [Getting Started](docs/getting-started.md) — Requirements, installation, and CLI commands
- [Configuration](docs/configuration.md) — Site settings, personas, localization, and styling
- [Writing Content](docs/writing-content.md) — Post structure, frontmatter fields, and Markdown extensions

## Design and Implementation Notes

- [Why I planned a new blog theme](https://hyngng.github.io/blog/reasons-to-make-blog/) — project goals and the move from Jekyll/Chirpy to Astro
- [Design philosophy](https://hyngng.github.io/blog/blog-design-concept/) — visual principles and the reasoning behind the main UI patterns
- [Technical notes](https://hyngng.github.io/blog/blog-technical-notes/) — implementation decisions for the frame, localization, feeds, `llms.txt`, and image sizing

[badge-ci]: https://github.com/hyngng-for-deployment/astro-vignette-theme/actions/workflows/ci.yml/badge.svg
[badge-license]: https://img.shields.io/badge/license-MIT-blue.svg
[badge-astro]: https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white
[ci]: https://github.com/hyngng-for-deployment/astro-vignette-theme/actions/workflows/ci.yml
[license]: LICENSE
[astro]: https://astro.build
