# Getting Started

## Requirements

- **Node.js** `>= 22.12.0`
- **npm**

## Installation & Development

```sh
npm ci
npm run dev
```

The development server starts at `http://localhost:4321` (or the next available port).

## Make It Your Site

The repository includes sample posts and two sample personas so the theme can be previewed immediately. Before publishing your own site:

1. Edit `src/settings/site.settings.ts`. Set `SITE.url` to the final public origin (for example, `https://username.github.io`) and update the title, description, timezone, and social metadata. The URL is used for canonical links, sitemap, RSS, and absolute image metadata; do not leave it at `https://example.com`.
2. Replace or edit the sample personas in `src/settings/personas.settings.ts`. Persona names are IDs used in post frontmatter, so keep every post's `personas` value in sync with the names you define.
3. Replace or remove the example posts under `posts/`. Every post needs a valid `title`, `date`, and BCP 47 `lang` value such as `en-US` or `ko-KR`. See [Writing Content](writing-content.md).
4. Run `npm run check`, `npm test`, and `npm run build`. Use `npm run preview` to inspect the generated site.

`defaultLocale` is configured near the top of `src/settings/site.settings.ts`. It must have a matching UI translation module in `src/locales/`. Other supported locales are discovered from post `lang` values. The default locale has no language prefix in its URLs.

## Commands

| Command | Description |
| :--- | :--- |
| `npm ci` | Install the locked dependencies |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the static site into `./dist/` and generate the Pagefind index |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Astro and TypeScript diagnostics (`astro check`) |
| `npm test` | Run unit tests (`vitest run`) |

## Deployment (GitHub Pages)

1. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Set `SITE.url` to the public origin in `src/settings/site.settings.ts`. For a project site such as `https://username.github.io/repository/`, the origin is `https://username.github.io`.
3. Run **Deploy to GitHub Pages** from the **Actions** tab (`.github/workflows/deploy.yml`). The workflow reads the Pages origin and base path and supplies them as `ASTRO_SITE` and `ASTRO_BASE`; you do not need to hard-code a repository subpath in `astro.config.mjs`.

The workflow is manually triggered. After it completes, open the deployment URL shown in the GitHub Pages environment.
