export const groupSlugs: Record<string, string> = {
  'Language and literature': 'lang',
  'Documents and education': 'docs',
  'Development and localization': 'dev',
  'Speech and media': 'media',
  'Iranian ecosystem': 'iran',
};

export const isMcp = (s: { en: string; repository: string; name: string }) =>
  /mcp/i.test(`${s.en} ${s.repository} ${s.name}`);
export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u064b-\u065f\u0670\u0640\u200c\u200d]/g, '')
    .replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) % 16))
    .replace(/[\s_-]+/g, '');
}

interface SearchEntry {
  skill: { category: string; owner: string; install: boolean };
  group: string;
  mcp: boolean;
  text: string;
}

interface Filters {
  category?: string;
  group?: string;
  owner?: string;
  attr?: string;
  q?: string;
  desc?: boolean;
}

export function filterSkills<T extends SearchEntry>(
  entries: readonly T[],
  { category, group, owner, attr, q = '', desc }: Filters,
) {
  const terms = q.trim() ? q.trim().split(/\s+/).map(normalize).filter(Boolean) : [];

  const matches = entries.filter((entry) => {
    if (category && entry.skill.category !== category) return false;
    if (group && entry.group !== group) return false;
    if (owner && entry.skill.owner !== owner) return false;
    if (attr === 'cli' && !entry.skill.install) return false;
    if (attr === 'mcp' && !entry.mcp) return false;
    return terms.every((term) => entry.text.includes(term));
  });

  if (desc) matches.reverse();
  return matches;
}
