import { categories, skills } from './catalog.json';

type Skill = (typeof skills)[number];

const get = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;

const lang = document.documentElement.lang === 'fa' ? 'fa' : 'en';
const fa = lang === 'fa';
const t = (en: string, persian: string) => (fa ? persian : en);

const groupSlugs: Record<string, string> = {
  'Language and literature': 'lang',
  'Documents and education': 'docs',
  'Development and localization': 'dev',
  'Speech and media': 'media',
  'Iranian ecosystem': 'iran',
};

const isMcp = (s: Skill) => /mcp/i.test(`${s.en} ${s.repository} ${s.name}`);
const cliCommand = (s: Skill) => `npx skills add ${s.owner}/${s.repository} --skill ${s.name}`;
const cleanHint = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const search = get<HTMLInputElement>('#query');
const sidebarSlot = get('#sidebar-slot');
const nav = get('#categories');
const aside = get('#panel');
const sheet = get<HTMLDialogElement>('#sheet');
const rows = get('#rows');
const details = get('#details');
const langLink = get<HTMLAnchorElement>('#language');
const themeToggle = get<HTMLButtonElement>('#theme-toggle');
const viewToggleEl = get<HTMLElement>('.view-toggle');
const viewGridBtn = get<HTMLButtonElement>('#view-grid');
const viewListBtn = get<HTMLButtonElement>('#view-list');
const filterCliBtn = get<HTMLButtonElement>('#filter-cli');
const filterMcpBtn = get<HTMLButtonElement>('#filter-mcp');
const activeFiltersEl = get('#active-filters');
const mobileFilterLabel = get('#mobile-filter-label');
const defaultTitle = document.title;
const all = get('#label').textContent!;
const small = matchMedia('(max-width:959px)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

const byId = new Map(skills.map((s) => [s.id, s]));
const byKey = new Map(categories.map((c) => [c.key, c]));
const links = [...nav.querySelectorAll<HTMLAnchorElement>('[data-filter]')];
const groupTabs = [...document.querySelectorAll<HTMLButtonElement>('.group-tab')];
const groupNames = new Map(
  groupTabs
    .filter((b) => b.dataset.group)
    .map((b) => [b.dataset.group!, b.querySelector('.group-label')?.textContent || '']),
);
const catShortLabels = new Map(
  links
    .filter((l) => l.dataset.filter)
    .map((l) => [l.dataset.filter!, l.querySelector('span:not(.cat-count)')?.textContent || '']),
);

const originalRow = get<HTMLElement>('.row');
const report = get<HTMLAnchorElement>('#report');
const reportBase = report.href;
const otherLanguage = langLink.href;
const fallback = 'ترجمه در دست تهیه است. ';

let state = new URLSearchParams(location.search);
let selected: Skill | undefined;
let trigger: HTMLElement | null = null;
let navOpen = false;
let copyFeedbackTimer: number | undefined;
let toastTimer: number | undefined;

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u064b-\u065f\u0670\u0640\u200c\u200d]/g, '')
    .replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) % 16))
    .replace(/[\s_-]+/g, '');
}

function showSummary(caption: HTMLElement, skill: Skill) {
  caption.textContent = skill[lang];
  caption.dir = fa ? 'rtl' : 'ltr';
  if (fa && !skill.fa) {
    const english = document.createElement('bdi');
    english.lang = 'en';
    english.dir = 'ltr';
    english.textContent = skill.en;
    caption.replaceChildren(fallback, english);
  }
}

