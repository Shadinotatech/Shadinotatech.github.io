import * as store from '../store.js';
import { STATUSES, fmtMoney, relTime, fmtDateTime, fmtDate, taskBucket, dueLabel, parseISO } from '../logic.js';
import { esc, icon, avatar, emptyState, options, toast, undoToast, openMenu } from '../ui.js';
import { go } from '../router.js';
import { openLeadForm, openDealForm, openTaskForm } from '../forms.js';

const TYPES = [
  { id: 'note', label: 'Note', placeholder: 'Write a note about this lead…', cta: 'Add note' },
  { id: 'call', label: 'Call', placeholder: 'What was discussed on the call?', cta: 'Log call' },
  { id: 'email', label: 'Email', placeholder: 'Summarise the email you sent or received…', cta: 'Log email' },
];
const TYPE_LABEL = { note: 'Note', call: 'Call', email: 'Email', status: 'Status', created: 'Created', deal: 'Deal', task: 'Task' };

export function mount(el, route) {
  const id = route.id;
  let draft = '';
  let type = 'note';

  const render = () => {
    const s = store.get();
    const l = store.leadById(id);
    if (!l) {
      el.innerHTML = `<a class="back" href="#/leads">${icon('left', 14)}Leads</a><div class="card">${emptyState('users', 'Lead not found', 'It may have been deleted, or the link is out of date.', `<div class="empty__actions"><a class="btn" href="#/leads">Back to leads</a></div>`)}</div>`;
      return;
    }
    const now = Date.now();
    const acts = s.activities.filter((a) => a.leadId === id).sort((a, b) => b.at - a.at);
    const deals = s.deals.filter((d) => d.leadId === id);
    const tasks = s.tasks.filter((t) => t.leadId === id).sort((a, b) => a.done - b.done || (parseISO(a.due) || 0) - (parseISO(b.due) || 0));
    const T = TYPES.find((t) => t.id === type);
    const row = (label, html) => `<div class="dl__row"><dt>${label}</dt><dd>${html}</dd></div>`;

    el.innerHTML = `
      <a class="back" href="#/leads">${icon('left', 14)}Leads</a>
      <header class="page-head page-head--lead">
        <div class="lead-title">${avatar(l.name, 'avatar--lg')}<div><h1>${esc(l.name)}</h1><p class="muted">${esc([l.title, l.company].filter(Boolean).join(' · ') || 'No company')}</p></div></div>
        <div class="page-actions">
          <select class="status-select" data-status data-fk="status" aria-label="Lead status">${options(STATUSES, l.status)}</select>
          <button type="button" class="btn" data-act="edit" data-fk="edit">${icon('edit')}Edit</button>
          <button type="button" class="icon-btn icon-btn--bordered" data-act="more" data-fk="more" aria-label="More actions">${icon('more')}</button>
        </div>
      </header>

      <div class="grid grid--detail">
        <section class="card" aria-labelledby="tl-h">
          <header class="card__head"><div><h2 id="tl-h">Timeline</h2></div></header>
          <form class="composer" data-composer>
            <div class="seg" role="radiogroup" aria-label="Activity type">
              ${TYPES.map((t) => `<label class="seg__opt"><input type="radio" name="type" value="${t.id}"${t.id === type ? ' checked' : ''} data-fk="type-${t.id}"><span>${icon(t.id, 14)}${t.label}</span></label>`).join('')}
            </div>
            <label class="sr-only" for="composer-text">Activity details</label>
            <textarea id="composer-text" data-fk="composer" rows="3" placeholder="${esc(T.placeholder)}" maxlength="2000">${esc(draft)}</textarea>
            <div class="composer__foot"><span class="muted small hide-sm">Ctrl + Enter to save</span><button type="submit" class="btn btn--primary btn--sm" data-fk="composer-submit">${T.cta}</button></div>
          </form>
          <ol class="timeline">
            ${acts.map((a) => `<li class="timeline__item"><span class="act-ico act-ico--${a.type}">${icon(a.type, 14)}</span>
              <div class="timeline__body"><p class="timeline__meta"><b>${TYPE_LABEL[a.type] || 'Update'}</b> · ${esc(a.by)} · <time datetime="${new Date(a.at).toISOString()}" data-tip="${esc(fmtDateTime(a.at, now))}">${esc(relTime(a.at, now))}</time></p><p class="timeline__text">${esc(a.text)}</p></div></li>`).join('')}
          </ol>
        </section>

        <div class="stack">
          <section class="card" aria-labelledby="ct-h">
            <header class="card__head"><div><h2 id="ct-h">Details</h2></div></header>
            <dl class="dl">
              ${row('Email', l.email ? `<a href="mailto:${esc(l.email)}">${esc(l.email)}</a>` : '–')}
              ${row('Phone', l.phone ? `<a href="tel:${esc(l.phone.replace(/[^\d+]/g, ''))}">${esc(l.phone)}</a>` : '–')}
              ${row('Company', esc(l.company || '–'))}
              ${row('Source', esc(l.source))}
              ${row('Owner', `<span class="owner">${avatar(l.owner, 'avatar--xs')}<span>${esc(l.owner)}</span></span>`)}
              ${row('Est. value', l.value ? fmtMoney(l.value) : '–')}
              ${row('Created', esc(fmtDate(l.createdAt, now)))}
            </dl>
          </section>

          <section class="card" aria-labelledby="tg-h">
            <header class="card__head"><div><h2 id="tg-h">Tags</h2></div></header>
            <div class="tags">
              ${l.tags.map((t) => `<span class="tag">${esc(t)}<button type="button" data-untag="${esc(t)}" data-fk="untag-${esc(t)}" aria-label="Remove tag ${esc(t)}">${icon('x', 12)}</button></span>`).join('')}
              <form class="tag-add" data-tagform><label class="sr-only" for="tag-input">Add tag</label><input id="tag-input" data-fk="tag-input" placeholder="${l.tags.length ? 'Add tag' : 'Add a tag, press Enter'}" maxlength="24" autocomplete="off"></form>
            </div>
          </section>

          <section class="card" aria-labelledby="dl-h">
            <header class="card__head"><div><h2 id="dl-h">Deals</h2></div><div class="card__actions"><button type="button" class="btn btn--sm" data-act="deal" data-fk="deal-add">${icon('plus', 14)}Deal</button></div></header>
            ${deals.length ? `<ul class="list">${deals.map((d) => {
              const st = store.stageById(d.stageId);
              return `<li class="list__row"><span class="list__main"><a href="#/pipeline">${esc(d.title)}</a><span class="muted small"><span class="stage-dot stage-dot--${st?.kind}"></span>${esc(st?.name || '')}</span></span><b class="num">${fmtMoney(d.value)}</b></li>`;
            }).join('')}</ul>` : `<p class="muted pad">No deals yet.</p>`}
          </section>

          <section class="card" aria-labelledby="tk-h">
            <header class="card__head"><div><h2 id="tk-h">Tasks</h2></div><div class="card__actions"><button type="button" class="btn btn--sm" data-act="task" data-fk="task-add">${icon('plus', 14)}Task</button></div></header>
            ${tasks.length ? `<ul class="list">${tasks.map((t) => {
              const b = taskBucket(t, now);
              return `<li class="list__row task-row${t.done ? ' is-done' : ''}"><label class="check"><input type="checkbox" data-task="${t.id}" data-fk="task-${t.id}"${t.done ? ' checked' : ''} aria-label="${t.done ? 'Reopen' : 'Complete'}: ${esc(t.title)}"><span></span></label>
                <span class="list__main"><span class="task-row__title">${esc(t.title)}</span></span><span class="due due--${b}">${esc(t.done ? 'Done' : dueLabel(t.due, now))}</span></li>`;
            }).join('')}</ul>` : `<p class="muted pad">No tasks yet.</p>`}
          </section>
        </div>
      </div>`;
  };

  el.addEventListener('input', (e) => {
    if (e.target.id === 'composer-text') draft = e.target.value;
  });
  el.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'type') {
      type = t.value;
      render();
      el.querySelector(`[data-fk="type-${type}"]`)?.focus();
    } else if (t.hasAttribute('data-status')) {
      store.setStatus([id], t.value);
      toast(`Status set to ${t.options[t.selectedIndex].text}.`);
    } else if (t.dataset.task) store.toggleTask(t.dataset.task);
  });
  el.addEventListener('keydown', (e) => {
    if (e.target.id === 'composer-text' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      e.target.form.requestSubmit();
    }
  });
  el.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.hasAttribute('data-composer')) {
      const ta = el.querySelector('#composer-text');
      if (!draft.trim()) return ta.focus();
      const text = draft;
      draft = '';
      store.addActivity(id, type, text);
      toast(`${TYPE_LABEL[type]} logged.`);
      el.querySelector('#composer-text')?.focus();
    } else if (e.target.hasAttribute('data-tagform')) {
      const l = store.leadById(id);
      const v = el.querySelector('#tag-input').value.trim().toLowerCase().replace(/,/g, '');
      if (!v || !l) return;
      if (l.tags.includes(v)) return toast('That tag is already on this lead.');
      store.setTags(id, [...l.tags, v]);
      el.querySelector('#tag-input')?.focus();
    }
  });
  el.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    const l = store.leadById(id);
    if (!l) return;
    if (t.dataset.untag != null) {
      store.setTags(id, l.tags.filter((x) => x !== t.dataset.untag));
      el.querySelector('#tag-input')?.focus();
    } else if (t.dataset.act === 'edit') openLeadForm(l);
    else if (t.dataset.act === 'deal') openDealForm(null, { leadId: id, value: l.value || '' });
    else if (t.dataset.act === 'task') openTaskForm(null, { leadId: id });
    else if (t.dataset.act === 'more') {
      openMenu(t, [
        { label: 'Add task', icon: 'tasks', onSelect: () => openTaskForm(null, { leadId: id }) },
        { label: 'New deal', icon: 'kanban', onSelect: () => openDealForm(null, { leadId: id, value: l.value || '' }) },
        '-',
        { label: 'Delete lead', icon: 'trash', danger: true, onSelect: () => {
          const undo = store.deleteLeads([id]);
          go('leads');
          undoToast(`Deleted ${l.name}.`, undo);
        } },
      ], { align: 'right' });
    }
  });

  render();
  return { update: render };
}
