/* Ember & Rye — UI: menu, filters, item modal, cart drawer, checkout, hours, reservations.
   No network requests are made anywhere in this file. */
(function () {
  'use strict';

  var D = window.ER_DATA, L = window.ER_LOGIC, ART = window.ER_ART;
  var R = L.RULES, fmt = L.fmt;
  var STORE_KEY = 'emberrye.cart.v1';
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var byId = {};
  D.MENU.forEach(function (i) { byId[i.id] = i; });
  var catById = {};
  D.CATEGORIES.forEach(function (c) { catById[c.id] = c; });

  /* ================= state ================= */
  function freshState() { return { lines: [], mode: 'pickup', tip: '18', tipCustom: 0, notes: '' }; }

  function loadState() {
    var s = freshState();
    try {
      var raw = JSON.parse(window.localStorage.getItem(STORE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        if (Array.isArray(raw.lines)) {
          raw.lines.forEach(function (l) {
            var it = l && byId[l.id];
            var q = l && parseInt(l.qty, 10);
            if (!it || !(q >= 1)) { return; }
            var sel = L.defaultSelection(it, D.OPTION_GROUPS);
            (it.opts || []).forEach(function (gid) {
              var g = D.OPTION_GROUPS[gid], v = l.sel && l.sel[gid];
              var ids = g.choices.map(function (c) { return c.id; });
              if (g.type === 'single') { if (ids.indexOf(v) !== -1) { sel[gid] = v; } }
              else if (Array.isArray(v)) { sel[gid] = ids.filter(function (id) { return v.indexOf(id) !== -1; }); }
            });
            s.lines.push({ id: it.id, qty: Math.min(q, R.MAX_QTY), sel: sel, note: String(l.note || '').slice(0, 140) });
          });
        }
        if (raw.mode === 'delivery') { s.mode = 'delivery'; }
        if (['0', '15', '18', '20', 'custom'].indexOf(String(raw.tip)) !== -1) { s.tip = String(raw.tip); }
        if (raw.tipCustom >= 0) { s.tipCustom = Math.min(Math.round(raw.tipCustom), 50000); }
        if (typeof raw.notes === 'string') { s.notes = raw.notes.slice(0, 240); }
      }
    } catch (e) { /* storage unavailable or corrupt — start fresh */ }
    return s;
  }
  function saveState() {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  var state = loadState();

  function lineKey(l) { return l.id + '|' + JSON.stringify(l.sel) + '|' + l.note; }
  function lineUnit(l) { return L.unitPrice(byId[l.id], l.sel, D.OPTION_GROUPS); }
  function calc() {
    return L.totals(state.lines.map(function (l) { return { unit: lineUnit(l), qty: l.qty }; }), {
      mode: state.mode,
      tipPct: state.tip === 'custom' ? null : Number(state.tip),
      tipCustom: state.tip === 'custom' ? state.tipCustom : null
    });
  }

  /* ================= time in Austin ================= */
  function austinNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      var day = DAY_SHORT.indexOf(o.weekday);
      if (day < 0) { throw new Error('weekday'); }
      return { day: day, mins: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10), date: o.year + '-' + o.month + '-' + o.day };
    } catch (e) {
      var d = new Date();
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes(), date: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) };
    }
  }
  function dayWord(offset, day) { return offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : DAY[day]; }

  /* ================= toast ================= */
  var toastEl = $('#toast'), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ================= dialogs (focus trap, Esc, inert page) ================= */
  var pageEl = $('#page');
  var activeDialog = null, closeTimers = new WeakMap();
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function focusables(el) {
    return $$(FOCUSABLE, el).filter(function (n) {
      if (n.closest('[hidden]')) { return false; }
      if (n.type === 'radio' && !n.checked && $('input[name="' + n.name + '"]:checked', el)) { return false; }
      return n.getClientRects().length > 0;
    });
  }
  function openDialog(el, opener, focusTarget) {
    if (activeDialog && activeDialog !== el) { closeDialog(activeDialog, true); }
    clearTimeout(closeTimers.get(el));
    el._opener = opener || document.activeElement;
    el.hidden = false;
    activeDialog = el;
    pageEl.inert = true;
    pageEl.setAttribute('aria-hidden', 'true');
    document.body.classList.add('locked');
    void el.offsetWidth; // start transition
    el.classList.add('is-open');
    var t = focusTarget || focusables(el)[0];
    if (t) { t.focus({ preventScroll: true }); }
  }
  function closeDialog(el, silent) {
    if (!el || el.hidden) { return; }
    el.classList.remove('is-open');
    if (activeDialog === el) { activeDialog = null; }
    pageEl.inert = false;
    pageEl.removeAttribute('aria-hidden');
    document.body.classList.remove('locked');
    var done = function () { if (!el.classList.contains('is-open')) { el.hidden = true; } };
    if (reduceMotion) { done(); } else { closeTimers.set(el, setTimeout(done, 300)); }
    if (el.id === 'cart' && currentView === 'confirm') { showView('cart'); }
    if (!silent && el._opener && document.contains(el._opener) && el._opener.focus) { el._opener.focus({ preventScroll: true }); }
  }
  document.addEventListener('keydown', function (e) {
    if (!activeDialog) { return; }
    if (e.key === 'Escape') { e.preventDefault(); closeDialog(activeDialog); return; }
    if (e.key !== 'Tab') { return; }
    var f = focusables(activeDialog);
    if (!f.length) { e.preventDefault(); return; }
    var first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (!activeDialog.contains(a)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && (a === first || f.indexOf(a) === -1 && a.tabIndex === -1)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  });
  $$('.overlay').forEach(function (ov) {
    ov.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) { closeDialog(ov); }
    });
  });

  /* ================= menu + filters ================= */
  var filter = { cat: 'all', diet: [], q: '' };
  var listEl = $('#menu-list'), countEl = $('#menu-count');

  function tagHTML(t) {
    var T = D.TAGS[t];
    return '<span class="tag tag--' + t.toLowerCase() + '"><span aria-hidden="true">' + T.label + '</span><span class="sr">' + T.name + '</span></span>';
  }
  function hasTag(item, t) {
    if (t === 'V') { return item.tags.indexOf('V') !== -1 || item.tags.indexOf('VG') !== -1; }
    return item.tags.indexOf(t) !== -1;
  }
  function matches(item) {
    if (filter.cat !== 'all' && item.cat !== filter.cat) { return false; }
    for (var i = 0; i < filter.diet.length; i++) { if (!hasTag(item, filter.diet[i])) { return false; } }
    if (filter.q) {
      var hay = (item.name + ' ' + item.desc + ' ' + catById[item.cat].name).toLowerCase();
      var words = filter.q.split(/\s+/);
      for (var w = 0; w < words.length; w++) { if (hay.indexOf(words[w]) === -1) { return false; } }
    }
    return true;
  }
  function dishHTML(item) {
    var hasOpts = item.opts && item.opts.length;
    return '<li class="dish" data-id="' + item.id + '">' +
      '<div class="dish__art">' + ART.render(item.art) + '</div>' +
      '<div class="dish__body">' +
        '<div class="dish__head"><button type="button" class="dish__name" data-open="' + item.id + '" aria-haspopup="dialog">' + esc(item.name) + '</button>' +
        '<span class="dish__leader" aria-hidden="true"></span><span class="dish__price">' + fmt(L.cents(item.price)) + '</span></div>' +
        '<p class="dish__desc">' + esc(item.desc) + '</p>' +
        '<div class="dish__foot"><span class="dish__tags">' + item.tags.map(tagHTML).join('') + '</span>' +
        '<button type="button" class="dish__add" ' + (hasOpts ? 'data-open="' + item.id + '" aria-haspopup="dialog"' : 'data-quick="' + item.id + '"') +
        ' aria-label="' + (hasOpts ? 'Choose options for ' : 'Add ') + esc(item.name) + (hasOpts ? '' : ' to your order') + '">' +
        '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>' +
        (hasOpts ? 'Choose' : 'Add') + '</button></div>' +
      '</div></li>';
  }
  function renderMenu() {
    var html = '', n = 0;
    D.CATEGORIES.forEach(function (c) {
      var items = D.MENU.filter(function (i) { return i.cat === c.id && matches(i); });
      if (!items.length) { return; }
      n += items.length;
      html += '<section class="cat" aria-labelledby="cat-' + c.id + '"><div class="cat__head"><h3 id="cat-' + c.id + '">' + esc(c.name) + '</h3></div>' +
        '<p class="cat__note">' + esc(c.note) + '</p><ul class="dishes">' + items.map(dishHTML).join('') + '</ul></section>';
    });
    if (!n) {
      html = '<div class="menu__empty"><p>Nothing on the fire matches that.</p><button type="button" class="btn btn--ink btn--sm" id="clear-filters">Clear filters</button></div>';
    }
    listEl.innerHTML = html;
    var filtered = filter.cat !== 'all' || filter.diet.length || filter.q;
    countEl.textContent = filtered ? (n === 1 ? '1 dish matches' : n + ' dishes match') + ' your filters' : 'Showing all ' + D.MENU.length + ' dishes';
  }
  function renderFilters() {
    var tabs = [{ id: 'all', name: 'Everything' }].concat(D.CATEGORIES);
    $('#cat-tabs').innerHTML = tabs.map(function (c) {
      return '<button type="button" class="tab" data-cat="' + c.id + '" aria-pressed="' + (filter.cat === c.id) + '">' + esc(c.name) + '</button>';
    }).join('');
    var diets = [['V', 'Vegetarian'], ['VG', 'Vegan'], ['GF', 'Gluten-free'], ['S', 'Spicy']];
    $('#diet-chips').innerHTML = diets.map(function (d) {
      return '<button type="button" class="chip" data-diet="' + d[0] + '" aria-pressed="' + (filter.diet.indexOf(d[0]) !== -1) + '">' + d[1] + '</button>';
    }).join('');
  }
  $('#cat-tabs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]');
    if (!b) { return; }
    filter.cat = b.getAttribute('data-cat');
    $$('[data-cat]', this).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    renderMenu();
  });
  $('#diet-chips').addEventListener('click', function (e) {
    var b = e.target.closest('[data-diet]');
    if (!b) { return; }
    var d = b.getAttribute('data-diet'), i = filter.diet.indexOf(d);
    if (i === -1) { filter.diet.push(d); } else { filter.diet.splice(i, 1); }
    b.setAttribute('aria-pressed', String(i === -1));
    renderMenu();
  });
  $('#menu-search').addEventListener('input', function () {
    filter.q = this.value.trim().toLowerCase();
    renderMenu();
  });
  listEl.addEventListener('click', function (e) {
    if (e.target.closest('#clear-filters')) {
      filter = { cat: 'all', diet: [], q: '' };
      $('#menu-search').value = '';
      renderFilters(); renderMenu();
      $('#menu-search').focus();
      return;
    }
    var quick = e.target.closest('[data-quick]');
    if (quick) {
      var it = byId[quick.getAttribute('data-quick')];
      addLine({ id: it.id, qty: 1, sel: L.defaultSelection(it, D.OPTION_GROUPS), note: '' });
      return;
    }
    var dish = e.target.closest('.dish');
    if (!dish) { return; }
    var opener = e.target.closest('button') || $('.dish__name', dish);
    openItem(dish.getAttribute('data-id'), opener);
  });

  /* ================= item modal ================= */
  var modalEl = $('#item-modal'), imForm = $('#im-form');
  var cur = null;

  function openItem(id, opener) {
    var item = byId[id];
    if (!item) { return; }
    cur = { item: item, qty: 1 };
    $('#im-cat').textContent = catById[item.cat].name;
    $('#im-title').textContent = item.name;
    $('#im-desc').textContent = item.desc;
    $('#im-art').innerHTML = ART.render(item.art);
    $('#im-tags').innerHTML = item.tags.map(function (t) {
      return '<span class="tagline">' + tagHTML(t) + '<span aria-hidden="true">' + D.TAGS[t].name + '</span></span>';
    }).join('');
    $('#im-opts').innerHTML = (item.opts || []).map(function (gid) {
      var g = D.OPTION_GROUPS[gid], single = g.type === 'single';
      return '<fieldset class="opt"><legend>' + esc(g.name) + '<small>' + (single ? 'Choose one' : 'Optional') + '</small></legend>' +
        g.choices.map(function (c, i) {
          var p = L.cents(c.price);
          return '<label class="opt__row"><input type="' + (single ? 'radio' : 'checkbox') + '" name="opt-' + gid + '" value="' + c.id + '"' +
            (single && i === 0 ? ' checked' : '') + '><span class="opt__label">' + esc(c.label) + '</span>' +
            '<span class="opt__price">' + (p ? '+' + fmt(p) : (single ? 'Included' : '')) + '</span></label>';
        }).join('') + '</fieldset>';
    }).join('');
    $('#im-note').value = '';
    updateModal();
    $('.modal__scroll', modalEl).scrollTop = 0;
    openDialog(modalEl, opener, $('#im-title'));
  }
  function readSelection() {
    var sel = {};
    (cur.item.opts || []).forEach(function (gid) {
      var g = D.OPTION_GROUPS[gid];
      var checked = $$('input[name="opt-' + gid + '"]:checked', imForm).map(function (n) { return n.value; });
      sel[gid] = g.type === 'single' ? (checked[0] || g.choices[0].id) : checked;
    });
    return sel;
  }
  function updateModal() {
    if (!cur) { return; }
    var unit = L.unitPrice(cur.item, readSelection(), D.OPTION_GROUPS);
    $('#im-qty').textContent = cur.qty;
    $('#im-total').textContent = fmt(unit * cur.qty);
    $('#im-dec').disabled = cur.qty <= 1;
    $('#im-inc').disabled = cur.qty >= R.MAX_QTY;
  }
  $('#im-dec').addEventListener('click', function () { if (cur.qty > 1) { cur.qty--; updateModal(); } });
  $('#im-inc').addEventListener('click', function () { if (cur.qty < R.MAX_QTY) { cur.qty++; updateModal(); } });
  imForm.addEventListener('change', updateModal);
  imForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!cur) { return; }
    var line = { id: cur.item.id, qty: cur.qty, sel: readSelection(), note: $('#im-note').value.trim().slice(0, 140) };
    closeDialog(modalEl);
    addLine(line);
  });

  /* ================= cart ================= */
  var cartEl = $('#cart'), cartBtn = $('#cart-btn'), countBadge = $('#cart-count');
  var linesEl = $('#cart-lines'), orderBar = $('#order-bar');
  var currentView = 'cart';

  function addLine(line) {
    var key = lineKey(line), found = null;
    state.lines.forEach(function (l) { if (lineKey(l) === key) { found = l; } });
    if (found) { found.qty = Math.min(R.MAX_QTY, found.qty + line.qty); } else { state.lines.push(line); }
    saveState(); renderCart();
    toast((line.qty > 1 ? line.qty + ' × ' : '') + byId[line.id].name + ' added to your order');
    cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump');
  }

  function totalsHTML(t, mode) {
    var rows = '<div><dt>Subtotal</dt><dd>' + fmt(t.subtotal) + '</dd></div>';
    if (mode === 'delivery') { rows += '<div><dt>Delivery</dt><dd>' + (t.delivery ? fmt(t.delivery) : 'Free') + '</dd></div>'; }
    rows += '<div><dt>Sales tax (8.25%)</dt><dd>' + fmt(t.tax) + '</dd></div>';
    rows += '<div><dt>Tip</dt><dd>' + fmt(t.tip) + '</dd></div>';
    rows += '<div class="totals__grand"><dt>Total</dt><dd>' + fmt(t.total) + '</dd></div>';
    return rows;
  }
  function lineHTML(l, i) {
    var it = byId[l.id], opts = L.selectionLabels(it, l.sel, D.OPTION_GROUPS).join(' · ');
    return '<li class="line"><div><p class="line__name">' + esc(it.name) + '</p>' +
      (opts ? '<p class="line__opts">' + esc(opts) + '</p>' : '') +
      (l.note ? '<p class="line__note">“' + esc(l.note) + '”</p>' : '') + '</div>' +
      '<p class="line__price">' + fmt(lineUnit(l) * l.qty) + '</p>' +
      '<div class="line__ctl"><div class="stepper stepper--sm" role="group" aria-label="Quantity of ' + esc(it.name) + '">' +
      '<button type="button" data-act="dec" data-i="' + i + '" aria-label="' + (l.qty === 1 ? 'Remove ' : 'One fewer ') + esc(it.name) + '">−</button>' +
      '<output>' + l.qty + '</output>' +
      '<button type="button" data-act="inc" data-i="' + i + '" aria-label="One more ' + esc(it.name) + '"' + (l.qty >= R.MAX_QTY ? ' disabled' : '') + '>+</button></div>' +
      '<button type="button" class="line__rm" data-act="rm" data-i="' + i + '" aria-label="Remove ' + esc(it.name) + ' from your order">Remove</button></div></li>';
  }
  function renderCart() {
    var t = calc(), empty = state.lines.length === 0;
    countBadge.textContent = t.count;
    countBadge.setAttribute('data-n', t.count);
    orderBar.hidden = empty;
    document.body.classList.toggle('has-bar', !empty);
    $('#order-bar-n').textContent = t.count;
    $('#order-bar-t').textContent = fmt(t.total);
    orderBar.setAttribute('aria-label', 'View your order, ' + t.count + (t.count === 1 ? ' item, ' : ' items, ') + fmt(t.total));

    $('#cart-empty').hidden = !empty;
    $('#cart-full').hidden = empty;
    $('#cart-foot').hidden = empty;
    $('#mode-seg').hidden = empty;
    linesEl.innerHTML = state.lines.map(lineHTML).join('');
    $('#cart-totals').innerHTML = totalsHTML(t, state.mode);
    $('#co-totals').innerHTML = totalsHTML(t, state.mode);
    $('#cart-total-btn').textContent = fmt(t.total);
    $('#co-total-btn').textContent = fmt(t.total);

    var hint = $('#cart-hint'), btn = $('#to-checkout');
    if (t.belowDeliveryMin) {
      hint.hidden = false;
      hint.textContent = 'Delivery starts at ' + fmt(R.DELIVERY_MIN) + '. Add ' + fmt(R.DELIVERY_MIN - t.subtotal) + ' more, or switch to pickup.';
      btn.setAttribute('aria-disabled', 'true');
    } else {
      btn.removeAttribute('aria-disabled');
      if (t.toFreeDelivery) { hint.hidden = false; hint.textContent = 'You’re ' + fmt(t.toFreeDelivery) + ' away from free delivery.'; }
      else if (state.mode === 'delivery' && !empty) { hint.hidden = false; hint.textContent = 'Nice — delivery is on the house.'; }
      else { hint.hidden = true; }
    }
    $$('input[name="mode"]', cartEl).forEach(function (r) { r.checked = r.value === state.mode; });
    $$('input[name="tip"]', cartEl).forEach(function (r) { r.checked = r.value === state.tip; });
    $('#tip-custom-wrap').hidden = state.tip !== 'custom';
  }

  linesEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) { return; }
    var i = parseInt(b.getAttribute('data-i'), 10), act = b.getAttribute('data-act'), l = state.lines[i];
    if (!l) { return; }
    var removed = false;
    if (act === 'inc') { l.qty = Math.min(R.MAX_QTY, l.qty + 1); }
    else if (act === 'dec' && l.qty > 1) { l.qty--; }
    else { state.lines.splice(i, 1); removed = true; toast(byId[l.id].name + ' removed'); }
    saveState(); renderCart();
    var next = removed ? null : $('[data-act="' + act + '"][data-i="' + i + '"]', linesEl);
    if (next && !next.disabled) { next.focus(); }
    else if (!removed) { var alt = $('[data-act="dec"][data-i="' + i + '"]', linesEl); if (alt) { alt.focus(); } }
    else if (state.lines.length) { var rm = $$('[data-act="rm"]', linesEl)[Math.min(i, state.lines.length - 1)]; if (rm) { rm.focus(); } }
    else { $('#cart-browse').focus(); }
  });
  $('#mode-seg').addEventListener('change', function (e) {
    if (e.target.name === 'mode') { state.mode = e.target.value; saveState(); renderCart(); }
  });
  $('#tip-seg').addEventListener('change', function (e) {
    if (e.target.name !== 'tip') { return; }
    state.tip = e.target.value; saveState(); renderCart();
    if (state.tip === 'custom') { $('#tip-custom').focus(); }
  });
  $('#tip-custom').addEventListener('input', function () {
    var v = parseFloat(this.value.replace(/[^0-9.]/g, ''));
    state.tipCustom = isFinite(v) ? Math.min(L.cents(v), 50000) : 0;
    saveState();
    var t = calc();
    $('#cart-totals').innerHTML = totalsHTML(t, state.mode);
    $('#co-totals').innerHTML = totalsHTML(t, state.mode);
    $('#cart-total-btn').textContent = fmt(t.total);
    $('#co-total-btn').textContent = fmt(t.total);
    $('#order-bar-t').textContent = fmt(t.total);
  });
  $('#cart-notes').addEventListener('input', function () { state.notes = this.value.slice(0, 240); saveState(); });

  function showView(name) {
    currentView = name;
    $$('.view', cartEl).forEach(function (v) { v.hidden = v.getAttribute('data-view') !== name; });
    var label = { cart: 'cart-title', checkout: 'co-title', confirm: 'confirm-title' }[name];
    $('.drawer', cartEl).setAttribute('aria-labelledby', label);
  }
  function openCart(opener) {
    if (currentView === 'confirm') { showView('cart'); }
    renderCart();
    openDialog(cartEl, opener, currentView === 'cart' ? $('#cart-title') : $('#co-title'));
  }
  cartBtn.addEventListener('click', function () { openCart(cartBtn); });
  orderBar.addEventListener('click', function () { openCart(orderBar); });
  $('#cart-browse').addEventListener('click', function () {
    closeDialog(cartEl, true);
    var m = $('#menu');
    m.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    $('#menu-search').focus({ preventScroll: true });
  });

  /* ================= checkout ================= */
  var coForm = $('#co-form');

  function buildSlots() {
    var now = austinNow(), delivery = state.mode === 'delivery';
    var s = L.slots(now.day, now.mins, D.HOURS, delivery ? R.DELIVERY_LEAD : R.PICKUP_LEAD, 15);
    var sel = $('#co-time'), prev = sel.value;
    var word = dayWord(s.offset, s.day);
    sel.innerHTML = s.times.map(function (t, i) {
      var v = s.day + '|' + t;
      return '<option value="' + v + '">' + word + ' · ' + L.fmtTime(t) + (i === 0 && s.offset === 0 ? ' (earliest)' : '') + '</option>';
    }).join('');
    if (prev && $$('option', sel).some(function (o) { return o.value === prev; })) { sel.value = prev; }
    $('#co-time-label').textContent = delivery ? 'Delivery time' : 'Pickup time';
    var st = L.status(now.day, now.mins, D.HOURS);
    $('#co-time-hint').textContent = (st.open && s.offset === 0
      ? 'The kitchen is open.'
      : s.times.length ? 'We’re closed right now, so the first available times are ' + (s.offset === 0 ? 'later today' : s.offset === 1 ? 'tomorrow' : 'on ' + word) + '.' : 'No times available.') +
      ' Times are in Austin (Central) time.';
    $('#co-mode').innerHTML = delivery
      ? '<b>Delivery</b> to your door, about 45 minutes from when we fire it.'
      : '<b>Pickup</b> at the side window on Kiln Street, 1408 Cinder Lane.';
    $('#co-delivery').hidden = !delivery;
  }
  $('#to-checkout').addEventListener('click', function () {
    if (!state.lines.length) { return; }
    if (this.getAttribute('aria-disabled') === 'true') { $('#cart-hint').scrollIntoView({ block: 'center' }); toast('Add a little more for delivery, or switch to pickup'); return; }
    buildSlots();
    showView('checkout');
    $('#co-title').focus();
  });
  $('#back-to-cart').addEventListener('click', function () { showView('cart'); $('#cart-title').focus(); });

  function setErr(input, msg) {
    var err = document.getElementById(input.id + '-err');
    if (msg) { input.setAttribute('aria-invalid', 'true'); if (err) { err.textContent = msg; err.hidden = false; } }
    else { input.removeAttribute('aria-invalid'); if (err) { err.hidden = true; err.textContent = ''; } }
    return !msg;
  }
  function validateFields(rules) {
    var firstBad = null;
    rules.forEach(function (r) {
      var ok = setErr(r[0], r[1](r[0].value.trim()));
      if (!ok && !firstBad) { firstBad = r[0]; }
    });
    if (firstBad) { firstBad.focus(); }
    return !firstBad;
  }
  function vName(v) { return v.length >= 2 ? '' : 'Please enter a name for the order.'; }
  function vPhone(v) { return L.validPhone(v) ? '' : 'Enter a 10-digit phone number, e.g. (512) 555-0100.'; }

  function checkoutRules() {
    var rules = [[$('#co-name'), vName], [$('#co-phone'), vPhone]];
    if (state.mode === 'delivery') {
      rules.push([$('#co-address'), function (v) { return v.length >= 5 && /\d/.test(v) && /[a-z]/i.test(v) ? '' : 'Enter a street address with a house number.'; }]);
      rules.push([$('#co-zip'), function (v) { return /^\d{5}$/.test(v) ? '' : 'Enter a 5-digit ZIP code.'; }]);
    }
    rules.push([$('#co-time'), function (v) { return v ? '' : 'Choose a time.'; }]);
    return rules;
  }
  coForm.addEventListener('input', function (e) {
    if (e.target.getAttribute && e.target.getAttribute('aria-invalid') === 'true') {
      checkoutRules().forEach(function (r) { if (r[0] === e.target) { setErr(r[0], r[1](r[0].value.trim())); } });
    }
  });
  coForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!state.lines.length) { showView('cart'); return; }
    if (!validateFields(checkoutRules())) { return; }
    var t = calc(), timeSel = $('#co-time');
    var order = {
      no: 'ER-' + String(Math.floor(10000 + Math.random() * 90000)),
      name: $('#co-name').value.trim(),
      mode: state.mode,
      when: timeSel.options[timeSel.selectedIndex].text.replace(' (earliest)', ''),
      address: state.mode === 'delivery' ? $('#co-address').value.trim() + ($('#co-apt').value.trim() ? ', ' + $('#co-apt').value.trim() : '') + ', Austin, TX ' + $('#co-zip').value.trim() : '',
      notes: state.notes,
      lines: state.lines.map(function (l) {
        return { name: byId[l.id].name, qty: l.qty, opts: L.selectionLabels(byId[l.id], l.sel, D.OPTION_GROUPS).join(' · '), note: l.note, total: lineUnit(l) * l.qty };
      }),
      totals: t
    };
    renderConfirm(order);
    state.lines = []; state.notes = '';
    $('#cart-notes').value = '';
    saveState(); renderCart();
    showView('confirm');
    $('#confirm-title').focus();
  });

  function renderConfirm(o) {
    var first = o.name.split(/\s+/)[0];
    $('#confirm-body').innerHTML = '<div class="confirm">' +
      '<svg class="confirm__mark" viewBox="0 0 68 68" aria-hidden="true"><circle cx="34" cy="34" r="32" fill="#fbf6ec" stroke="#2a2320" stroke-width="1.200"/><circle cx="34" cy="34" r="26" fill="none" stroke="#a13c15" stroke-width="1" stroke-dasharray="2 4"/><path d="M22 35l8 8 16-18" fill="none" stroke="#a13c15" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<h2 id="confirm-title" tabindex="-1">Thanks, ' + esc(first) + '. It’s on the fire.</h2>' +
      '<p class="confirm__no">Order ' + o.no + '</p>' +
      '<p class="demo-note" style="margin-top:14px">Demo — no order is placed, nothing was charged</p>' +
      '<p class="confirm__when">' + (o.mode === 'delivery'
        ? 'Delivery to <b>' + esc(o.address) + '</b><br>arriving around <b>' + esc(o.when) + '</b>'
        : 'Pickup at the Kiln Street window<br>ready <b>' + esc(o.when) + '</b>') + '</p>' +
      '<div class="receipt"><ul>' + o.lines.map(function (l) {
        return '<li><span>' + l.qty + '×</span><span>' + esc(l.name) +
          (l.opts ? '<small>' + esc(l.opts) + '</small>' : '') + (l.note ? '<small>“' + esc(l.note) + '”</small>' : '') +
          '</span><span>' + fmt(l.total) + '</span></li>';
      }).join('') + '</ul>' +
      (o.notes ? '<p class="hint">Note for the kitchen: ' + esc(o.notes) + '</p>' : '') +
      '<dl class="totals">' + totalsHTML(o.totals, o.mode) + '</dl></div></div>';
  }
  $('#new-order').addEventListener('click', function () {
    closeDialog(cartEl, true);
    $('#menu').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    $('#menu-search').focus({ preventScroll: true });
  });

  /* ================= opening hours ================= */
  function hoursText(h) { return h ? L.fmtTime(h.o) + ' – ' + L.fmtTime(h.c) : 'Closed'; }
  function renderHours() {
    var now = austinNow(), st = L.status(now.day, now.mins, D.HOURS), text;
    if (st.open) {
      var left = st.closes - now.mins;
      text = left <= 45 ? 'Open — closing soon, at ' + L.fmtTime(st.closes) : 'Open now · until ' + L.fmtTime(st.closes);
    } else if (st.nextDay != null) {
      text = 'Closed · opens ' + (st.offset === 0 ? 'today' : st.offset === 1 ? 'tomorrow' : DAY_SHORT[st.nextDay]) + ' at ' + L.fmtTime(st.opens);
    } else { text = 'Closed'; }
    $$('[data-status]').forEach(function (el) {
      el.classList.toggle('is-open', st.open);
      el.classList.toggle('is-closed', !st.open);
      $('[data-status-text]', el).textContent = text;
    });
    var order = [1, 2, 3, 4, 5, 6, 0];
    $('#hours-body').innerHTML = order.map(function (d) {
      return '<tr' + (d === now.day ? ' class="is-today"' : '') + '><th scope="row">' + DAY[d] + '</th><td>' + hoursText(D.HOURS[d]) + '</td></tr>';
    }).join('');
  }

  /* ================= reservations ================= */
  var resForm = $('#res-form'), resDate = $('#res-date'), resTime = $('#res-time');

  function parseDate(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
  }
  function isoDate(d) {
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function fillResTimes() {
    var d = parseDate(resDate.value), now = austinNow(), html = '';
    if (d) {
      var h = D.HOURS[d.getDay()];
      if (h) {
        var from = h.o, last = h.c - 90;
        if (resDate.value === now.date) { from = Math.max(from, Math.ceil((now.mins + 30) / 30) * 30); }
        for (var t = from; t <= last; t += 30) {
          html += '<option value="' + t + '"' + (t === 1140 ? ' selected' : '') + '>' + L.fmtTime(t) + '</option>';
        }
      }
    }
    resTime.innerHTML = html || '<option value="">No tables this day</option>';
    resTime.disabled = !html;
    if (d && !html) {
      setErr(resDate, D.HOURS[d.getDay()] ? 'No more tables on this day — please pick another date.' : 'We’re closed on Mondays — please pick another day.');
    } else { setErr(resDate, ''); }
  }
  function initReservation() {
    var now = austinNow(), d = parseDate(now.date), max = parseDate(now.date);
    resDate.min = now.date;
    max.setDate(max.getDate() + 60);
    resDate.max = isoDate(max);
    // default to the first day that still has tables
    for (var i = 0; i < 8; i++) {
      resDate.value = isoDate(d);
      fillResTimes();
      if (!resTime.disabled) { break; }
      d.setDate(d.getDate() + 1);
    }
  }
  resDate.addEventListener('change', fillResTimes);
  resForm.addEventListener('input', function (e) {
    if (e.target === $('#res-name') && e.target.getAttribute('aria-invalid')) { setErr(e.target, vName(e.target.value.trim())); }
    if (e.target === $('#res-phone') && e.target.getAttribute('aria-invalid')) { setErr(e.target, vPhone(e.target.value.trim())); }
  });
  resForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var now = austinNow();
    var ok = validateFields([
      [resDate, function (v) {
        var d = parseDate(v);
        if (!d) { return 'Choose a date.'; }
        if (v < now.date) { return 'That date has passed — choose today or later.'; }
        if (v > resDate.max) { return 'We book up to 60 days ahead.'; }
        if (!D.HOURS[d.getDay()]) { return 'We’re closed on Mondays — please pick another day.'; }
        return resTime.disabled ? 'No more tables on this day — please pick another date.' : '';
      }],
      [resTime, function (v) { return v ? '' : 'Choose a time.'; }],
      [$('#res-phone'), vPhone],
      [$('#res-name'), vName]
    ]);
    if (!ok) { return; }
    var d = parseDate(resDate.value), party = parseInt($('#res-party').value, 10);
    var done = $('#res-done');
    done.innerHTML = '<p class="kicker">Table requested</p><h4>See you soon, ' + esc($('#res-name').value.trim().split(/\s+/)[0]) + '.</h4>' +
      '<div class="ticket"><b>' + DAY[d.getDay()] + ', ' + MONTH[d.getMonth()] + ' ' + d.getDate() + ' at ' + L.fmtTime(parseInt(resTime.value, 10)) + '</b>' +
      'Table for ' + party + (party === 1 ? ' guest' : ' guests') + ' · Ref. RSV-' + Math.floor(1000 + Math.random() * 9000) + '</div>' +
      '<p class="demo-note">Demo — no reservation is made</p>' +
      '<button type="button" class="link-btn" id="res-again">Make another request</button>';
    resForm.hidden = true;
    done.hidden = false;
    done.focus();
  });
  $('#res-done').addEventListener('click', function (e) {
    if (!e.target.closest('#res-again')) { return; }
    this.hidden = true;
    resForm.hidden = false;
    resDate.focus();
  });

  /* ================= header nav ================= */
  var navToggle = $('.nav-toggle'), nav = $('#nav');
  function setNav(open) {
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }
  navToggle.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) { setNav(false); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); navToggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !e.target.closest('.site-header')) { setNav(false); }
  });

  /* ================= boot ================= */
  renderFilters();
  renderMenu();
  $('#cart-notes').value = state.notes;
  if (state.tipCustom) { $('#tip-custom').value = (state.tipCustom / 100).toFixed(2); }
  renderCart();
  renderHours();
  initReservation();
  setInterval(renderHours, 60000);

  // keep other tabs in sync
  window.addEventListener('storage', function (e) {
    if (e.key === STORE_KEY) { state = loadState(); renderCart(); }
  });
})();
