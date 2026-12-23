import { appendFileSync, readFileSync } from 'node:fs';
import { changed, classify } from './changes.mjs';

const {
  pull_request: { head, base },
} = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
if (
  head.repo?.id === base.repo.id &&
  !/^(feat|fix|docs|catalog|chore|refactor|ci|codex|dependabot)\/.+/.test(head.ref)
) {
  throw new Error('Use an approved branch prefix, for example docs/ or feat/.');
}
const checks = classify(changed(base.sha + '...' + head.sha));
for (const [name, value] of Object.entries(checks))
  appendFileSync(process.env.GITHUB_OUTPUT, name + '=' + value + '\n');
