import { categories, skills } from './catalog.json';

type Skill = (typeof skills)[number];
const get = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const lang = document.documentElement.lang === 'fa' ? 'fa' : 'en';
const fa = lang === 'fa';
const t = (en: string, persian: string) => (fa ? persian : en);
const search = get<HTMLInputElement>('#query');
const nav = get('#categories');
const aside = get('#panel');
const sheet = get<HTMLDialogElement>('#sheet');
const main = get('main');
const results = get('#results');
const rows = get('#rows');
const welcome = get('#welcome');
const details = get('#details');
const langLink = get<HTMLAnchorElement>('#language');
const defaultTitle = document.title;
const all = get('#label').textContent!;
const hint = get('#caption').textContent!;
const wide = matchMedia('(min-width:1200px)');
const small = matchMedia('(max-width:767px)');
const byId = new Map(skills.map((s) => [s.id, s]));
const byKey = new Map(categories.map((c) => [c.key, c]));
const links = [...nav.querySelectorAll<HTMLAnchorElement>('[data-filter]')];
const originalRow = get<HTMLAnchorElement>('.row');
const report = get<HTMLAnchorElement>('#report');
const reportBase = report.href;
const otherLanguage = langLink.href;
const fallback = 'ترجمه در دست تهیه است. ';
let state = new URLSearchParams(location.search);
let selected: Skill | undefined;
let trigger: HTMLElement | null = null;
let starterOpen = false;
let navOpen = false;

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
  const text = [
    skill.name,
    skill.owner,
    skill.repository,
    skill.author,
    skill.fa,
    skill.en,
    cat.fa,
    cat.en,
  ]
    .map(normalize)
    .join(' ');
  const row =
    (rows.children[i] as HTMLAnchorElement) || (originalRow.cloneNode(true) as HTMLAnchorElement);
  row.dataset.id = skill.id;
  const tile = row.querySelector<HTMLElement>('.tile')!;
  tile.dataset.kind = skill.category;
  const icon = document.getElementById('i-' + skill.category) ? skill.category : 'book';
  tile.querySelector('use')!.setAttribute('href', '#i-' + icon);
  const caption = row.querySelector<HTMLElement>('.summary')!;
  showSummary(caption, skill);
  row.querySelector('.name')!.textContent = skill.name;
  row.querySelector('.owner')!.textContent = skill.owner;
  return { skill, row, text };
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
  clearTimeout(timer);
  timer = window.setTimeout(() => (status.textContent = ''), 2200);
}
let timer: number;
async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    announce(t('Copied to clipboard', 'کپی شد'));
  } catch {
    window.prompt(t('Copy this text', 'متن را کپی کنید'), value);
  }
}

function showSkill(s: Skill) {
  const repo = 'https://github.com/' + s.owner + '/' + s.repository;
  get('#skill-name').textContent = s.name;
  const publisher = get<HTMLAnchorElement>('#publisher');
  publisher.textContent = s.owner;
  publisher.href = repo;
  get('#version').textContent = s.version;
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
      link.textContent = label === 'Installs' ? t('Install stats', 'آمار نصب') : label;
      return link;
    }),
  );
  get<HTMLAnchorElement>('#source').href = s.source;
  get<HTMLAnchorElement>('#repo').href = repo;
  report.href = reportBase + '&entry=' + encodeURIComponent(s.source);
  get('#install').hidden = !s.install;
  get('#install code').textContent = s.install
    ? `npx skills add ${s.owner}/${s.repository} --skill ${s.name}`
    : '';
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
      a.dir = 'ltr';
      a.textContent = r.name;
      return a;
    }),
  );
  aside.scrollTop = 0;
}

// Move the same controls into a native modal on smaller screens.
function adapt() {
  const target =
    small.matches && navOpen ? nav : !wide.matches && (selected || starterOpen) ? aside : null;
  if (sheet.firstElementChild === target) return;
  if (sheet.open) sheet.close();
  document.body.append(get('#status'));
  main.before(nav);
  main.after(aside);
  if (target) {
    sheet.append(target, get('#status'));
    sheet.showModal();
    sheet.scrollTop = 0;
  }
}
function renderList() {
  const cat = byKey.get(state.get('category') || '');
  const q = state.get('q') || '';
  const desc = state.get('sort') === 'desc';
  const terms = q.trim().split(/\s+/).map(normalize);
  const matches = index.filter(
    (entry) =>
      (!cat || entry.skill.category === cat.key) && terms.every((term) => entry.text.includes(term)),
  );
  if (desc) matches.reverse();
  if (search.value !== q) search.value = q;
  search.dir = q ? 'auto' : document.documentElement.dir;
  const order = desc ? 'Z–A' : 'A–Z';
  get('#sort bdi').textContent = order;
  get('#sort').setAttribute('aria-label', order + ' ' + get('#sort').title);
  get('kbd').hidden = !!q;
  get('#clear').hidden = !q;
  get('#count').textContent = matches.length.toLocaleString(lang);
  get('#label').textContent = cat ? cat[lang] : all;
  get('#caption').textContent = cat ? (fa ? cat.hintFa : cat.hintEn) : hint;
  for (const link of links) {
    link.setAttribute('aria-current', String(link.dataset.filter === (cat?.key || '')));
  }
  get('#empty').hidden = matches.length !== 0;
  rows.replaceChildren(
    ...matches.map(({ row, skill }) => {
      row.href = withSkill(skill.id);
      return row;
    }),
  );
}

