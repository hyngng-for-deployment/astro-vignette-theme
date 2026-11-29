# Configuration

## Site Settings

Edit `src/settings/site.settings.ts` to configure:

- **Basic info**: `title`, `description`, `url`, `timezone`, `ogImage`, `postsPerPage`
- **Default locale**: `defaultLocale` (currently `'en-US'`) and `llms.locale`
- **CDN**: `cdn.imageBaseUrl` (leave empty to serve images locally)
- **Fonts**: `fonts.baseStack` (defaults to `Inter, system-ui, sans-serif`; code blocks use self-hosted `Reddit Mono` from `public/fonts/Reddit_Mono/`)
- **Analytics & Comments**: `analytics` (GA4, GTM, GoatCounter, AdSense) and `giscus` — all disabled when empty and gated to production builds
- **Webmaster verification**: `verification` (Google, Yandex, Baidu, Pinterest, Daum)
- **PWA**: `pwa.enabled` (Cache-First with build-stamped cache namespaces)

## Personas

Edit `src/settings/personas.settings.ts` to define personas (`PERSONAS`). Each persona has an `avatar`, `social` links, and localized `description` strings. Posts reference persona IDs in their frontmatter `personas` field.

## Localization

Built-in UI translations live in `src/locales/` (`en-US.ts`, `ko-KR.ts`, `ja-JP.ts`, `zh-CN.ts`, `es-ES.ts`, `fr-FR.ts`, `ru-RU.ts`).

To write in any language, set `lang` in the post frontmatter (e.g., `lang: en`, `lang: ko`, `lang: ja`). Supported locales and routes are derived automatically at build time. To customize or add UI strings for a locale, add a `{BCP-47}.ts` module in `src/locales/`.

## Styling

Global design tokens (colors, spacing, typography) are defined as CSS custom properties in `src/styles/global.css`.
