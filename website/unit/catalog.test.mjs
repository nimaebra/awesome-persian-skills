import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize, filterSkills, isMcp } from '../src/search.ts';
import { catalogUrl } from '../src/navigation.ts';

test('normalize Persian and Arabic variants, joiners, digits and separators', () => {
  assert.equal(normalize('نِيم‌ فاصله-ك۱٢_A'), 'نیمفاصلهک12a');
});
const first = {
  skill: { category: 'writing', owner: 'a', install: true },
  group: 'lang',
  mcp: false,
  text: 'نیمفاصله edit',
};
const second = {
  skill: { category: 'writing', owner: 'b', install: false },
  group: 'lang',
  mcp: true,
  text: 'edit code',
};
const entries = [first, second];

test('combine terms and filters without reordering the source', () => {
  assert.deepEqual(
    filterSkills(entries, { q: 'EDIT نيم', category: 'writing', owner: 'a', attr: 'cli' }),
    [first],
  );
  assert.deepEqual(filterSkills(entries, { attr: 'mcp', group: 'lang' }), [second]);
  assert.deepEqual(filterSkills(entries, { owner: 'b', attr: 'cli' }), []);
  assert.deepEqual(filterSkills(entries, { desc: true }), [second, first]);
  assert.deepEqual(entries, [first, second]);
  assert.ok(isMcp({ name: 'demo', repository: 'example', en: 'An MCP server' }));
});
test('deep links keep search state and readable slashes without mutating filters', () => {
  const path = '/awesome-persian-skills/en/';
  const state = new URLSearchParams({ q: 'a & b' });
  assert.equal(catalogUrl(path, state, 'a/b'), path + '?q=a+%26+b&skill=a/b');
  assert.equal(state.has('skill'), false);
  assert.equal(catalogUrl(path, new URLSearchParams()), path);
});
