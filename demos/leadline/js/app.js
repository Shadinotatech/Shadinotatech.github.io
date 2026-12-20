// Entry point: shell, routing, global shortcuts.
import * as store from './store.js';
import { parse } from './router.js';
import { applyTheme, onTheme, resolved, setTheme } from './theme.js';
import { icon, avatar, esc, initTooltips, closeMenu, $ } from './ui.js';
import { taskBucket } from './logic.js';
import { NAV, openPalette } from './palette.js';
import * as dashboard from './views/dashboard.js';
import * as leads from './views/leads.js';
import * as lead from './views/lead.js';
import * as pipeline from './views/pipeline.js';
import * as tasks from './views/tasks.js';
import * as reports from './views/reports.js';
import * as settings from './views/settings.js';

const VIEWS = { dashboard, leads, pipeline, tasks, reports, settings };
const viewEl = $('#view');
let current = null; // { key, view }

function renderShell() {
  const s = store.get();
  $('#nav').innerHTML = NAV.map((n) => `<a class="nav__link" href="#/${n.id}" data-nav="${n.id}">${icon(n.icon, 17)}<span>${n.label}</span><span class="nav__badge" data-badge="${n.id}" hidden></span></a>`).join('');
  $('#me').innerHTML = `${avatar(s.settings.me)}<span class="me__text"><b>${esc(s.settings.me)}</b><span>Brightside Studio</span></span>`;
  $('#menu-btn').innerHTML = icon('menu', 18);
  $('#search-btn').insertAdjacentHTML('afterbegin', icon('search'));
  paintTheme();
  paintBadges();
}
function paintTheme() {
  const dark = resolved() === 'dark';
  const b = $('#theme-btn');
  b.innerHTML = icon(dark ? 'sun' : 'moon', 17);
  b.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  b.dataset.tip = dark ? 'Light theme' : 'Dark theme';
}
function paintBadges() {
  const s = store.get();
  const now = Date.now();
  const due = s.tasks.filter((t) => ['overdue', 'today'].includes(taskBucket(t, now))).length;
  const set = (id, n, label) => {
    const el = $(`[data-badge="${id}"]`);
    el.hidden = !n;
    el.textContent = n;
    el.setAttribute('aria-label', label);
  };
  set('tasks', due, `${due} due or overdue`);
  set('leads', s.leads.filter((l) => l.status === 'new').length, 'new leads');
}

function setNav(open) {
  document.body.classList.toggle('nav-open', open);
  $('#menu-btn').setAttribute('aria-expanded', String(open));
}

/** Keep keyboard focus on the "same" control when a view re-renders. */
function keepFocus(fn) {
  const a = document.activeElement;
  const inView = a && viewEl.contains(a);
  const fk = inView ? a.dataset.fk : null;
  const id = inView ? a.id : null;
  fn();
  if (!inView || (document.activeElement && document.activeElement !== document.body)) return;
  const next = (fk && viewEl.querySelector(`[data-fk="${CSS.escape(fk)}"]`)) || (id && viewEl.querySelector(`#${CSS.escape(id)}`));
  next?.focus({ preventScroll: true });
}

function route() {
  const r = parse();
  if (!VIEWS[r.name]) {
    history.replaceState(null, '', '#/dashboard');
    r.name = 'dashboard';
    r.id = null;
  }
  const key = r.name + (r.id ? '/' + r.id : '');
  const mod = r.name === 'leads' && r.id ? lead : VIEWS[r.name];
  closeMenu();
  setNav(false);
  current?.view.destroy?.();
  const root = document.createElement('div');
  root.className = `view view--${r.name}${r.id ? ' view--detail' : ''}`;
  viewEl.replaceChildren(root);
  const firstLoad = !current;
  current = { key, view: mod.mount(root, r) };
  document.querySelectorAll('[data-nav]').forEach((a) => (a.dataset.nav === r.name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  const label = NAV.find((n) => n.id === r.name)?.label || 'Leadline';
  const l = r.id && r.name === 'leads' ? store.leadById(r.id) : null;
  document.title = `${l ? l.name : label} · Leadline`;
  $('#main').scrollTop = 0;
  window.scrollTo(0, 0);
  if (!firstLoad) viewEl.focus({ preventScroll: true });
}

store.init();
applyTheme();
renderShell();
initTooltips();
route();

window.addEventListener('hashchange', route);
store.subscribe(() => {
  paintBadges();
  keepFocus(() => current?.view.update?.());
});
onTheme(() => {
  paintTheme();
  if (parse().name === 'settings') keepFocus(() => current?.view.update?.());
});

$('#theme-btn').addEventListener('click', () => setTheme(resolved() === 'dark' ? 'light' : 'dark'));
$('#search-btn').addEventListener('click', openPalette);
$('#menu-btn').addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
$('#nav-backdrop').addEventListener('click', () => setNav(false));
$('#nav').addEventListener('click', (e) => {
  if (e.target.closest('a')) setNav(false);
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openPalette();
  } else if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
    setNav(false);
    $('#menu-btn').focus();
  }
});

// Show a platform-appropriate shortcut hint.
if (/Mac|iPhone|iPad/.test(navigator.platform || '')) document.querySelectorAll('[data-kbd-mod]').forEach((k) => (k.textContent = '⌘'));