function render(refresh = true) {
  selected = byId.get(state.get('skill') || '');
  if (state.has('skill') && !selected) announce(t('Skill unavailable', 'این مهارت در فهرست نیست'));
  if (refresh) renderList();
  details.hidden = !selected;
  welcome.hidden = !!selected;
  langLink.href = otherLanguage + url(state).slice(location.pathname.length);
  document.title = selected ? selected.name + ' | ' + defaultTitle : defaultTitle;
  rows.querySelector('[aria-current]')?.removeAttribute('aria-current');
  if (selected) {
    showSkill(selected);
    index.find((e) => e.skill === selected)?.row.setAttribute('aria-current', 'true');
  }
  adapt();
}

function navigate(changes: Record<string, string>, replace = false) {
  const scroll = results.scrollTop;
  history.replaceState({ ...history.state, scroll }, '');
  for (const [k, v] of Object.entries(changes)) {
    if (v) state.set(k, v);
    else state.delete(k);
  }
  const refresh = Object.keys(changes).some((k) => k !== 'skill');
  const next = { scroll: refresh ? 0 : scroll, fromList: !!changes.skill };
  if (replace) history.replaceState(next, '', url(state));
  else history.pushState(next, '', url(state));
  navOpen = starterOpen = false;
  render(refresh);
  results.scrollTop = next.scroll;
  if (selected) get('#skill-name').focus({ preventScroll: true });
}

function closePanel() {
  if (selected && history.state?.fromList) {
    history.back();
    return;
  }
  navOpen = starterOpen = false;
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
  navOpen = starterOpen = false;
  render();
  results.scrollTop = history.state?.scroll || 0;
  if (!selected) restoreFocus();
});
sheet.addEventListener('cancel', (e) => {
  e.preventDefault();
  closePanel();
});
sheet.addEventListener('click', (e) => {
  if (e.target === sheet) closePanel();
});
wide.addEventListener('change', () => {
  starterOpen = false;
  adapt();
});
small.addEventListener('change', () => {
  navOpen = false;
  adapt();
});

document.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) return;
  const el = e.target.closest<HTMLElement>('[data-id], [data-filter], .dismiss');
  if (!el) return;
  e.preventDefault();
  if (el.dataset.id) {
    if (!selected) trigger = el;
    navigate({ skill: el.dataset.id }, !!selected && !!history.state?.fromList);
  } else if (el.dataset.filter !== undefined) {
    navigate({ category: el.dataset.filter, skill: '' });
    if (small.matches) get('#filters').focus();
  } else closePanel();
});
get('#close').onclick = closePanel;
get('#copy-link').onclick = () => copy(location.href);
get('#copy-command').onclick = () => copy(get('#install code').textContent!);
get('#filters').onclick = () => {
  trigger = get('#filters');
  navOpen = true;
  adapt();
};
get('#start').onclick = () => {
  trigger = get('#start');
  starterOpen = true;
  adapt();
};
get('#sort').onclick = () => navigate({ skill: '', sort: state.has('sort') ? '' : 'desc' });
get('#reset').onclick = () => {
  navigate({ category: '', q: '', skill: '' });
  search.focus();
};
get('#clear').onclick = () => {
  navigate({ q: '', skill: '' }, true);
  search.focus();
};
search.addEventListener('input', () => navigate({ q: search.value, skill: '' }, true));
document.addEventListener('keydown', (e) => {
  if (sheet.open) return;
  if (e.key === '/' && e.target !== search && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    search.focus();
    search.select();
  }
  if (e.key === 'Escape' && selected) {
    e.preventDefault();
    closePanel();
  }
});
langLink.onclick = () => {
  try {
    localStorage.setItem('aps-lang', fa ? 'en' : 'fa');
    sessionStorage.setItem(
      'aps-position',
      JSON.stringify({ href: langLink.href, scroll: results.scrollTop }),
    );
  } catch {}
};
render();
try {
  const position = JSON.parse(sessionStorage.getItem('aps-position') || 'null');
  sessionStorage.removeItem('aps-position');
  if (position?.href === location.href) results.scrollTop = position.scroll;
  else if (selected) rows.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
} catch {}
