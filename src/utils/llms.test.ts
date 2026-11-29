import { describe, it, expect, vi } from 'vitest';
import type { CollectionEntry } from 'astro:content';

vi.mock('astro:content', () => ({
  getCollection: () => Promise.resolve([]),
}));

import { buildLlmsTxt, buildLlmsData, LLMS_LOCALE, LLMS_MAX_POSTS_PER_PERSONA } from './llms';
import { getPersona, PERSONA_IDS } from '../settings/personas.settings';
import { SITE, defaultLocaleBcp47, supportedLocales } from '../settings/site.settings';
import { getSiteMeta } from './pageContext';
import { getPersonaPath, getPostPath } from './posts';

const ORIGIN = 'https://example.com';
const [PRIMARY_PERSONA, SECONDARY_PERSONA = PRIMARY_PERSONA] = PERSONA_IDS;
const OTHER_LOCALE = (LLMS_LOCALE as string) === 'ko-KR' ? 'en-US' : 'ko-KR';

function mockPost(
  id: string,
  overrides: {
    title?: string;
    date?: string;
    personas?: string[];
    draft?: boolean;
    description?: string;
    body?: string;
    lang?: string;
  } = {},
): CollectionEntry<'posts'> {
  return {
    id,
    data: {
      title: overrides.title ?? id,
      date: new Date(overrides.date ?? '2024-01-01T00:00:00Z'),
      personas: overrides.personas ?? [PRIMARY_PERSONA],
      draft: overrides.draft ?? false,
      description: overrides.description,
      body: overrides.body ?? '',
      lang: overrides.lang ?? id.split('/')[0],
      categories: [],
      tags: [],
    },
    body: overrides.body ?? '',
    render: () => Promise.resolve({} as never),
    collection: 'posts',
  } as unknown as CollectionEntry<'posts'>;
}

function build(posts: CollectionEntry<'posts'>[]) {
  return buildLlmsTxt({ origin: ORIGIN, posts });
}

