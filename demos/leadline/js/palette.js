// Command palette (Ctrl/Cmd+K): navigation, actions and record search.
import * as store from './store.js';
import { fmtMoney, STATUS_BY_ID, dueLabel } from './logic.js';
import { openOverlay, esc, icon } from './ui.js';
import { go } from './router.js';
import { openLeadForm, openDealForm, openTaskForm } from './forms.js';
import { openImport, exportLeads } from './importer.js';
import { resolved, setTheme } from './theme.js';

export const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'leads', label: 'Leads', icon: 'users' },
  { id: 'pipeline', label: 'Pipeline', icon: 'kanban' },
  { id: 'tasks', label: 'Tasks', icon: 'tasks' },
  { id: 'reports', label: 'Reports', icon: 'chart' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

let isOpen = false;

function commands() {
  return [
    ...NAV.map((n) => ({ group: 'Go to', label: n.label, icon: n.icon, run: () => go(n.id) })),
    { group: 'Actions', label: 'Add lead', icon: 'plus', run: () => openLeadForm() },
    { group: 'Actions', label: 'New deal', icon: 'plus', run: () => openDealForm() },
    { group: 'Actions', label: 'New task', icon: 'plus', run: () => openTaskForm() },
    { group: 'Actions', label: 'Import leads from CSV', icon: 'upload', run: () => openImport() },
    { group: 'Actions', label: 'Export all leads to CSV', icon: 'download', run: () => exportLeads(store.get().leads, 'leads') },
    resolved() === 'dark'
      ? { group: 'Actions', label: 'Switch to light theme', icon: 'sun', run: () => setTheme('light') }
      : { group: 'Actions', label: 'Switch to dark theme', icon: 'moon', run: () => setTheme('dark') },
  ];
}

function search(q) {
  const s = store.get();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const match = (text) => terms.every((t) => text.toLowerCase().includes(t));
  const out = commands().filter((c) => match(`${c.group} ${c.label}`));
  if (!terms.length) return out;
  const leadName = (id) => s.leads.find((l) => l.id === id)?.name || '';
  for (const l of s.leads.filter((l) => match(`${l.name} ${l.company} ${l.email}`)).slice(0, 6)) {
    out.push({ group: 'Leads', label: l.name, meta: [l.company, STATUS_BY_ID[l.status]?.label].filter(Boolean).join(' · '), icon: 'users', run: () => go(`leads/${l.id}`) });
  }
  for (const d of s.deals.filter((d) => match(`${d.title} ${leadName(d.leadId)}`)).slice(0, 4)) {
    out.push({ group: 'Deals', label: d.title, meta: [leadName(d.leadId), fmtMoney(d.value)].filter(Boolean).join(' · '), icon: 'kanban', run: () => go('pipeline') });
  }
  for (const t of s.tasks.filter((t) => !t.done && match(t.title)).slice(0, 4)) {
    out.push({ group: 'Tasks', label: t.title, meta: dueLabel(t.due), icon: 'tasks', run: () => go('tasks') });
  }
  return out;
}

export function openPalette() {
  if (isOpen) return;
  isOpen = true;
  openOverlay({
    kind: 'palette',
    label: 'Command palette',
    content: `<div class="palette__input">${icon('search', 18)}<input type="text" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list" aria-label="Search leads, deals and commands" placeholder="Search leads, deals, or type a command…" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
      <div class="palette__list" id="palette-list" role="listbox" aria-label="Results"></div>`,
    onClose: () => (isOpen = false),
    onMount(box, close) {
      const input = box.querySelector('input');
      const list = box.querySelector('.palette__list');
      let items = [];
      let active = 0;
      const paint = () => {
        list.querySelectorAll('[role=option]').forEach((el, i) => {
          const on = i === active;
          el.setAttribute('aria-selected', on);
          if (on) {
            input.setAttribute('aria-activedescendant', el.id);
            el.scrollIntoView({ block: 'nearest' });
          }
        });
      };
      const render = () => {
        items = search(input.value);
        active = 0;
        if (!items.length) {
          input.removeAttribute('aria-activedescendant');
          list.innerHTML = `<p class="palette__empty">No results for "${esc(input.value)}".</p>`;
          return;
        }
        let group = '';
        list.innerHTML = items.map((it, i) => {
          const head = it.group !== group ? `<div class="palette__group" role="presentation">${esc((group = it.group))}</div>` : '';
          return `${head}<div class="palette__item" role="option" id="pal-${i}" data-i="${i}">${icon(it.icon)}<span class="palette__label">${esc(it.label)}</span>${it.meta ? `<span class="palette__meta">${esc(it.meta)}</span>` : ''}</div>`;
        }).join('');
        paint();
      };
      const run = (i) => {
        const it = items[i];
        if (!it) return;
        close();
        it.run();
      };
      input.addEventListener('input', render);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % Math.max(items.length, 1); paint(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + items.length) % Math.max(items.length, 1); paint(); }
        else if (e.key === 'Enter') { e.preventDefault(); run(active); }
      });
      list.addEventListener('pointermove', (e) => {
        const el = e.target.closest('[role=option]');
        if (el && +el.dataset.i !== active) { active = +el.dataset.i; paint(); }
      });
      list.addEventListener('click', (e) => {
        const el = e.target.closest('[role=option]');
        if (el) run(+el.dataset.i);
      });
      render();
    },
  });
}
