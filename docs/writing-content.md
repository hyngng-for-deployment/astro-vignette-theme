# Writing Content

Place `.md` or `.mdx` files anywhere under `posts/`, commonly grouped by language (for example `posts/en/my-post.md`). The file name becomes the post slug; an optional leading `YYYY-MM-DD-` is removed from it.

## Frontmatter Example

```yaml
---
title: Post Title
description: Short summary of the post.
personas: [About the theme] # Must match a key in src/settings/personas.settings.ts
date: '2026-01-01 12:00:00 +0900' # Interpreted using SITE.timezone
lang: en-US # BCP 47; required
toc: true
math: false
mermaid: false
---
```

`title`, `date`, and `lang` are required. `personas` accepts one persona ID or a list of IDs and defaults to the first configured persona. The date is interpreted in `SITE.timezone`; include an explicit offset when the post time should not use that timezone. Other common optional fields include `last_modified_at`, `description`, `draft`, `categories`, `tags`, `og_image`, and `image`. Image paths must start with `/` or be full `https://` URLs. See `src/content.config.ts` for the complete schema.

Keep each post's `lang` and `personas` values consistent with the locale and persona configuration. A locale becomes available when used by a post, but translated interface text requires a corresponding `src/locales/{BCP-47}.ts` module. Invalid dates, locale tags, and unknown persona IDs can fail the content build.

## Supported Markdown Extensions

- **KaTeX math**: `$inline$` and `$$block$$` (enabled per post with `math: true`)
- **Mermaid diagrams**: ```` ```mermaid ```` code blocks
- **Definition lists**: `remark-deflist`
- **GFM**: tables, footnotes, task lists, autolinks (`~~strikethrough~~` requires double tildes)
