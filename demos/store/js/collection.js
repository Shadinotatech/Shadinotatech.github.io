/* Loomhaus demo store — collection page: filters, sort, count, URL state. */
(function () {
  'use strict';
  const LH = window.LH, App = window.LHApp, $ = App.$, $$ = App.$$, esc = App.esc;
  const grid = $('#coll-grid'); if (!grid) return;

  const params = new URLSearchParams(location.search);
  const list = k => (params.get(k) || '').split(',').map(s => s.trim()).filter(Boolean);
  const SORTS = ['featured', 'best', 'price-asc', 'price-desc', 'rating', 'name'];
  const num = v => { const n = parseFloat(v); return isFinite(n) && n >= 0 ? String(n) : ''; };
  const state = {
    category: list('category').filter(v => LH.CATEGORIES.some(c => c.id === v)),
    room: list('room').filter(v => LH.ROOMS.some(r => r.id === v)),
    colour: list('colour').filter(v => LH.COLOURS[v]),
    min: num(params.get('min')), max: num(params.get('max')),
    sort: SORTS.indexOf(params.get('sort')) > -1 ? params.get('sort') : 'featured',
    q: (params.get('q') || '').trim()
  };

  const GROUPS = [
    { key: 'category', label: 'Category', items: LH.CATEGORIES.map(c => ({ id: c.id, name: c.name, n: LH.products.filter(p => p.category === c.id).length })) },
    { key: 'room', label: 'Room', items: LH.ROOMS.map(r => ({ id: r.id, name: r.name, n: LH.products.filter(p => p.room === r.id).length })) },
    { key: 'colour', label: 'Colour', items: Object.keys(LH.COLOURS).map(k => ({ id: k, name: LH.COLOURS[k].name, hex: LH.COLOURS[k].hex, n: LH.products.filter(p => p.colours.indexOf(k) > -1).length })) }
  ];
  const nameOf = (key, id) => GROUPS.find(g => g.key === key).items.find(i => i.id === id).name;

  $('#filter-groups').innerHTML = GROUPS.map(g => `<fieldset><legend>${g.label}</legend><div>${g.items.map(i =>
    `<label class="check"><input type="checkbox" name="${g.key}" value="${i.id}">${i.hex ? `<span class="sw" style="--c:${i.hex}"></span>` : ''}<span>${esc(i.name)}</span><span class="n" aria-hidden="true">${i.n}</span></label>`).join('')}</div></fieldset>`).join('');

  const form = $('#filter-form'), sortSel = $('#sort'), minIn = $('#price-min'), maxIn = $('#price-max');

  function syncForm() {
    $$('input[type="checkbox"]', form).forEach(cb => { cb.checked = state[cb.name].indexOf(cb.value) > -1; });
    minIn.value = state.min; maxIn.value = state.max; sortSel.value = state.sort;
  }
  function readForm() {
    ['category', 'room', 'colour'].forEach(k => { state[k] = $$(`input[name="${k}"]:checked`, form).map(cb => cb.value); });
    state.min = num(minIn.value); state.max = num(maxIn.value);
  }

  function results() {
    const pool = state.q ? LH.search(state.q) : LH.products.slice();
    const min = state.min === '' ? -Infinity : parseFloat(state.min) * 100;
    const max = state.max === '' ? Infinity : parseFloat(state.max) * 100;
    const out = pool.filter(p => {
      const price = LH.fromPrice(p).price;
      return (!state.category.length || state.category.indexOf(p.category) > -1) &&
        (!state.room.length || state.room.indexOf(p.room) > -1) &&
        (!state.colour.length || p.colours.some(c => state.colour.indexOf(c) > -1)) &&
        price >= min && price <= max;
    });
    const price = p => LH.fromPrice(p).price;
    const sorters = {
      best: (a, b) => a.best - b.best,
      'price-asc': (a, b) => price(a) - price(b),
      'price-desc': (a, b) => price(b) - price(a),
      rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
      name: (a, b) => a.name.localeCompare(b.name)
    };
    if (sorters[state.sort]) out.sort(sorters[state.sort]);
    return out;
  }

  function heading() {
    let title = 'All textiles', intro = 'Everything we make, in every colour currently in stock. Small batches mean some sizes come and go.';
    if (state.q) { title = `Search: “${state.q}”`; intro = 'Products matching your search. Refine with the filters, or clear them to see everything.'; }
    else if (state.category.length === 1 && !state.room.length) {
      title = nameOf('category', state.category[0]);
      intro = { bedding: 'Stonewashed flax duvet covers, sheets and pillowcases, plus a quilt for every season.', throws: 'Wool-linen, waffle and striped throws for sofas, bed ends and cold evenings.', towels: 'Fast-drying linen and waffle towels that take up half the cupboard space.', table: 'Hard-working linen for the kitchen and the table.' }[state.category[0]];
    } else if (state.room.length === 1 && !state.category.length) {
      title = 'The ' + nameOf('room', state.room[0]).toLowerCase();
      intro = 'Pieces we make for this room, across every collection.';
    }
    $('#coll-title').textContent = title; $('#coll-intro').textContent = intro; $('#crumb-current').textContent = title;
    document.title = title + ' — Loomhaus';
  }

  function chips() {
    const c = [];
    if (state.q) c.push({ k: 'q', v: '', label: `Search: ${state.q}` });
    ['category', 'room', 'colour'].forEach(k => state[k].forEach(v => c.push({ k, v, label: nameOf(k, v) })));
    if (state.min !== '' || state.max !== '') c.push({ k: 'price', v: '', label: `Price: ${state.min !== '' ? '$' + state.min : 'any'} – ${state.max !== '' ? '$' + state.max : 'any'}` });
    $('#active-chips').innerHTML = c.map(x => `<button type="button" class="chip" data-k="${x.k}" data-v="${esc(x.v)}" aria-label="Remove filter: ${esc(x.label)}">${esc(x.label)} <span aria-hidden="true">×</span></button>`).join('') +
      (c.length > 1 ? '<button type="button" class="link-btn" data-k="all">Clear all</button>' : '');
  }

  function writeUrl() {
    const u = new URLSearchParams();
    ['category', 'room', 'colour'].forEach(k => { if (state[k].length) u.set(k, state[k].join(',')); });
    if (state.min !== '') u.set('min', state.min);
    if (state.max !== '') u.set('max', state.max);
    if (state.sort !== 'featured') u.set('sort', state.sort);
    if (state.q) u.set('q', state.q);
    const qs = u.toString().replace(/%2C/g, ',');
    try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '')); } catch (e) { /* file:// in some browsers */ }
  }

  function apply() {
    const r = results();
    grid.innerHTML = r.map(p => {
      const colour = p.colours.find(c => state.colour.indexOf(c) > -1);
      return `<div class="grid__item">${App.card(p, colour)}</div>`;
    }).join('');
    grid.hidden = !r.length; $('#coll-empty').hidden = !!r.length;
    $('#coll-count').textContent = `${r.length} of ${LH.products.length} products`;
    $('#filters-apply').textContent = `Show ${r.length} result${r.length === 1 ? '' : 's'}`;
    heading(); chips(); writeUrl();
  }
  function clearAll() {
    state.category = []; state.room = []; state.colour = []; state.min = ''; state.max = ''; state.q = '';
    syncForm(); apply();
  }

  form.addEventListener('change', () => { readForm(); apply(); });
  form.addEventListener('input', e => { if (e.target === minIn || e.target === maxIn) { readForm(); apply(); } });
  form.addEventListener('submit', e => e.preventDefault());
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; apply(); });
  $('#filters-clear').addEventListener('click', clearAll);
  $('#empty-clear').addEventListener('click', clearAll);
  $('#active-chips').addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'all') { clearAll(); }
    else {
      if (k === 'q') state.q = '';
      else if (k === 'price') { state.min = ''; state.max = ''; }
      else state[k] = state[k].filter(v => v !== b.dataset.v);
      syncForm(); apply();
    }
    const next = $('#active-chips .chip') || $('#filters-open');
    if (next && next.getClientRects().length) next.focus(); else sortSel.focus();
  });

  /* Mobile: filters become a focus-trapped drawer */
  const panel = $('#filters'), backdrop = $('#filters-backdrop');
  const closeFilters = () => App.closeDialog();
  $('#filters-open').addEventListener('click', e => {
    panel.classList.add('is-open'); backdrop.hidden = false;
    App.openDialog(panel, { opener: e.currentTarget, focus: $('#filters-close'), onClose: () => { panel.classList.remove('is-open'); backdrop.hidden = true; } });
  });
  $('#filters-close').addEventListener('click', closeFilters);
  $('#filters-apply').addEventListener('click', closeFilters);
  backdrop.addEventListener('click', closeFilters);
  window.matchMedia('(min-width: 960px)').addEventListener('change', m => { if (m.matches && panel.classList.contains('is-open')) closeFilters(); });

  syncForm();
  apply();
})();
