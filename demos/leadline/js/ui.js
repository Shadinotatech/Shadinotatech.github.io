// Small DOM toolkit: escaping, icons, toasts, overlays (side panel / modal), menus, tooltips.
import { STATUS_BY_ID, initials, hashStr } from './logic.js';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const ICONS = {
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  users: '<path d="M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1"/><circle cx="9.5" cy="7.5" r="3.5"/><path d="M21 20v-1a4 4 0 0 0-3-3.85"/><path d="M15.5 4.2a3.5 3.5 0 0 1 0 6.6"/>',
  kanban: '<rect x="3" y="3" width="5" height="18" rx="1.5"/><rect x="9.5" y="3" width="5" height="11" rx="1.5"/><rect x="16" y="3" width="5" height="15" rx="1.5"/>',
  tasks: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  chart: '<path d="M3 3v17a1 1 0 0 0 1 1h17"/><path d="M8 17v-4"/><path d="M13 17V8"/><path d="M18 17v-7"/>',
  settings: '<path d="M4 6h9"/><path d="M19 6h1"/><circle cx="16" cy="6" r="2.5"/><path d="M4 12h1"/><path d="M11 12h9"/><circle cx="8" cy="12" r="2.5"/><path d="M4 18h9"/><path d="M19 18h1"/><circle cx="16" cy="18" r="2.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  more: '<circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/>',
  upload: '<path d="M12 15V4"/><path d="m7 9 5-5 5 5"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  download: '<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  trash: '<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="m6 7 1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12"/><path d="M9 7V4h6v3"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  call: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7.5 8.5 6 8.5-6"/>',
  note: '<path d="M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M9 12h6M9 16h4"/>',
  status: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4 2.5 4H5"/>',
  created: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  deal: '<path d="M12 3v18"/><path d="M16.5 7.5c-.6-1.4-2.3-2.2-4.5-2.2-2.6 0-4.3 1.2-4.3 3.1 0 4.3 9.1 1.9 9.1 6.5 0 1.9-1.9 3.2-4.8 3.2-2.5 0-4.3-.900-5-2.5"/>',
  task: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  undo: '<path d="M4 9h10a6 6 0 0 1 0 12H8"/><path d="m8 5-4 4 4 4"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 8h1M14 8h1M9 12h1M14 12h1M10 21v-4h4v4"/>',
  inbox: '<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5.5 5h13L21 13v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5z"/>',
  move: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  sort: '<path d="m8 9 4-4 4 4"/><path d="m8 15 4 4 4-4"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/>',
};
export function icon(name, size = 16) {
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}
export function avatar(name, cls = '') {
  return `<span class="avatar ${cls}" style="--h:${hashStr(String(name || '?')) % 360}" aria-hidden="true">${esc(initials(name))}</span>`;
}
export function statusBadge(id) {
  const s = STATUS_BY_ID[id] || { id: 'new', label: id };
  return `<span class="badge badge--${s.id}"><i></i>${esc(s.label)}</span>`;
}
export function emptyState(ic, title, text, actionHtml = '') {
  return `<div class="empty"><div class="empty__icon">${icon(ic, 22)}</div><h3>${esc(title)}</h3><p>${esc(text)}</p>${actionHtml}</div>`;
}
export function options(list, selected, placeholder) {
  return (placeholder != null ? `<option value="">${esc(placeholder)}</option>` : '') +
    list.map((o) => {
      const v = typeof o === 'string' ? o : o.id;
      const l = typeof o === 'string' ? o : o.label || o.name;
      return `<option value="${esc(v)}"${v === selected ? ' selected' : ''}>${esc(l)}</option>`;
    }).join('');
}

/* ---------- toasts ---------- */

