/* Loomhaus demo store — product page (reads ?id= and optional ?colour= / ?size=). */
(function () {
  'use strict';
  const LH = window.LH, Art = window.LHArt, App = window.LHApp;
  const $ = App.$, $$ = App.$$, esc = App.esc, money = App.money;
  const root = $('#product-root'); if (!root) return;

  const params = new URLSearchParams(location.search);
  const p = LH.getProduct(params.get('id'));

  if (!p) {
    document.title = 'Product not found — Loomhaus';
    const ld = $('#product-jsonld'); if (ld) ld.remove();
    root.innerHTML = `<div class="wrap coll__empty"><p class="eyebrow">404</p><h1>We could not find that product</h1>
      <p>It may have sold out for good, or the link is missing its product id.</p>
      <a class="btn" href="collection.html">Browse all textiles</a></div>`;
    return;
  }

  const state = { colour: p.colours.indexOf(params.get('colour')) > -1 ? params.get('colour') : p.colours[0], size: null, view: 0 };
  const wanted = LH.getSize(p, params.get('size') || '');
  state.size = (wanted || LH.firstAvailableSize(p, state.colour) || p.sizes[0]).label;

  const cat = LH.CATEGORIES.find(c => c.id === p.category);
  const stars = r => `<span class="stars" role="img" aria-label="${r} out of 5 stars">${'★'.repeat(Math.round(r))}${'☆'.repeat(5 - Math.round(r))}</span>`;
  const reviews = LH.reviewsFor(p);
  const multiSize = p.sizes.length > 1;

  root.innerHTML = `
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><ol>
      <li><a href="index.html">Home</a></li>
      <li><a href="collection.html?category=${cat.id}">${esc(cat.name)}</a></li>
      <li aria-current="page">${esc(p.name)}</li>
    </ol></nav>

    <div class="pdp">
      <div class="gallery">
        <div class="gallery__main art-frame" id="g-main"></div>
        <div class="gallery__thumbs" id="g-thumbs" role="group" aria-label="Product views">
          ${Art.VIEW_NAMES.map((n, i) => `<button type="button" class="thumb art-frame" data-view="${i}" aria-label="${n}"></button>`).join('')}
        </div>
      </div>

      <div class="pdp__info">
        <p class="eyebrow">${esc(cat.name)}${p.isNew ? ' · New this season' : ''}</p>
        <h1>${esc(p.name)}</h1>
        <a class="pdp__rating" href="#reviews">${stars(p.rating)}<span>${p.rating} · ${p.reviewCount} reviews</span></a>
        <p class="pdp__price" id="p-price" aria-live="polite"></p>
        <p class="pdp__blurb">${esc(p.description)}</p>

        <form id="buy-form" novalidate>
          <fieldset class="opt">
            <legend>Colour <span id="p-colour-name"></span></legend>
            <div class="swatches">
              ${p.colours.map(k => `<label class="swatch"><input type="radio" name="colour" value="${k}"${k === state.colour ? ' checked' : ''}><span style="--c:${LH.COLOURS[k].hex}"></span><span class="sr-only">${LH.COLOURS[k].name}</span></label>`).join('')}
            </div>
          </fieldset>
          <fieldset class="opt">
            <legend>${multiSize ? 'Size' : 'Size <span>one size</span>'}</legend>
            <div class="sizes">
              ${p.sizes.map((s, i) => `<label class="size" data-size="${i}"><input type="radio" name="size" value="${i}"${s.label === state.size ? ' checked' : ''}><span>${esc(s.label)}</span><span class="sr-only size__out"></span></label>`).join('')}
            </div>
          </fieldset>

          <p class="stock" id="p-stock" role="status" aria-live="polite"></p>
          <div class="buy">
            <div class="qty" role="group" aria-label="Quantity">
              <button type="button" id="q-dec" aria-label="Decrease quantity">−</button>
              <label class="sr-only" for="q-input">Quantity</label>
              <input type="number" id="q-input" value="1" min="1" inputmode="numeric">
              <button type="button" id="q-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="submit" class="btn" id="p-add">Add to bag</button>
          </div>
        </form>

        <ul class="trust">
          <li>Free shipping over ${money(LH.FREE_SHIPPING)}, dispatched in 1–2 working days</li>
          <li>100-night returns, even after washing</li>
          <li>Batch No. 27 — at most 400 pieces made</li>
        </ul>

        <div class="acc">
          <details open><summary>Details</summary><div class="acc__body"><ul>${p.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div></details>
          <details><summary>Care</summary><div class="acc__body"><ul>${p.care.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div></details>
          <details><summary>Shipping &amp; returns</summary><div class="acc__body">
            <p>Standard delivery is ${money(LH.SHIP_STANDARD)} and free on orders over ${money(LH.FREE_SHIPPING)}; express delivery is ${money(LH.SHIP_EXPRESS)}. Orders leave our studio within two working days in plastic-free packaging.</p>
            <p>Sleep on it for 100 nights. If it is not right, send it back — washed or not — for a full refund.</p>
          </div></details>
        </div>
      </div>
    </div>
  </div>

  <section class="section section--rule" id="reviews" aria-labelledby="rev-h">
    <div class="wrap">
      <div class="pdp-reviews__head">
        <div><p class="eyebrow">Reviews</p><h2 id="rev-h" style="font-size:clamp(2rem,4vw,3rem);margin-top:8px">What customers say</h2></div>
        <p class="pdp-reviews__score"><b>${p.rating}</b>${stars(p.rating)}<span class="rating-sum">Based on ${p.reviewCount} reviews</span></p>
      </div>
      ${reviews.map(r => `<article class="rev">
        <div><div>${stars(r.rating)}</div><p class="review__by"><b>${esc(r.name)}</b> · ${esc(r.place)}<br>Verified buyer</p></div>
        <div><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p></div>
      </article>`).join('')}
    </div>
  </section>

  <section class="section section--tint" aria-labelledby="pairs-h">
    <div class="wrap">
      <div class="section__head"><div><p class="eyebrow">Complete the set</p><h2 id="pairs-h">Pairs well with</h2></div></div>
      <div class="grid">${p.pairs.map(id => LH.getProduct(id)).filter(Boolean).map(x => `<div class="grid__item">${App.card(x)}</div>`).join('')}</div>
    </div>
  </section>

  <div class="sticky-atc" id="sticky-atc">
    <div class="sticky-atc__text"><p class="sticky-atc__name">${esc(p.name)}</p><p class="sticky-atc__meta" id="sticky-meta"></p></div>
    <button type="button" class="btn" id="sticky-add">Add to bag</button>
  </div>`;

  const qInput = $('#q-input'), addBtn = $('#p-add'), stickyAdd = $('#sticky-add');
  const size = () => LH.getSize(p, state.size);
  const stock = () => LH.stockFor(p, state.colour, state.size);
  const inBag = () => { const l = App.Cart.get().items.find(it => it.id === p.id && it.colour === state.colour && it.size === state.size); return l ? l.qty : 0; };

  function renderGallery() {
    const cname = LH.COLOURS[state.colour].name;
    $('#g-main').innerHTML = Art.render(p, state.colour, state.view, { label: `${p.name} in ${cname} — ${Art.VIEW_NAMES[state.view].toLowerCase()}` });
    $$('#g-thumbs .thumb').forEach((b, i) => {
      b.innerHTML = Art.render(p, state.colour, i, { decorative: true });
      b.setAttribute('aria-current', String(i === state.view));
    });
  }

  function update() {
    const s = size(), st = stock(), left = Math.max(0, st - inBag()), cname = LH.COLOURS[state.colour].name;
    $('#p-colour-name').textContent = cname;
    $('#p-price').innerHTML = `<span class="${s.compareAt ? 'price--sale' : ''}">${money(s.price)}</span>` +
      (s.compareAt ? `<s class="price-was"><span class="sr-only">Was </span>${money(s.compareAt)}</s><span class="save">Save ${Math.round((1 - s.price / s.compareAt) * 100)}%</span>` : '');
    $$('.size').forEach(l => {
      const out = LH.stockFor(p, state.colour, p.sizes[Number(l.dataset.size)].label) === 0;
      l.classList.toggle('is-out', out);
      $('.size__out', l).textContent = out ? ' (sold out)' : '';
    });
    const stockEl = $('#p-stock');
    stockEl.className = 'stock' + (st === 0 ? ' stock--out' : st <= 4 ? ' stock--low' : '');
    stockEl.textContent = st === 0 ? `Sold out in ${cname} · ${state.size}`
      : left === 0 ? `All ${st} available are already in your bag`
      : st <= 4 ? `Only ${st} left in this batch`
      : 'In stock — ships in 1–2 working days';
    const can = left > 0;
    qInput.max = Math.max(1, left);
    if (Number(qInput.value) > left) qInput.value = Math.max(1, left);
    qInput.disabled = !can; $('#q-dec').disabled = !can || Number(qInput.value) <= 1; $('#q-inc').disabled = !can || Number(qInput.value) >= left;
    const label = st === 0 ? 'Sold out' : (can ? `Add to bag — ${money(s.price * Number(qInput.value))}` : 'Maximum in bag');
    addBtn.textContent = label; addBtn.disabled = !can;
    stickyAdd.textContent = st === 0 ? 'Sold out' : (can ? 'Add to bag' : 'In bag'); stickyAdd.disabled = !can;
    $('#sticky-meta').textContent = `${cname} · ${state.size} · ${money(s.price)}`;

    const u = new URLSearchParams({ id: p.id, colour: state.colour });
    if (multiSize) u.set('size', state.size);
    try { history.replaceState(null, '', location.pathname + '?' + u.toString() + location.hash); } catch (e) { /* ignore */ }
  }

  function clampQty() {
    const left = Math.max(1, stock() - inBag());
    let v = parseInt(qInput.value, 10); if (!isFinite(v) || v < 1) v = 1;
    qInput.value = Math.min(v, left);
  }

  function add(opener) {
    clampQty();
    const n = App.Cart.add(p.id, state.colour, state.size, Number(qInput.value));
    if (n) { qInput.value = 1; App.openCart(opener); } else App.toast('That is all we have in stock');
    update();
  }

  $('#buy-form').addEventListener('change', e => {
    if (e.target.name === 'colour') { state.colour = e.target.value; renderGallery(); }
    else if (e.target.name === 'size') { state.size = p.sizes[Number(e.target.value)].label; }
    else if (e.target === qInput) clampQty();
    update();
  });
  $('#buy-form').addEventListener('submit', e => { e.preventDefault(); add(addBtn); });
  $('#q-dec').addEventListener('click', () => { qInput.value = Number(qInput.value) - 1; clampQty(); update(); });
  $('#q-inc').addEventListener('click', () => { qInput.value = Number(qInput.value) + 1; clampQty(); update(); });
  stickyAdd.addEventListener('click', () => add(stickyAdd));
  $('#g-thumbs').addEventListener('click', e => {
    const b = e.target.closest('[data-view]'); if (!b) return;
    state.view = Number(b.dataset.view); renderGallery();
  });
  document.addEventListener('lh:cart', update);

  /* Sticky add-to-bag bar (small screens) once the main button scrolls away */
  const sticky = $('#sticky-atc');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      const e = entries[0], on = !e.isIntersecting && e.boundingClientRect.top < 0;
      sticky.classList.toggle('is-on', on);
      document.body.classList.toggle('has-sticky', on);
    }, { threshold: 0 }).observe(addBtn);
  }

  /* Head: title, description, Product JSON-LD */
  const from = LH.fromPrice(p), high = Math.max.apply(null, p.sizes.map(s => s.price));
  const anyStock = p.colours.some(c => p.sizes.some(s => LH.stockFor(p, c, s.label) > 0));
  document.title = `${p.name} — Loomhaus`;
  const md = $('meta[name="description"]'); if (md) md.setAttribute('content', `${p.name}: ${p.blurb} From ${money(from.price)}. Loomhaus demo storefront by Shadinota Tech.`);
  const ld = $('#product-jsonld');
  if (ld) ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Product',
    name: p.name, description: p.description, sku: p.id, category: cat.name,
    brand: { '@type': 'Brand', name: 'Loomhaus' },
    color: p.colours.map(c => LH.COLOURS[c].name).join(', '),
    material: p.details[0],
    aggregateRating: { '@type': 'AggregateRating', ratingValue: p.rating, reviewCount: p.reviewCount },
    review: reviews.slice(0, 2).map(r => ({ '@type': 'Review', author: { '@type': 'Person', name: r.name }, name: r.title, reviewBody: r.body, reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 } })),
    offers: {
      '@type': 'AggregateOffer', priceCurrency: 'USD',
      lowPrice: (from.price / 100).toFixed(2), highPrice: (high / 100).toFixed(2),
      offerCount: p.colours.length * p.sizes.length,
      availability: anyStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
    }
  });

  renderGallery();
  update();
})();
