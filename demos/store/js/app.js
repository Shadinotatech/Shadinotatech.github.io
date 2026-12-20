/* Loomhaus demo store — shared chrome: header, mega menu, search, cart drawer, footer.
   Static demo: nothing here makes a network request. */
(function () {
  'use strict';
  const LH = window.LH, Art = window.LHArt;
  const money = LH.formatMoney;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const icon = (d, size) => `<svg width="${size || 20}" height="${size || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
  const ICON = {
    search: icon('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
    bag: icon('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/>'),
    menu: icon('<path d="M3 7h18M3 12h18M3 17h18"/>'),
    close: icon('<path d="M5 5l14 14M19 5L5 19"/>'),
    chev: icon('<path d="M6 9l6 6 6-6"/>', 14),
    arrow: icon('<path d="M4 12h16M14 6l6 6-6 6"/>', 16),
    plus: icon('<path d="M12 5v14M5 12h14"/>', 16)
  };

  const productUrl = (p, colour) => 'product.html?id=' + encodeURIComponent(p.id) + (colour ? '&colour=' + encodeURIComponent(colour) : '');
  const catName = id => (LH.CATEGORIES.find(c => c.id === id) || {}).name || '';

  /* ---------- Cart state (localStorage) ---------- */
  const KEY = 'loomhaus-cart-v1';
  function validItem(it) {
    const p = it && LH.getProduct(it.id);
    return !!(p && p.colours.indexOf(it.colour) > -1 && LH.getSize(p, it.size) && it.qty >= 1);
  }
  function load() {
    try {
      const c = JSON.parse(localStorage.getItem(KEY));
      if (c && Array.isArray(c.items)) {
        return { items: c.items.filter(validItem).map(it => ({ id: it.id, colour: it.colour, size: it.size, qty: Math.floor(it.qty) })), code: LH.isValidCode(c.code) ? LH.normaliseCode(c.code) : '' };
      }
    } catch (e) { /* storage unavailable or corrupt: start empty */ }
    return { items: [], code: '' };
  }
  let cart = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* ignore */ }
    updateCount(); renderCart();
    document.dispatchEvent(new CustomEvent('lh:cart'));
  }
  const Cart = {
    get: () => cart,
    totals: method => LH.cartTotals(cart.items, cart.code, method),
    add(id, colour, size, qty) {
      const p = LH.getProduct(id); if (!p) return 0;
      const stock = LH.stockFor(p, colour, size);
      const line = cart.items.find(it => it.id === id && it.colour === colour && it.size === size);
      const have = line ? line.qty : 0;
      const added = Math.max(0, Math.min(qty, stock - have));
      if (!added) return 0;
      if (line) line.qty += added; else cart.items.push({ id, colour, size, qty: added });
      save(); return added;
    },
    setQty(i, qty) {
      const it = cart.items[i]; if (!it) return;
      const stock = LH.stockFor(LH.getProduct(it.id), it.colour, it.size);
      if (qty < 1) { cart.items.splice(i, 1); } else { it.qty = Math.min(qty, stock); }
      save();
    },
    remove(i) { cart.items.splice(i, 1); save(); },
    setCode(code) { cart.code = LH.isValidCode(code) ? LH.normaliseCode(code) : ''; save(); },
    clear() { cart = { items: [], code: '' }; save(); }
  };

  /* ---------- Dialogs: focus trap, Escape, restore focus ---------- */
  let active = null;
  function focusables(el) {
    return $$('a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])', el)
      .filter(e => e.getClientRects().length > 0);
  }
  function openDialog(panel, opts) {
    opts = opts || {};
    const opener = opts.opener || document.activeElement;
    if (active) closeDialog(true);
    const overlay = panel.closest('.overlay');
    active = { panel, overlay, opener, onClose: opts.onClose };
    if (overlay) { overlay.hidden = false; void overlay.offsetWidth; overlay.classList.add('is-open'); }
    document.body.classList.add('no-scroll');
    setTimeout(() => {
      if (!active || active.panel !== panel) return;
      const target = opts.focus || focusables(panel)[0] || panel;
      target.focus({ preventScroll: true });
    }, 60);
  }
  function closeDialog(silent) {
    if (!active) return;
    const a = active; active = null;
    if (a.overlay) {
      a.overlay.classList.remove('is-open');
      setTimeout(() => { if (!a.overlay.classList.contains('is-open')) a.overlay.hidden = true; }, 320);
    }
    document.body.classList.remove('no-scroll');
    if (a.onClose) a.onClose();
    if (!silent && a.opener && document.contains(a.opener) && a.opener.focus) a.opener.focus();
  }
  document.addEventListener('keydown', e => {
    if (!active) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDialog(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(active.panel);
    if (!f.length) { e.preventDefault(); active.panel.focus(); return; }
    const first = f[0], last = f[f.length - 1], cur = document.activeElement;
    if (!active.panel.contains(cur)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && (cur === first || cur === active.panel)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && cur === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 2800);
  }

  /* ---------- Product card ---------- */
  function priceHTML(p) {
    const f = LH.fromPrice(p), multi = p.sizes.some(s => s.price !== f.price);
    return (multi ? '<span class="from">From </span>' : '') +
      `<span class="price${f.compareAt ? ' price--sale' : ''}">${money(f.price)}</span>` +
      (f.compareAt ? ` <s class="price-was"><span class="sr-only">Was </span>${money(f.compareAt)}</s>` : '');
  }
  function badgeFor(p) {
    if (LH.hasSale(p)) return '<span class="badge badge--sale">Sale</span>';
    if (p.isNew) return '<span class="badge">New</span>';
    if (p.best <= 4) return '<span class="badge">Bestseller</span>';
    return '';
  }
  function card(p, colour) {
    const c = p.colours.indexOf(colour) > -1 ? colour : p.colours[0];
    const dots = p.colours.map(k => `<button type="button" class="dot" data-card-colour="${k}" style="--c:${LH.COLOURS[k].hex}" aria-label="Show in ${LH.COLOURS[k].name}" aria-pressed="${k === c}"></button>`).join('');
    return `<article class="card" data-id="${p.id}" data-colour="${c}">
      <div class="card__media">
        <a class="card__img art-frame" href="${productUrl(p, c)}" tabindex="-1" aria-hidden="true">${Art.render(p, c, 0, { decorative: true })}</a>
        ${badgeFor(p)}
        <button type="button" class="card__quick" data-quick-add aria-label="Quick add ${esc(p.name)} to bag">${ICON.plus}</button>
      </div>
      <div class="card__body">
        <p class="card__cat">${esc(catName(p.category))}</p>
        <h3 class="card__title"><a href="${productUrl(p, c)}">${esc(p.name)}</a></h3>
        <p class="card__price">${priceHTML(p)}</p>
        <div class="card__dots" role="group" aria-label="Colours for ${esc(p.name)}">${dots}</div>
      </div>
    </article>`;
  }
  document.addEventListener('click', e => {
    const dot = e.target.closest('[data-card-colour]');
    if (dot) {
      const el = dot.closest('.card'), p = LH.getProduct(el.dataset.id), k = dot.dataset.cardColour;
      el.dataset.colour = k;
      $('.card__img', el).innerHTML = Art.render(p, k, 0, { decorative: true });
      $$('a', el).forEach(a => { a.href = productUrl(p, k); });
      $$('.dot', el).forEach(d => d.setAttribute('aria-pressed', String(d === dot)));
      return;
    }
    const quick = e.target.closest('[data-quick-add]');
    if (quick) {
      const el = quick.closest('.card'), p = LH.getProduct(el.dataset.id), k = el.dataset.colour;
      const size = LH.firstAvailableSize(p, k);
      if (!size) { toast(`${p.name} in ${LH.COLOURS[k].name} is sold out`); return; }
      if (Cart.add(p.id, k, size.label, 1)) openCart(quick);
      else toast('That is all we have in stock');
    }
  });

  /* ---------- Chrome markup ---------- */
  function megaShop() {
    const cols = LH.CATEGORIES.map(c => `<div class="mega__col">
        <a class="mega__head" href="collection.html?category=${c.id}">${esc(c.name)}</a>
        <ul>${LH.products.filter(p => p.category === c.id).map(p => `<li><a href="${productUrl(p)}">${esc(p.name)}</a></li>`).join('')}
        <li><a class="mega__all" href="collection.html?category=${c.id}">Shop all ${esc(c.name.toLowerCase())}</a></li></ul>
      </div>`).join('');
    const feat = LH.getProduct('marlow-duvet-cover');
    return `<div class="mega__inner wrap">${cols}
      <a class="mega__feature" href="collection.html?category=bedding">
        <span class="art-frame">${Art.render(feat, 'oat', 0, { decorative: true })}</span>
        <span class="mega__feature-text"><span class="eyebrow">The Marlow collection</span>Stonewashed flax bedding, from ${money(4200)}</span>
      </a></div>`;
  }
  const ROOM_ART = { bedroom: ['marlow-pillowcase-pair', 'chalk'], living: ['fenn-wool-linen-throw', 'clay'], bathroom: ['brae-waffle-towel', 'sage'], kitchen: ['kiln-tea-towels', 'oat'] };
  function megaRooms() {
    return `<div class="mega__inner mega__inner--rooms wrap">${LH.ROOMS.map(r => {
      const a = ROOM_ART[r.id];
      return `<a class="mega__room" href="collection.html?room=${r.id}"><span class="art-frame">${Art.render(LH.getProduct(a[0]), a[1], 0, { decorative: true })}</span><span>${esc(r.name)}</span></a>`;
    }).join('')}</div>`;
  }

  function buildChrome() {
    const top = $('#chrome-top'), bottom = $('#chrome-bottom');
    if (top) top.innerHTML = `
<a class="skip" href="#main">Skip to content</a>
<div class="announce"><p>Free shipping on orders over ${money(LH.FREE_SHIPPING)} <span aria-hidden="true">·</span> Use code <strong>LINEN10</strong> for 10% off</p></div>
<header class="header">
  <div class="header__inner wrap">
    <button type="button" class="icon-btn header__menu" id="menu-open" aria-label="Open menu">${ICON.menu}</button>
    <a class="logo" href="index.html" aria-label="Loomhaus home">Loomhaus</a>
    <nav class="nav" aria-label="Main">
      <ul class="nav__list">
        <li class="nav__item has-mega"><button type="button" class="nav__link" aria-expanded="false" aria-controls="mega-shop">Shop ${ICON.chev}</button><div class="mega" id="mega-shop">${megaShop()}</div></li>
        <li class="nav__item has-mega"><button type="button" class="nav__link" aria-expanded="false" aria-controls="mega-rooms">Rooms ${ICON.chev}</button><div class="mega" id="mega-rooms">${megaRooms()}</div></li>
        <li class="nav__item"><a class="nav__link" href="collection.html">All textiles</a></li>
        <li class="nav__item"><a class="nav__link" href="index.html#story">Our story</a></li>
        <li class="nav__item"><a class="nav__link" href="index.html#reviews">Reviews</a></li>
      </ul>
    </nav>
    <div class="header__actions">
      <button type="button" class="icon-btn" id="search-open" aria-label="Search">${ICON.search}</button>
      <button type="button" class="icon-btn cart-btn" id="cart-open" aria-label="Open bag">${ICON.bag}<span class="cart-count" id="cart-count" aria-hidden="true">0</span></button>
    </div>
  </div>
</header>`;

    if (bottom) bottom.innerHTML = `
<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <a class="logo" href="index.html">Loomhaus</a>
      <p>Small-batch home textiles in European flax linen. Woven slowly, washed soft, made to last.</p>
    </div>
    <nav aria-label="Shop"><h2 class="footer__h">Shop</h2><ul>
      <li><a href="collection.html">All textiles</a></li>
      ${LH.CATEGORIES.map(c => `<li><a href="collection.html?category=${c.id}">${esc(c.name)}</a></li>`).join('')}
    </ul></nav>
    <nav aria-label="Rooms"><h2 class="footer__h">Rooms</h2><ul>
      ${LH.ROOMS.map(r => `<li><a href="collection.html?room=${r.id}">${esc(r.name)}</a></li>`).join('')}
    </ul></nav>
    <nav aria-label="About"><h2 class="footer__h">About</h2><ul>
      <li><a href="index.html#story">Our story</a></li>
      <li><a href="index.html#reviews">Reviews</a></li>
      <li><a href="index.html#newsletter">Newsletter</a></li>
      <li><a href="checkout.html">Checkout</a></li>
    </ul></nav>
  </div>
  <div class="wrap footer__base">
    <p>© 2026 Loomhaus. A fictional brand — this is a front-end demo, and no orders or payments are taken.</p>
    <p>Designed &amp; built by <a href="../../work/">Shadinota Tech</a></p>
  </div>
</footer>

<div class="overlay" id="menu-overlay" hidden>
  <div class="overlay__backdrop" data-close></div>
  <div class="drawer drawer--left" id="menu-drawer" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1">
    <div class="drawer__head"><span class="logo">Loomhaus</span><button type="button" class="icon-btn" data-close aria-label="Close menu">${ICON.close}</button></div>
    <nav class="drawer__body mnav" aria-label="Mobile">
      <details open><summary>Shop ${ICON.chev}</summary><ul>
        <li><a href="collection.html">All textiles</a></li>
        ${LH.CATEGORIES.map(c => `<li><a href="collection.html?category=${c.id}">${esc(c.name)}</a></li>`).join('')}
      </ul></details>
      <details><summary>Rooms ${ICON.chev}</summary><ul>
        ${LH.ROOMS.map(r => `<li><a href="collection.html?room=${r.id}">${esc(r.name)}</a></li>`).join('')}
      </ul></details>
      <a class="mnav__link" href="index.html#story">Our story</a>
      <a class="mnav__link" href="index.html#reviews">Reviews</a>
      <button type="button" class="mnav__link" id="menu-search">Search</button>
    </nav>
  </div>
</div>

<div class="overlay" id="search-overlay" hidden>
  <div class="overlay__backdrop" data-close></div>
  <div class="search" id="search-panel" role="dialog" aria-modal="true" aria-label="Search products" tabindex="-1">
    <div class="wrap">
      <form class="search__form" id="search-form" role="search" action="collection.html" method="get">
        <label class="sr-only" for="search-input">Search products</label>
        ${ICON.search}
        <input type="search" id="search-input" name="q" placeholder="Search linen, throws, towels…" autocomplete="off" spellcheck="false">
        <button type="button" class="icon-btn" data-close aria-label="Close search">${ICON.close}</button>
      </form>
      <p class="sr-only" id="search-status" role="status" aria-live="polite"></p>
      <div class="search__results" id="search-results"></div>
    </div>
  </div>
</div>

<div class="overlay" id="cart-overlay" hidden>
  <div class="overlay__backdrop" data-close></div>
  <aside class="drawer drawer--right" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabindex="-1">
    <div class="drawer__head"><h2 id="cart-title">Your bag</h2><button type="button" class="icon-btn" data-close aria-label="Close bag">${ICON.close}</button></div>
    <div class="drawer__body" id="cart-body"></div>
    <div class="drawer__foot" id="cart-foot"></div>
  </aside>
</div>

<div class="toast" id="toast" role="status" aria-live="polite"></div>
<a class="demo-badge" href="../../work/">Demo store by Shadinota Tech <span aria-hidden="true">·</span> fictional brand</a>`;
  }

  /* ---------- Cart drawer ---------- */
  function updateCount() {
    const n = Cart.totals().count, el = $('#cart-count'), btn = $('#cart-open');
    if (el) { el.textContent = n; el.classList.toggle('is-empty', n === 0); }
    if (btn) btn.setAttribute('aria-label', n ? `Open bag, ${n} item${n === 1 ? '' : 's'}` : 'Open bag, empty');
  }
  function lineHTML(it, i) {
    const p = LH.getProduct(it.id), s = LH.getSize(p, it.size), stock = LH.stockFor(p, it.colour, it.size);
    const cname = LH.COLOURS[it.colour].name;
    return `<li class="line">
      <a class="line__img art-frame" href="${productUrl(p, it.colour)}" tabindex="-1" aria-hidden="true">${Art.render(p, it.colour, 0, { decorative: true })}</a>
      <div class="line__info">
        <a class="line__name" href="${productUrl(p, it.colour)}">${esc(p.name)}</a>
        <p class="line__variant">${esc(cname)} · ${esc(it.size)}</p>
        <div class="line__row">
          <div class="qty qty--sm" role="group" aria-label="Quantity for ${esc(p.name)}">
            <button type="button" data-act="dec" data-i="${i}" data-focus="dec-${i}" aria-label="Decrease quantity">−</button>
            <span class="qty__val" aria-live="polite">${it.qty}</span>
            <button type="button" data-act="inc" data-i="${i}" data-focus="inc-${i}" aria-label="Increase quantity"${it.qty >= stock ? ' disabled' : ''}>+</button>
          </div>
          <button type="button" class="link-btn" data-act="remove" data-i="${i}" data-focus="rm-${i}" aria-label="Remove ${esc(p.name)}">Remove</button>
        </div>
      </div>
      <p class="line__price">${money(s.price * it.qty, true)}${s.compareAt ? `<s class="price-was"><span class="sr-only">Was </span>${money(s.compareAt * it.qty, true)}</s>` : ''}</p>
    </li>`;
  }
  function summaryRows(t, opts) {
    opts = opts || {};
    return `<div class="sum__row"><dt>Subtotal</dt><dd>${money(t.subtotal, true)}</dd></div>
      ${t.discount ? `<div class="sum__row sum__row--disc"><dt>Discount (${esc(t.code)}, ${t.percent}%)</dt><dd>${money(-t.discount, true)}</dd></div>` : ''}
      <div class="sum__row"><dt>Shipping${opts.method === 'express' ? ' (express)' : ''}</dt><dd>${t.shipping ? money(t.shipping, true) : 'Free'}</dd></div>
      <div class="sum__row sum__row--total"><dt>${opts.totalLabel || 'Estimated total'}</dt><dd>${money(t.total, true)}</dd></div>`;
  }
  let codeError = '';
  function renderCart() {
    const body = $('#cart-body'), foot = $('#cart-foot'), drawer = $('#cart-drawer');
    if (!body) return;
    const hadFocus = drawer.contains(document.activeElement);
    const fk = hadFocus && document.activeElement.getAttribute('data-focus');
    const t = Cart.totals();
    $('#cart-title').textContent = t.count ? `Your bag (${t.count})` : 'Your bag';
    if (!t.count) {
      body.innerHTML = `<div class="cart-empty"><p class="cart-empty__h">Your bag is empty</p><p>Start with the pieces people come back for.</p><a class="btn" href="collection.html">Shop all textiles</a></div>`;
      foot.innerHTML = ''; foot.hidden = true;
    } else {
      const pct = Math.round(t.progress * 100);
      body.innerHTML = `<div class="ship">
          <p>${t.freeShip ? 'You have unlocked <strong>free shipping</strong>.' : `You are <strong>${money(t.remaining, true)}</strong> away from free shipping.`}</p>
          <div class="ship__bar" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
        </div>
        <ul class="lines">${cart.items.map(lineHTML).join('')}</ul>`;
      foot.hidden = false;
      foot.innerHTML = `${t.code
        ? `<p class="code-on"><span>Code <strong>${esc(t.code)}</strong> applied — ${t.percent}% off</span><button type="button" class="link-btn" data-act="code-remove" data-focus="code-remove">Remove</button></p>`
        : `<form class="code" id="code-form" novalidate>
            <label for="code-input">Discount code</label>
            <div class="code__row"><input type="text" id="code-input" data-focus="code-input" autocomplete="off" autocapitalize="characters" placeholder="Try LINEN10" aria-describedby="code-msg"${codeError ? ' aria-invalid="true"' : ''}><button type="submit" class="btn btn--ghost btn--sm" data-focus="code-apply">Apply</button></div>
            <p class="field__error" id="code-msg" role="alert">${esc(codeError)}</p>
          </form>`}
        <dl class="sum">${summaryRows(t)}</dl>
        <a class="btn btn--block" href="checkout.html" data-focus="checkout">Checkout</a>
        <p class="demo-note">Demo — no payment is taken.</p>`;
    }
    if (hadFocus) {
      const el = fk && $(`[data-focus="${fk}"]`, drawer);
      (el && !el.disabled ? el : drawer).focus({ preventScroll: true });
    }
  }
  function openCart(opener) { codeError = ''; renderCart(); openDialog($('#cart-drawer'), { opener, focus: $('#cart-drawer') }); }

  function bindCart() {
    const drawer = $('#cart-drawer'); if (!drawer) return;
    drawer.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const i = Number(b.dataset.i), act = b.dataset.act;
      if (act === 'inc') Cart.setQty(i, cart.items[i].qty + 1);
      else if (act === 'dec') Cart.setQty(i, cart.items[i].qty - 1);
      else if (act === 'remove') Cart.remove(i);
      else if (act === 'code-remove') Cart.setCode('');
    });
    drawer.addEventListener('submit', e => {
      if (e.target.id !== 'code-form') return;
      e.preventDefault();
      const v = $('#code-input').value;
      if (!v.trim()) { codeError = 'Enter a discount code.'; renderCart(); $('#code-input').focus(); }
      else if (!LH.isValidCode(v)) { codeError = `“${LH.normaliseCode(v)}” is not a valid code. Try LINEN10.`; renderCart(); const inp = $('#code-input'); inp.value = v; inp.focus(); }
      else { codeError = ''; Cart.setCode(v); toast('Discount applied'); }
    });
  }

  /* ---------- Search ---------- */
  function renderSearch(q) {
    const box = $('#search-results'), status = $('#search-status');
    q = q.trim();
    if (!q) {
      box.innerHTML = `<p class="eyebrow">Popular searches</p><div class="chips">${['Linen duvet', 'Waffle', 'Throw', 'Towels', 'Clay'].map(s => `<button type="button" class="chip" data-suggest="${s}">${s}</button>`).join('')}</div>`;
      status.textContent = ''; return;
    }
    const r = LH.search(q);
    status.textContent = r.length ? `${r.length} result${r.length === 1 ? '' : 's'} for ${q}` : `No results for ${q}`;
    if (!r.length) {
      box.innerHTML = `<p class="search__none">No results for “${esc(q)}”. Try “linen”, “throw” or a colour such as “sage”.</p>`;
      return;
    }
    box.innerHTML = `<p class="eyebrow">${r.length} product${r.length === 1 ? '' : 's'}</p>
      <ul class="search__list">${r.slice(0, 6).map(p => `<li><a class="hit" href="${productUrl(p)}">
        <span class="hit__img art-frame">${Art.render(p, p.colours[0], 0, { decorative: true })}</span>
        <span class="hit__text"><span class="hit__name">${esc(p.name)}</span><span class="hit__meta">${esc(catName(p.category))} · ${priceHTML(p)}</span></span></a></li>`).join('')}</ul>
      <a class="link-arrow" href="collection.html?q=${encodeURIComponent(q)}">View all results ${ICON.arrow}</a>`;
  }
  function openSearch(opener) {
    const input = $('#search-input');
    renderSearch(input.value);
    openDialog($('#search-panel'), { opener, focus: input });
  }

  /* ---------- Header behaviour ---------- */
  function bindHeader() {
    const megas = $$('.has-mega');
    const hoverable = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const set = (li, open) => { li.classList.toggle('is-open', open); $('.nav__link', li).setAttribute('aria-expanded', String(open)); };
    const closeAll = except => megas.forEach(li => { if (li !== except) set(li, false); });
    megas.forEach(li => {
      const btn = $('.nav__link', li);
      let hovering = false;
      btn.addEventListener('click', () => { const open = hovering ? true : !li.classList.contains('is-open'); closeAll(li); set(li, open); });
      if (hoverable) {
        li.addEventListener('mouseenter', () => { hovering = true; closeAll(li); set(li, true); });
        li.addEventListener('mouseleave', () => { hovering = false; set(li, false); });
      }
      li.addEventListener('focusout', e => { if (e.relatedTarget && !li.contains(e.relatedTarget)) set(li, false); });
      li.addEventListener('keydown', e => { if (e.key === 'Escape' && li.classList.contains('is-open')) { set(li, false); btn.focus(); } });
    });
    document.addEventListener('click', e => { if (!e.target.closest('.has-mega')) closeAll(); });

    const on = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', fn); };
    on('#menu-open', e => openDialog($('#menu-drawer'), { opener: e.currentTarget }));
    on('#search-open', e => openSearch(e.currentTarget));
    on('#cart-open', e => openCart(e.currentTarget));
    on('#menu-search', () => openSearch($('#menu-open')));
    document.addEventListener('click', e => { if (e.target.closest('[data-close]') && active) closeDialog(); });
    $$('#menu-drawer a').forEach(a => a.addEventListener('click', () => closeDialog(true)));

    const input = $('#search-input');
    if (input) {
      input.addEventListener('input', () => renderSearch(input.value));
      $('#search-results').addEventListener('click', e => {
        const s = e.target.closest('[data-suggest]');
        if (s) { input.value = s.dataset.suggest; renderSearch(input.value); input.focus(); }
      });
      $('#search-form').addEventListener('submit', e => { if (!input.value.trim()) e.preventDefault(); });
    }
  }

  /* ---------- Declarative helpers used by the static pages ---------- */
  function fillArt(scope) {
    $$('[data-art]', scope).forEach(el => {
      const parts = el.getAttribute('data-art').split('|'), p = LH.getProduct(parts[0]);
      if (p) el.innerHTML = Art.render(p, parts[1], Number(parts[2] || 0), { decorative: true });
    });
  }
  function fillProducts(scope) {
    $$('[data-products]', scope).forEach(el => {
      const v = el.getAttribute('data-products');
      const list = v === 'bestsellers'
        ? LH.products.slice().sort((a, b) => a.best - b.best).slice(0, 8)
        : v.split(',').map(s => LH.getProduct(s.trim())).filter(Boolean);
      el.innerHTML = list.map(p => `<div class="${el.getAttribute('data-item-class') || 'grid__item'}">${card(p)}</div>`).join('');
    });
  }
  function bindCarousels() {
    $$('[data-carousel]').forEach(c => {
      const track = $('.carousel__track', c), prev = $('[data-prev]', c), next = $('[data-next]', c);
      if (!track) return;
      const go = dir => track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: reducedMotion() ? 'auto' : 'smooth' });
      const sync = () => {
        if (prev) prev.disabled = track.scrollLeft < 4;
        if (next) next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
      };
      if (prev) prev.addEventListener('click', () => go(-1));
      if (next) next.addEventListener('click', () => go(1));
      track.addEventListener('scroll', sync, { passive: true });
      window.addEventListener('resize', sync);
      sync();
    });
  }
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function bindNewsletter() {
    $$('form[data-newsletter]').forEach(form => {
      const input = $('input[type="email"]', form), err = $('.field__error', form), done = $('[data-success]', form.parentNode);
      form.addEventListener('submit', e => {
        e.preventDefault();
        const v = input.value.trim();
        const msg = !v ? 'Enter your email address.' : (!EMAIL.test(v) ? 'That email does not look right — check for typos.' : '');
        err.textContent = msg;
        if (msg) { input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
        input.removeAttribute('aria-invalid');
        form.hidden = true;
        if (done) { done.hidden = false; done.focus(); }
      });
      input.addEventListener('input', () => { if (err.textContent) { err.textContent = ''; input.removeAttribute('aria-invalid'); } });
    });
  }

  /* ---------- Boot ---------- */
  buildChrome();
  bindHeader();
  bindCart();
  updateCount();
  renderCart();
  fillArt(document);
  fillProducts(document);
  bindCarousels();
  bindNewsletter();
  window.addEventListener('storage', e => { if (e.key === KEY) { cart = load(); updateCount(); renderCart(); document.dispatchEvent(new CustomEvent('lh:cart')); } });

  window.LHApp = {
    $, $$, esc, money, ICON, EMAIL, Cart, card, priceHTML, productUrl, catName, summaryRows,
    openDialog, closeDialog, openCart, toast, fillArt, reducedMotion
  };
})();
