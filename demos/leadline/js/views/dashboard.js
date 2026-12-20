import * as store from '../store.js';
import { computeKpis, leadsOverTime, countBy, fmtMoney, fmtMoneyCompact, fmtPct, relTime, fmtDateTime, taskBucket, dueLabel, parseISO, addDays, fmtDate } from '../logic.js';
import { esc, icon, avatar, emptyState, toast } from '../ui.js';
import { mountChart, lineChart, barList } from '../charts.js';
import { openLeadForm, openTaskForm } from '../forms.js';

const VERB = { note: 'added a note on', call: 'logged a call with', email: 'logged an email to', status: 'updated', created: 'added', deal: 'updated a deal for', task: 'completed a task for' };

function deltaChip(d, { points = false, suffix }) {
  if (d == null) return `<span class="kpi__delta muted">${esc(suffix)}</span>`;
  const up = d >= 0;
  const txt = points ? `${Math.abs(d * 100).toFixed(1)} pts` : `${Math.abs(d * 100).toFixed(0)}%`;
  return `<span class="kpi__delta"><span class="trend trend--${up ? 'up' : 'down'}">${icon(up ? 'up' : 'down', 12)}${txt}</span> ${esc(suffix)}</span>`;
}

export function mount(el) {
  let cleanups = [];
  const render = () => {
    cleanups.forEach((fn) => fn());
    cleanups = [];
    const s = store.get();
    const now = Date.now();
    const k = computeKpis(s, now);
    const leadMap = new Map(s.leads.map((l) => [l.id, l]));
    const hour = new Date(now).getHours();
    const first = s.settings.me.split(' ')[0];

    const upcoming = s.tasks.filter((t) => !t.done).sort((a, b) => (parseISO(a.due) || Infinity) - (parseISO(b.due) || Infinity)).slice(0, 6);
    const recent = [...s.activities].sort((a, b) => b.at - a.at).slice(0, 8);
    const series = leadsOverTime(s.leads, now, 12);
    const sources = countBy(s.leads.filter((l) => l.createdAt >= now - 90 * 864e5), (l) => l.source);
    const srcTotal = sources.reduce((a, b) => a + b.count, 0);

    el.innerHTML = `
      <header class="page-head">
        <div><h1>Dashboard</h1><p class="muted">Good ${hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening'}, ${esc(first)}. Here is where things stand today.</p></div>
        <div class="page-actions"><button type="button" class="btn btn--primary" data-act="add-lead">${icon('plus')}Add lead</button></div>
      </header>

      <section class="kpis" aria-label="Key metrics">
        <a class="kpi" href="#/leads?sort=created&dir=desc"><span class="kpi__label">New leads</span><span class="kpi__value">${k.newLeads}</span>${deltaChip(k.newLeadsDelta, { suffix: 'vs previous 30 days' })}</a>
        <a class="kpi" href="#/reports?range=90d"><span class="kpi__label">Conversion rate</span><span class="kpi__value">${fmtPct(k.conversion, 1)}</span>${deltaChip(k.conversionDelta, { points: true, suffix: 'vs previous 90 days' })}</a>
        <a class="kpi" href="#/pipeline"><span class="kpi__label">Pipeline value</span><span class="kpi__value">${fmtMoney(k.pipelineValue)}</span><span class="kpi__delta muted">${k.openDeals} open deal${k.openDeals === 1 ? '' : 's'}</span></a>
        <a class="kpi" href="#/reports?range=30d"><span class="kpi__label">Won this month</span><span class="kpi__value">${fmtMoney(k.wonThisMonth)}</span>${deltaChip(k.wonDelta, { suffix: `vs last month · ${k.wonThisMonthCount} deal${k.wonThisMonthCount === 1 ? '' : 's'}` })}</a>
      </section>

      <div class="grid grid--2-1">
        <section class="card">
          <header class="card__head"><div><h2>Leads over time</h2><p class="muted">New leads per week, last 12 weeks</p></div></header>
          <div class="chart" id="chart-leads" style="height:220px"></div>
        </section>
        <section class="card">
          <header class="card__head"><div><h2>Leads by source</h2><p class="muted">Last 90 days</p></div></header>
          ${sources.length ? barList(sources.map((r) => ({ label: r.label, value: r.count, display: String(r.count), frac: r.count / sources[0].count, tip: `${r.label}: ${r.count} leads (${Math.round((r.count / srcTotal) * 100)}%)` })), { caption: 'Leads by source' }) : emptyState('chart', 'No leads yet', 'Sources appear once you add leads.')}
        </section>
      </div>

      <div class="grid grid--2">
        <section class="card">
          <header class="card__head"><div><h2>Upcoming tasks</h2></div><div class="card__actions"><button type="button" class="btn btn--sm" data-act="add-task">${icon('plus', 14)}Task</button><a class="btn btn--sm btn--ghost" href="#/tasks">View all</a></div></header>
          ${upcoming.length ? `<ul class="list">${upcoming.map((t) => {
            const b = taskBucket(t, now);
            const l = leadMap.get(t.leadId);
            return `<li class="list__row task-row"><label class="check"><input type="checkbox" data-task="${t.id}" data-fk="task-${t.id}" aria-label="Complete: ${esc(t.title)}"><span></span></label>
              <span class="list__main"><span class="task-row__title">${esc(t.title)}</span>${l ? `<a class="sub-link" href="#/leads/${l.id}">${esc(l.name)}</a>` : ''}</span>
              <span class="due due--${b}">${b === 'overdue' ? icon('calendar', 13) : ''}${esc(b === 'overdue' ? 'Overdue · ' + fmtDate(parseISO(t.due), now) : dueLabel(t.due, now))}</span></li>`;
          }).join('')}</ul>` : emptyState('tasks', 'All caught up', 'No open tasks. Add one to keep a lead moving.')}
        </section>
        <section class="card">
          <header class="card__head"><div><h2>Recent activity</h2></div></header>
          ${recent.length ? `<ul class="list">${recent.map((a) => {
            const l = leadMap.get(a.leadId);
            return `<li class="list__row act-row"><span class="act-ico act-ico--${a.type}">${icon(a.type, 14)}</span>
              <span class="list__main"><span><b>${esc(a.by.split(' ')[0])}</b> ${VERB[a.type] || 'updated'} ${l ? `<a href="#/leads/${l.id}">${esc(l.name)}</a>` : 'a lead'}</span><span class="act-row__text">${esc(a.text)}</span></span>
              <time class="muted nowrap" datetime="${new Date(a.at).toISOString()}" data-tip="${esc(fmtDateTime(a.at, now))}">${esc(relTime(a.at, now))}</time></li>`;
          }).join('')}</ul>` : emptyState('inbox', 'No activity yet', 'Notes, calls and emails you log will show up here.')}
        </section>
      </div>`;

    cleanups.push(mountChart(el.querySelector('#chart-leads'), (c, w) =>
      lineChart(c, w, {
        title: 'New leads per week, last 12 weeks', unit: 'leads',
        points: series.map((p) => ({ label: p.label, value: p.count, tip: `Week of ${p.label} to ${fmtDate(addDays(p.start, 6), now)}` })),
      })
    ));
  };

  el.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'add-lead') openLeadForm();
    if (act === 'add-task') openTaskForm();
  });
  el.addEventListener('change', (e) => {
    const id = e.target.dataset?.task;
    if (!id) return;
    const t = store.taskById(id);
    store.toggleTask(id);
    toast(`Completed "${t.title}".`, { action: { label: 'Undo', fn: () => store.toggleTask(id) } });
  });

  render();
  return { update: render, destroy: () => cleanups.forEach((fn) => fn()) };
}
