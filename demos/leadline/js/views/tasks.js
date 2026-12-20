import * as store from '../store.js';
import { taskBucket, dueLabel, parseISO, fmtDate, isoDate } from '../logic.js';
import { esc, icon, emptyState, toast, undoToast, openMenu, options } from '../ui.js';
import { parse, setQuery } from '../router.js';
import { openTaskForm } from '../forms.js';

const GROUPS = [
  { id: 'overdue', label: 'Overdue' },
  { id: 'today', label: 'Today' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'none', label: 'No due date' },
  { id: 'done', label: 'Completed' },
];
const TABS = [['open', 'Open'], ['done', 'Completed'], ['all', 'All']];

export function mount(el) {
  let show = ['open', 'done', 'all'].includes(parse().query.show) ? parse().query.show : 'open';
  let quick = { title: '', due: isoDate(Date.now()), leadId: '' };

  const render = () => {
    const s = store.get();
    const now = Date.now();
    const leadMap = new Map(s.leads.map((l) => [l.id, l]));
    const buckets = Object.fromEntries(GROUPS.map((g) => [g.id, []]));
    for (const t of s.tasks) buckets[taskBucket(t, now)].push(t);
    const byDue = (a, b) => (parseISO(a.due) || 0) - (parseISO(b.due) || 0) || a.createdAt - b.createdAt;
    GROUPS.forEach((g) => buckets[g.id].sort(g.id === 'done' ? (a, b) => (b.doneAt || 0) - (a.doneAt || 0) : byDue));
    const openCount = s.tasks.length - buckets.done.length;
    const counts = { open: openCount, done: buckets.done.length, all: s.tasks.length };
    const visible = GROUPS.filter((g) => (show === 'all' ? true : show === 'done' ? g.id === 'done' : g.id !== 'done')).filter((g) => buckets[g.id].length);
    const leads = [...s.leads].sort((a, b) => a.name.localeCompare(b.name)).map((l) => ({ id: l.id, label: l.name }));

    el.innerHTML = `
      <header class="page-head">
        <div><h1>Tasks</h1><p class="muted">${buckets.overdue.length ? `<span class="due due--overdue">${buckets.overdue.length} overdue</span> · ` : ''}${buckets.today.length} due today · ${openCount} open</p></div>
      </header>
      <form class="quick-add card" data-quick aria-label="Add a task">
        <label class="sr-only" for="qa-title">Task</label>
        <input id="qa-title" name="title" data-fk="qa-title" placeholder="Add a task, e.g. Call back about the quote" value="${esc(quick.title)}" maxlength="120" autocomplete="off">
        <label class="sr-only" for="qa-due">Due date</label>
        <input id="qa-due" name="due" type="date" data-fk="qa-due" value="${esc(quick.due)}">
        <label class="sr-only" for="qa-lead">Related lead</label>
        <select id="qa-lead" name="leadId" data-fk="qa-lead">${options(leads, quick.leadId, 'No lead')}</select>
        <button type="submit" class="btn btn--primary" data-fk="qa-add">${icon('plus')}Add task</button>
      </form>
      <div class="seg seg--tabs" role="tablist" aria-label="Show tasks">
        ${TABS.map(([id, label]) => `<button type="button" role="tab" class="seg__tab" aria-selected="${show === id}" data-show="${id}" data-fk="tab-${id}">${label}<span class="seg__n">${counts[id]}</span></button>`).join('')}
      </div>
      ${visible.length ? visible.map((g) => `
        <section class="task-group" aria-labelledby="tg-${g.id}">
          <h2 id="tg-${g.id}" class="group-title group-title--${g.id}">${g.label}<span>${buckets[g.id].length}</span></h2>
          <ul class="card list list--tasks">
            ${buckets[g.id].map((t) => {
              const l = leadMap.get(t.leadId);
              const b = taskBucket(t, now);
              return `<li class="list__row task-row${t.done ? ' is-done' : ''}">
                <label class="check"><input type="checkbox" data-task="${t.id}" data-fk="task-${t.id}"${t.done ? ' checked' : ''} aria-label="${t.done ? 'Reopen' : 'Complete'}: ${esc(t.title)}"><span></span></label>
                <span class="list__main"><span class="task-row__title">${esc(t.title)}</span>${l ? `<a class="sub-link" href="#/leads/${l.id}">${esc(l.name)}${l.company ? ' · ' + esc(l.company) : ''}</a>` : ''}</span>
                <span class="due due--${b}">${b === 'overdue' ? icon('calendar', 13) : ''}${esc(t.done ? `Done ${fmtDate(t.doneAt, now)}` : b === 'overdue' ? `Overdue · ${fmtDate(parseISO(t.due), now)}` : dueLabel(t.due, now))}</span>
                <button type="button" class="icon-btn" data-menu="${t.id}" data-fk="tm-${t.id}" aria-label="Actions for ${esc(t.title)}">${icon('more')}</button>
              </li>`;
            }).join('')}
          </ul>
        </section>`).join('')
      : `<div class="card">${show === 'done' ? emptyState('tasks', 'Nothing completed yet', 'Tasks you tick off will be listed here.') : emptyState('tasks', 'You are all caught up', 'No open tasks. Add one above to keep a lead moving.')}</div>`}`;
  };

  el.addEventListener('input', (e) => {
    if (e.target.form?.hasAttribute('data-quick')) quick[e.target.name] = e.target.value;
  });
  el.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = el.querySelector('#qa-title');
    if (!quick.title.trim()) return input.focus();
    const data = { ...quick };
    quick.title = '';
    store.addTask(data);
    toast('Task added.');
    el.querySelector('#qa-title')?.focus();
  });
  el.addEventListener('change', (e) => {
    const id = e.target.dataset?.task;
    if (!id) return;
    const t = store.taskById(id);
    const done = store.toggleTask(id);
    toast(done ? `Completed "${t.title}".` : `Reopened "${t.title}".`, { action: { label: 'Undo', fn: () => store.toggleTask(id) } });
  });
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.show) {
      show = b.dataset.show;
      setQuery({ show: show === 'open' ? '' : show });
      render();
      el.querySelector(`[data-fk="tab-${show}"]`)?.focus();
    } else if (b.dataset.menu) {
      const t = store.taskById(b.dataset.menu);
      if (!t) return;
      openMenu(b, [
        { label: 'Edit', icon: 'edit', onSelect: () => openTaskForm(t) },
        { label: t.done ? 'Mark as open' : 'Mark as done', icon: 'check', onSelect: () => store.toggleTask(t.id) },
        '-',
        { label: 'Delete', icon: 'trash', danger: true, onSelect: () => undoToast(`Deleted "${t.title}".`, store.deleteTask(t.id)) },
      ], { align: 'right' });
    }
  });
  el.addEventListener('keydown', (e) => {
    if (e.target.getAttribute('role') !== 'tab' || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const tabs = [...el.querySelectorAll('[role=tab]')];
    const next = tabs[(tabs.indexOf(e.target) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    next.click();
  });

  render();
  return { update: render };
}
