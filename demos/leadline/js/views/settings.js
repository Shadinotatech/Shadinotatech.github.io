import * as store from '../store.js';
import { esc, icon, toast, confirmDialog } from '../ui.js';
import { getTheme, setTheme } from '../theme.js';
import { openImport, exportLeads } from '../importer.js';

const THEMES = [['system', 'System', 'monitor'], ['light', 'Light', 'sun'], ['dark', 'Dark', 'moon']];
const KIND_LABEL = { open: 'Open', won: 'Closed won', lost: 'Closed lost' };

export function mount(el) {
  const render = () => {
    const s = store.get();
    const stages = s.settings.stages;
    const openN = stages.filter((x) => x.kind === 'open').length;
    const theme = getTheme();
    const count = (id) => s.deals.filter((d) => d.stageId === id).length;

    el.innerHTML = `
      <header class="page-head"><div><h1>Settings</h1><p class="muted">Workspace preferences for this demo.</p></div></header>
      <div class="settings">
        <section class="card settings__card" aria-labelledby="set-app">
          <div class="settings__info"><h2 id="set-app">Appearance</h2><p class="muted">Choose a theme. System follows your device setting.</p></div>
          <div class="seg" role="radiogroup" aria-label="Theme">
            ${THEMES.map(([id, label, ic]) => `<label class="seg__opt"><input type="radio" name="theme" value="${id}"${theme === id ? ' checked' : ''} data-fk="theme-${id}"><span>${icon(ic, 14)}${label}</span></label>`).join('')}
          </div>
        </section>

        <section class="card settings__card settings__card--stack" aria-labelledby="set-stages">
          <div class="settings__info"><h2 id="set-stages">Pipeline stages</h2><p class="muted">Rename, reorder, add or remove the open stages on your board. Won and Lost always come last.</p></div>
          <ol class="stages">
            ${stages.map((st, i) => {
              const isOpen = st.kind === 'open';
              const openIdx = isOpen ? i : -1;
              return `<li class="stage-row">
                <span class="stage-dot stage-dot--${st.kind}"></span>
                <label class="sr-only" for="st-${st.id}">Stage name</label>
                <input id="st-${st.id}" data-stage-name="${st.id}" data-fk="stn-${st.id}" value="${esc(st.name)}" maxlength="28" autocomplete="off">
                <span class="chip">${KIND_LABEL[st.kind]}</span>
                <span class="muted small stage-row__count">${count(st.id)} deal${count(st.id) === 1 ? '' : 's'}</span>
                <span class="stage-row__btns">
                  <button type="button" class="icon-btn" data-up="${st.id}" data-fk="up-${st.id}" aria-label="Move ${esc(st.name)} up"${!isOpen || openIdx === 0 ? ' disabled' : ''}>${icon('up')}</button>
                  <button type="button" class="icon-btn" data-down="${st.id}" data-fk="down-${st.id}" aria-label="Move ${esc(st.name)} down"${!isOpen || openIdx === openN - 1 ? ' disabled' : ''}>${icon('down')}</button>
                  <button type="button" class="icon-btn" data-del="${st.id}" aria-label="Delete ${esc(st.name)}"${!isOpen || openN <= 1 ? ' disabled' : ''}>${icon('trash')}</button>
                </span>
              </li>`;
            }).join('')}
          </ol>
          <div><button type="button" class="btn" data-act="add-stage" data-fk="add-stage"${openN >= 6 ? ' disabled' : ''}>${icon('plus')}Add stage</button></div>
        </section>

        <section class="card settings__card settings__card--stack" aria-labelledby="set-data">
          <div class="settings__info"><h2 id="set-data">Data</h2><p class="muted">${s.leads.length} leads, ${s.deals.length} deals, ${s.tasks.length} tasks and ${s.activities.length} timeline entries, stored only in this browser.</p></div>
          <div class="btn-row">
            <button type="button" class="btn" data-act="import">${icon('upload')}Import CSV</button>
            <button type="button" class="btn" data-act="export">${icon('download')}Export leads</button>
            <button type="button" class="btn btn--danger-outline" data-act="reset" data-fk="reset">${icon('reset')}Reset demo data</button>
          </div>
        </section>

        <section class="card settings__card settings__card--stack" aria-labelledby="set-keys">
          <div class="settings__info"><h2 id="set-keys">Keyboard shortcuts</h2></div>
          <dl class="keys">
            <div><dt><kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd></dt><dd>Open the command palette</dd></div>
            <div><dt><kbd>Shift</kbd> + <kbd>←</kbd> <kbd>→</kbd></dt><dd>Move the focused deal between stages</dd></div>
            <div><dt><kbd>Ctrl</kbd> + <kbd>Enter</kbd></dt><dd>Save a note, call or email on a lead</dd></div>
            <div><dt><kbd>Esc</kbd></dt><dd>Close a panel, menu or dialog</dd></div>
          </dl>
        </section>

        <p class="muted small about">Leadline is a portfolio demo built by <a href="../../work/">Shadinota Tech</a>. All names and companies are fictional.</p>
      </div>`;
  };

  const stages = () => store.get().settings.stages.map((x) => ({ ...x }));
  const swap = (id, dir) => {
    const list = stages();
    const i = list.findIndex((x) => x.id === id);
    const j = i + dir;
    if (i < 0 || !list[j] || list[j].kind !== 'open') return;
    [list[i], list[j]] = [list[j], list[i]];
    store.setStages(list);
    (el.querySelector(`[data-fk="${dir < 0 ? 'up' : 'down'}-${id}"]:not([disabled])`) || el.querySelector(`[data-fk="${dir < 0 ? 'down' : 'up'}-${id}"]`))?.focus();
  };

  el.addEventListener('change', async (e) => {
    const t = e.target;
    if (t.name === 'theme') setTheme(t.value);
    else if (t.dataset.stageName) {
      const name = t.value.trim();
      const list = stages();
      const st = list.find((x) => x.id === t.dataset.stageName);
      if (!name) return void (t.value = st.name);
      if (name === st.name) return;
      st.name = name;
      store.setStages(list);
      toast('Stage renamed.');
    }
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.dataset?.stageName) e.target.blur();
  });
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.up) swap(b.dataset.up, -1);
    else if (b.dataset.down) swap(b.dataset.down, 1);
    else if (b.dataset.del) {
      const list = stages();
      const st = list.find((x) => x.id === b.dataset.del);
      const rest = list.filter((x) => x.id !== st.id);
      const n = store.get().deals.filter((d) => d.stageId === st.id).length;
      if (n && !(await confirmDialog({ title: `Delete "${st.name}"?`, text: `${n} deal${n === 1 ? '' : 's'} in this stage will move to "${rest[0].name}".`, confirmLabel: 'Delete stage', danger: true }))) return;
      store.setStages(rest);
      toast(`Deleted stage "${st.name}".`);
      el.querySelector('[data-fk="add-stage"]')?.focus();
    } else if (b.dataset.act === 'add-stage') {
      const list = stages();
      const idx = list.findIndex((x) => x.kind !== 'open');
      const st = { id: store.uid('st'), name: 'New stage', kind: 'open' };
      list.splice(idx, 0, st);
      store.setStages(list);
      const input = el.querySelector(`[data-fk="stn-${st.id}"]`);
      input?.focus();
      input?.select();
    } else if (b.dataset.act === 'import') openImport();
    else if (b.dataset.act === 'export') exportLeads(store.get().leads);
    else if (b.dataset.act === 'reset') {
      if (!(await confirmDialog({ title: 'Reset demo data?', text: 'This replaces everything in this browser with a fresh set of sample leads, deals and tasks. Your changes will be lost.', confirmLabel: 'Reset data', danger: true }))) return;
      store.resetDemo();
      toast('Demo data has been reset.');
    }
  });

  render();
  return { update: render };
}
