import { execFileSync } from 'node:child_process';

export function classify(paths) {
  let catalog = false,
    website = false;
  for (const path of paths) {
    if (/^(README.*\.md|scripts\/.*\.py)$/.test(path)) {
      catalog = website = true;
    } else if (/^(categories\/|CONTRIBUTING\.md$|LICENSE$)/.test(path)) {
      catalog = true;
    } else if (/^(website\/|package\.json$|pnpm-|eslint\.|\.prettier)/.test(path)) {
      website = true;
    } else if (!/^(docs\/|.*\.md$|\.github\/(ISSUE_TEMPLATE\/|pull_request_template))/.test(path)) {
      catalog = website = true;
    }
  }
  return { catalog, website };
}

export function changed(base, head) {
  return execFileSync(
    'git',
    ['diff', '--no-renames', '--name-only', '-z', base, ...(head ? [head] : []), '--'],
    {
      encoding: 'utf8',
    },
  )
    .split('\0')
    .filter(Boolean);
}

export function outgoing(input, remote, diff = changed) {
  const paths = [];
  for (const line of input.trim().split('\n')) {
    const [, head, , base] = line.split(' ');
    if (!base || !head) return { catalog: true, website: true };
    if (/^0+$/.test(head)) continue;
    try {
      const start = /^0+$/.test(base)
        ? execFileSync('git', ['merge-base', head, 'refs/remotes/' + remote + '/main'], {
            encoding: 'utf8',
          }).trim()
        : base;
      paths.push(...diff(start, head));
    } catch {
      return { catalog: true, website: true };
    }
  }
  return classify(paths);
}
