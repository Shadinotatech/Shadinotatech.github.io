// App state: one JSON document in localStorage, mutated through the actions below.
import { buildSeed } from './seed.js';
import { STATUS_BY_ID, stageKind } from './logic.js';

const KEY = 'leadline:v1';
const COLLECTIONS = ['leads', 'deals', 'tasks', 'activities'];
let state = null;
const subs = new Set();

function valid(s) {
  return s && s.version === 1 && COLLECTIONS.every((k) => Array.isArray(s[k])) && Array.isArray(s.settings?.stages);
}
function read() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    return valid(s) ? s : null;
  } catch {
    return null;
  }
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable or full: keep working in memory */
  }
}
function commit() {
  save();
  subs.forEach((fn) => fn(state));
}

export function init() {
  state = read();
  if (!state) {
    state = buildSeed();
    save();
  }
  // Keep several open tabs in step with each other.
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return;
    const s = read();
    if (s) {
      state = s;
      subs.forEach((fn) => fn(state));
    }
  });
  return state;
}
export const get = () => state;
export function subscribe(fn) {
  subs.add(fn);
  return () => subs.delete(fn);
}
export const uid = (p) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export const leadById = (id) => state.leads.find((l) => l.id === id);
export const dealById = (id) => state.deals.find((d) => d.id === id);
export const taskById = (id) => state.tasks.find((t) => t.id === id);
export const stageById = (id) => state.settings.stages.find((s) => s.id === id);

function log(leadId, type, text, at = Date.now()) {
  const l = leadById(leadId);
  if (!l) return;
  state.activities.push({ id: uid('ac'), leadId, type, text, at, by: state.settings.me });
  l.lastActivityAt = l.updatedAt = at;
}

function applyStatus(l, status) {
  if (!STATUS_BY_ID[status] || l.status === status) return false;
  l.status = status;
  l.closedAt = status === 'won' || status === 'lost' ? Date.now() : null;
  l.reached = Math.max(l.reached || 0, STATUS_BY_ID[status].rank);
  log(l.id, 'status', `Status changed to ${STATUS_BY_ID[status].label}.`);
  return true;
}

function cleanLead(d) {
  const tags = Array.isArray(d.tags) ? d.tags : String(d.tags || '').split(',');
  return {
    name: String(d.name || '').trim(),
    email: String(d.email || '').trim().toLowerCase(),
    phone: String(d.phone || '').trim(),
    company: String(d.company || '').trim(),
    title: String(d.title || '').trim(),
    source: d.source || 'Website',
    owner: d.owner || state.settings.me,
    value: Math.max(0, Math.round(Number(d.value) || 0)),
    tags: [...new Set(tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean))].slice(0, 8),
  };
}
function insertLead(d) {
  const now = Date.now();
  const status = STATUS_BY_ID[d.status] ? d.status : 'new';
  const l = { id: uid('ld'), ...cleanLead(d), status, reached: Math.max(0, STATUS_BY_ID[status].rank), createdAt: now, updatedAt: now, lastActivityAt: now };
  state.leads.push(l);
  if (!state.settings.sources.includes(l.source)) state.settings.sources.push(l.source);
  if (!state.settings.owners.includes(l.owner)) state.settings.owners.push(l.owner);
  log(l.id, 'created', d._imported ? 'Lead imported from CSV.' : `Lead created from ${l.source}.`, now);
  return l;
}

/* ---------- leads ---------- */

export function addLead(data) {
  const l = insertLead(data);
  commit();
  return l;
}
export function updateLead(id, data) {
  const l = leadById(id);
  if (!l) return;
  Object.assign(l, cleanLead({ ...l, ...data }), { updatedAt: Date.now() });
  if (data.status) applyStatus(l, data.status);
  commit();
}
export function setStatus(ids, status) {
  let n = 0;
  for (const id of ids) {
    const l = leadById(id);
    if (l && applyStatus(l, status)) n++;
  }
  commit();
  return n;
}
export function setTags(id, tags) {
  const l = leadById(id);
  if (!l) return;
  l.tags = [...new Set(tags.map((t) => t.trim().toLowerCase()).filter(Boolean))];
  l.updatedAt = Date.now();
  commit();
}
export function addActivity(leadId, type, text) {
  log(leadId, type, text.trim());
  const l = leadById(leadId);
  if (l && l.status === 'new' && (type === 'call' || type === 'email')) applyStatus(l, 'contacted');
  commit();
}
export function importLeads(list) {
  const ids = list.map((d) => insertLead({ ...d, _imported: true }).id);
  commit();
  return () => {
    const set = new Set(ids);
    state.leads = state.leads.filter((l) => !set.has(l.id));
    state.activities = state.activities.filter((a) => !set.has(a.leadId));
    commit();
  };
}

/**
 * Run a destructive change and return a function that puts back whatever it removed.
 * Only the removed records are restored, so edits made in between are kept.
 */