describe('buildLlmsTxt', () => {
  it('emits title, hero description, default language and personas', () => {
    const text = build([mockPost(`${LLMS_LOCALE}/${PRIMARY_PERSONA}/2024-01-01-a`)]);

    expect(text).toContain(`# ${SITE.title}\n`);
    expect(text).toContain(`> ${getSiteMeta(LLMS_LOCALE).description}`);
    expect(text).toContain(`Default language: ${defaultLocaleBcp47}.`);
    const availLine = text.match(/Available locales: ([^.]+)\./)![1];
    expect(availLine).toBe(supportedLocales.join(', '));
    expect(text).toContain('## Sections\n');
    expect(text).toContain(`- [Home](${ORIGIN}/)`);
    expect(text).toContain(`- [RSS](${ORIGIN}/rss.xml)`);
    expect(text).toContain('## Personas\n');
    expect(text).toContain(
      `- [${PRIMARY_PERSONA}](${ORIGIN}${getPersonaPath(PRIMARY_PERSONA, LLMS_LOCALE)}): ${getPersona(PRIMARY_PERSONA, LLMS_LOCALE).description}`,
    );
  });

  it('groups posts by primary persona and links to the LLMS locale post path', () => {
    const firstId = `${LLMS_LOCALE}/${PRIMARY_PERSONA}/2024-01-01-hello`;
    const secondId = `${LLMS_LOCALE}/${SECONDARY_PERSONA}/2024-01-02-thought`;
    const text = build([
      mockPost(firstId, { title: 'Hello', personas: [PRIMARY_PERSONA] }),
      mockPost(secondId, { title: 'Thought', personas: [SECONDARY_PERSONA] }),
    ]);

    expect(text).toContain(`### ${PRIMARY_PERSONA}\n`);
    expect(text).toContain(`- [Hello](${ORIGIN}${getPostPath(firstId, PRIMARY_PERSONA, LLMS_LOCALE)}): `);
    expect(text).toContain(`### ${SECONDARY_PERSONA}\n`);
    expect(text).toContain(`- [Thought](${ORIGIN}${getPostPath(secondId, SECONDARY_PERSONA, LLMS_LOCALE)}): `);
  });

  it('caps post links per persona at the configured maximum', () => {
    const posts = Array.from({ length: LLMS_MAX_POSTS_PER_PERSONA + 5 }, (_, i) =>
      mockPost(`${LLMS_LOCALE}/${PRIMARY_PERSONA}/2024-01-${String(i + 1).padStart(2, '0')}-post`, {
        title: `Post ${i + 1}`,
        date: `2024-01-${String(i + 1).padStart(2, '0')}T00:00:00Z`,
      }),
    );

    const section = build(posts).split(`### ${PRIMARY_PERSONA}\n`)[1];
    const bullets = section.split('\n').filter((line) => line.startsWith('- ['));
    expect(bullets).toHaveLength(LLMS_MAX_POSTS_PER_PERSONA);
    expect(bullets[0]).toContain(`Post ${LLMS_MAX_POSTS_PER_PERSONA + 5}`);
  });

  it('falls back to body excerpt when description is missing', () => {
    const withDescId = `${LLMS_LOCALE}/${PRIMARY_PERSONA}/2024-01-01-with-desc`;
    const noDescId = `${LLMS_LOCALE}/${PRIMARY_PERSONA}/2024-01-02-no-desc`;
    const text = build([
      mockPost(withDescId, {
        title: 'With desc',
        description: 'Explicit description.',
      }),
      mockPost(noDescId, {
        title: 'No desc',
        body: 'First paragraph explaining the post.\n\nSecond paragraph.',
      }),
    ]);

    expect(text).toContain(`- [With desc](${ORIGIN}${getPostPath(withDescId, PRIMARY_PERSONA, LLMS_LOCALE)}): Explicit description.`);
    expect(text).toContain(`- [No desc](${ORIGIN}${getPostPath(noDescId, PRIMARY_PERSONA, LLMS_LOCALE)}): First paragraph explaining`);
  });

  it('appends an ellipsis only when the body excerpt is truncated', () => {
    const longId = `${LLMS_LOCALE}/${PRIMARY_PERSONA}/2024-01-01-long`;
    const shortId = `${LLMS_LOCALE}/${PRIMARY_PERSONA}/2024-01-02-short`;
    const text = build([
      mockPost(longId, {
        title: 'Long',
        body: `${'word '.repeat(60)}end.`,
      }),
      mockPost(shortId, {
        title: 'Short',
        body: 'A short body that fits within the limit.',
      }),
    ]);

    const longLine = text.split('\n').find((line) => line.startsWith('- [Long]'));
    expect(longLine).toMatch(/: .*\.\.\.$/);
    expect(text).toContain(
      `- [Short](${ORIGIN}${getPostPath(shortId, PRIMARY_PERSONA, LLMS_LOCALE)}): A short body that fits within the limit.`,
    );
    expect(text).not.toContain('within the limit...');
  });

  it('excludes drafts and posts in other locales', () => {
    const text = build([
      mockPost(`${LLMS_LOCALE}/${PRIMARY_PERSONA}/2024-01-01-draft`, { draft: true }),
      mockPost(`${OTHER_LOCALE}/${PRIMARY_PERSONA}/2024-01-01-other`),
    ]);

    expect(text).not.toContain(`### ${PRIMARY_PERSONA}\n\n-`);
    expect(text).not.toContain('other');
  });

  it('builds data layer with locale-consistent URLs', () => {
    const postId = `${LLMS_LOCALE}/${PRIMARY_PERSONA}/2024-01-01-a`;
    const doc = buildLlmsData({ origin: ORIGIN, posts: [mockPost(postId)] });
    expect(doc.availableLocales).toEqual(supportedLocales);
    for (const a of doc.personas) {
      expect(a.url).toBe(`${ORIGIN}${getPersonaPath(a.name, LLMS_LOCALE)}`);
    }
    const primarySection = doc.personaSections.find((s) => s.name === PRIMARY_PERSONA);
    expect(primarySection?.posts[0].url).toBe(`${ORIGIN}${getPostPath(postId, PRIMARY_PERSONA, LLMS_LOCALE)}`);
  });
});
