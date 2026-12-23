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

import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('branch names apply only to the same repository', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'pr-policy-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const event = join(dir, 'event.json'),
    output = join(dir, 'output');
  function run(ref, id) {
    const base = { repo: { id: 1 }, sha: 'HEAD' };
    writeFileSync(
      event,
      JSON.stringify({ pull_request: { base, head: { ref, repo: { id }, sha: 'HEAD' } } }),
    );
    return spawnSync(process.execPath, ['scripts/pr-policy.mjs'], {
      env: { ...process.env, GITHUB_EVENT_PATH: event, GITHUB_OUTPUT: output },
    });
  }
  assert.equal(run('patch-1', 1).status, 1);
  assert.equal(run('patch-1', 2).status, 0);
  assert.equal(run('codex/add-skill', 1).status, 0);
  assert.match(readFileSync(output, 'utf8'), /catalog=false\nwebsite=false/);
});
