import * as store from '../store.js';
import { fmtMoney, fmtMoneyCompact, fmtDate, parseISO } from '../logic.js';
import { esc, icon, avatar, toast, undoToast, openMenu, options } from '../ui.js';
import { parse, setQuery, go } from '../router.js';
import { openDealForm } from '../forms.js';

export function mount(el) {
  let owner = parse().query.owner || '';
  let dragId = null;

  const move = (id, stageId) => {
    const d = store.dealById(id);
    const st = store.stageById(stageId);
    if (!d || !st || d.stageId === stageId) return;
    const from = d.stageId;
    store.moveDeal(id, stageId);
    toast(`Moved "${d.title}" to ${st.name}.`, { action: { label: 'Undo', fn: () => store.moveDeal(id, from) } });
  };

  const render = () => {
    const s = store.get();
    const now = Date.now();
    const board = el.querySelector('.board');
    const scroll = board ? board.scrollLeft : 0;
    const leadMap = new Map(s.leads.map((l) => [l.id, l]));
    const deals = s.deals.filter((d) => !owner || d.owner === owner);
    const open = deals.filter((d) => store.stageById(d.stageId)?.kind === 'open');
    const stages = s.settings.stages;

    el.innerHTML = `
      <header class="page-head">
        <div><h1>Pipeline</h1><p class="muted">${open.length} open deal${open.length === 1 ? '' : 's'} worth ${fmtMoney(open.reduce((a, d) => a + d.value, 0))}</p></div>
        <div class="page-actions">
          <select data-owner aria-label="Filter by owner" data-fk="owner">${options(s.settings.owners, owner, 'All owners')}</select>
          <button type="button" class="btn btn--primary" data-act="add" data-fk="add">${icon('plus')}New deal</button>
        </div>
      </header>
      <p class="hint muted small">Drag a card to another stage, or focus a card and press <kbd>Shift</kbd> + <kbd>←</kbd> / <kbd>→</kbd>. The card menu also has "Move to".</p>
      <div class="board" style="--cols:${stages.length}">
        ${stages.map((st) => {
          const list = deals.filter((d) => d.stageId === st.id).sort((a, b) => b.updatedAt - a.updatedAt);
          return `<section class="col col--${st.kind}" data-stage="${st.id}" aria-labelledby="col-${st.id}">
            <header class="col__head"><span class="stage-dot stage-dot--${st.kind}"></span><h2 id="col-${st.id}">${esc(st.name)}</h2><span class="col__count" aria-label="${list.length} deals">${list.length}</span><span class="col__total" data-tip="${fmtMoney(list.reduce((a, d) => a + d.value, 0))} total">${fmtMoneyCompact(list.reduce((a, d) => a + d.value, 0))}</span></header>
            <ul class="col__list">
              ${list.map((d) => {
                const l = leadMap.get(d.leadId);
                const when = st.kind === 'open' ? (d.expectedClose ? `Due ${fmtDate(parseISO(d.expectedClose), now)}` : '') : d.closedAt ? `Closed ${fmtDate(d.closedAt, now)}` : '';
                return `<li class="deal" draggable="true" tabindex="0" data-id="${d.id}" data-fk="deal-${d.id}" aria-label="${esc(`${d.title}, ${fmtMoney(d.value)}, ${l ? l.name + ', ' : ''}stage ${st.name}`)}">
                  <div class="deal__top"><span class="deal__title">${esc(d.title)}</span><button type="button" class="icon-btn icon-btn--sm" data-menu="${d.id}" data-fk="dm-${d.id}" aria-label="Actions for ${esc(d.title)}">${icon('more')}</button></div>
                  <div class="deal__lead">${l ? esc(l.company || l.name) : 'No linked lead'}</div>
                  <div class="deal__foot"><b class="deal__value">${fmtMoney(d.value)}</b><span class="deal__when muted">${esc(when)}</span>${avatar(d.owner, 'avatar--xs')}</div>
                </li>`;
              }).join('') || `<li class="col__empty">No deals</li>`}
            </ul>
          </section>`;
        }).join('')}
      </div>`;
    el.querySelector('.board').scrollLeft = scroll;
  };

  const menuFor = (btn, id) => {
    const d = store.dealById(id);
    if (!d) return;
    const stages = store.get().settings.stages;
    openMenu(btn, [
      { heading: 'Move to' },
      ...stages.map((st) => ({ label: st.name, checked: st.id === d.stageId, onSelect: () => move(id, st.id) })),
      '-',
      { label: 'Edit deal', icon: 'edit', onSelect: () => openDealForm(d) },
      ...(d.leadId && store.leadById(d.leadId) ? [{ label: 'Open lead', icon: 'external', onSelect: () => go(`leads/${d.leadId}`) }] : []),
      '-',
      { label: 'Delete', icon: 'trash', danger: true, onSelect: () => undoToast(`Deleted "${d.title}".`, store.deleteDeal(id)) },
    ], { align: 'right' });
  };

  el.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.act === 'add') return openDealForm();
    if (b?.dataset.menu) return menuFor(b, b.dataset.menu);
    const card = e.target.closest('.deal');
    if (card && !b) openDealForm(store.dealById(card.dataset.id));
  });
  el.addEventListener('change', (e) => {
    if (!e.target.hasAttribute('data-owner')) return;
    owner = e.target.value;
    setQuery({ owner });
    render();
    el.querySelector('[data-owner]').focus();
  });
  el.addEventListener('keydown', (e) => {
    const card = e.target.closest('.deal');
    if (!card || e.target !== card) return;
    const id = card.dataset.id;
    if (e.key === 'Enter') {
      e.preventDefault();
      openDealForm(store.dealById(id));
    } else if (e.shiftKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      const stages = store.get().settings.stages;
      const i = stages.findIndex((st) => st.id === store.dealById(id)?.stageId);
      const next = stages[i + (e.key === 'ArrowRight' ? 1 : -1)];
      if (next) {
        move(id, next.id);
        el.querySelector(`[data-fk="deal-${id}"]`)?.focus();
      }
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const sib = e.key === 'ArrowDown' ? card.nextElementSibling : card.previousElementSibling;
      if (sib?.classList.contains('deal')) {
        e.preventDefault();
        sib.focus();
      }
    }
  });

  /* drag and drop */
  const clearOver = () => el.querySelectorAll('.col.is-over').forEach((c) => c.classList.remove('is-over'));
  el.addEventListener('dragstart', (e) => {
    const card = e.target.closest?.('.deal');
    if (!card) return;
    dragId = card.dataset.id;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', dragId);
    setTimeout(() => card.classList.add('is-dragging'), 0);
  });
  el.addEventListener('dragover', (e) => {
    const col = e.target.closest?.('.col');
    if (!col || !dragId) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (!col.classList.contains('is-over')) {
      clearOver();
      col.classList.add('is-over');
    }
  });
  el.addEventListener('dragleave', (e) => {
    const col = e.target.closest?.('.col');
    if (col && !col.contains(e.relatedTarget)) col.classList.remove('is-over');
  });
  el.addEventListener('drop', (e) => {
    const col = e.target.closest?.('.col');
    if (!col || !dragId) return;
    e.preventDefault();
    const id = dragId;
    dragId = null;
    clearOver();
    move(id, col.dataset.stage);
  });
  el.addEventListener('dragend', () => {
    dragId = null;
    clearOver();
    el.querySelectorAll('.deal.is-dragging').forEach((c) => c.classList.remove('is-dragging'));
  });

  render();
  return { update: render };
}
