import * as store from '../store.js';
import { STATUSES, filterLeads, sortLeads, paginate, fmtMoney, relTime, fmtDateTime } from '../logic.js';
import { esc, icon, avatar, statusBadge, emptyState, options, toast, undoToast, openMenu, $ } from '../ui.js';
import { parse, setQuery, go } from '../router.js';
import { openLeadForm } from '../forms.js';
import { openImport, exportLeads } from '../importer.js';

const COLS = [
  { key: 'name', label: 'Lead' },
  { key: 'status', label: 'Status' },
  { key: 'source', label: 'Source' },
  { key: 'owner', label: 'Owner' },
  { key: 'value', label: 'Est. value', num: true },
  { key: 'activity', label: 'Last activity' },
];
const SORT_OPTIONS = [
  ['created:desc', 'Newest first'], ['created:asc', 'Oldest first'], ['activity:desc', 'Recently active'],
  ['name:asc', 'Name A–Z'], ['name:desc', 'Name Z–A'], ['value:desc', 'Highest value'], ['status:asc', 'Status'], ['source:asc', 'Source'], ['owner:asc', 'Owner'],
];

export function mount(el) {
  const q0 = parse().query;
  const f = {
    q: q0.q || '', status: q0.status || '', source: q0.source || '', owner: q0.owner || '', tag: q0.tag || '',
    sort: q0.sort || 'created', dir: q0.dir === 'asc' ? 'asc' : 'desc', page: +q0.page || 1, size: [10, 25, 50].includes(+q0.size) ? +q0.size : 10,
  };
  const sel = new Set();
  let pageIds = [];
  let filtered = [];

  const syncUrl = () => setQuery({
    q: f.q, status: f.status, source: f.source, owner: f.owner, tag: f.tag,
    sort: f.sort === 'created' && f.dir === 'desc' ? '' : f.sort, dir: f.sort === 'created' && f.dir === 'desc' ? '' : f.dir,
    page: f.page > 1 ? f.page : '', size: f.size !== 10 ? f.size : '',
  });
  const hasFilters = () => !!(f.q || f.status || f.source || f.owner || f.tag);

  const s0 = store.get();
  el.innerHTML = `
    <header class="page-head">
      <div><h1>Leads</h1><p class="muted" id="leads-count"></p></div>
      <div class="page-actions">
        <button type="button" class="btn" data-act="import">${icon('upload')}<span class="hide-sm">Import</span></button>
        <button type="button" class="btn" data-act="export">${icon('download')}<span class="hide-sm">Export</span></button>
        <button type="button" class="btn btn--primary" data-act="add">${icon('plus')}Add lead</button>
      </div>
    </header>
    <div class="toolbar" role="search">
      <label class="search"><span class="sr-only">Search leads</span>${icon('search')}<input type="search" id="lead-search" placeholder="Search name, company, email…" value="${esc(f.q)}" autocomplete="off"></label>
      <select data-filter="status" aria-label="Filter by status">${options(STATUSES, f.status, 'All statuses')}</select>
      <select data-filter="source" aria-label="Filter by source">${options(s0.settings.sources, f.source, 'All sources')}</select>
      <select data-filter="owner" aria-label="Filter by owner">${options(s0.settings.owners, f.owner, 'All owners')}</select>
      <select data-sort class="only-sm" aria-label="Sort leads">${SORT_OPTIONS.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>
      <button type="button" class="btn btn--ghost" data-act="clear" hidden>Clear filters</button>
    </div>
    <div id="leads-results"></div>
    <div class="bulkbar" role="region" aria-label="Bulk actions" hidden>
      <span class="bulkbar__count" aria-live="polite"></span>
      <button type="button" class="btn btn--sm btn--invert" data-act="bulk-status">Change status${icon('down', 14)}</button>
      <button type="button" class="btn btn--sm btn--invert" data-act="bulk-delete">${icon('trash', 14)}Delete</button>
      <button type="button" class="icon-btn icon-btn--invert" data-act="bulk-clear" aria-label="Clear selection">${icon('x')}</button>
    </div>`;

  const results = $('#leads-results', el);
  const bulk = $('.bulkbar', el);

  const paintBulk = () => {
    bulk.hidden = sel.size === 0;
    $('.bulkbar__count', el).textContent = `${sel.size} selected`;
    const all = $('#sel-all', el);
    if (all) {
      const n = pageIds.filter((id) => sel.has(id)).length;
      all.checked = n > 0 && n === pageIds.length;
      all.indeterminate = n > 0 && n < pageIds.length;
    }
    results.querySelectorAll('tr[data-id]').forEach((tr) => {
      const on = sel.has(tr.dataset.id);
      tr.classList.toggle('is-selected', on);
      tr.querySelector('input[type=checkbox]').checked = on;
    });
  };

  const render = () => {
    const s = store.get();
    for (const id of [...sel]) if (!store.leadById(id)) sel.delete(id);
    filtered = sortLeads(filterLeads(s.leads, f), f.sort, f.dir);
    const pg = paginate(filtered, f.page, f.size);
    f.page = pg.page;
    pageIds = pg.items.map((l) => l.id);
    $('#leads-count', el).textContent = hasFilters() ? `${filtered.length} of ${s.leads.length} leads match` : `${s.leads.length} leads`;
    $('[data-act=clear]', el).hidden = !hasFilters();
    const sortSel = $('[data-sort]', el);
    sortSel.value = `${f.sort}:${f.dir}`;
    if (sortSel.selectedIndex < 0) sortSel.selectedIndex = 0;

    if (!s.leads.length) {
      results.innerHTML = `<div class="card">${emptyState('users', 'No leads yet', 'Add your first lead or bring in a list from a spreadsheet.', `<div class="empty__actions"><button type="button" class="btn btn--primary" data-act="add">${icon('plus')}Add lead</button><button type="button" class="btn" data-act="import">${icon('upload')}Import CSV</button></div>`)}</div>`;
    } else if (!filtered.length) {
      results.innerHTML = `<div class="card">${emptyState('search', 'No leads match these filters', 'Try a different search term or remove a filter.', `<div class="empty__actions"><button type="button" class="btn" data-act="clear">Clear filters</button></div>`)}</div>`;
    } else {
      const now = Date.now();
      results.innerHTML = `
        <div class="table-card">
          <table class="table table--leads">
            <caption class="sr-only">Leads, sorted by ${esc(f.sort)} ${f.dir === 'asc' ? 'ascending' : 'descending'}</caption>
            <thead><tr>
              <th class="col-check"><label class="check"><input type="checkbox" id="sel-all" aria-label="Select all leads on this page"><span></span></label></th>
              ${COLS.map((c) => `<th scope="col" class="${c.num ? 'num' : ''}" aria-sort="${f.sort === c.key ? (f.dir === 'asc' ? 'ascending' : 'descending') : 'none'}"><button type="button" class="th-btn" data-sortkey="${c.key}">${c.label}${icon(f.sort === c.key ? (f.dir === 'asc' ? 'up' : 'down') : 'sort', 13)}</button></th>`).join('')}
              <th class="col-menu"><span class="sr-only">Actions</span></th>
            </tr></thead>
            <tbody>
              ${pg.items.map((l) => `<tr data-id="${l.id}">
                <td class="col-check"><label class="check"><input type="checkbox" data-sel="${l.id}" aria-label="Select ${esc(l.name)}"><span></span></label></td>
                <td class="col-lead"><div class="lead-cell">${avatar(l.name)}<div><a class="lead-cell__name" href="#/leads/${l.id}" data-fk="lead-${l.id}">${esc(l.name)}</a><div class="lead-cell__sub">${esc(l.company || l.email)}</div></div></div></td>
                <td data-label="Status">${statusBadge(l.status)}</td>
                <td data-label="Source">${esc(l.source)}</td>
                <td data-label="Owner"><span class="owner">${avatar(l.owner, 'avatar--xs')}<span>${esc(l.owner.split(' ')[0])}</span></span></td>
                <td data-label="Value" class="num">${l.value ? fmtMoney(l.value) : '<span class="muted">–</span>'}</td>
                <td data-label="Activity"><span class="muted" data-tip="${esc(fmtDateTime(l.lastActivityAt || l.createdAt, now))}">${esc(relTime(l.lastActivityAt || l.createdAt, now))}</span></td>
                <td class="col-menu"><button type="button" class="icon-btn" data-rowmenu="${l.id}" data-fk="rm-${l.id}" aria-label="Actions for ${esc(l.name)}">${icon('more')}</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
          <footer class="pager">
            <span class="muted" aria-live="polite">${pg.from}–${pg.to} of ${pg.total}</span>
            <label class="pager__size"><span class="muted hide-sm">Rows per page</span><select data-size aria-label="Rows per page">${[10, 25, 50].map((n) => `<option${n === f.size ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
            <nav class="pager__nav" aria-label="Pagination">
              <button type="button" class="icon-btn" data-page="${pg.page - 1}" data-fk="pg-prev" aria-label="Previous page"${pg.page <= 1 ? ' disabled' : ''}>${icon('left')}</button>
              <span class="pager__page">Page ${pg.page} of ${pg.pages}</span>
              <button type="button" class="icon-btn" data-page="${pg.page + 1}" data-fk="pg-next" aria-label="Next page"${pg.page >= pg.pages ? ' disabled' : ''}>${icon('right')}</button>
            </nav>
          </footer>
        </div>`;
    }
    paintBulk();
  };

  const change = (resetPage = true) => {
    if (resetPage) f.page = 1;
    syncUrl();
    render();
  };
  const refocus = (fk) => {
    const b = results.querySelector(`[data-fk="${fk}"]:not([disabled])`);
    b?.focus();
    return b;
  };

  const del = (ids) => {
    const names = ids.map((id) => store.leadById(id)?.name).filter(Boolean);
    const undo = store.deleteLeads(ids);
    ids.forEach((id) => sel.delete(id));
    paintBulk();
    undoToast(names.length === 1 ? `Deleted ${names[0]}.` : `Deleted ${names.length} leads.`, undo);
  };

  let timer;
  el.addEventListener('input', (e) => {
    if (e.target.id !== 'lead-search') return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      f.q = e.target.value;
      change();
    }, 120);
  });
  el.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.filter) { f[t.dataset.filter] = t.value; change(); }
    else if (t.hasAttribute('data-sort')) { [f.sort, f.dir] = t.value.split(':'); change(); }
    else if (t.hasAttribute('data-size')) { f.size = +t.value; change(); }
    else if (t.id === 'sel-all') { pageIds.forEach((id) => (t.checked ? sel.add(id) : sel.delete(id))); paintBulk(); }
    else if (t.dataset.sel) { t.checked ? sel.add(t.dataset.sel) : sel.delete(t.dataset.sel); paintBulk(); }
  });
  el.addEventListener('click', (e) => {
    const t = e.target.closest('button, a, input, label, select');
    if (!t) {
      const tr = e.target.closest('tr[data-id]');
      if (tr && !window.getSelection()?.toString()) go(`leads/${tr.dataset.id}`);
      return;
    }
    const act = t.dataset.act;
    if (act === 'add') openLeadForm();
    else if (act === 'import') openImport();
    else if (act === 'export') exportLeads(filtered, hasFilters() ? 'leads-filtered' : 'leads');
    else if (act === 'clear') {
      Object.assign(f, { q: '', status: '', source: '', owner: '', tag: '' });
      $('#lead-search', el).value = '';
      el.querySelectorAll('[data-filter]').forEach((x) => (x.value = ''));
      change();
    } else if (act === 'bulk-clear') { sel.clear(); paintBulk(); }
    else if (act === 'bulk-delete') del([...sel]);
    else if (act === 'bulk-status') {
      openMenu(t, STATUSES.map((st) => ({
        label: st.label,
        onSelect: () => {
          const n = store.setStatus([...sel], st.id);
          toast(n ? `Set ${n} lead${n === 1 ? '' : 's'} to ${st.label}.` : `Already ${st.label}.`);
        },
      })));
    } else if (t.dataset.sortkey) {
      const k = t.dataset.sortkey;
      if (f.sort === k) f.dir = f.dir === 'asc' ? 'desc' : 'asc';
      else { f.sort = k; f.dir = k === 'value' || k === 'activity' ? 'desc' : 'asc'; }
      change();
      results.querySelector(`[data-sortkey="${k}"]`)?.focus();
    } else if (t.dataset.page) {
      f.page = +t.dataset.page;
      const fk = t.dataset.fk;
      change(false);
      refocus(fk) || refocus(fk === 'pg-next' ? 'pg-prev' : 'pg-next');
    } else if (t.dataset.rowmenu) {
      const l = store.leadById(t.dataset.rowmenu);
      if (!l) return;
      openMenu(t, [
        { label: 'Open', icon: 'external', onSelect: () => go(`leads/${l.id}`) },
        { label: 'Edit', icon: 'edit', onSelect: () => openLeadForm(l) },
        '-',
        { heading: 'Set status' },
        ...STATUSES.map((st) => ({ label: st.label, checked: st.id === l.status, onSelect: () => { store.setStatus([l.id], st.id); toast(`${l.name} set to ${st.label}.`); } })),
        '-',
        { label: 'Delete', icon: 'trash', danger: true, onSelect: () => del([l.id]) },
      ], { align: 'right' });
    }
  });

  render();
  return { update: render };
}
