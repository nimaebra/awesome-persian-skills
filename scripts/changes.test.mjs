import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classify, outgoing } from './changes.mjs';

test('route changes and include both sides of renames', () => {
  assert.deepEqual(classify(['docs/setup.md']), { catalog: false, website: false });
  assert.deepEqual(classify(['website/src/app.ts']), { catalog: false, website: true });
  assert.deepEqual(classify(['categories/example/README.md']), { catalog: true, website: false });
  for (const files of [
    ['README.fa.md'],
    ['scripts/export_catalog.py'],
    ['categories/x', 'website/y'],
    ['unexpected'],
  ]) {
    assert.deepEqual(classify(files), { catalog: true, website: true });
  }
});
test('combine outgoing refs, ignore deletions and fail safe on missing history', () => {
  const ref = 'refs/heads/a 123 refs/heads/a 456';
  assert.deepEqual(
    outgoing(ref + '\nrefs/heads/b 000 refs/heads/b 789', 'origin', () => ['website/src/app.ts']),
    { catalog: false, website: true },
  );
  assert.deepEqual(
    outgoing(ref, 'origin', () => {
      throw new Error('unknown base');
    }),
    { catalog: true, website: true },
  );
});
