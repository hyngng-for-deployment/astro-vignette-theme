---
title: Text and Typography
description: A showcase of headings, prose, lists, code blocks, math, diagrams, and media styling in Vignette.

personas: [About the theme]
start_with_ads: false

toc: true

date: 2019-08-08 11:33:00 +0800
last_modified_at: 2019-08-08 11:33:00 +0800

mermaid: true
math: true

lang: en
---

![](/assets/img/typography-hero.svg)
*Placeholder image*

## Headings

# H1 - Heading

## H2 - Heading

### H3 - Heading

#### H4 - Heading

##### H5 - Heading

###### H6 - Heading

## Paragraph

Good typography stays out of the way. Comfortable line length, balanced line height, and clear vertical rhythm let long-form writing breathe without calling attention to the layout itself.

Whether a post is a short note or a technical deep dive, consistent spacing between paragraphs, headings, and inline elements keeps the reading flow steady from the first sentence to the last.

## Lists

### Ordered list

1. Draft the post in Markdown or MDX
2. Configure frontmatter metadata and persona
3. Preview locally and publish

### Unordered list

- Typography
  - Headings and body rhythm
    - Inline code and links

### ToDo list

- [ ] Write content
  - [x] Set up frontmatter
  - [x] Add diagrams and math
  - [ ] Review layout on mobile

## Block Quote

> Good design is as little design as possible. Less, but better.

> A multi-line blockquote demonstrates how vertical spacing  
> and left-border styling behave across wrapped lines  
> within an editorial layout.

## Prompts

:::tip
Use `::youtube{id="..."}` or directive blocks to embed rich content directly in Markdown.
:::

:::info
This theme supports multi-language posts and persona-based filtering out of the box.
:::

:::warning
Make sure every post includes valid frontmatter fields such as `title` and `date`.
:::

:::danger
Do not edit generated files inside `dist/` directly — changes will be overwritten on the next build.
:::

## Tables

| Feature | Implementation | Status |
| :--- | :--- | ---: |
| Static Site Generation | Astro | Ready |
| Math Rendering | KaTeX | Ready |
| Diagrams | Mermaid | Ready |

## Links

Visit the [Astro documentation](https://docs.astro.build) or inspect the local preview at [http://localhost:4321](http://localhost:4321).

## Footnote

Clicking the footnote marker jumps to its definition[^footnote], and hovering previews the note inline[^fn-nth-2].

## Inline code

Use `npm run dev` to start the local development server.

## Code blocks

### Common

```text
posts/
├── ko/
│   └── text-and-typography.md
└── en/
```

### Specific Language

```ts
export function formatTitle(title: string): string {
  return title.trim();
}
```

### Styling Example

```css
article {
  line-height: 1.75;
  max-width: 72ch;
}
```

## Mathematics

Inline math renders seamlessly alongside prose, such as $E = mc^2$.

Block equations powered by [**KaTeX**](https://katex.org/):

$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}
$$

$$
\frac{n!}{k!(n-k)!} = \binom{n}{k}
$$

## Mermaid

```mermaid
graph TD;
    A[Markdown]-->B[Remark / Rehype];
    A-->C[Astro Content];
    B-->D[Static HTML];
    C-->D;
```

```mermaid
gantt
  title Theme Publishing Workflow
  Drafting   :a, 2026-01-01, 3d
  Review     :crit, b, after a, 2d
  Deployment :active, c, after b, 1d
```

## Images

### Default (with caption)

![Book spread illustration](/assets/img/typography-book-spread.svg)
*Full screen width and center alignment*

### Float to left

:left[![Calligraphy illustration](/assets/img/typography-calligraphy.svg)]{ .w-50 }
*Full screen width and center alignment*

Praesent maximus aliquam sapien. Sed vel neque in dolor pulvinar auctor. Maecenas pharetra, sem sit amet interdum posuere, tellus lacus eleifend magna, ac lobortis felis ipsum id sapien. Proin ornare rutrum metus, ac convallis diam volutpat sit amet. Phasellus volutpat, elit sit amet tincidunt mollis, felis mi scelerisque mauris, ut facilisis leo magna accumsan sapien. In rutrum vehicula nisl eget tempor. Nullam maximus ullamcorper libero non maximus. Integer ultricies velit id convallis varius. Praesent eu nisl eu urna finibus ultrices id nec ex. Mauris ac mattis quam. Fusce aliquam est nec sapien bibendum, vitae malesuada ligula condimentum.

### Float to right

:right[![Books illustration](/assets/img/typography-books.svg)]{ .w-50 }
*Full screen width and center alignment*

Praesent maximus aliquam sapien. Sed vel neque in dolor pulvinar auctor. Maecenas pharetra, sem sit amet interdum posuere, tellus lacus eleifend magna, ac lobortis felis ipsum id sapien. Proin ornare rutrum metus, ac convallis diam volutpat sit amet. Phasellus volutpat, elit sit amet tincidunt mollis, felis mi scelerisque mauris, ut facilisis leo magna accumsan sapien. In rutrum vehicula nisl eget tempor. Nullam maximus ullamcorper libero non maximus. Integer ultricies velit id convallis varius. Praesent eu nisl eu urna finibus ultrices id nec ex. Mauris ac mattis quam. Fusce aliquam est nec sapien bibendum, vitae malesuada ligula condimentum.

### Dark/Light mode & Shadow

The image below will toggle dark/light mode based on theme preference.

![Light mode illustration](/assets/img/typography-mode-light.svg){: .img-light .border }
![Dark mode illustration](/assets/img/typography-mode-dark.svg){: .img-dark }

## Video

### YouTube

::youtube{id="jNQXAC9IVRw"}

[^footnote]: Footnotes are automatically collected at the bottom of the article with a backlink to the reference.
[^fn-nth-2]: Hovering or tapping the reference marker displays a preview tooltip without scrolling away.