const index = skills.map((skill, i) => {
  const cat = byKey.get(skill.category)!;
  const slug = groupSlugs[cat.groupEn] || 'other';
  const mcp = isMcp(skill);
  const text = [
    skill.name,
    skill.owner,
    skill.repository,
    skill.author,
    skill.fa,
    skill.en,
    cat.fa,
    cat.en,
    mcp ? 'mcp' : '',
    skill.install ? 'cli npx' : '',
  ]
    .map(normalize)
    .join(' ');

  const row = (rows.children[i] as HTMLElement) || (originalRow.cloneNode(true) as HTMLElement);
  row.dataset.id = skill.id;
  row.dataset.category = skill.category;
  row.dataset.group = slug;

  const catBadge = row.querySelector<HTMLElement>('.cat-badge')!;
  catBadge.dataset.group = slug;
  catBadge.querySelector('.cat-name')!.textContent = catShortLabels.get(cat.key) || cat[lang];

  row.querySelector<HTMLElement>('.badge-cli')!.hidden = !skill.install;
  row.querySelector<HTMLElement>('.badge-mcp')!.hidden = !mcp;
  const verBadge = row.querySelector<HTMLElement>('.badge-ver')!;
  verBadge.hidden = !skill.version;
  verBadge.textContent = skill.version;

  const cardLink = row.querySelector<HTMLAnchorElement>('.card-link')!;
  cardLink.dataset.id = skill.id;
  cardLink.href = '?skill=' + skill.id;
  cardLink.querySelector('.name')!.textContent = skill.name;

  showSummary(row.querySelector<HTMLElement>('.summary')!, skill);

  const ownerBtn = row.querySelector<HTMLButtonElement>('.owner-btn')!;
  ownerBtn.dataset.owner = skill.owner;
  ownerBtn.querySelector('.owner')!.textContent = skill.owner;

  const copyBtn = row.querySelector<HTMLButtonElement>('.quick-copy')!;
  copyBtn.dataset.copyId = skill.id;
  copyBtn.hidden = !skill.install;

  const sourceLink = row.querySelector<HTMLAnchorElement>('.quick-source')!;
  sourceLink.href = skill.source;
  sourceLink.hidden = skill.install;

  return { skill, row, text, group: slug, mcp };
});

function url(params: URLSearchParams) {
  const query = params.toString().replaceAll('%2F', '/');
  return location.pathname + (query ? '?' + query : '');
}

function withSkill(id: string) {
  const params = new URLSearchParams(state);
  params.set('skill', id);
  return url(params);
}

function announce(text: string) {
  const status = get('#status');
  status.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => (status.textContent = ''), 2200);
}

async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    announce(t('Copied to clipboard', 'کپی شد'));
  } catch {
    window.prompt(t('Copy this text', 'متن را کپی کنید'), value);
  }
}

function applyTheme(theme: 'light' | 'dark', persist = true) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute(
    'aria-label',
    isDark
      ? t('Switch to light theme', 'تغییر به پوستهٔ روشن')
      : t('Switch to dark theme', 'تغییر به پوستهٔ تیره'),
  );
  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = isDark ? '#111315' : '#FAF8F5';
  if (persist) {
    try {
      localStorage.setItem('aps-theme', theme);
    } catch {}
  }
}

const easeOut = 'cubic-bezier(0.23, 1, 0.32, 1)';

function captureVisibleRects(limit = 22) {
  const rects = new Map<HTMLElement, DOMRect>();
  for (const child of rows.children) {
    for (const anim of child.getAnimations()) anim.cancel();
    if (rects.size >= limit || !(child instanceof HTMLElement)) continue;
    const rect = child.getBoundingClientRect();
    if (rect.bottom >= -120 && rect.top <= window.innerHeight + 120) {
      rects.set(child, rect);
    }
  }
  return rects;
}