export function toast(message, { action, timeout } = {}) {
  const host = $('#toasts');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span class="toast__msg">${esc(message)}</span>${action ? `<button type="button" class="toast__action">${esc(action.label)}</button>` : ''}<button type="button" class="toast__close" aria-label="Dismiss">${icon('x', 14)}</button>`;
  let timer;
  const close = () => {
    clearTimeout(timer);
    el.remove();
  };
  const arm = () => (timer = setTimeout(close, timeout || (action ? 8000 : 4000)));
  el.querySelector('.toast__close').addEventListener('click', close);
  if (action) el.querySelector('.toast__action').addEventListener('click', () => {
    close();
    action.fn();
  });
  el.addEventListener('pointerenter', () => clearTimeout(timer));
  el.addEventListener('pointerleave', arm);
  el.addEventListener('focusin', () => clearTimeout(timer));
  el.addEventListener('focusout', arm);
  host.appendChild(el);
  while (host.children.length > 3) host.firstElementChild.remove();
  arm();
  return close;
}
/** Toast with an Undo button wired to the restore function returned by a store delete. */
export function undoToast(message, undo) {
  toast(message, { action: { label: 'Undo', fn: () => { undo(); toast('Restored.'); } } });
}

/* ---------- overlays ---------- */

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
let overlayCount = 0;
let seq = 0;

/**
 * kind: 'panel' (right-hand side panel) | 'modal' | 'palette'
 * content/footer are HTML strings. onMount(box, close) wires behaviour.
 */
export function openOverlay({ kind = 'panel', title, content, footer, onMount, onClose, wide, label }) {
  closeMenu();
  const prev = document.activeElement;
  const prevFk = prev?.dataset?.fk;
  const tid = `ov-title-${++seq}`;
  const root = document.createElement('div');
  root.className = `overlay overlay--${kind}${wide ? ' overlay--wide' : ''}`;
  root.innerHTML = `<div class="overlay__backdrop" data-close></div>
    <div class="overlay__box" role="dialog" aria-modal="true" ${title ? `aria-labelledby="${tid}"` : `aria-label="${esc(label || 'Dialog')}"`} tabindex="-1">
      ${title ? `<header class="overlay__head"><h2 id="${tid}">${esc(title)}</h2><button type="button" class="icon-btn" data-close aria-label="Close">${icon('x')}</button></header>` : ''}
      <div class="overlay__body">${content}</div>
      ${footer ? `<footer class="overlay__foot">${footer}</footer>` : ''}
    </div>`;
  const box = root.querySelector('.overlay__box');
  let closed = false;
  const close = (result) => {
    if (closed) return;
    closed = true;
    root.remove();
    if (--overlayCount === 0) document.documentElement.classList.remove('has-overlay');
    onClose?.(result);
    // The opener may have been re-rendered while the overlay was open: fall back to its twin, then to the page.
    const back = prev && document.contains(prev) ? prev : (prevFk && document.querySelector(`[data-fk="${CSS.escape(prevFk)}"]`)) || document.getElementById('view');
    back?.focus({ preventScroll: true });
  };
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) close();
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      close();
    } else if (e.key === 'Tab') {
      const f = $$(FOCUSABLE, box).filter((x) => x.offsetParent !== null);
      if (!f.length) return e.preventDefault();
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  document.body.appendChild(root);
  overlayCount++;
  document.documentElement.classList.add('has-overlay');
  onMount?.(box, close);
  const target = box.querySelector('[data-autofocus]') || box.querySelector('.overlay__body input, .overlay__body textarea, .overlay__body select') || box;
  target.focus({ preventScroll: true });
  return { close, box };
}

export function confirmDialog({ title, text, confirmLabel = 'Confirm', danger = false }) {
  return new Promise((resolve) => {
    let answer = false;
    openOverlay({
      kind: 'modal',
      title,
      content: `<p class="muted">${esc(text)}</p>`,
      footer: `<button type="button" class="btn" data-close>Cancel</button><button type="button" class="btn ${danger ? 'btn--danger' : 'btn--primary'}" data-ok data-autofocus>${esc(confirmLabel)}</button>`,
      onMount: (box, close) => box.querySelector('[data-ok]').addEventListener('click', () => {
        answer = true;
        close();
      }),
      onClose: () => resolve(answer),
    });
  });
}

/* ---------- form helpers ---------- */

export function field({ name, label, type = 'text', value = '', required, placeholder = '', hint = '', attrs = '', half }) {
  const id = `f-${name}-${++seq}`;
  return `<div class="field${half ? ' field--half' : ''}" data-field="${name}">
    <label for="${id}">${esc(label)}${required ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>
    ${type === 'textarea'
      ? `<textarea id="${id}" name="${name}" rows="3" placeholder="${esc(placeholder)}" ${attrs}>${esc(value)}</textarea>`
      : `<input id="${id}" name="${name}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" ${required ? 'aria-required="true"' : ''} aria-describedby="${id}-msg" ${attrs}>`}
    <p class="field__msg" id="${id}-msg">${esc(hint)}</p>
  </div>`;
}
export function selectField({ name, label, list, value, placeholder, half }) {
  const id = `f-${name}-${++seq}`;
  return `<div class="field${half ? ' field--half' : ''}" data-field="${name}"><label for="${id}">${esc(label)}</label><select id="${id}" name="${name}">${options(list, value, placeholder)}</select><p class="field__msg"></p></div>`;
}
/** Show validation errors next to their fields; focuses the first invalid one. Returns true when there are none. */
export function showErrors(form, errors) {
  let first = null;
  for (const wrap of $$('[data-field]', form)) {
    const name = wrap.dataset.field;
    const input = wrap.querySelector('input,select,textarea');
    const msg = wrap.querySelector('.field__msg');
    const err = errors[name];
    wrap.classList.toggle('has-error', !!err);
    if (input) err ? input.setAttribute('aria-invalid', 'true') : input.removeAttribute('aria-invalid');
    if (msg) {
      if (!('hint' in msg.dataset)) msg.dataset.hint = msg.textContent;
      msg.textContent = err || msg.dataset.hint;
    }
    if (err && !first) first = input;
  }
  first?.focus();
  return !first;
}
export const formData = (form) => Object.fromEntries(new FormData(form).entries());

/* ---------- dropdown menu ---------- */

let menuState = null;
export function closeMenu(refocus = false) {
  if (!menuState) return;
  const { el, anchor, off } = menuState;
  menuState = null;
  off();
  el.remove();
  anchor.setAttribute('aria-expanded', 'false');
  if (refocus) anchor.focus();
}
/** items: [{label, icon?, onSelect, danger?, checked?, disabled?} | '-' | {heading}] */
export function openMenu(anchor, items, { align = 'left' } = {}) {
  if (menuState?.anchor === anchor) return closeMenu(true);
  closeMenu();
  const el = document.createElement('div');
  el.className = 'menu';
  el.setAttribute('role', 'menu');
  el.innerHTML = items.map((it, i) =>
    it === '-' ? '<div class="menu__sep" role="separator"></div>'
    : it.heading ? `<div class="menu__head">${esc(it.heading)}</div>`
    : `<button type="button" role="menuitem" class="menu__item${it.danger ? ' is-danger' : ''}" data-i="${i}"${it.disabled ? ' disabled' : ''}>${it.icon ? icon(it.icon) : ''}<span>${esc(it.label)}</span>${it.checked ? `<span class="menu__check">${icon('check', 14)}</span>` : ''}</button>`
  ).join('');
  document.body.appendChild(el);
  const r = anchor.getBoundingClientRect();
  const w = el.offsetWidth, h = el.offsetHeight;
  let left = align === 'right' ? r.right - w : r.left;
  left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
  let top = r.bottom + 4;
  if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 4);
  el.style.left = `${left}px`;
  el.style.top = `${top}px`;

  const btns = () => $$('.menu__item:not([disabled])', el);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('.menu__item');
    if (!b) return;
    const it = items[+b.dataset.i];
    closeMenu(true);
    it.onSelect?.();
  });
  el.addEventListener('keydown', (e) => {
    const list = btns();
    const i = list.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length]?.focus(); }
    else if (e.key === 'Home') { e.preventDefault(); list[0]?.focus(); }
    else if (e.key === 'End') { e.preventDefault(); list[list.length - 1]?.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); }
    else if (e.key === 'Tab') closeMenu(true);
  });
  const outside = (e) => {
    if (!el.contains(e.target) && !anchor.contains(e.target)) closeMenu();
  };
  const dismiss = () => closeMenu();
  document.addEventListener('pointerdown', outside, true);
  window.addEventListener('resize', dismiss);
  window.addEventListener('hashchange', dismiss);
  menuState = {
    el, anchor,
    off: () => {
      document.removeEventListener('pointerdown', outside, true);
      window.removeEventListener('resize', dismiss);
      window.removeEventListener('hashchange', dismiss);
    },
  };
  anchor.setAttribute('aria-haspopup', 'menu');
  anchor.setAttribute('aria-expanded', 'true');
  btns()[0]?.focus();
}

/* ---------- tooltips for [data-tip] ---------- */

export function initTooltips() {
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  document.body.appendChild(tip);
  let cur = null;
  const show = (el) => {
    if (!el.dataset.tip) return;
    cur = el;
    tip.textContent = el.dataset.tip;
    tip.hidden = false;
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth, h = tip.offsetHeight;
    const left = Math.max(6, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 6));
    const top = r.top - h - 6 < 4 ? r.bottom + 6 : r.top - h - 6;
    tip.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
  };
  const hide = () => {
    cur = null;
    tip.hidden = true;
  };
  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest?.('[data-tip]');
    if (el) show(el);
    else if (cur) hide();
  });
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest?.('[data-tip]');
    if (el && el.matches(':focus-visible')) show(el);
  });
  document.addEventListener('focusout', hide);
  document.addEventListener('pointerdown', hide);
  window.addEventListener('scroll', hide, true);
}

/* ---------- misc ---------- */

export function download(filename, text, mime = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob(['﻿' + text], { type: mime }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
