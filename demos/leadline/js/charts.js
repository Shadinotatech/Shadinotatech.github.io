// Hand-drawn SVG/HTML charts. Each chart re-renders at its container's real pixel width,
// so text stays the same size at every breakpoint.
import { niceScale } from './logic.js';
import { esc } from './ui.js';

/** Calls draw(el, width) now and whenever the container width changes. Returns a cleanup function. */
export function mountChart(el, draw) {
  let w = 0;
  const render = () => {
    const nw = Math.round(el.clientWidth);
    if (!nw || nw === w) return;
    w = nw;
    draw(el, w);
  };
  const ro = new ResizeObserver(render);
  ro.observe(el);
  render();
  return () => ro.disconnect();
}

const M = { l: 44, r: 14, t: 16, b: 26 };

function grid(w, h, scale, fmtY) {
  const ph = h - M.t - M.b;
  let s = '';
  for (let v = 0; v <= scale.max + 1e-9; v += scale.step) {
    const y = Math.round(M.t + ph - (v / scale.max) * ph) + 0.5;
    s += `<line class="c-grid${v === 0 ? ' c-base' : ''}" x1="${M.l}" x2="${w - M.r}" y1="${y}" y2="${y}"/><text class="c-tick" x="${M.l - 8}" y="${y}" dy="0.32em" text-anchor="end">${esc(fmtY(v))}</text>`;
  }
  return s;
}

function srTable(caption, head, rows) {
  return `<table class="sr-only"><caption>${esc(caption)}</caption><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

/** Shared hover/keyboard layer: highlights the nearest index and shows a tooltip. */
function attachHover(el, { count, xAt, yAt, tipHtml, onActive }) {
  const svg = el.querySelector('svg');
  const tip = el.querySelector('.chart-tip');
  let active = -1;
  const set = (i) => {
    if (i === active) return;
    active = i;
    onActive(i);
    if (i < 0) {
      tip.hidden = true;
      return;
    }
    tip.innerHTML = tipHtml(i);
    tip.hidden = false;
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    const x = Math.max(0, Math.min(xAt(i) - tw / 2, el.clientWidth - tw));
    const y = Math.max(0, yAt(i) - th - 10);
    tip.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  };
  const nearest = (clientX) => {
    const x = clientX - svg.getBoundingClientRect().left;
    let best = 0, bd = Infinity;
    for (let i = 0; i < count; i++) {
      const d = Math.abs(xAt(i) - x);
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  };
  svg.addEventListener('pointermove', (e) => set(nearest(e.clientX)));
  svg.addEventListener('pointerdown', (e) => set(nearest(e.clientX)));
  svg.addEventListener('pointerleave', () => set(-1));
  svg.addEventListener('blur', () => set(-1));
  svg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); set(Math.min(count - 1, active + 1)); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); set(active < 0 ? count - 1 : Math.max(0, active - 1)); }
    else if (e.key === 'Escape') set(-1);
  });
}

/**
 * Single-series line with a light area wash.
 * points: [{label, value, tip?}]
 */
export function lineChart(el, w, { points, height = 220, title, unit = '', fmtY = (v) => String(v) }) {
  const h = height;
  const pw = w - M.l - M.r, ph = h - M.t - M.b;
  const scale = niceScale(Math.max(...points.map((p) => p.value), 0));
  const n = points.length;
  const X = (i) => M.l + (n === 1 ? pw / 2 : (i / (n - 1)) * pw);
  const Y = (v) => M.t + ph - (v / scale.max) * ph;
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(p.value).toFixed(1)}`).join('');
  const area = `${line}L${X(n - 1).toFixed(1)},${M.t + ph}L${X(0).toFixed(1)},${M.t + ph}Z`;
  const every = Math.max(1, Math.ceil(64 / (pw / Math.max(1, n - 1))));
  let xl = '';
  for (let i = n - 1; i >= 0; i -= every) {
    xl += `<text class="c-tick" x="${X(i).toFixed(1)}" y="${h - 8}" text-anchor="${i === n - 1 ? 'end' : i === 0 ? 'start' : 'middle'}">${esc(points[i].label)}</text>`;
  }
  const lastP = points[n - 1];
  el.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" tabindex="0" aria-label="${esc(title)}. Use left and right arrow keys to read values.">
      ${grid(w, h, scale, fmtY)}${xl}
      <path class="c-area" d="${area}"/><path class="c-line" d="${line}"/>
      <line class="c-cross" y1="${M.t}" y2="${M.t + ph}" visibility="hidden"/>
      <circle class="c-dot" cx="${X(n - 1).toFixed(1)}" cy="${Y(lastP.value).toFixed(1)}" r="4"/>
      <circle class="c-dot c-dot--hover" r="4.5" visibility="hidden"/>
    </svg><div class="chart-tip" hidden></div>${srTable(title, ['Period', unit || 'Value'], points.map((p) => [p.label, p.value]))}`;
  const cross = el.querySelector('.c-cross'), dot = el.querySelector('.c-dot--hover');
  attachHover(el, {
    count: n, xAt: X, yAt: (i) => Y(points[i].value),
    tipHtml: (i) => `<b>${esc(fmtY(points[i].value))}${unit ? ' ' + esc(unit) : ''}</b><span>${esc(points[i].tip || points[i].label)}</span>`,
    onActive: (i) => {
      const vis = i < 0 ? 'hidden' : 'visible';
      cross.setAttribute('visibility', vis);
      dot.setAttribute('visibility', vis);
      if (i < 0) return;
      cross.setAttribute('x1', X(i));
      cross.setAttribute('x2', X(i));
      dot.setAttribute('cx', X(i));
      dot.setAttribute('cy', Y(points[i].value));
    },
  });
}

/**
 * Single-series columns. Null values render as a gap.
 * cols: [{label, value|null, tip}]
 */
export function columnChart(el, w, { cols, height = 220, title, fmtY = (v) => String(v), max, valueLabel = 'Value' }) {
  const h = height;
  const pw = w - M.l - M.r, ph = h - M.t - M.b;
  const scale = max ? { max, step: max / 4 } : niceScale(Math.max(...cols.map((c) => c.value || 0), 0));
  const n = cols.length;
  const band = pw / Math.max(n, 1);
  const bw = Math.max(4, Math.min(24, band - 6));
  const X = (i) => M.l + band * (i + 0.5);
  const Y = (v) => M.t + ph - (v / scale.max) * ph;
  const y0 = M.t + ph;
  const every = Math.max(1, Math.ceil(40 / band));
  const showVals = band >= 46;
  let marks = '';
  cols.forEach((c, i) => {
    const x = X(i) - bw / 2;
    if (c.value != null && c.value > 0) {
      const y = Math.min(Y(c.value), y0 - 2);
      const r = Math.min(4, bw / 2, y0 - y);
      marks += `<path class="c-col" data-i="${i}" d="M${x},${y0}V${y + r}Q${x},${y} ${x + r},${y}H${x + bw - r}Q${x + bw},${y} ${x + bw},${y + r}V${y0}Z"/>`;
      if (showVals) marks += `<text class="c-val" x="${X(i)}" y="${y - 6}" text-anchor="middle">${esc(fmtY(c.value))}</text>`;
    } else if (showVals) {
      marks += `<text class="c-tick" x="${X(i)}" y="${y0 - 6}" text-anchor="middle">${c.value == null ? '–' : esc(fmtY(0))}</text>`;
    }
    if ((n - 1 - i) % every === 0) marks += `<text class="c-tick" x="${X(i)}" y="${h - 8}" text-anchor="middle">${esc(c.label)}</text>`;
  });
  el.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" tabindex="0" aria-label="${esc(title)}. Use left and right arrow keys to read values.">
      ${grid(w, h, scale, fmtY)}${marks}
    </svg><div class="chart-tip" hidden></div>${srTable(title, ['Period', valueLabel], cols.map((c) => [c.label, c.value == null ? 'No data' : fmtY(c.value)]))}`;
  const paths = [...el.querySelectorAll('.c-col')];
  attachHover(el, {
    count: n, xAt: X, yAt: (i) => (cols[i].value ? Y(cols[i].value) : y0) - (showVals ? 14 : 0),
    tipHtml: (i) => `<b>${cols[i].value == null ? 'No closed deals' : esc(fmtY(cols[i].value))}</b><span>${esc(cols[i].tip || cols[i].label)}</span>`,
    onActive: (i) => paths.forEach((p) => p.classList.toggle('is-dim', i >= 0 && +p.dataset.i !== i)),
  });
}

