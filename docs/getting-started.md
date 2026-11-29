# Getting Started

## Requirements

- **Node.js** `>= 22.12.0`
- **npm**

## Installation & Development

```sh
npm install
npm run dev
```

The development server starts at `http://localhost:4321`.

## Commands

| Command | Description |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server (`localhost:4321`) |
| `npm run build` | Build production static site (`./dist/`) and Pagefind index |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Astro and TypeScript diagnostics (`astro check`) |
| `npm run test` | Run unit tests (`vitest run`) |

## Deployment (GitHub Pages)

1. Set `SITE.url` in `src/settings/site.settings.ts` to your site URL (and configure `base` in `astro.config.mjs` if deploying under a repository subpath).
2. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Run the **Deploy to GitHub Pages** workflow from the **Actions** tab (`.github/workflows/deploy.yml`).

