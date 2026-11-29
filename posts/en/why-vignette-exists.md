---
title: Why Vignette Exists
description: An understated Astro blog theme shaped by ownership, quiet typography, and a few deliberate departures from convention.

personas: [Additional details]

toc: true

date: 2026-11-29 12:00:00 +0900
last_modified_at: 2026-11-29 12:00:00 +0900

lang: en
---

A blog theme is usually judged by how quickly it makes an impression. Vignette is built around a quieter premise: a site meant for reading should feel settled, stay out of the way, and remain yours over time.

It draws on the practical strengths of classic static blog themes—full-text search, math, diagrams, offline support—while rethinking a few assumptions about how a personal site is organized, framed, and read.

## Ownership Over Rental

Hosting a static site on GitHub Pages or a plain web server is already a step away from platforms that change their terms, inject ads, or retire features without asking. Yet using a complex, actively maintained third-party theme often recreates a milder version of the same dependency: upstream updates alter layouts you liked, replace toggles with menus, or turn your own customizations into merge conflicts.

Vignette is meant to be owned rather than rented. Built on Astro, it compiles to plain static HTML with no runtime CDN dependencies. Fonts, KaTeX stylesheets, Mermaid diagrams, and Pagefind search all ship with the build output. Edits reflect in under a second while writing, and the finished site behaves the same way years later as it does today.

## Personas Instead of Categories

Topics on a personal blog rarely stay inside neat boundaries. A note about maintaining a site turns into an engineering post; an essay about technology drifts away from tutorials altogether. Rigid category trees tend to break down as a blog grows.

Instead of sorting posts into abstract buckets, Vignette organizes writing by **personas**—distinct editorial voices of the same author. Technical notes, essays, and visual work can share one domain, one search index, and one visual language, while each persona keeps its own feed, avatar, and filtered archive. When the organizing principle is the voice rather than the topic, variety feels natural.

## Quiet Restraint, Not an Empty Canvas

The web is already tiring. Readers arrive accustomed to banners, pop-ups, and interfaces competing for their attention. At the same time, stripping everything away until nothing remains leaves a page feeling unfinished rather than calm.

Vignette keeps the familiar structure of a blog so there is nothing new to learn, and places its departures only where they improve the reading experience. Information is present when needed, without asking for attention before it is wanted.

### The Frame

Borrowing from painting and photography, where a border and tonal contrast guide the eye inward toward the subject, Vignette surrounds the desktop viewport with a quiet 16-pixel frame. Essential controls—home, theme toggle, RSS, and the language switcher—sit in its corners, present at all times without intruding on the page. On smaller screens, where every pixel counts, it steps aside into a standard navigation bar.

### Metadata as a Colophon

When metadata sits at the top of an article—reading time, category labels, publication dates—it frames the piece before the first sentence is read. A five-minute post is read as light; a tagged post is read through its label.

Vignette moves that metadata to the bottom of the post. You meet the text first, unframed, and find the dates, word count, and license waiting at the end like a book's colophon or closing credits.

### Continuous Browsing

Numbered pagination treats a blog like an archive ledger. Vignette replaces page numbers with a single "Load more" card styled identically to the post cards above it, keeping browsing continuous and low-friction.

### One Accent Color

An achromatic palette keeps the surface calm in both light and dark modes. A single accent color is reserved for links, interactive states, and the active heading in the table of contents—just enough to orient the eye without tiring it.

## Built to Grow Without Friction

Writing in more than one language often means duplicating configs or wrestling with plugins. In Vignette, multilingual support is driven by the content itself: set `lang` in a post's frontmatter, and the build derives the route, locale metadata, and UI strings automatically.

If you want a place to write long-form text that loads quickly, works offline, and feels like it belongs to you rather than a platform, that is what Vignette is for.
