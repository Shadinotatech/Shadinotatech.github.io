/* Loomhaus demo store — checkout step. Validates contact + shipping, then shows a
   confirmation screen. Demo only: no payment is taken and no network request is made. */
(function () {
  'use strict';
  const LH = window.LH, Art = window.LHArt, App = window.LHApp;
  const $ = App.$, $$ = App.$$, esc = App.esc, money = App.money, Cart = App.Cart;
  const form = $('#co-form'); if (!form) return;
  let done = false;

  const method = () => (form.elements.method.value === 'express' ? 'express' : 'standard');

  function lineHTML(it) {
    const p = LH.getProduct(it.id), s = LH.getSize(p, it.size);
    return `<li class="line">
      <span class="line__img art-frame">${Art.render(p, it.colour, 0, { decorative: true })}</span>
      <div class="line__info"><p class="line__name">${esc(p.name)}</p><p class="line__variant">${esc(LH.COLOURS[it.colour].name)} · ${esc(it.size)} · Qty ${it.qty}</p></div>
      <p class="line__price">${money(s.price * it.qty, true)}</p>
    </li>`;
  }

  function render() {
    if (done) return;
    const cart = Cart.get(), t = Cart.totals(method()), std = Cart.totals('standard');
    const empty = t.count === 0;
    $('#co').hidden = empty; $('#co-empty').hidden = !empty;
    if (empty) return;
    $('#co-lines').innerHTML = cart.items.map(lineHTML).join('');
    $('#co-sum').innerHTML = App.summaryRows(t, { method: method(), totalLabel: 'Total' });
    $('#co-code-note').textContent = t.code ? `Code ${t.code} applied — ${t.percent}% off.` : 'Have a code? Add it in your bag (try LINEN10).';
    $('#ship-standard-price').textContent = std.shipping ? money(std.shipping, true) : 'Free';
    $('#ship-express-price').textContent = money(LH.SHIP_EXPRESS, true);
    $('#co-submit').textContent = `Place demo order — ${money(t.total, true)}`;
  }

  /* ---------- Validation ---------- */
  const RULES = {
    email: v => !v ? 'Enter your email address.' : (!App.EMAIL.test(v) ? 'Enter a valid email, like name@example.com.' : ''),
    phone: v => v && v.replace(/\D/g, '').length < 7 ? 'Enter a valid phone number, or leave this blank.' : '',
    first: v => !v ? 'Enter your first name.' : '',
    last: v => !v ? 'Enter your last name.' : '',
    address: v => !v ? 'Enter your street address.' : (v.length < 5 ? 'That address looks too short.' : ''),
    city: v => !v ? 'Enter your city.' : '',
    zip: v => !v ? 'Enter your ZIP or postal code.' : (!/^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(v) ? 'Enter a valid ZIP or postal code.' : ''),
    country: v => !v ? 'Select your country.' : ''
  };
  function check(name) {
    const el = form.elements[name], msg = RULES[name](el.value.trim()), err = $('#' + el.id + '-err');
    if (err) err.textContent = msg;
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return msg;
  }
  Object.keys(RULES).forEach(name => {
    const el = form.elements[name];
    el.addEventListener('blur', () => { if (el.value.trim() || el.hasAttribute('aria-invalid')) check(name); });
    el.addEventListener('input', () => { if (el.hasAttribute('aria-invalid')) check(name); });
    el.addEventListener('change', () => { if (el.hasAttribute('aria-invalid')) check(name); });
  });
  $$('input[name="method"]', form).forEach(r => r.addEventListener('change', render));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const errors = Object.keys(RULES).map(name => ({ name, msg: check(name) })).filter(x => x.msg);
    const box = $('#err-summary');
    if (errors.length) {
      box.hidden = false;
      box.innerHTML = `<strong>Please fix ${errors.length === 1 ? 'this field' : `these ${errors.length} fields`} to continue:</strong>
        <ul>${errors.map(x => `<li><a href="#${form.elements[x.name].id}">${esc(x.msg)}</a></li>`).join('')}</ul>`;
      form.elements[errors[0].name].focus();
      return;
    }
    box.hidden = true;
    confirm();
  });
  $('#err-summary').addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    const el = $(a.getAttribute('href')); if (el) el.focus();
  });

  /* ---------- Confirmation ---------- */
  function confirm() {
    const cart = Cart.get(), m = method(), t = Cart.totals(m);
    if (!t.count) { render(); return; }
    const v = name => esc(form.elements[name].value.trim());
    const orderNo = 'LH-' + String(Math.floor(10000 + Math.random() * 90000));
    const lines = cart.items.map(lineHTML).join('');
    const box = $('#confirm');
    box.innerHTML = `
      <div class="confirm__mark" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
      <p class="eyebrow">Demo order ${orderNo}</p>
      <h1 id="confirm-h" tabindex="-1">Thank you, ${v('first')}.</h1>
      <p class="lede">This is where your customer would see their order confirmed. Because this is a demo, <strong>no payment was taken</strong>, no order was placed and nothing was sent anywhere.</p>
      <div class="confirm__grid">
        <div><h2>Confirmation sent to</h2><p>${v('email')}</p></div>
        <div><h2>Delivery</h2><p>${m === 'express' ? 'Express, 1–2 working days' : 'Standard, 3–5 working days'}</p></div>
        <div><h2>Shipping to</h2><p>${v('first')} ${v('last')}<br>${v('address')}${v('address2') ? ', ' + v('address2') : ''}<br>${v('city')}, ${v('zip')}<br>${v('country')}</p></div>
        <div><h2>Payment</h2><p>None — demo store</p></div>
      </div>
      <ul>${lines}</ul>
      <dl class="sum">${App.summaryRows(t, { method: m, totalLabel: 'Total (not charged)' })}</dl>
      <div class="confirm__actions">
        <a class="btn" href="collection.html">Continue shopping</a>
        <a class="btn btn--ghost" href="index.html">Back to home</a>
      </div>`;
    done = true;
    $('#co').hidden = true;
    box.hidden = false;
    Cart.clear();
    document.title = `Order ${orderNo} confirmed (demo) — Loomhaus`;
    window.scrollTo(0, 0);
    $('#confirm-h').focus({ preventScroll: true });
  }

  document.addEventListener('lh:cart', render);
  render();
})();
