// ── Types ────────────────────────────────────────────────

import { resolveCdnPath } from '../utils/cdn';
import { defaultLocaleBcp47, getLocaleEntry } from './site.settings';

export interface Social {
  email?: string;
  github?: string;
  twitter?: string;
  fediverse?: string; // '@user@domain.com'
  instagram?: string;
  website?: string;
}

// Social handle -> profile URL resolver registry.
// New platform: add a key to `Social` and an entry here (e.g. bluesky, facebook, mastodon, pinterest).
export const SOCIAL_PROFILE_URLS: Record<string, (handle: string) => string | undefined> = {
  github: (handle) => `https://github.com/${handle}`,
  twitter: (handle) => `https://x.com/${handle}`,
  instagram: (handle) => `https://instagram.com/${handle}`,
  website: (handle) => handle,
  fediverse: (handle) => {
    const match = handle.match(/^@?([^@]+)@([^@]+)$/);
    return match ? `https://${match[2]}/@${match[1]}` : undefined;
  },
};

export function getPersonaProfileUrls(persona: { social: Social }): string[] {
  return Object.entries(persona.social).flatMap(([key, handle]) => {
    if (!handle) return [];
    const resolve = SOCIAL_PROFILE_URLS[key];
    if (!resolve) return [];
    const url = resolve(handle);
    return url ? [url] : [];
  });
}

export function normalizeTwitterHandle(handle: string): string {
  return handle.startsWith('@') ? handle : `@${handle}`;
}

interface PersonaData {
  description: Partial<Record<string, string>>; // per-locale descriptions
  avatar: string;
  social: Social;
}

export type Persona = Omit<PersonaData, 'description'> & { name: PersonaId; description: string };

// ── Configuration ────────────────────────────────────────

export const PERSONA_PREFIX = '@';

// ── Persona map ───────────────────────────────────────────
// Reference in frontmatter by persona ID, e.g. 'About the theme'

export const PERSONAS = {

  'About the theme': {
    avatar: '/assets/img/avatars/avatar-art.svg',
    social: {},
    description: {
      'ko-KR': '이 테마에 대한 설명을 드립니다',
      'en-US': "A Closer Look at the Theme"
    },
  },

  'Additional details': {
    avatar: '/assets/img/avatars/avatar-blog.svg',
    social: {},
    description: {
      'ko-KR': '좀 더 자세한 설명을 드립니다',
      'en-US': "Some Additional Notes"
    },
  },

} satisfies Record<string, PersonaData>;

// ── Derived types ────────────────────────────────────────

// Use in content collection schema: z.enum(PERSONA_IDS)
export type PersonaId = keyof typeof PERSONAS;
export const PERSONA_IDS = Object.keys(PERSONAS) as [PersonaId, ...PersonaId[]];

// ── Helpers ──────────────────────────────────────────────

function resolvePersonaDescription(persona: PersonaData, lang?: string): string {
  const descriptions = persona.description;
  const entry = getLocaleEntry(lang);

  return descriptions[entry.bcp47] ?? descriptions[defaultLocaleBcp47] ?? '';
}

export function getPersona(name: string, lang?: string): Persona {
  const persona = PERSONAS[name as PersonaId];
  if (!persona) throw new Error(`Unknown persona: "${name}"`);
  return {
    ...persona,
    name: name as PersonaId,
    avatar: resolveCdnPath(persona.avatar),
    description: resolvePersonaDescription(persona, lang),
  };
}

export const ALL_PERSONAS = Object.entries(PERSONAS).map(([name, persona]) => ({
  ...persona,
  name: name as PersonaId,
}));