/** Horizontal bars as plain HTML. rows: [{label, value, display, tip, frac}] */
export function barList(rows, { caption = '' } = {}) {
  if (!rows.length) return '';
  return `<ul class="bars" aria-label="${esc(caption)}">${rows.map((r) =>
    `<li class="bars__row" tabindex="0" data-tip="${esc(r.tip || '')}"><span class="bars__label">${esc(r.label)}</span><span class="bars__track"><span class="bars__fill" style="width:${(Math.max(0, Math.min(1, r.frac)) * 100).toFixed(1)}%"></span></span><span class="bars__val">${esc(r.display)}</span></li>`
  ).join('')}</ul>`;
}

/** Funnel as stepped horizontal bars. steps: [{label, count, ofTotal, ofPrev}] */
export function funnelChart(steps) {
  return `<ol class="funnel">${steps.map((s, i) =>
    `<li class="funnel__row" tabindex="0" data-tip="${esc(`${s.count} of ${steps[0].count} leads reached ${s.label}`)}">
      <span class="funnel__label">${esc(s.label)}</span>
      <span class="funnel__track"><span class="funnel__fill" style="width:${Math.max(s.count ? 1.5 : 0, s.ofTotal * 100).toFixed(1)}%"></span></span>
      <span class="funnel__count">${s.count}</span>
      <span class="funnel__step">${i === 0 ? '' : s.ofPrev == null ? '' : `${Math.round(s.ofPrev * 100)}% of prev.`}</span>
    </li>`
  ).join('')}</ol>`;
}
