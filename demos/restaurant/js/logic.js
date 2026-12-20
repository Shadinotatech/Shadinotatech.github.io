/* Ember & Rye — pure logic: money (integer cents), cart totals, opening hours, time slots.
   No DOM access here so it can be unit-checked with node. */
(function (root) {
  'use strict';

  var RULES = {
    TAX_BP: 825,              // 8.25% sales tax, in basis points
    DELIVERY_FEE: 499,        // cents
    FREE_DELIVERY_AT: 6000,   // subtotal (cents) at which delivery is free
    DELIVERY_MIN: 2000,       // minimum subtotal (cents) for delivery
    PICKUP_LEAD: 25,          // minutes
    DELIVERY_LEAD: 45,
    MAX_QTY: 20
  };

  function cents(dollars) { return Math.round(Number(dollars) * 100); }

  function fmt(c) {
    var n = Math.round(c);
    var s = (Math.abs(n) / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (n < 0 ? '-$' : '$') + s;
  }

  // Integer "round half up" of (n * num / den) for non-negative integers.
  function mulDivRound(n, num, den) { return Math.floor((n * num * 2 + den) / (den * 2)); }

  function defaultSelection(item, groups) {
    var sel = {};
    (item.opts || []).forEach(function (gid) {
      var g = groups[gid];
      sel[gid] = g.type === 'single' ? g.choices[0].id : [];
    });
    return sel;
  }

  // Unit price in cents for an item with a selection {groupId: choiceId | [choiceIds]}.
  function unitPrice(item, sel, groups) {
    var total = cents(item.price);
    (item.opts || []).forEach(function (gid) {
      var g = groups[gid];
      var picked = sel && sel[gid];
      if (picked == null) { return; }
      var ids = Array.isArray(picked) ? picked : [picked];
      g.choices.forEach(function (c) {
        if (ids.indexOf(c.id) !== -1) { total += cents(c.price); }
      });
    });
    return total;
  }

  function selectionLabels(item, sel, groups) {
    var out = [];
    (item.opts || []).forEach(function (gid) {
      var g = groups[gid];
      var picked = sel && sel[gid];
      if (picked == null) { return; }
      var ids = Array.isArray(picked) ? picked : [picked];
      g.choices.forEach(function (c) {
        if (ids.indexOf(c.id) !== -1) { out.push(c.label.split(' — ')[0]); }
      });
    });
    return out;
  }

  /* lines: [{unit: cents, qty: int}]
     opts: {mode: 'pickup'|'delivery', tipPct: number|null, tipCustom: cents|null} */
  function totals(lines, opts) {
    opts = opts || {};
    var subtotal = 0, count = 0;
    lines.forEach(function (l) { subtotal += l.unit * l.qty; count += l.qty; });
    var delivery = 0;
    if (opts.mode === 'delivery' && subtotal > 0) {
      delivery = subtotal >= RULES.FREE_DELIVERY_AT ? 0 : RULES.DELIVERY_FEE;
    }
    var tax = mulDivRound(subtotal, RULES.TAX_BP, 10000);
    var tip = 0;
    if (subtotal > 0) {
      if (opts.tipCustom != null) { tip = Math.max(0, Math.round(opts.tipCustom)); }
      else if (opts.tipPct) { tip = mulDivRound(subtotal, Math.round(opts.tipPct * 100), 10000); }
    }
    return {
      count: count,
      subtotal: subtotal,
      delivery: delivery,
      tax: tax,
      tip: tip,
      total: subtotal + delivery + tax + tip,
      belowDeliveryMin: opts.mode === 'delivery' && subtotal > 0 && subtotal < RULES.DELIVERY_MIN,
      toFreeDelivery: opts.mode === 'delivery' && subtotal > 0 && subtotal < RULES.FREE_DELIVERY_AT ? RULES.FREE_DELIVERY_AT - subtotal : 0
    };
  }

  function fmtTime(mins) {
    var h = Math.floor(mins / 60) % 24, m = mins % 60;
    var ap = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
  }

  // day: 0–6 (Sun–Sat), mins: minutes after midnight, H: hours table.
  function status(day, mins, H) {
    var h = H[day];
    if (h && mins >= h.o && mins < h.c) { return { open: true, closes: h.c }; }
    for (var i = 0; i < 8; i++) {
      var d = (day + i) % 7, x = H[d];
      if (x && (i > 0 || mins < x.o)) { return { open: false, nextDay: d, offset: i, opens: x.o }; }
    }
    return { open: false, nextDay: null, offset: null, opens: null };
  }

  // First day (starting today) that still has slots. lead = minutes of prep from now.
  function slots(day, mins, H, lead, step) {
    step = step || 15;
    for (var i = 0; i < 8; i++) {
      var d = (day + i) % 7, x = H[d];
      if (!x) { continue; }
      var start = x.o + 15;
      if (i === 0) { start = Math.max(start, mins + lead); }
      start = Math.ceil(start / step) * step;
      var end = x.c - 15, out = [];
      for (var t = start; t <= end; t += step) { out.push(t); }
      if (out.length) { return { offset: i, day: d, times: out }; }
    }
    return { offset: 0, day: day, times: [] };
  }

  function validPhone(v) {
    var d = String(v || '').replace(/\D/g, '');
    return d.length === 10 || (d.length === 11 && d.charAt(0) === '1');
  }

  var api = {
    RULES: RULES, cents: cents, fmt: fmt, mulDivRound: mulDivRound,
    defaultSelection: defaultSelection, unitPrice: unitPrice, selectionLabels: selectionLabels,
    totals: totals, fmtTime: fmtTime, status: status, slots: slots, validPhone: validPhone
  };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  root.ER_LOGIC = api;
})(typeof window !== 'undefined' ? window : globalThis);
