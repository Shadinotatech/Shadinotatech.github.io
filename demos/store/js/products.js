/* Loomhaus demo store — product data + pure pricing helpers.
   Works in the browser (window.LH) and in Node (module.exports) for tests. */
(function (root) {
  'use strict';

  var COLOURS = {
    oat:   { name: 'Oat',   hex: '#d8c7a9' },
    chalk: { name: 'Chalk', hex: '#efe9dd' },
    clay:  { name: 'Clay',  hex: '#b5674a' },
    ink:   { name: 'Ink',   hex: '#343a46' },
    sage:  { name: 'Sage',  hex: '#9ca48a' },
    fog:   { name: 'Fog',   hex: '#b4b8b6' }
  };

  var CATEGORIES = [
    { id: 'bedding', name: 'Bedding' },
    { id: 'throws',  name: 'Throws' },
    { id: 'towels',  name: 'Towels' },
    { id: 'table',   name: 'Kitchen & table' }
  ];

  var ROOMS = [
    { id: 'bedroom',  name: 'Bedroom' },
    { id: 'living',   name: 'Living room' },
    { id: 'bathroom', name: 'Bathroom' },
    { id: 'kitchen',  name: 'Kitchen' }
  ];

  /* Prices are integer cents. stock: 'colour|size' overrides stockDefault. */
  var products = [
    {
      id: 'marlow-duvet-cover', name: 'Marlow Linen Duvet Cover',
      category: 'bedding', room: 'bedroom', best: 1,
      art: { main: 'stack', layers: 3, thick: 46, band: true }, texture: 'linen',
      blurb: 'Stonewashed European flax, 170 gsm, with hidden coconut-shell buttons.',
      description: 'Our signature duvet cover, woven from long-staple European flax and stonewashed in small batches for a soft, lived-in hand from the first night. Breathable in summer, insulating in winter, and better with every wash.',
      details: ['100% European flax linen, 170 gsm', 'Hidden coconut-shell button closure', 'Internal corner ties keep the duvet in place', 'OEKO-TEX Standard 100 certified', 'Woven and sewn in Guimarães, Portugal'],
      care: ['Machine wash at 40°C with like colours', 'Tumble dry low or line dry', 'No ironing needed — smooth by hand while damp', 'Avoid bleach and fabric softener'],
      colours: ['oat', 'chalk', 'clay', 'ink'],
      sizes: [
        { label: 'Double', price: 16800, compareAt: null },
        { label: 'King', price: 18800, compareAt: null },
        { label: 'Super King', price: 20800, compareAt: null }
      ],
      stockDefault: 14, stock: { 'clay|Super King': 0, 'ink|Double': 3, 'chalk|King': 2 },
      rating: 4.9, reviewCount: 214, pairs: ['marlow-pillowcase-pair', 'marlow-fitted-sheet', 'fenn-wool-linen-throw']
    },
    {
      id: 'marlow-fitted-sheet', name: 'Marlow Linen Fitted Sheet',
      category: 'bedding', room: 'bedroom', best: 5,
      art: { main: 'stack', layers: 2, thick: 40, band: true }, texture: 'linen',
      blurb: 'Deep 38 cm pockets and full elastic, in the same stonewashed flax.',
      description: 'A fitted sheet that actually stays put. Deep pockets and a fully elasticated hem hold mattresses up to 38 cm, in the same stonewashed linen as the rest of the Marlow collection.',
      details: ['100% European flax linen, 170 gsm', 'Fits mattresses up to 38 cm deep', 'Fully elasticated hem', 'OEKO-TEX Standard 100 certified'],
      care: ['Machine wash at 40°C with like colours', 'Tumble dry low or line dry', 'Avoid bleach and fabric softener'],
      colours: ['oat', 'chalk', 'sage', 'ink'],
      sizes: [
        { label: 'Double', price: 8800, compareAt: null },
        { label: 'King', price: 9800, compareAt: null },
        { label: 'Super King', price: 10800, compareAt: null }
      ],
      stockDefault: 18, stock: { 'sage|Double': 4, 'ink|Super King': 0 },
      rating: 4.8, reviewCount: 131, pairs: ['marlow-duvet-cover', 'marlow-pillowcase-pair', 'sedge-quilted-bedspread']
    },
    {
      id: 'marlow-pillowcase-pair', name: 'Marlow Linen Pillowcase Pair',
      category: 'bedding', room: 'bedroom', best: 3,
      art: { main: 'pillows', layers: 2, thick: 30 }, texture: 'linen',
      blurb: 'A pair of envelope-closure pillowcases with a 4 cm Oxford edge.',
      description: 'Two pillowcases with a generous envelope closure and a slim Oxford edge. Mix colours with the Marlow duvet cover for a layered, undone look.',
      details: ['Sold as a pair', '100% European flax linen, 170 gsm', 'Envelope closure, 4 cm Oxford edge', 'OEKO-TEX Standard 100 certified'],
      care: ['Machine wash at 40°C with like colours', 'Tumble dry low or line dry', 'Avoid bleach and fabric softener'],
      colours: ['oat', 'chalk', 'clay', 'sage', 'ink'],
      sizes: [
        { label: 'Standard', price: 4200, compareAt: null },
        { label: 'King', price: 4800, compareAt: null }
      ],
      stockDefault: 24, stock: { 'clay|King': 3 },
      rating: 4.9, reviewCount: 188, pairs: ['marlow-duvet-cover', 'marlow-fitted-sheet', 'harrow-waffle-throw']
    },
    {
      id: 'sedge-quilted-bedspread', name: 'Sedge Quilted Bedspread',
      category: 'bedding', room: 'bedroom', best: 8,
      art: { main: 'stack', layers: 2, thick: 58 }, texture: 'waffle',
      blurb: 'Linen-cotton quilt with a recycled fill — light enough for all seasons.',
      description: 'A hand-guided box quilt in a linen-cotton blend with a light recycled fill. Use it alone on warm nights or layered over a duvet when it turns cold.',
      details: ['55% linen, 45% cotton shell', 'Recycled polyester fill, 120 gsm', 'Hand-guided box quilting', 'Reversible'],
      care: ['Machine wash at 30°C on a gentle cycle', 'Line dry or tumble dry low', 'Do not iron the quilting'],
      colours: ['chalk', 'sage', 'fog'],
      sizes: [
        { label: 'Double / King', price: 22000, compareAt: 26000 },
        { label: 'Super King', price: 24800, compareAt: 29000 }
      ],
      stockDefault: 7, stock: { 'fog|Super King': 2, 'sage|Double / King': 0 },
      rating: 4.7, reviewCount: 64, pairs: ['marlow-fitted-sheet', 'marlow-pillowcase-pair', 'tide-stripe-throw']
    },
    {
      id: 'fenn-wool-linen-throw', name: 'Fenn Wool-Linen Throw',
      category: 'throws', room: 'living', best: 2,
      art: { main: 'drape', layers: 2, thick: 52, fringe: true }, texture: 'herringbone',
      blurb: 'A herringbone weave of lambswool and linen with a hand-knotted fringe.',
      description: 'Lambswool for warmth, linen for drape. The Fenn is woven in a fine herringbone on shuttle looms and finished by hand with a knotted fringe.',
      details: ['60% lambswool, 40% linen', '130 × 180 cm plus fringe', 'Herringbone weave', 'Hand-knotted fringe'],
      care: ['Dry clean, or hand wash cold with wool detergent', 'Dry flat away from direct heat', 'Brush gently to refresh the nap'],
      colours: ['oat', 'clay', 'fog', 'ink'],
      sizes: [{ label: '130 × 180 cm', price: 12800, compareAt: null }],
      stockDefault: 9, stock: { 'clay|130 × 180 cm': 4 },
      rating: 4.9, reviewCount: 97, pairs: ['harrow-waffle-throw', 'marlow-duvet-cover', 'tide-stripe-throw']
    },
    {
      id: 'harrow-waffle-throw', name: 'Harrow Waffle Throw',
      category: 'throws', room: 'living', best: 6,
      art: { main: 'drape', layers: 2, thick: 54 }, texture: 'waffle',
      blurb: 'Deep-pocket waffle linen that drapes over sofas and bed ends.',
      description: 'A generous waffle-weave throw in pure linen. The deep honeycomb traps air, so it is lighter than it looks and warmer than you would expect.',
      details: ['100% European flax linen', 'Deep honeycomb waffle weave', 'Pre-washed to prevent shrinkage', 'Turned and stitched hem'],
      care: ['Machine wash at 40°C', 'Tumble dry low — the waffle tightens as it dries', 'Do not iron'],
      colours: ['chalk', 'sage', 'oat'],
      sizes: [
        { label: 'Standard', price: 9600, compareAt: null },
        { label: 'Oversized', price: 12400, compareAt: null }
      ],
      stockDefault: 11, stock: { 'sage|Oversized': 3 },
      rating: 4.6, reviewCount: 52, pairs: ['fenn-wool-linen-throw', 'brae-waffle-towel', 'marlow-pillowcase-pair']
    },
    {
      id: 'tide-stripe-throw', name: 'Tide Stripe Throw',
      category: 'throws', room: 'living', best: 9,
      art: { main: 'drape', layers: 2, thick: 48, fringe: true, stripe: true }, texture: 'stripe',
      blurb: 'A lightweight linen-cotton throw with a woven selvedge stripe.',
      description: 'Light, quick-drying and easy to pack, the Tide works as a sofa throw, a summer blanket or a beach towel. End-of-batch pricing while it lasts.',
      details: ['70% linen, 30% cotton', '140 × 200 cm plus fringe', 'Yarn-dyed woven stripe', 'Twisted fringe'],
      care: ['Machine wash at 30°C', 'Line dry', 'Warm iron if needed'],
      colours: ['chalk', 'ink', 'clay'],
      sizes: [{ label: '140 × 200 cm', price: 11200, compareAt: 14000 }],
      stockDefault: 5, stock: { 'ink|140 × 200 cm': 2 },
      rating: 4.7, reviewCount: 41, pairs: ['fenn-wool-linen-throw', 'kiln-tea-towels', 'hearth-linen-napkins']
    },
    {
      id: 'brae-waffle-towel', name: 'Brae Waffle Towel',
      category: 'towels', room: 'bathroom', best: 4,
      art: { main: 'stack', layers: 3, thick: 40 }, texture: 'waffle',
      blurb: 'Fast-drying linen-cotton waffle that softens and plumps with washing.',
      description: 'A lighter alternative to terry. The Brae dries you quickly, dries itself even faster, and takes up half the space in the cupboard.',
      details: ['50% linen, 50% organic cotton', 'Honeycomb waffle weave, 300 gsm', 'Hanging loop on every towel', 'Hand 50 × 90 · Bath 70 × 140 · Sheet 100 × 160 cm'],
      care: ['Machine wash at 40°C before first use', 'Tumble dry low', 'Skip fabric softener — it reduces absorbency'],
      colours: ['chalk', 'oat', 'sage', 'fog', 'clay'],
      sizes: [
        { label: 'Hand', price: 2400, compareAt: null },
        { label: 'Bath', price: 4800, compareAt: null },
        { label: 'Sheet', price: 6800, compareAt: null }
      ],
      stockDefault: 30, stock: { 'clay|Sheet': 0, 'fog|Bath': 4 },
      rating: 4.8, reviewCount: 276, pairs: ['cove-stonewashed-towel-set', 'loom-linen-hand-towels', 'harrow-waffle-throw']
    },
    {
      id: 'cove-stonewashed-towel-set', name: 'Cove Stonewashed Towel Set',
      category: 'towels', room: 'bathroom', best: 7,
      art: { main: 'stack', layers: 4, thick: 34, band: true }, texture: 'linen',
      blurb: 'A full bathroom set in heavyweight stonewashed linen, tied with twine.',
      description: 'Everything for one bathroom, bundled and saved: bath towels, hand towels and — in the larger set — two bath sheets. Heavyweight linen with a soft, dry hand.',
      details: ['100% European flax linen, 320 gsm', 'Set of 4: 2 bath, 2 hand', 'Set of 6: 2 sheet, 2 bath, 2 hand', 'Twill-tape hanging loops'],
      care: ['Machine wash at 40°C', 'Tumble dry low or line dry', 'Skip fabric softener'],
      colours: ['chalk', 'fog', 'ink'],
      sizes: [
        { label: 'Set of 4', price: 11800, compareAt: 13600 },
        { label: 'Set of 6', price: 16800, compareAt: 19600 }
      ],
      stockDefault: 8, stock: { 'ink|Set of 6': 1 },
      rating: 4.8, reviewCount: 88, pairs: ['brae-waffle-towel', 'loom-linen-hand-towels', 'marlow-duvet-cover']
    },
    {
      id: 'loom-linen-hand-towels', name: 'Loom Linen Hand Towel Pair',
      category: 'towels', room: 'bathroom', best: 11,
      art: { main: 'drape', layers: 2, thick: 30, stripe: true }, texture: 'stripe',
      blurb: 'Two slim hand towels with a woven stripe and a twill hanging loop.',
      description: 'A pair of flat-woven hand towels for the basin or the guest bathroom. Naturally antibacterial linen that dries between uses.',
      details: ['Sold as a pair', '100% European flax linen, 240 gsm', '45 × 70 cm', 'Twill-tape hanging loop'],
      care: ['Machine wash at 40°C', 'Line dry or tumble dry low', 'Warm iron if needed'],
      colours: ['oat', 'clay', 'sage'],
      sizes: [{ label: 'Pair', price: 3600, compareAt: null }],
      stockDefault: 20, stock: {},
      rating: 4.6, reviewCount: 35, pairs: ['brae-waffle-towel', 'cove-stonewashed-towel-set', 'kiln-tea-towels']
    },
    {
      id: 'kiln-tea-towels', name: 'Kiln Linen Tea Towels',
      category: 'table', room: 'kitchen', best: 10,
      art: { main: 'drape', layers: 3, thick: 26, stripe: true }, texture: 'stripe',
      blurb: 'Lint-free glass cloths with a classic stripe — they only get better.',
      description: 'Hard-working, lint-free tea towels in pure linen. Polishes glassware, covers proving dough and looks good over the oven door.',
      details: ['100% European flax linen, 220 gsm', '50 × 70 cm', 'Yarn-dyed stripe', 'Corner hanging loop'],
      care: ['Machine wash at 60°C', 'Line dry or tumble dry low', 'Iron damp for a crisp finish'],
      colours: ['oat', 'clay', 'ink', 'chalk'],
      sizes: [
        { label: 'Set of 2', price: 2800, compareAt: null },
        { label: 'Set of 4', price: 5200, compareAt: null }
      ],
      stockDefault: 26, stock: { 'ink|Set of 4': 4 },
      rating: 4.7, reviewCount: 119, pairs: ['hearth-linen-napkins', 'loom-linen-hand-towels', 'tide-stripe-throw']
    },
    {
      id: 'hearth-linen-napkins', name: 'Hearth Linen Napkins',
      category: 'table', room: 'kitchen', best: 12, isNew: true,
      art: { main: 'stack', layers: 4, thick: 24, band: true }, texture: 'linen',
      blurb: 'Generous 45 cm napkins with mitred corners, new for this season.',
      description: 'Dinner napkins in midweight stonewashed linen, finished with mitred corners. Soft enough for every day, smart enough for a long table.',
      details: ['100% European flax linen, 190 gsm', '45 × 45 cm', 'Mitred corners, 2 cm hem', 'Pre-washed'],
      care: ['Machine wash at 40°C', 'Tumble dry low', 'Iron damp, or leave rumpled'],
      colours: ['chalk', 'oat', 'clay', 'sage'],
      sizes: [
        { label: 'Set of 4', price: 4400, compareAt: null },
        { label: 'Set of 8', price: 8200, compareAt: null }
      ],
      stockDefault: 16, stock: { 'sage|Set of 8': 3 },
      rating: 4.8, reviewCount: 23, pairs: ['kiln-tea-towels', 'tide-stripe-throw', 'loom-linen-hand-towels']
    }
  ];

  var REVIEW_POOL = [
    { name: 'Hannah R.', place: 'Portland, OR', rating: 5, title: 'Softer than I expected', body: 'I was braced for scratchy linen. It arrived soft and has only improved after four washes. The colour is exactly as shown.' },
    { name: 'Daniel M.', place: 'Austin, TX', rating: 5, title: 'Worth the price', body: 'You can feel the weight of the fabric straight away. Stitching is neat, nothing has pilled, and it dries quickly.' },
    { name: 'Priya S.', place: 'Toronto, ON', rating: 4, title: 'Beautiful, runs generous', body: 'Lovely texture and a very calm colour. It is cut a little generously, which I ended up liking. One star off for the wait.' },
    { name: 'Marcus L.', place: 'Brooklyn, NY', rating: 5, title: 'Bought a second one', body: 'Ordered one to try, came back a week later for another colour. Packaging was plastic-free, which I appreciated.' },
    { name: 'Elise B.', place: 'Seattle, WA', rating: 5, title: 'Looks even better rumpled', body: 'I have stopped ironing entirely. It looks relaxed rather than messy, and it washes without any fuss.' },
    { name: 'Tomás G.', place: 'San Diego, CA', rating: 4, title: 'Great quality', body: 'Substantial without being heavy. The first wash shed a little lint, as the care card said it would, then nothing.' },
    { name: 'Ingrid K.', place: 'Minneapolis, MN', rating: 5, title: 'A proper small-batch product', body: 'There is a batch number on the label and a handwritten note in the box. Small things, but they add up.' },
    { name: 'Naomi F.', place: 'Chicago, IL', rating: 5, title: 'Exactly the colour I wanted', body: 'Muted and warm in daylight, not flat. Matches the other Loomhaus pieces I own, even from different batches.' }
  ];

  var FREE_SHIPPING = 15000;
  var SHIP_STANDARD = 800;
  var SHIP_EXPRESS = 1800;
  var DISCOUNTS = { LINEN10: 10 };

  function getProduct(id) {
    for (var i = 0; i < products.length; i++) if (products[i].id === id) return products[i];
    return null;
  }
  function getSize(p, label) {
    for (var i = 0; i < p.sizes.length; i++) if (p.sizes[i].label === label) return p.sizes[i];
    return null;
  }
  function stockFor(p, colour, size) {
    var k = colour + '|' + size;
    return Object.prototype.hasOwnProperty.call(p.stock, k) ? p.stock[k] : p.stockDefault;
  }
  function fromPrice(p) {
    var best = p.sizes[0];
    p.sizes.forEach(function (s) { if (s.price < best.price) best = s; });
    return best;
  }
  function hasSale(p) { return p.sizes.some(function (s) { return !!s.compareAt; }); }
  function firstAvailableSize(p, colour) {
    for (var i = 0; i < p.sizes.length; i++) if (stockFor(p, colour, p.sizes[i].label) > 0) return p.sizes[i];
    return null;
  }
  function formatMoney(cents, fixed) {
    var neg = cents < 0; cents = Math.abs(cents);
    var s = (fixed || cents % 100 !== 0) ? (cents / 100).toFixed(2) : String(cents / 100);
    s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '−$' : '$') + s;
  }
  function normaliseCode(code) { return String(code || '').trim().toUpperCase(); }
  function isValidCode(code) { return Object.prototype.hasOwnProperty.call(DISCOUNTS, normaliseCode(code)); }

  /* items: [{id, colour, size, qty}] · method: 'standard' | 'express' */
  function cartTotals(items, code, method) {
    var subtotal = 0, count = 0;
    (items || []).forEach(function (it) {
      var p = getProduct(it.id); if (!p) return;
      var s = getSize(p, it.size); if (!s) return;
      subtotal += s.price * it.qty; count += it.qty;
    });
    var c = normaliseCode(code), valid = isValidCode(c);
    var discount = valid ? Math.round(subtotal * DISCOUNTS[c] / 100) : 0;
    var after = subtotal - discount;
    var freeShip = count > 0 && after >= FREE_SHIPPING;
    var shipping = count === 0 ? 0 : (method === 'express' ? SHIP_EXPRESS : (freeShip ? 0 : SHIP_STANDARD));
    return {
      subtotal: subtotal, count: count, code: valid ? c : '', percent: valid ? DISCOUNTS[c] : 0,
      discount: discount, after: after, shipping: shipping, total: after + shipping,
      freeShip: freeShip, remaining: Math.max(0, FREE_SHIPPING - after),
      progress: Math.max(0, Math.min(1, after / FREE_SHIPPING))
    };
  }

  function search(q) {
    var terms = String(q || '').toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return products.filter(function (p) {
      var cat = CATEGORIES.filter(function (c) { return c.id === p.category; })[0].name;
      var room = ROOMS.filter(function (r) { return r.id === p.room; })[0].name;
      var hay = [p.name, cat, room, p.blurb, p.colours.map(function (c) { return COLOURS[c].name; }).join(' ')].join(' ').toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
  }

  function reviewsFor(p) {
    var start = products.indexOf(p), out = [];
    for (var i = 0; i < 4; i++) out.push(REVIEW_POOL[(start * 3 + i) % REVIEW_POOL.length]);
    return out;
  }

  var api = {
    COLOURS: COLOURS, CATEGORIES: CATEGORIES, ROOMS: ROOMS, products: products,
    FREE_SHIPPING: FREE_SHIPPING, SHIP_STANDARD: SHIP_STANDARD, SHIP_EXPRESS: SHIP_EXPRESS, DISCOUNTS: DISCOUNTS,
    getProduct: getProduct, getSize: getSize, stockFor: stockFor, fromPrice: fromPrice, hasSale: hasSale,
    firstAvailableSize: firstAvailableSize, formatMoney: formatMoney, normaliseCode: normaliseCode,
    isValidCode: isValidCode, cartTotals: cartTotals, search: search, reviewsFor: reviewsFor
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.LH = api;
})(typeof window !== 'undefined' ? window : globalThis);
