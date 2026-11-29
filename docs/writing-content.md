# Writing Content

Place `.md` or `.mdx` files under `posts/` (for example `posts/en/my-post.md`).

## Frontmatter Example

```yaml
---
title: Post Title
description: Short summary of the post.
personas: [About the theme]
date: 2026-01-01 12:00:00 +0900
lang: en
toc: true
math: false
mermaid: false
---
```

## Supported Markdown Extensions

- **KaTeX math**: `$inline$` and `$$block$$` (enabled per post with `math: true`)
- **Mermaid diagrams**: ```` ```mermaid ```` code blocks
- **Definition lists**: `remark-deflist`
- **GFM**: tables, footnotes, task lists, autolinks (`~~strikethrough~~` requires double tildes)