function removeWithUndo(fn) {
  const before = Object.fromEntries(COLLECTIONS.map((k) => [k, state[k]]));
  fn();
  const removed = {};
  for (const k of COLLECTIONS) {
    const keep = new Set(state[k]);
    removed[k] = before[k].filter((x) => !keep.has(x));
  }
  commit();
  return () => {
    for (const k of COLLECTIONS) {
      const ids = new Set(state[k].map((x) => x.id));
      state[k] = state[k].concat(removed[k].filter((x) => !ids.has(x.id)));
    }
    commit();
  };
}
export function deleteLeads(ids) {
  const set = new Set(ids);
  return removeWithUndo(() => {
    state.leads = state.leads.filter((l) => !set.has(l.id));
    state.deals = state.deals.filter((d) => !set.has(d.leadId));
    state.tasks = state.tasks.filter((t) => !set.has(t.leadId));
    state.activities = state.activities.filter((a) => !set.has(a.leadId));
  });
}

/* ---------- deals ---------- */

function syncLeadToDeal(d, kind) {
  const l = leadById(d.leadId);
  if (!l) return;
  if (kind === 'won') applyStatus(l, 'won');
  else if (kind === 'lost') {
    const others = state.deals.some((x) => x.leadId === l.id && x.id !== d.id && stageKind(state.settings.stages, x.stageId) !== 'lost');
    if (!others) applyStatus(l, 'lost');
  } else if (l.status === 'won' || l.status === 'lost' || STATUS_BY_ID[l.status].rank < 2) {
    applyStatus(l, STATUS_BY_ID[l.status].rank < 2 && l.status !== 'won' && l.status !== 'lost' ? 'qualified' : 'proposal');
  }
}
export function addDeal(data) {
  const now = Date.now();
  const stage = stageById(data.stageId) || state.settings.stages[0];
  const d = {
    id: uid('dl'), title: String(data.title || '').trim(), leadId: data.leadId || '', stageId: stage.id,
    value: Math.max(0, Math.round(Number(data.value) || 0)), owner: data.owner || state.settings.me,
    createdAt: now, updatedAt: now, closedAt: stage.kind === 'open' ? null : now, expectedClose: data.expectedClose || '',
  };
  state.deals.push(d);
  log(d.leadId, 'deal', `Deal "${d.title}" created in ${stage.name}.`);
  syncLeadToDeal(d, stage.kind);
  commit();
  return d;
}
export function updateDeal(id, data) {
  const d = dealById(id);
  if (!d) return;
  d.title = String(data.title ?? d.title).trim();
  d.leadId = data.leadId ?? d.leadId;
  d.value = Math.max(0, Math.round(Number(data.value ?? d.value) || 0));
  d.owner = data.owner ?? d.owner;
  d.expectedClose = data.expectedClose ?? d.expectedClose;
  d.updatedAt = Date.now();
  if (data.stageId && data.stageId !== d.stageId) return moveDeal(id, data.stageId);
  commit();
}
export function moveDeal(id, stageId) {
  const d = dealById(id);
  const stage = stageById(stageId);
  if (!d || !stage || d.stageId === stageId) return false;
  d.stageId = stageId;
  d.updatedAt = Date.now();
  d.closedAt = stage.kind === 'open' ? null : d.updatedAt;
  log(d.leadId, 'deal', `Deal "${d.title}" moved to ${stage.name}.`);
  syncLeadToDeal(d, stage.kind);
  commit();
  return true;
}
export function deleteDeal(id) {
  return removeWithUndo(() => {
    state.deals = state.deals.filter((d) => d.id !== id);
  });
}

/* ---------- tasks ---------- */

export function addTask(data) {
  const t = { id: uid('tk'), title: String(data.title || '').trim(), due: data.due || '', done: false, doneAt: null, leadId: data.leadId || '', owner: data.owner || state.settings.me, createdAt: Date.now() };
  state.tasks.push(t);
  commit();
  return t;
}
export function updateTask(id, data) {
  const t = taskById(id);
  if (!t) return;
  t.title = String(data.title ?? t.title).trim();
  t.due = data.due ?? t.due;
  t.leadId = data.leadId ?? t.leadId;
  commit();
}
export function toggleTask(id) {
  const t = taskById(id);
  if (!t) return;
  t.done = !t.done;
  t.doneAt = t.done ? Date.now() : null;
  if (t.done && t.leadId) log(t.leadId, 'task', `Task completed: ${t.title}`);
  commit();
  return t.done;
}
export function deleteTask(id) {
  return removeWithUndo(() => {
    state.tasks = state.tasks.filter((t) => t.id !== id);
  });
}

/* ---------- settings ---------- */

/** Replace the stage list. Deals in removed stages move to the first open stage. */
export function setStages(stages) {
  const clean = stages.map((s) => ({ id: s.id || uid('st'), name: String(s.name || '').trim() || 'Untitled', kind: s.kind || 'open' }));
  const open = clean.filter((s) => s.kind === 'open');
  if (!open.length || clean.filter((s) => s.kind === 'won').length !== 1 || clean.filter((s) => s.kind === 'lost').length !== 1) return false;
  const ids = new Set(clean.map((s) => s.id));
  for (const d of state.deals) if (!ids.has(d.stageId)) d.stageId = open[0].id;
  state.settings.stages = [...open, ...clean.filter((s) => s.kind !== 'open')];
  commit();
  return true;
}
export function resetDemo() {
  state = buildSeed();
  commit();
}
