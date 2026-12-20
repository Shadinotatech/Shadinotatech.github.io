// Pure logic: dates, formatting, CSV, filtering, KPI and report maths.
// No DOM access in this file so it can be unit-tested under Node.

export const DAY = 864e5;

export const STATUSES = [
  { id: 'new', label: 'New', rank: 0 },
  { id: 'contacted', label: 'Contacted', rank: 1 },
  { id: 'qualified', label: 'Qualified', rank: 2 },
  { id: 'proposal', label: 'Proposal', rank: 3 },
  { id: 'won', label: 'Won', rank: 4 },
  { id: 'lost', label: 'Lost', rank: -1 },
];
export const STATUS_BY_ID = Object.fromEntries(STATUSES.map((s) => [s.id, s]));
export const SOURCES = ['Website', 'Referral', 'Google Ads', 'LinkedIn', 'Cold outreach', 'Event'];
export const FUNNEL_STEPS = ['Leads', 'Contacted', 'Qualified', 'Proposal', 'Won'];

/* ---------- dates ---------- */

const pad = (n) => String(n).padStart(2, '0');

export function startOfDay(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
export function addDays(ts, n) {
  const d = new Date(ts);
  d.setDate(d.getDate() + n);
  return d.getTime();
}
export function startOfWeek(ts) {
  const d = new Date(startOfDay(ts));
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // Monday
  return d.getTime();
}
export function startOfMonth(ts, offset = 0) {
  const d = new Date(ts);
  return new Date(d.getFullYear(), d.getMonth() + offset, 1).getTime();
}
export function isoDate(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export function parseISO(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
  if (!m) return NaN;
  const d = new Date(+m[1], m[2] - 1, +m[3]);
  if (d.getMonth() !== m[2] - 1) return NaN;
  return d.getTime();
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function fmtDate(ts, now = Date.now()) {
  const d = new Date(ts);
  const sameYear = d.getFullYear() === new Date(now).getFullYear();
  return `${MONTHS[d.getMonth()]} ${d.getDate()}${sameYear ? '' : ', ' + d.getFullYear()}`;
}
export function fmtMonth(ts, withYear = false) {
  const d = new Date(ts);
  return MONTHS[d.getMonth()] + (withYear ? ` ${String(d.getFullYear()).slice(2)}` : '');
}
export function fmtDateTime(ts, now = Date.now()) {
  const d = new Date(ts);
  let h = d.getHours();
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${fmtDate(ts, now)}, ${h}:${pad(d.getMinutes())} ${ap}`;
}
export function relTime(ts, now = Date.now()) {
  const diff = now - ts;
  if (diff < 0) return fmtDate(ts, now);
  if (diff < 60e3) return 'just now';
  if (diff < 3600e3) return `${Math.floor(diff / 60e3)}m ago`;
  if (diff < DAY) return `${Math.floor(diff / 3600e3)}h ago`;
  const days = Math.round((startOfDay(now) - startOfDay(ts)) / DAY);
  if (days <= 1) return 'yesterday';
  if (days < 14) return `${days}d ago`;
  return fmtDate(ts, now);
}

/** Bucket for a task: 'done' | 'overdue' | 'today' | 'upcoming' | 'none' */
export function taskBucket(task, now = Date.now()) {
  if (task.done) return 'done';
  const due = parseISO(task.due);
  if (isNaN(due)) return 'none';
  const today = startOfDay(now);
  if (due < today) return 'overdue';
  if (due === today) return 'today';
  return 'upcoming';
}
export function dueLabel(iso, now = Date.now()) {
  const due = parseISO(iso);
  if (isNaN(due)) return 'No due date';
  const days = Math.round((due - startOfDay(now)) / DAY);
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  if (days < 0 && days > -30) return `${-days} days ago`;
  if (days > 1 && days < 7) return `In ${days} days`;
  return fmtDate(due, now);
}

/* ---------- formatting ---------- */

export function fmtMoney(n) {
  const v = Math.round(Number(n) || 0);
  return (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-US');
}
export function fmtMoneyCompact(n) {
  const v = Number(n) || 0;
  const a = Math.abs(v);
  const s = v < 0 ? '-$' : '$';
  if (a >= 1e6) return s + trim1(a / 1e6) + 'M';
  if (a >= 1e4) return s + trim1(a / 1e3) + 'K';
  return s + Math.round(a).toLocaleString('en-US');
}
function trim1(x) {
  return (Math.round(x * 10) / 10).toString();
}
export function fmtPct(x, digits = 0) {
  if (x == null || isNaN(x)) return '–';
  return (x * 100).toFixed(digits) + '%';
}
export function initials(name) {
  const p = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!p.length) return '?';
  return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
}
export function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/* ---------- CSV ---------- */

export function detectDelimiter(text) {
  const line = text.split(/\r?\n/, 1)[0] || '';
  let best = ',';
  let bestN = 0;
  for (const d of [',', ';', '\t', '|']) {
    let n = 0;
    let q = false;
    for (const ch of line) {
      if (ch === '"') q = !q;
      else if (ch === d && !q) n++;
    }
    if (n > bestN) {
      best = d;
      bestN = n;
    }
  }
  return best;
}

/** RFC 4180-style parser. Returns an array of rows (arrays of trimmed strings); blank rows dropped. */
export function parseCSV(text, delimiter) {
  text = String(text || '');
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const d = delimiter || detectDelimiter(text);
  const rows = [];
  let row = [];
  let cell = '';
  let q = false;
  let wasQuoted = false;
  const endCell = () => {
    row.push(wasQuoted ? cell : cell.trim());
    cell = '';
    wasQuoted = false;
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else q = false;
      } else cell += ch;
      continue;
    }
    if (ch === '"' && cell.trim() === '' && !wasQuoted) {
      q = true;
      wasQuoted = true;
      cell = '';
    } else if (ch === d) endCell();
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      endCell();
      rows.push(row);
      row = [];
    } else if (!wasQuoted) cell += ch;
  }
  if (cell !== '' || wasQuoted || row.length) {
    endCell();
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

export function csvCell(v) {
  const s = v == null ? '' : String(v);
  return /[",\r\n]/.test(s) || /^\s|\s$/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
export function toCSV(headers, rows) {
  return [headers, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

export const IMPORT_FIELDS = [
  { id: 'name', label: 'Full name' },
  { id: 'firstName', label: 'First name' },
  { id: 'lastName', label: 'Last name' },
  { id: 'email', label: 'Email' },
  { id: 'phone', label: 'Phone' },
  { id: 'company', label: 'Company' },
  { id: 'title', label: 'Job title' },
  { id: 'status', label: 'Status' },
  { id: 'source', label: 'Source' },
  { id: 'owner', label: 'Owner' },
  { id: 'value', label: 'Est. value' },
  { id: 'tags', label: 'Tags' },
];

const SYNONYMS = {
  name: ['name', 'fullname', 'contact', 'contactname', 'lead', 'leadname', 'client'],
  firstName: ['firstname', 'first', 'givenname', 'fname'],
  lastName: ['lastname', 'last', 'surname', 'familyname', 'lname'],
  email: ['email', 'emailaddress', 'mail', 'e-mail'],
  phone: ['phone', 'phonenumber', 'mobile', 'tel', 'telephone', 'cell'],
  company: ['company', 'companyname', 'organization', 'organisation', 'account', 'business', 'org'],
  title: ['title', 'jobtitle', 'role', 'position'],
  status: ['status', 'stage', 'leadstatus'],
  source: ['source', 'leadsource', 'channel', 'origin'],
  owner: ['owner', 'assignedto', 'assignee', 'rep', 'salesrep'],
  value: ['value', 'dealvalue', 'amount', 'budget', 'estvalue', 'estimatedvalue', 'revenue'],
  tags: ['tags', 'tag', 'labels', 'label'],
};

/** Guess a field id for each header. Each field is used at most once. Returns array of field ids ('' = skip). */
export function guessMapping(headers) {
  const used = new Set();
  return headers.map((h) => {
    const key = String(h).toLowerCase().replace(/[^a-z-]/g, '');
    for (const [field, syns] of Object.entries(SYNONYMS)) {
      if (!used.has(field) && syns.includes(key)) {
        used.add(field);
        return field;
      }
    }
    return '';
  });
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function parseMoney(s) {
  if (typeof s === 'number') return s;
  let t = String(s || '').trim().toLowerCase().replace(/[$€£,\s]/g, '');
  if (!t) return 0;
  let mult = 1;
  if (t.endsWith('k')) {
    mult = 1e3;
    t = t.slice(0, -1);
  } else if (t.endsWith('m')) {
    mult = 1e6;
    t = t.slice(0, -1);
  }
  const n = parseFloat(t);
  return isNaN(n) ? 0 : Math.max(0, Math.round(n * mult));
}

export function normalizeStatus(s) {
  const k = String(s || '').trim().toLowerCase();
  if (!k) return 'new';
  for (const st of STATUSES) if (st.id === k || st.label.toLowerCase() === k) return st.id;
  if (/won|customer|client|closed.?won/.test(k)) return 'won';
  if (/lost|dead|unqualified|closed/.test(k)) return 'lost';
  if (/propos|quote|negotiat/.test(k)) return 'proposal';
  if (/qualif/.test(k)) return 'qualified';
  if (/contact|working|reached/.test(k)) return 'contacted';
  return 'new';
}

/**
 * Turn data rows into partial lead objects using a column mapping.
 * Returns { leads, skipped: [{row, reason}] } — row numbers are 1-based data rows.
 */
export function rowsToLeads(rows, mapping, defaults = {}) {
  const leads = [];
  const skipped = [];
  rows.forEach((r, idx) => {
    const rec = {};
    mapping.forEach((f, i) => {
      if (f && r[i] != null && r[i] !== '') rec[f] = r[i];
    });
    const name = (rec.name || [rec.firstName, rec.lastName].filter(Boolean).join(' ')).trim();
    if (!name) {
      skipped.push({ row: idx + 1, reason: 'Missing name' });
      return;
    }
    const email = (rec.email || '').trim().toLowerCase();
    if (email && !EMAIL_RE.test(email)) {
      skipped.push({ row: idx + 1, reason: `Invalid email "${email}"` });
      return;
    }
    leads.push({
      name,
      email,
      phone: rec.phone || '',
      company: rec.company || '',
      title: rec.title || '',
      status: normalizeStatus(rec.status),
      source: rec.source || defaults.source || 'Import',
      owner: rec.owner || defaults.owner || '',
      value: parseMoney(rec.value),
      tags: rec.tags ? rec.tags.split(/[;|,]/).map((t) => t.trim().toLowerCase()).filter(Boolean) : [],
    });
  });
  return { leads, skipped };
}

export const EXPORT_HEADERS = ['Name', 'Email', 'Phone', 'Company', 'Job title', 'Status', 'Source', 'Owner', 'Est. value', 'Tags', 'Created'];
export function leadsToCSV(leads) {
  return toCSV(
    EXPORT_HEADERS,
    leads.map((l) => [
      l.name, l.email, l.phone, l.company, l.title,
      STATUS_BY_ID[l.status]?.label || l.status, l.source, l.owner, l.value || 0,
      (l.tags || []).join('; '), isoDate(l.createdAt),
    ])
  );
}

/* ---------- validation ---------- */

export function validateLead(d) {
  const e = {};
  const name = String(d.name || '').trim();
  if (!name) e.name = 'Name is required.';
  else if (name.length < 2) e.name = 'Name looks too short.';
  const email = String(d.email || '').trim();
  if (!email) e.email = 'Email is required.';
  else if (!EMAIL_RE.test(email)) e.email = 'Enter a valid email, like name@example.com.';
  const phone = String(d.phone || '').trim();
  if (phone && (!/^[+(\d][\d\s().-]*$/.test(phone) || phone.replace(/\D/g, '').length < 7)) e.phone = 'Enter a valid phone number, or leave it blank.';
  const v = String(d.value ?? '').trim();
  if (v && (isNaN(Number(v)) || Number(v) < 0)) e.value = 'Value must be a positive number.';
  return e;
}

/* ---------- leads: filter / sort / paginate ---------- */

export function filterLeads(leads, f = {}) {
  const q = String(f.q || '').trim().toLowerCase();
  const terms = q ? q.split(/\s+/) : [];
  return leads.filter((l) => {
    if (f.status && l.status !== f.status) return false;
    if (f.source && l.source !== f.source) return false;
    if (f.owner && l.owner !== f.owner) return false;
    if (f.tag && !(l.tags || []).includes(f.tag)) return false;
    if (terms.length) {
      const hay = `${l.name} ${l.company} ${l.email} ${l.phone} ${(l.tags || []).join(' ')}`.toLowerCase();
      for (const t of terms) if (!hay.includes(t)) return false;
    }
    return true;
  });
}

const SORTERS = {
  name: (l) => l.name.toLowerCase(),
  company: (l) => (l.company || '').toLowerCase(),
  status: (l) => STATUSES.findIndex((s) => s.id === l.status),
  source: (l) => (l.source || '').toLowerCase(),
  owner: (l) => (l.owner || '').toLowerCase(),
  value: (l) => l.value || 0,
  created: (l) => l.createdAt,
  activity: (l) => l.lastActivityAt || l.createdAt,
};
export function sortLeads(leads, key = 'created', dir = 'desc') {
  const get = SORTERS[key] || SORTERS.created;
  const m = dir === 'asc' ? 1 : -1;
  return leads
    .map((l, i) => [get(l), i, l])
    .sort((a, b) => (a[0] < b[0] ? -m : a[0] > b[0] ? m : a[1] - b[1]))
    .map((x) => x[2]);
}
export function paginate(list, page = 1, size = 10) {
  const pages = Math.max(1, Math.ceil(list.length / size));
  const p = Math.min(Math.max(1, page | 0 || 1), pages);
  const start = (p - 1) * size;
  return { items: list.slice(start, start + size), page: p, pages, total: list.length, from: list.length ? start + 1 : 0, to: Math.min(start + size, list.length) };
}

/* ---------- KPIs ---------- */

export function reached(lead) {
  const r = STATUS_BY_ID[lead.status]?.rank ?? 0;
  return Math.max(lead.reached ?? 0, r);
}
export function stageKind(stages, id) {
  return stages.find((s) => s.id === id)?.kind || 'open';
}
/** Relative change, or null when there is no baseline. */
export function delta(cur, prev) {
  if (!prev) return null;
  return (cur - prev) / prev;
}

export function computeKpis(state, now = Date.now()) {
  const { leads, deals } = state;
  const stages = state.settings.stages;
  const d30 = now - 30 * DAY, d60 = now - 60 * DAY, d90 = now - 90 * DAY, d180 = now - 180 * DAY;
  const newLeads = leads.filter((l) => l.createdAt >= d30).length;
  const newLeadsPrev = leads.filter((l) => l.createdAt >= d60 && l.createdAt < d30).length;

  // Conversion: leads won in the period divided by leads that arrived in the period.
  const rate = (a, b) => {
    const created = leads.filter((l) => l.createdAt >= a && l.createdAt < b).length;
    const wonN = leads.filter((l) => l.status === 'won' && (l.closedAt ?? l.updatedAt ?? l.createdAt) >= a && (l.closedAt ?? l.updatedAt ?? l.createdAt) < b).length;
    return created ? Math.min(1, wonN / created) : null;
  };
  const conversion = rate(d90, Infinity);
  const conversionPrev = rate(d180, d90);

  const open = deals.filter((d) => stageKind(stages, d.stageId) === 'open');
  const pipelineValue = open.reduce((s, d) => s + (d.value || 0), 0);

  const m0 = startOfMonth(now), m1 = startOfMonth(now, -1);
  const won = deals.filter((d) => stageKind(stages, d.stageId) === 'won' && d.closedAt);
  const wonThisMonth = won.filter((d) => d.closedAt >= m0).reduce((s, d) => s + d.value, 0);
  // Compare month-to-date with the same stretch of last month, so early-month numbers are fair.
  const m1End = Math.min(m0, m1 + (now - m0));
  const wonLastMonth = won.filter((d) => d.closedAt >= m1 && d.closedAt < m1End).reduce((s, d) => s + d.value, 0);

  return {
    newLeads, newLeadsDelta: delta(newLeads, newLeadsPrev),
    conversion, conversionDelta: conversion != null && conversionPrev != null ? conversion - conversionPrev : null,
    pipelineValue, openDeals: open.length,
    wonThisMonth, wonThisMonthCount: won.filter((d) => d.closedAt >= m0).length, wonDelta: delta(wonThisMonth, wonLastMonth),
  };
}

/** Weekly buckets (Mon-start) ending with the current week. */
export function leadsOverTime(leads, now = Date.now(), weeks = 12) {
  const end = startOfWeek(now);
  const out = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const start = addDays(end, -7 * i);
    const next = addDays(start, 7);
    out.push({ start, label: fmtDate(start, now), count: leads.filter((l) => l.createdAt >= start && l.createdAt < next).length });
  }
  return out;
}

export function countBy(list, keyFn) {
  const m = new Map();
  for (const x of list) {
    const k = keyFn(x) || 'Unknown';
    m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m.entries()].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

/* ---------- reports ---------- */

export const RANGE_PRESETS = [
  { id: '30d', label: '30 days' },
  { id: '90d', label: '90 days' },
  { id: '6m', label: '6 months' },
  { id: '12m', label: '12 months' },
  { id: 'all', label: 'All time' },
  { id: 'custom', label: 'Custom' },
];

export function resolveRange(preset, now = Date.now(), from, to) {
  const end = addDays(startOfDay(now), 1) - 1;
  switch (preset) {
    case '30d': return { from: addDays(startOfDay(now), -29), to: end };
    case '6m': return { from: startOfMonth(now, -5), to: end };
    case '12m': return { from: startOfMonth(now, -11), to: end };
    case 'all': return { from: -Infinity, to: end };
    case 'custom': {
      let a = parseISO(from), b = parseISO(to);
      if (isNaN(a)) a = addDays(startOfDay(now), -89);
      if (isNaN(b)) b = startOfDay(now);
      if (a > b) [a, b] = [b, a];
      return { from: a, to: addDays(b, 1) - 1 };
    }
    default: return { from: addDays(startOfDay(now), -89), to: end };
  }
}
const inRange = (ts, r) => ts != null && ts >= r.from && ts <= r.to;

/** Funnel over leads created in the range: how many reached each step. */
export function funnel(leads, range) {
  const cohort = leads.filter((l) => inRange(l.createdAt, range));
  return FUNNEL_STEPS.map((label, k) => {
    const count = cohort.filter((l) => reached(l) >= k).length;
    return { label, count };
  }).map((s, k, arr) => ({
    ...s,
    ofTotal: arr[0].count ? s.count / arr[0].count : 0,
    ofPrev: k === 0 ? null : arr[k - 1].count ? s.count / arr[k - 1].count : 0,
  }));
}

/** Closed deals per month within range: won, lost, rate (null when none closed). */
export function winRateByMonth(deals, stages, range, now = Date.now()) {
  const closed = deals.filter((d) => d.closedAt && stageKind(stages, d.stageId) !== 'open' && inRange(d.closedAt, range));
  let first = range.from;
  if (!isFinite(first)) first = closed.length ? Math.min(...closed.map((d) => d.closedAt)) : now;
  const out = [];
  let m = startOfMonth(first);
  const last = startOfMonth(Math.min(range.to, now));
  let guard = 0;
  while (m <= last && guard++ < 36) {
    const next = startOfMonth(m, 1);
    const inM = closed.filter((d) => d.closedAt >= m && d.closedAt < next);
    const won = inM.filter((d) => stageKind(stages, d.stageId) === 'won');
    out.push({
      start: m, label: fmtMonth(m), won: won.length, lost: inM.length - won.length,
      revenue: won.reduce((s, d) => s + d.value, 0),
      rate: inM.length ? won.length / inM.length : null,
    });
    m = next;
  }
  return out;
}

export function reportSummary(state, range) {
  const stages = state.settings.stages;
  const leads = state.leads.filter((l) => inRange(l.createdAt, range));
  const closed = state.deals.filter((d) => d.closedAt && inRange(d.closedAt, range) && stageKind(stages, d.stageId) !== 'open');
  const won = closed.filter((d) => stageKind(stages, d.stageId) === 'won');
  const revenue = won.reduce((s, d) => s + d.value, 0);
  const days = won.map((d) => (d.closedAt - d.createdAt) / DAY).filter((x) => x >= 0);
  return {
    leads: leads.length,
    won: won.length,
    lost: closed.length - won.length,
    winRate: closed.length ? won.length / closed.length : null,
    revenue,
    avgDeal: won.length ? revenue / won.length : null,
    avgDaysToClose: days.length ? days.reduce((a, b) => a + b, 0) / days.length : null,
  };
}

/** Win rate of leads (won / (won + lost)) per source for leads created in range. */
export function winRateBySource(leads, range) {
  const m = new Map();
  for (const l of leads) {
    if (!inRange(l.createdAt, range)) continue;
    const k = l.source || 'Unknown';
    const o = m.get(k) || { label: k, leads: 0, won: 0, lost: 0 };
    o.leads++;
    if (l.status === 'won') o.won++;
    if (l.status === 'lost') o.lost++;
    m.set(k, o);
  }
  return [...m.values()]
    .map((o) => ({ ...o, rate: o.won + o.lost ? o.won / (o.won + o.lost) : null }))
    .sort((a, b) => (b.rate ?? -1) - (a.rate ?? -1) || b.leads - a.leads);
}

export function ownerLeaderboard(state, range) {
  const stages = state.settings.stages;
  const m = new Map();
  const get = (k) => m.get(k) || m.set(k, { owner: k, leads: 0, won: 0, lost: 0, revenue: 0 }).get(k);
  for (const l of state.leads) if (inRange(l.createdAt, range)) get(l.owner || 'Unassigned').leads++;
  for (const d of state.deals) {
    const kind = stageKind(stages, d.stageId);
    if (kind === 'open' || !inRange(d.closedAt, range)) continue;
    const o = get(d.owner || 'Unassigned');
    if (kind === 'won') {
      o.won++;
      o.revenue += d.value;
    } else o.lost++;
  }
  return [...m.values()].map((o) => ({ ...o, rate: o.won + o.lost ? o.won / (o.won + o.lost) : null })).sort((a, b) => b.revenue - a.revenue || b.leads - a.leads);
}

/** "Nice" axis maximum and tick step for a value. */
export function niceScale(max, ticks = 4) {
  if (!(max > 0)) return { max: ticks, step: 1 };
  const raw = max / ticks;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / pow;
  let step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 && pow >= 10 ? 2.5 : n <= 5 ? 5 : 10) * pow;
  if (max <= ticks) step = 1;
  return { max: Math.ceil(max / step) * step, step };
}
