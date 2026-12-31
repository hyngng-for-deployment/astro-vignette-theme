# Configuration

## Site Settings

Edit `src/settings/site.settings.ts` to configure:

- **Site identity**: `SITE.title`, `themeName`, `description`, `username`, `url`, `timezone`, and `ogImage`. Change `url` from `https://example.com` before publishing; it is used to create canonical URLs, sitemap entries, RSS links, and absolute social/image metadata.
- **Posts and locales**: `postsPerPage`, the `defaultLocale` constant near the top of the file, and `SITE.llms.locale`. The default locale must have a matching `src/locales/{BCP-47}.ts` module. Additional post locales are discovered from frontmatter `lang` values.
- **CDN**: `cdn.imageBaseUrl` (leave empty to serve images locally)
- **Fonts**: `fonts.baseStack` (defaults to `Inter, system-ui, sans-serif`; code blocks use self-hosted `Reddit Mono` from `public/fonts/Reddit_Mono/`)
- **Analytics and comments**: `analytics` (GA4, GTM, GoatCounter, AdSense) and `comment` — analytics is disabled when IDs are empty and gated to production builds. Comments are shown when `comment.enabled` is `true` and use the selected `comment.provider` (`'giscus'`, `'utterances'`, or `'disqus'`, configured under `comment.giscus`, `comment.utterances`, or `comment.disqus`; provider IDs must also be filled in)
- **Webmaster verification**: `verification` (Google, Yandex, Baidu, Pinterest, Daum)
- **Social links and preconnects**: `social` and `resourceHints`
- **PWA**: `pwa.enabled` (Cache-First with build-stamped cache namespaces)

Optional analytics, comments, verification, CDN, and PWA settings can remain empty or disabled for a basic site. Enabling analytics or comments adds a runtime connection to the corresponding external service.

## Personas

Edit `src/settings/personas.settings.ts` to define personas (`PERSONAS`). Each object key is the persona ID used in URLs and post frontmatter. Each persona has an `avatar`, `social` links, and localized `description` strings. When renaming or removing a persona, update or remove every post that references its ID; unknown IDs fail content validation during the build. Avatar paths should be root-relative (for example, `/assets/img/avatars/me.svg`) or full URLs.

## Localization

Built-in UI translations live in `src/locales/` (`en-US.ts`, `ko-KR.ts`, `ja-JP.ts`, `zh-CN.ts`, `es-ES.ts`, `fr-FR.ts`, `ru-RU.ts`). The configured default locale must have a translation module or the app fails to initialize.

To publish a post in another language, set its `lang` to a valid BCP 47 tag (for example, `en-US`, `ko-KR`, or `zh-CN`). Supported locales and routes are derived from the default locale plus post frontmatter at build time. Add a matching `{BCP-47}.ts` module in `src/locales/` to translate the interface; without one, the post uses the default UI strings. Locale URL prefixes use the language code when unique and the full lower-case locale tag when multiple locales share a language; the default locale has no prefix.

## Styling

Global design tokens (colors, spacing, typography) are defined as CSS custom properties in `src/styles/global.css`.