function animateLayoutFlip(
  beforeRects: Map<HTMLElement, DOMRect>,
  mode: 'view' | 'filter' | 'search',
) {
  if (reduceMotion.matches) return;
  const maxVisible = 24;
  let visibleCount = 0;
  let enterIdx = 0;

  for (const child of rows.children) {
    if (!(child instanceof HTMLElement)) continue;
    const next = child.getBoundingClientRect();
    if (next.bottom < -120 || next.top > window.innerHeight + 120) continue;
    if (++visibleCount > maxVisible) break;

    const prev = beforeRects.get(child);
    if (mode === 'view') {
      if (prev) {
        const dx = prev.left - next.left;
        const dy = prev.top - next.top;
        child.animate(
          [
            { opacity: 0.78, transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.985)` },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
          ],
          { duration: 260, easing: easeOut },
        );
      } else {
        child.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 8px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          { duration: 200, easing: easeOut },
        );
      }
    } else if (mode === 'filter') {
      if (prev) {
        const dx = prev.left - next.left;
        const dy = prev.top - next.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          child.animate(
            [
              { transform: `translate3d(${dx}px, ${dy}px, 0)` },
              { transform: 'translate3d(0, 0, 0)' },
            ],
            { duration: 250, easing: easeOut },
          );
        }
      } else {
        child.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 8px, 0) scale(0.98)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
          ],
          {
            duration: 210,
            delay: Math.min(enterIdx++ * 18, 108),
            easing: easeOut,
            fill: 'backwards',
          },
        );
      }
    } else if (mode === 'search' && !prev) {
      child.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 130, easing: easeOut });
    }
  }
}

function applyView(view: 'grid' | 'list', persist = true, animate = false) {
  const changed = rows.dataset.view !== view;
  const beforeRects =
    animate && changed && !reduceMotion.matches ? captureVisibleRects() : undefined;
  rows.dataset.view = view;
  viewToggleEl.dataset.active = view;
  viewGridBtn.setAttribute('aria-pressed', String(view === 'grid'));
  viewListBtn.setAttribute('aria-pressed', String(view === 'list'));
  if (beforeRects) animateLayoutFlip(beforeRects, 'view');
  if (persist) {
    try {
      localStorage.setItem('aps-view', view);
    } catch {}
  }
}

function showSkill(s: Skill) {
  const repo = 'https://github.com/' + s.owner + '/' + s.repository;
  const mcp = isMcp(s);
  get('#skill-name').textContent = s.name;

  const publisher = get<HTMLAnchorElement>('#publisher');
  publisher.textContent = s.owner;
  publisher.href = repo;

  const filterByOwner = get<HTMLButtonElement>('#filter-by-owner');
  filterByOwner.dataset.owner = s.owner;

  get('#version').textContent = s.version;
  get('#detail-cli').hidden = !s.install;
  get('#detail-mcp').hidden = !mcp;

  get('#credit').hidden = !s.author;
  get('#credit bdi').textContent = s.author;

  const category = get<HTMLAnchorElement>('#category-link');
  category.dataset.filter = s.category;
  category.href = '?category=' + s.category;
  category.textContent = byKey.get(s.category)![lang];

  showSummary(get('#description'), s);
  get('#references').replaceChildren(
    ...s.links.map(({ label, href }) => {
      const link = document.createElement('a');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label === 'Installs' ? t('Install stats', 'آمار نصب') : label;
      return link;
    }),
  );

  get<HTMLAnchorElement>('#source').href = s.source;
  get<HTMLAnchorElement>('#repo').href = repo;
  report.href = reportBase + '&entry=' + encodeURIComponent(s.source);

  get('#install').hidden = !s.install;
  get('#install code').textContent = s.install ? cliCommand(s) : '';

  const howDrawer = document.querySelector<HTMLDetailsElement>('.how-drawer');
  if (howDrawer) howDrawer.open = false;

  const related = skills
    .filter((r) => r.category === s.category && r !== s)
    .sort((a, b) => Number(b.owner === s.owner) - Number(a.owner === s.owner))
    .slice(0, 3);

  get('#related').parentElement!.hidden = !related.length;
  get('#related').replaceChildren(
    ...related.map((r) => {
      const a = document.createElement('a');
      a.href = withSkill(r.id);
      a.dataset.id = r.id;
      const bdi = document.createElement('bdi');
      bdi.dir = 'ltr';
      bdi.textContent = r.name;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('class', 'icon next');
      svg.setAttribute('viewBox', '0 0 24 24');
      const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#i-next');
      svg.append(use);
      a.append(bdi, svg);
      return a;
    }),
  );

  sheet.scrollTop = 0;
}

function adapt() {
  const mode = small.matches && navOpen ? 'nav' : selected ? 'detail' : '';
  const target = mode === 'nav' ? nav : mode === 'detail' ? details : null;
  if (sheet.firstElementChild === target && (sheet.dataset.mode || '') === mode) return;

  if (sheet.open) sheet.close();
  document.body.append(get('#status'));
  sidebarSlot.append(nav);
  aside.append(details);

  if (target) {
    sheet.dataset.mode = mode;
    sheet.append(target, get('#status'));
    sheet.showModal();
    sheet.scrollTop = 0;
  } else {
    delete sheet.dataset.mode;
  }
}

function makeFilterChip(label: string, onRemove: () => void) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'active-chip';
  btn.textContent = label;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'icon close');
  svg.setAttribute('viewBox', '0 0 24 24');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', '#i-close');
  svg.append(use);
  btn.append(svg);
  btn.onclick = onRemove;
  return btn;
}

function renderActiveFilters(
  cat: ReturnType<typeof byKey.get>,
  group: string,
  owner: string,
  attr: string,
  q: string,
) {
  const chips: HTMLElement[] = [];
  if (group) {
    chips.push(
      makeFilterChip(groupNames.get(group) || group, () => navigate({ group: '', skill: '' })),
    );
  }
  if (cat) {
    chips.push(makeFilterChip(cat[lang], () => navigate({ category: '', skill: '' })));
  }
  if (owner) {
    chips.push(
      makeFilterChip(`${t('Publisher', 'سازنده')}: ${owner}`, () =>
        navigate({ owner: '', skill: '' }),
      ),
    );
  }
  if (attr) {
    chips.push(makeFilterChip(attr.toUpperCase(), () => navigate({ attr: '', skill: '' })));
  }
  if (q.trim()) {
    chips.push(
      makeFilterChip(`"${q.trim()}"`, () => {
        navigate({ q: '', skill: '' }, true);
        search.focus();
      }),
    );
  }
  if (chips.length) {
    const clearAll = document.createElement('button');
    clearAll.type = 'button';
    clearAll.className = 'clear-all-btn';
    clearAll.textContent = t('Clear all', 'پاک کردن همه');
    clearAll.onclick = () =>
      navigate({ category: '', group: '', owner: '', attr: '', q: '', skill: '' });
    chips.push(clearAll);
    activeFiltersEl.replaceChildren(...chips);
    activeFiltersEl.hidden = false;
  } else {
    activeFiltersEl.replaceChildren();
    activeFiltersEl.hidden = true;
  }
}

function renderList(animateMode: 'none' | 'filter' | 'search' = 'none') {
  const cat = byKey.get(state.get('category') || '');
  const group = cat ? '' : state.get('group') || '';
  const owner = state.get('owner') || '';
  const attr = state.get('attr') || '';
  const q = state.get('q') || '';
  const desc = state.get('sort') === 'desc';
  const terms = q.trim() ? q.trim().split(/\s+/).map(normalize).filter(Boolean) : [];

  const matches = index.filter((entry) => {
    if (cat && entry.skill.category !== cat.key) return false;
    if (group && entry.group !== group) return false;
    if (owner && entry.skill.owner !== owner) return false;
    if (attr === 'cli' && !entry.skill.install) return false;
    if (attr === 'mcp' && !entry.mcp) return false;
    return terms.every((term) => entry.text.includes(term));
  });

  if (desc) matches.reverse();
  if (search.value !== q) search.value = q;
  search.dir = q ? 'auto' : document.documentElement.dir;

  const order = desc ? 'Z–A' : 'A–Z';
  get('#sort bdi').textContent = order;
  get('#sort').setAttribute('aria-pressed', String(desc));
  get('#sort').setAttribute('aria-label', order + ' ' + get('#sort').title);
  get('kbd.shortcut').hidden = !!q;
  get('#clear').hidden = !q;

  filterCliBtn.setAttribute('aria-pressed', String(attr === 'cli'));
  filterMcpBtn.setAttribute('aria-pressed', String(attr === 'mcp'));

  const activeGroup = cat ? groupSlugs[cat.groupEn] || '' : group;
  for (const tab of groupTabs) {
    const tabGroup = tab.dataset.group || '';
    tab.setAttribute('aria-pressed', String(tabGroup === group));
    tab.dataset.hasActive = String(Boolean(cat && tabGroup === activeGroup));
  }

  for (const link of links) {
    const linkFilter = link.dataset.filter || '';
    link.setAttribute(
      'aria-current',
      String(linkFilter === '' ? !cat && !group : linkFilter === (cat?.key || '')),
    );
  }

  mobileFilterLabel.textContent = cat
    ? catShortLabels.get(cat.key) || cat[lang]
    : group
      ? groupNames.get(group) || t('Categories', 'دسته‌بندی‌ها')
      : t('Categories', 'دسته‌بندی‌ها');

  get('#count').textContent = matches.length.toLocaleString(lang);
  get('#label').textContent = cat
    ? cat[lang]
    : group
      ? groupNames.get(group) || all
      : owner
        ? `${t('Skills by', 'مهارت‌های')} ${owner}`
        : all;

  const captionEl = get('#caption');
  captionEl.textContent = cat ? cleanHint(fa ? cat.hintFa : cat.hintEn) : '';
  captionEl.hidden = !cat;

  renderActiveFilters(cat, group, owner, attr, q);

  const beforeRects =
    animateMode !== 'none' && !reduceMotion.matches ? captureVisibleRects() : undefined;

  get('#empty').hidden = matches.length !== 0;
  rows.replaceChildren(
    ...matches.map(({ row, skill }) => {
      const cardLink = row.querySelector<HTMLAnchorElement>('.card-link')!;
      cardLink.href = withSkill(skill.id);
      return row;
    }),
  );

  if (beforeRects && animateMode !== 'none') animateLayoutFlip(beforeRects, animateMode);
}

function render(refresh = true, animateMode: 'none' | 'filter' | 'search' = 'none') {
  selected = byId.get(state.get('skill') || '');
  if (state.has('skill') && !selected) announce(t('Skill unavailable', 'این مهارت در فهرست نیست'));
  if (refresh) renderList(animateMode);
  langLink.href = otherLanguage + url(state).slice(location.pathname.length);
  document.title = selected ? selected.name + ' | ' + defaultTitle : defaultTitle;
  rows.querySelector('[aria-current]')?.removeAttribute('aria-current');
  if (selected) {
    showSkill(selected);
    index.find((e) => e.skill === selected)?.row.setAttribute('aria-current', 'true');
  }
  adapt();
}

function navigate(
  changes: Record<string, string>,
  replace = false,
  animateMode: 'none' | 'filter' | 'search' = 'filter',
) {
  const scroll = window.scrollY;
  history.replaceState({ ...history.state, scroll }, '');
  for (const [k, v] of Object.entries(changes)) {
    if (v) state.set(k, v);
    else state.delete(k);
  }
  const refresh = Object.keys(changes).some((k) => k !== 'skill');
  const next = { scroll: refresh ? 0 : scroll, fromList: !!changes.skill };
  if (replace) history.replaceState(next, '', url(state));
  else history.pushState(next, '', url(state));
  navOpen = false;
  render(refresh, animateMode);
  if (!refresh) window.scrollTo(0, next.scroll);
  if (selected) get('#skill-name').focus({ preventScroll: true });
}

function closePanel() {
  if (selected && history.state?.fromList) {
    history.back();
    return;
  }
  navOpen = false;
  if (selected) navigate({ skill: '' }, true);
  else adapt();
  restoreFocus();
}

function restoreFocus() {
  if (trigger?.isConnected && trigger.offsetWidth) trigger.focus({ preventScroll: true });
  else search.focus({ preventScroll: true });
}

window.addEventListener('popstate', () => {
  state = new URLSearchParams(location.search);
  navOpen = false;
  render();
  window.scrollTo(0, history.state?.scroll || 0);
  if (!selected) restoreFocus();
});

sheet.addEventListener('cancel', (e) => {
  e.preventDefault();
  closePanel();
});

sheet.addEventListener('click', (e) => {
  if (e.target === sheet) closePanel();
});

small.addEventListener('change', () => {
  navOpen = false;
  adapt();
});

document.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) return;

  const quickSource = e.target.closest<HTMLAnchorElement>('.quick-source');
  if (quickSource) return;

  const copyBtn = e.target.closest<HTMLButtonElement>('.quick-copy');
  if (copyBtn) {
    e.preventDefault();
    const skill = byId.get(copyBtn.dataset.copyId || '');
    if (!skill) return;
    void copy(cliCommand(skill));
    copyBtn.classList.add('is-copied');
    const span = copyBtn.querySelector('span');
    const prev = span?.textContent || '';
    if (span) span.textContent = t('Copied', 'کپی شد');
    clearTimeout(copyFeedbackTimer);
    copyFeedbackTimer = window.setTimeout(() => {
      copyBtn.classList.remove('is-copied');
      if (span) span.textContent = prev;
    }, 1500);
    return;
  }

  const ownerBtn = e.target.closest<HTMLButtonElement>('.owner-btn, #filter-by-owner');
  if (ownerBtn) {
    e.preventDefault();
    const nextOwner = ownerBtn.dataset.owner || '';
    const activeOwner = state.get('owner') || '';
    navigate({
      owner: activeOwner === nextOwner && ownerBtn.classList.contains('owner-btn') ? '' : nextOwner,
      skill: '',
    });
    return;
  }

  const groupTab = e.target.closest<HTMLButtonElement>('.group-tab');
  if (groupTab) {
    e.preventDefault();
    const targetGroup = groupTab.dataset.group || '';
    navigate({
      group: state.get('group') === targetGroup ? '' : targetGroup,
      category: '',
      skill: '',
    });
    if (small.matches) get('#filters').focus();
    return;
  }

  const attrBtn = e.target.closest<HTMLButtonElement>('.attr-btn');
  if (attrBtn) {
    e.preventDefault();
    const attr = attrBtn.dataset.attr || '';
    navigate({ attr: state.get('attr') === attr ? '' : attr, skill: '' });
    return;
  }

  const el = e.target.closest<HTMLElement>('[data-id], [data-filter], .dismiss');
  if (!el) return;
  e.preventDefault();
  if (el.dataset.id) {
    if (!selected) trigger = el;
    navigate({ skill: el.dataset.id }, !!selected && !!history.state?.fromList);
  } else if (el.dataset.filter !== undefined) {
    navigate({ category: el.dataset.filter, group: '', skill: '' });
    if (small.matches) get('#filters').focus();
  } else {
    closePanel();
  }
});

themeToggle.onclick = () => {
  const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
};

viewGridBtn.onclick = () => applyView('grid', true, true);
viewListBtn.onclick = () => applyView('list', true, true);

get('#close').onclick = closePanel;
get('#copy-link').onclick = () => copy(location.href);
get('#copy-command').onclick = () => copy(get('#install code').textContent!);

get('#filters').onclick = () => {
  trigger = get('#filters');
  navOpen = true;
  adapt();
};

get('#sort').onclick = () => navigate({ skill: '', sort: state.has('sort') ? '' : 'desc' });
get('#reset').onclick = () => {
  navigate({ category: '', group: '', owner: '', attr: '', q: '', skill: '' });
  search.focus();
};
get('#clear').onclick = () => {
  navigate({ q: '', skill: '' }, true);
  search.focus();
};

search.addEventListener('input', () => navigate({ q: search.value, skill: '' }, true, 'search'));

document.addEventListener('keydown', (e) => {
  if (sheet.open) return;

  const isK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
  if (isK || (e.key === '/' && e.target !== search && !e.ctrlKey && !e.metaKey && !e.altKey)) {
    e.preventDefault();
    search.focus();
    search.select();
    return;
  }

  if (e.key === 'Escape' && document.activeElement === search && search.value) {
    e.preventDefault();
    navigate({ q: '', skill: '' }, true);
    return;
  }

  if (
    (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'j' || e.key === 'k') &&
    !(e.target instanceof HTMLInputElement) &&
    !(e.target instanceof HTMLTextAreaElement) &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey
  ) {
    const cards = [...rows.querySelectorAll<HTMLAnchorElement>('.card-link')];
    if (!cards.length) return;
    const currentIndex = cards.findIndex(
      (c) =>
        c === document.activeElement ||
        c.closest('.row') === document.activeElement?.closest('.row'),
    );
    const forward = e.key === 'ArrowDown' || e.key === 'j';
    if (currentIndex === -1 && (e.key === 'j' || e.key === 'k')) return;
    const nextIndex =
      currentIndex === -1
        ? 0
        : Math.max(0, Math.min(cards.length - 1, currentIndex + (forward ? 1 : -1)));
    if (nextIndex !== currentIndex || currentIndex === -1) {
      e.preventDefault();
      cards[nextIndex].focus();
    }
  }
});

langLink.onclick = () => {
  try {
    localStorage.setItem('aps-lang', fa ? 'en' : 'fa');
    sessionStorage.setItem(
      'aps-position',
      JSON.stringify({ href: langLink.href, scroll: window.scrollY }),
    );
  } catch {}
};

// Initialize theme & view state
applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light', false);
try {
  const savedView = localStorage.getItem('aps-view');
  if (savedView === 'list' || savedView === 'grid') applyView(savedView, false);
} catch {}

render();

try {
  const position = JSON.parse(sessionStorage.getItem('aps-position') || 'null');
  sessionStorage.removeItem('aps-position');
  if (position?.href === location.href) window.scrollTo(0, position.scroll);
  else if (selected) rows.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
} catch {}
