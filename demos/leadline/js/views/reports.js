import * as store from '../store.js';
import { RANGE_PRESETS, resolveRange, funnel, winRateByMonth, winRateBySource, reportSummary, ownerLeaderboard, fmtMoney, fmtMoneyCompact, fmtPct, fmtDate, isoDate, addDays } from '../logic.js';
import { esc, avatar, emptyState } from '../ui.js';
import { parse, setQuery } from '../router.js';
import { mountChart, columnChart, barList, funnelChart } from '../charts.js';

export function mount(el) {
  const q = parse().query;
  let preset = RANGE_PRESETS.some((p) => p.id === q.range) ? q.range : '90d';
  let from = q.from || isoDate(addDays(Date.now(), -89));
  let to = q.to || isoDate(Date.now());
  let cleanups = [];

  const render = () => {
    cleanups.forEach((fn) => fn());
    cleanups = [];
    const s = store.get();
    const now = Date.now();
    const range = resolveRange(preset, now, from, to);
    const sum = reportSummary(s, range);
    const fn = funnel(s.leads, range);
    let months = winRateByMonth(s.deals, s.settings.stages, range, now);
    // Skip the empty run-up before the first closed deal, but always keep at least three months.
    const firstData = months.findIndex((m) => m.rate != null);
    if (firstData > 0) months = months.slice(Math.min(firstData, Math.max(0, months.length - 3)));
    const bySource = winRateBySource(s.leads, range);
    const owners = ownerLeaderboard(s, range);
    const rangeText = isFinite(range.from) ? `${fmtDate(range.from, now)} – ${fmtDate(range.to, now)}` : 'All time';
    const stat = (label, value, sub = '') => `<div class="stat"><span class="stat__label">${label}</span><span class="stat__value">${value}</span><span class="stat__sub muted">${sub}</span></div>`;
    const anyClosed = months.some((m) => m.rate != null);

    el.innerHTML = `
      <header class="page-head">
        <div><h1>Reports</h1><p class="muted">${esc(rangeText)}</p></div>
      </header>
      <div class="filters">
        <div class="seg seg--tabs" role="group" aria-label="Date range">
          ${RANGE_PRESETS.map((p) => `<button type="button" class="seg__tab" aria-pressed="${preset === p.id}" data-range="${p.id}" data-fk="range-${p.id}">${p.label}</button>`).join('')}
        </div>
        ${preset === 'custom' ? `<div class="date-range"><label>From <input type="date" data-date="from" data-fk="d-from" value="${esc(from)}" max="${esc(to)}"></label><label>To <input type="date" data-date="to" data-fk="d-to" value="${esc(to)}" min="${esc(from)}"></label></div>` : ''}
      </div>

      <section class="stats card" aria-label="Summary">
        ${stat('New leads', sum.leads, 'created in range')}
        ${stat('Deals won', sum.won, `${sum.lost} lost`)}
        ${stat('Win rate', fmtPct(sum.winRate), 'of closed deals')}
        ${stat('Revenue won', fmtMoney(sum.revenue), sum.avgDeal != null ? `${fmtMoney(sum.avgDeal)} avg deal` : 'no wins yet')}
        ${stat('Time to close', sum.avgDaysToClose != null ? `${Math.round(sum.avgDaysToClose)} days` : '–', 'average, won deals')}
      </section>

      <div class="grid grid--2">
        <section class="card">
          <header class="card__head"><div><h2>Conversion funnel</h2><p class="muted">How far leads created in this range have progressed</p></div></header>
          ${fn[0].count ? funnelChart(fn) : emptyState('chart', 'No leads in this range', 'Pick a longer date range to see the funnel.')}
        </section>
        <section class="card">
          <header class="card__head"><div><h2>Win rate by month</h2><p class="muted">Won deals as a share of all deals closed that month</p></div></header>
          ${anyClosed ? `<div class="chart" id="chart-win" style="height:220px"></div>` : emptyState('chart', 'No closed deals in this range', 'Win rate appears once deals are marked won or lost.')}
        </section>
      </div>

      <div class="grid grid--2">
        <section class="card">
          <header class="card__head"><div><h2>Revenue won by month</h2><p class="muted">Total value of deals marked won</p></div></header>
          ${months.some((m) => m.revenue) ? `<div class="chart" id="chart-rev" style="height:220px"></div>` : emptyState('chart', 'No revenue in this range', 'Move a deal to Won to see it here.')}
        </section>
        <section class="card">
          <header class="card__head"><div><h2>Win rate by source</h2><p class="muted">Won leads as a share of won and lost leads</p></div></header>
          ${bySource.some((r) => r.rate != null) ? barList(bySource.filter((r) => r.rate != null).map((r) => ({ label: r.label, frac: r.rate, display: fmtPct(r.rate), tip: `${r.label}: ${r.won} won, ${r.lost} lost, ${r.leads} leads in total` })), { caption: 'Win rate by source' }) : emptyState('chart', 'Nothing closed yet', 'Sources appear once their leads are won or lost.')}
        </section>
      </div>

      <section class="card">
        <header class="card__head"><div><h2>By owner</h2></div></header>
        ${owners.length ? `<div class="table-scroll"><table class="mini-table mini-table--full">
          <thead><tr><th scope="col">Owner</th><th scope="col" class="num">Leads</th><th scope="col" class="num">Won</th><th scope="col" class="num">Lost</th><th scope="col" class="num">Win rate</th><th scope="col" class="num">Revenue</th></tr></thead>
          <tbody>${owners.map((o) => `<tr><th scope="row"><span class="owner">${avatar(o.owner, 'avatar--xs')}<span>${esc(o.owner)}</span></span></th><td class="num">${o.leads}</td><td class="num">${o.won}</td><td class="num">${o.lost}</td><td class="num">${fmtPct(o.rate)}</td><td class="num">${fmtMoney(o.revenue)}</td></tr>`).join('')}</tbody>
        </table></div>` : emptyState('users', 'No data in this range', 'Pick a longer date range.')}
      </section>`;

    const win = el.querySelector('#chart-win');
    if (win) cleanups.push(mountChart(win, (c, w) => columnChart(c, w, {
      title: 'Win rate by month', valueLabel: 'Win rate', max: 1, fmtY: (v) => `${Math.round(v * 100)}%`,
      cols: months.map((m) => ({ label: m.label, value: m.rate, tip: m.rate == null ? m.label : `${m.label}: ${m.won} won, ${m.lost} lost` })),
    })));
    const rev = el.querySelector('#chart-rev');
    if (rev) cleanups.push(mountChart(rev, (c, w) => columnChart(c, w, {
      title: 'Revenue won by month', valueLabel: 'Revenue', fmtY: (v) => fmtMoneyCompact(v),
      cols: months.map((m) => ({ label: m.label, value: m.revenue, tip: `${m.label}: ${fmtMoney(m.revenue)} from ${m.won} deal${m.won === 1 ? '' : 's'}` })),
    })));
  };

  const sync = () => setQuery({ range: preset === '90d' ? '' : preset, from: preset === 'custom' ? from : '', to: preset === 'custom' ? to : '' });
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-range]');
    if (!b) return;
    preset = b.dataset.range;
    sync();
    render();
    el.querySelector(`[data-fk="range-${preset}"]`)?.focus();
  });
  el.addEventListener('change', (e) => {
    const k = e.target.dataset?.date;
    if (!k || !e.target.value) return;
    if (k === 'from') from = e.target.value;
    else to = e.target.value;
    sync();
    render();
    el.querySelector(`[data-fk="d-${k}"]`)?.focus();
  });

  render();
  return { update: render, destroy: () => cleanups.forEach((fn) => fn()) };
}
