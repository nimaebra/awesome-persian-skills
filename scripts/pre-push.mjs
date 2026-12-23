import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { outgoing } from './changes.mjs';

const { catalog, website } = outgoing(readFileSync(0, 'utf8'), process.argv[2]);
const run = (bin, ...args) => execFileSync(bin, args, { stdio: 'inherit' });
if (catalog) {
  run('python3', '-B', 'scripts/check_catalog.py');
  run('python3', '-B', '-m', 'unittest', 'discover', '-s', 'scripts');
}
if (website) {
  run('pnpm', 'check');
  run('pnpm', 'test:unit');
}
