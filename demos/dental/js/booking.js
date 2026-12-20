/* Harbor Smile Dental — multi-step booking widget (client-side only, localStorage) */
(function () {
  'use strict';

  var H = window.HSD;
  var form = document.getElementById('bk-form');
  if (!H || !form) { return; }

  var TREATMENTS = [
    { id: 'checkup', name: 'Check-up & clean', dur: 45, price: 'from $95' },
    { id: 'filling', name: 'Tooth-coloured filling', dur: 40, price: 'from $160' },
    { id: 'whitening', name: 'Teeth whitening', dur: 60, price: 'from $290' },
    { id: 'aligners', name: 'Clear aligners consultation', dur: 30, price: 'from $2,400' },
    { id: 'implant', name: 'Implant consultation', dur: 45, price: 'from $1,900' },
    { id: 'emergency', name: 'Emergency visit', dur: 30, price: 'from $120' }
  ];
  var DENTISTS = [
    { id: 'any', name: 'First available dentist', mono: 'HS', role: 'We\u2019ll match you with whoever is free soonest', offers: null },
    { id: 'okafor', name: 'Dr. Maya Okafor', mono: 'MO', role: 'General & family dentistry', offers: ['checkup', 'filling', 'whitening', 'emergency'] },
    { id: 'reyes', name: 'Dr. Daniel Reyes', mono: 'DR', role: 'Implants & restorative', offers: ['checkup', 'filling', 'implant', 'emergency'] },
    { id: 'lindqvist', name: 'Dr. Hannah Lindqvist', mono: 'HL', role: 'Orthodontics & cosmetic', offers: ['checkup', 'whitening', 'aligners', 'emergency'] }
  ];
  var STORE_KEY = 'hsd.bookings.v1';
  var WINDOW_DAYS = 60;   // how far ahead patients can book
  var LEAD_MINS = 60;     // same-day bookings need this much notice
  var SLOT_STEP = 30;
  var ADDRESS = '48 Wharf Lane, Suite 2, Portland, ME 04101';

  var state = { step: 1, treatment: null, dentist: null, date: null, time: null, view: null, focusDate: null, last: null };

  /* ---------- small helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag), k;
    for (k in (attrs || {})) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k)) { continue; }
      var v = attrs[k];
      if (k === 'class') { n.className = v; }
      else if (k === 'text') { n.textContent = v; }
      else if (v === true) { n.setAttribute(k, ''); }
      else if (v !== false && v != null) { n.setAttribute(k, v); }
    }
    (kids || []).forEach(function (c) { if (c != null) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); } });
    return n;
  }
  function clear(n) { while (n.firstChild) { n.removeChild(n.firstChild); } }
  function byId(list, id) { for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } } return null; }

  /* ---------- date helpers (calendar dates as ISO strings, maths in UTC to dodge DST) ---------- */
  function iso(y, m0, d) { return new Date(Date.UTC(y, m0, d)).toISOString().slice(0, 10); }
  function parts(s) { var a = s.split('-'); return { y: +a[0], m0: +a[1] - 1, d: +a[2] }; }
  function toDate(s) { var p = parts(s); return new Date(Date.UTC(p.y, p.m0, p.d)); }
  function addDays(s, n) { var p = parts(s); return iso(p.y, p.m0, p.d + n); }
  function dowOf(s) { return toDate(s).getUTCDay(); }
  function daysIn(y, m0) { return new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate(); }
  function addMonths(s, n) {
    var p = parts(s), t = new Date(Date.UTC(p.y, p.m0 + n, 1));
    var y = t.getUTCFullYear(), m0 = t.getUTCMonth();
    return iso(y, m0, Math.min(p.d, daysIn(y, m0)));
  }
  function fmtDate(s, opts) {
    var o = opts || { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
    o.timeZone = 'UTC';
    try { return new Intl.DateTimeFormat('en-US', o).format(toDate(s)); } catch (e) { return s; }
  }
  function todayISO() { return H.clinicNow().iso; }
  function maxISO() { return addDays(todayISO(), WINDOW_DAYS); }

  /* ---------- storage ---------- */
  function loadBookings() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]');
      return Array.isArray(raw) ? raw.filter(function (b) { return b && b.ref && b.date && typeof b.time === 'number'; }) : [];
    } catch (e) { return []; }
  }
  function saveBookings(list) {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(list)); return true; } catch (e) { return false; }
  }

  /* ---------- availability ---------- */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0);
  }
  // Deterministic "already taken" pattern, plus anything this visitor has booked.
  function isTaken(date, dentistId, start, bookings) {
    var pct = dentistId === 'any' ? 22 : 38;
    if (hash(date + '|' + dentistId + '|' + start) % 100 < pct) { return true; }
    for (var i = 0; i < bookings.length; i++) {
      var b = bookings[i];
      if (b.date === date && b.time === start && b.dentistId === dentistId) { return true; }
    }
    return false;
  }
  function slotsFor(date, treatmentId, dentistId, bookings) {
    var hrs = H.HOURS[dowOf(date)], t = byId(TREATMENTS, treatmentId), out = [];
    if (!hrs || !t) { return out; }
    var now = H.clinicNow(), today = now.iso;
    if (date < today || date > maxISO()) { return out; }
    bookings = bookings || loadBookings();
    for (var s = hrs[0]; s + t.dur <= hrs[1]; s += SLOT_STEP) {
      if (date === today && s < now.mins + LEAD_MINS) { continue; }
      out.push({ start: s, taken: isTaken(date, dentistId, s, bookings) });
    }
    return out;
  }
  function dayAvailable(date, treatmentId, dentistId, bookings) {
    return slotsFor(date, treatmentId, dentistId, bookings).some(function (s) { return !s.taken; });
  }
  function firstAvailable(treatmentId, dentistId) {
    var d = todayISO(), max = maxISO(), bookings = loadBookings();
    while (d <= max) {
      var free = slotsFor(d, treatmentId, dentistId, bookings).filter(function (s) { return !s.taken; });
      if (free.length) { return { date: d, time: free[0].start }; }
      d = addDays(d, 1);
    }
    return null;
  }
  function whyUnavailable(date) {
    if (date < todayISO()) { return 'in the past'; }
    if (date > maxISO()) { return 'not yet open for booking'; }
    if (dowOf(date) === 0) { return 'closed on Sundays'; }
    return 'no times available';
  }

  /* ---------- step 1 & 2: option cards ---------- */
  function renderTreatments() {
    var box = $('bk-treatments');
    clear(box);
    TREATMENTS.forEach(function (t) {
      var input = el('input', { type: 'radio', name: 'bk-treatment', value: t.id, id: 'bk-t-' + t.id });
      if (state.treatment === t.id) { input.checked = true; }
      box.appendChild(el('label', { class: 'opt', for: 'bk-t-' + t.id }, [
        input,
        el('span', { class: 'opt-body' }, [
          el('span', {}, [el('span', { class: 'opt-title', text: t.name }), el('span', { class: 'opt-sub', text: t.dur + ' min appointment' })]),
          el('span', { class: 'opt-end' }, [el('b', { text: t.price })])
        ])
      ]));
    });
  }
  function renderDentists() {
    var box = $('bk-dentists');
    clear(box);
    DENTISTS.forEach(function (d) {
      var ok = !d.offers || !state.treatment || d.offers.indexOf(state.treatment) !== -1;
      var input = el('input', { type: 'radio', name: 'bk-dentist', value: d.id, id: 'bk-d-' + d.id });
      if (!ok) { input.disabled = true; }
      if (ok && state.dentist === d.id) { input.checked = true; }
      box.appendChild(el('label', { class: 'opt', for: 'bk-d-' + d.id }, [
        input,
        el('span', { class: 'opt-body' }, [
          el('span', { class: 'mono', 'aria-hidden': 'true', text: d.mono }),
          el('span', {}, [
            el('span', { class: 'opt-title', text: d.name }),
            el('span', { class: 'opt-sub', text: ok ? d.role : 'Doesn\u2019t offer this treatment' })
          ])
        ])
      ]));
    });
  }

  /* ---------- step 3: calendar ---------- */
  function renderCalendar(keepFocus) {
    var today = todayISO(), max = maxISO(), bookings = loadBookings();
    var v = state.view, y = v.y, m0 = v.m0;
    var first = iso(y, m0, 1), total = daysIn(y, m0), lead = dowOf(first);
    var tp = parts(today), mp = parts(max);
    var atMin = (y === tp.y && m0 === tp.m0), atMax = (y === mp.y && m0 === mp.m0);

    $('cal-title').textContent = fmtDate(first, { month: 'long', year: 'numeric' });
    $('cal-prev').setAttribute('aria-disabled', atMin ? 'true' : 'false');
    $('cal-next').setAttribute('aria-disabled', atMax ? 'true' : 'false');

    // Which day holds the roving tabindex
    var avail = {}, d, firstFree = null;
    for (d = 1; d <= total; d++) {
      var s = iso(y, m0, d);
      avail[s] = dayAvailable(s, state.treatment, state.dentist, bookings);
      if (avail[s] && !firstFree) { firstFree = s; }
    }
    var inView = function (s) { return s && s.slice(0, 7) === first.slice(0, 7); };
    var focusDate = inView(state.focusDate) ? state.focusDate : inView(state.date) ? state.date : (firstFree || (inView(today) ? today : first));
    state.focusDate = focusDate;

    var body = $('cal-body');
    clear(body);
    var row = el('tr'), i;
    for (i = 0; i < lead; i++) { row.appendChild(el('td')); }
    for (d = 1; d <= total; d++) {
      var date = iso(y, m0, d), ok = avail[date], selected = state.date === date;
      var label = fmtDate(date) + (date === today ? ', today' : '') + (ok ? (selected ? ', selected' : '') : ', unavailable, ' + whyUnavailable(date));
      var btn = el('button', {
        type: 'button', 'data-date': date, 'aria-label': label,
        'aria-disabled': ok ? 'false' : 'true', 'aria-pressed': selected ? 'true' : 'false',
        tabindex: date === focusDate ? '0' : '-1', class: date === today ? 'is-today' : '', text: String(d)
      });
      row.appendChild(el('td', {}, [btn]));
      if ((lead + d) % 7 === 0 && d < total) { body.appendChild(row); row = el('tr'); }
    }
    while (row.children.length < 7) { row.appendChild(el('td')); }
    body.appendChild(row);

    if (keepFocus) {
      var target = body.querySelector('button[data-date="' + focusDate + '"]');
      if (target) { target.focus(); }
    }
  }

  function renderSlots() {
    var box = $('slots'), title = $('slots-title');
    clear(box);
    if (!state.date) {
      title.textContent = 'Choose a time';
      box.appendChild(el('p', { class: 'slots-empty', text: 'Pick a date on the calendar to see the times available that day.' }));
      return;
    }
    title.textContent = fmtDate(state.date, { weekday: 'long', month: 'long', day: 'numeric' });
    var slots = slotsFor(state.date, state.treatment, state.dentist);
    if (!slots.some(function (s) { return !s.taken; })) {
      box.appendChild(el('p', { class: 'slots-empty', text: 'No times left on this day. Please pick another date.' }));
      return;
    }
    var groups = [['Morning', slots.filter(function (s) { return s.start < 720; })], ['Afternoon', slots.filter(function (s) { return s.start >= 720; })]];
    groups.forEach(function (g) {
      if (!g[1].length) { return; }
      box.appendChild(el('p', { class: 'slot-group', text: g[0] }));
      var grid = el('div', { class: 'slot-grid' });
      g[1].forEach(function (s) {
        var id = 'bk-s-' + s.start;
        var input = el('input', { type: 'radio', name: 'bk-time', value: String(s.start), id: id });
        if (s.taken) { input.disabled = true; }
        if (!s.taken && state.time === s.start) { input.checked = true; }
        grid.appendChild(el('label', { class: 'opt slot', for: id }, [
          input,
          el('span', { class: 'opt-body' }, [H.fmtTime(s.start), s.taken ? el('span', { class: 'sr-only', text: ' (taken)' }) : null])
        ]));
      });
      box.appendChild(grid);
    });
  }

  function clampDate(s) { var t = todayISO(), m = maxISO(); return s < t ? t : s > m ? m : s; }
  function moveFocus(to) {
    to = clampDate(to);
    var p = parts(to);
    state.focusDate = to;
    state.view = { y: p.y, m0: p.m0 };
    renderCalendar(true);
  }
  function shiftMonth(n) {
    var today = parts(todayISO()), max = parts(maxISO());
    var t = new Date(Date.UTC(state.view.y, state.view.m0 + n, 1));
    var y = t.getUTCFullYear(), m0 = t.getUTCMonth();
    if (y * 12 + m0 < today.y * 12 + today.m0 || y * 12 + m0 > max.y * 12 + max.m0) { return; }
    state.view = { y: y, m0: m0 };
    state.focusDate = null;
    renderCalendar(false);
  }
  function openCalendar() {
    // Drop a stale selection (e.g. the page was left open past the slot)
    if (state.date) {
      var still = slotsFor(state.date, state.treatment, state.dentist).filter(function (s) { return !s.taken && s.start === state.time; });
      if (!dayAvailable(state.date, state.treatment, state.dentist)) { state.date = null; state.time = null; }
      else if (state.time != null && !still.length) { state.time = null; }
    }
    var anchor = state.date;
    if (!anchor) { var fa = firstAvailable(state.treatment, state.dentist); anchor = fa ? fa.date : todayISO(); }
    var p = parts(anchor);
    state.view = { y: p.y, m0: p.m0 };
    state.focusDate = state.date || null;
    renderCalendar(false);
    renderSlots();
  }

  /* ---------- summary ---------- */
  function setSum(id, text) {
    var n = $(id);
    n.textContent = text || 'Not chosen yet';
    n.classList.toggle('is-empty', !text);
  }
  function whenText(date, time, dur) {
    return fmtDate(date, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) + ' \u00b7 ' + H.fmtTime(time) + '\u2013' + H.fmtTime(time + dur);
  }
  function renderSummary() {
    var t = byId(TREATMENTS, state.treatment), d = byId(DENTISTS, state.dentist);
    setSum('sum-treatment', t ? t.name + ' (' + t.dur + ' min)' : '');
    setSum('sum-dentist', d ? d.name : '');
    setSum('sum-when', state.date && state.time != null && t ? whenText(state.date, state.time, t.dur) : state.date ? fmtDate(state.date, { weekday: 'short', month: 'short', day: 'numeric' }) + ' \u00b7 time not chosen' : '');
    setSum('sum-price', t ? t.price : '');
  }

  /* ---------- steps ---------- */
  function showStep(n, focus) {
    state.step = n;
    var panels = form.querySelectorAll('.bk-panel');
    for (var i = 0; i < panels.length; i++) { panels[i].hidden = (+panels[i].getAttribute('data-step') !== n); }
    var items = $('bk-steps').children;
    for (var j = 0; j < items.length; j++) {
      var k = j + 1;
      items[j].classList.toggle('is-done', k < n);
      items[j].classList.toggle('is-current', k === n);
      if (k === n) { items[j].setAttribute('aria-current', 'step'); } else { items[j].removeAttribute('aria-current'); }
    }
    $('bk-error').textContent = '';
    $('bk-nav').hidden = (n === 5);
    $('bk-back').hidden = (n === 1);
    $('bk-next').firstChild.nodeValue = n === 4 ? 'Confirm booking ' : 'Continue ';
    if (n === 1) { renderTreatments(); }
    if (n === 2) { renderDentists(); }
    if (n === 3) { openCalendar(); }
    renderSummary();
    if (focus !== false) {
      var h = form.querySelector('.bk-panel[data-step="' + n + '"] h3');
      if (h) { h.focus(); }
    }
  }
  function fail(msg) { $('bk-error').textContent = msg; return false; }

  /* ---------- step 4 validation ---------- */
  var FIELDS = [
    { id: 'pt-name', err: 'err-name', test: function (v) { return v.replace(/\s+/g, ' ').trim().length >= 2 && /[A-Za-z\u00c0-\u024f]/.test(v); }, msg: 'Enter your full name.' },
    { id: 'pt-email', err: 'err-email', test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, msg: 'Enter a valid email address, like name@example.com.' },
    { id: 'pt-phone', err: 'err-phone', test: function (v) { var n = v.replace(/\D/g, '').length; return /^[\d\s()+.\-]+$/.test(v.trim()) && n >= 10 && n <= 15; }, msg: 'Enter a phone number with at least 10 digits.' }
  ];
  function validateField(f) {
    var input = $(f.id), ok = f.test(input.value);
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    $(f.err).textContent = ok ? '' : f.msg;
    return ok;
  }
  function validateDetails() {
    var firstBad = null;
    FIELDS.forEach(function (f) { if (!validateField(f) && !firstBad) { firstBad = $(f.id); } });
    var consent = $('pt-consent'), cOk = consent.checked;
    consent.setAttribute('aria-invalid', cOk ? 'false' : 'true');
    $('err-consent').textContent = cOk ? '' : 'Please tick the box so we can contact you about this appointment.';
    if (!cOk && !firstBad) { firstBad = consent; }
    if (firstBad) { fail('Please fix the highlighted fields to continue.'); firstBad.focus(); return false; }
    return true;
  }

  /* ---------- confirm ---------- */
  function makeRef() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', out = '';
    for (var i = 0; i < 6; i++) { out += chars.charAt(Math.floor(Math.random() * chars.length)); }
    return 'HS-' + out;
  }
  function confirmBooking() {
    var t = byId(TREATMENTS, state.treatment), d = byId(DENTISTS, state.dentist);
    // Re-check the slot in case time moved on while the form was open
    var free = slotsFor(state.date, state.treatment, state.dentist).some(function (s) { return s.start === state.time && !s.taken; });
    if (!free) {
      state.time = null;
      showStep(3);
      return fail('Sorry, that time is no longer available. Please choose another.');
    }
    var typeEl = form.querySelector('input[name="pt-type"]:checked');
    var b = {
      ref: makeRef(), created: new Date().toISOString(),
      treatmentId: t.id, treatment: t.name, dur: t.dur, price: t.price,
      dentistId: d.id, dentist: d.name, date: state.date, time: state.time,
      name: $('pt-name').value.replace(/\s+/g, ' ').trim(), email: $('pt-email').value.trim(), phone: $('pt-phone').value.trim(),
      patientType: typeEl ? typeEl.value : 'new', notes: $('pt-notes').value.trim().slice(0, 500)
    };
    var list = loadBookings();
    list.push(b);
    var stored = saveBookings(list);
    state.last = b;

    $('confirm-ref').textContent = 'Reference ' + b.ref;
    var dl = $('confirm-list');
    clear(dl);
    [['Treatment', b.treatment + ' (' + b.dur + ' min)'], ['Dentist', b.dentist], ['When', whenText(b.date, b.time, b.dur)],
      ['Where', ADDRESS], ['Patient', b.name + (b.patientType === 'new' ? ' \u00b7 new patient' : ' \u00b7 returning patient')],
      ['Contact', b.email + ' \u00b7 ' + b.phone], ['Estimated fee', b.price]].forEach(function (r) {
      dl.appendChild(el('div', {}, [el('dt', { text: r[0] }), el('dd', { text: r[1] })]));
    });
    $('confirm-store').textContent = stored
      ? 'This is a demo: no real appointment was made and nothing was sent anywhere. The booking is saved only in this browser.'
      : 'This is a demo: no real appointment was made. Your browser blocked local storage, so this booking will not be remembered.';
    showStep(5);
    renderSaved();
    renderNextSlot();
  }

  /* ---------- .ics ---------- */
  function icsText(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(line) {
    var out = [];
    while (line.length > 72) { out.push(line.slice(0, 72)); line = ' ' + line.slice(72); }
    out.push(line);
    return out.join('\r\n');
  }
  function icsLocal(date, mins) { return date.replace(/-/g, '') + 'T' + H.pad(Math.floor(mins / 60)) + H.pad(mins % 60) + '00'; }
  function buildICS(b) {
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    var lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Harbor Smile Dental//Online Booking Demo//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VTIMEZONE', 'TZID:America/New_York',
      'BEGIN:DAYLIGHT', 'TZOFFSETFROM:-0500', 'TZOFFSETTO:-0400', 'TZNAME:EDT', 'DTSTART:19700308T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU', 'END:DAYLIGHT',
      'BEGIN:STANDARD', 'TZOFFSETFROM:-0400', 'TZOFFSETTO:-0500', 'TZNAME:EST', 'DTSTART:19701101T020000', 'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU', 'END:STANDARD',
      'END:VTIMEZONE',
      'BEGIN:VEVENT',
      'UID:' + b.ref.toLowerCase() + '-' + b.date.replace(/-/g, '') + '@harborsmile.example',
      'DTSTAMP:' + stamp,
      'DTSTART;TZID=America/New_York:' + icsLocal(b.date, b.time),
      'DTEND;TZID=America/New_York:' + icsLocal(b.date, b.time + b.dur),
      'SUMMARY:' + icsText(b.treatment + ' - Harbor Smile Dental'),
      'LOCATION:' + icsText('Harbor Smile Dental, ' + ADDRESS),
      'DESCRIPTION:' + icsText('Dentist: ' + b.dentist + '\nReference: ' + b.ref + '\nEstimated fee: ' + b.price +
        '\nPlease arrive 10 minutes early. To change this visit call (207) 555-0142.\n\nDemo booking - fictional business.'),
      'STATUS:CONFIRMED',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Dental appointment at Harbor Smile Dental', 'TRIGGER:-PT2H', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ];
    return lines.map(fold).join('\r\n') + '\r\n';
  }
  function downloadICS(b) {
    if (!b) { return; }
    var blob = new Blob([buildICS(b)], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = el('a', { href: url, download: 'harbor-smile-' + b.ref.toLowerCase() + '.ics' });
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------- saved bookings list ---------- */
  function renderSaved() {
    var box = $('bk-saved'), today = todayISO();
    var list = loadBookings().filter(function (b) { return b.date >= today; })
      .sort(function (a, b) { return a.date === b.date ? a.time - b.time : (a.date < b.date ? -1 : 1); });
    clear(box);
    if (!list.length) { box.hidden = true; return; }
    box.hidden = false;
    box.appendChild(el('h3', { text: 'Your upcoming visits on this device' }));
    var ul = el('ul');
    list.forEach(function (b) {
      var dur = b.dur || 30;
      ul.appendChild(el('li', {}, [
        el('p', {}, [el('strong', { text: String(b.treatment || 'Appointment') }), el('small', { text: whenText(b.date, b.time, dur) + ' \u00b7 ' + String(b.dentist || '') + ' \u00b7 ' + b.ref })]),
        el('div', { class: 'saved-actions' }, [
          el('button', { type: 'button', class: 'text-btn', 'data-ics': b.ref, text: 'Add to calendar' }),
          el('button', { type: 'button', class: 'text-btn text-btn--danger', 'data-cancel': b.ref, 'aria-label': 'Cancel booking ' + b.ref, text: 'Cancel' })
        ])
      ]));
    });
    box.appendChild(ul);
  }

  /* ---------- hero "next available" ---------- */
  function renderNextSlot() {
    var nodes = document.querySelectorAll('[data-next-slot]');
    if (!nodes.length) { return; }
    var fa = firstAvailable('checkup', 'any'), text = 'Call us today';
    if (fa) {
      var today = todayISO();
      var day = fa.date === today ? 'Today' : fa.date === addDays(today, 1) ? 'Tomorrow' : fmtDate(fa.date, { weekday: 'short', month: 'short', day: 'numeric' });
      text = day + ', ' + H.fmtTime(fa.time);
    }
    for (var i = 0; i < nodes.length; i++) { nodes[i].textContent = text; }
  }

  /* ---------- events ---------- */
  form.addEventListener('change', function (e) {
    var t = e.target;
    if (t.name === 'bk-treatment') {
      state.treatment = t.value; state.date = null; state.time = null;
      var d = byId(DENTISTS, state.dentist);
      if (d && d.offers && d.offers.indexOf(t.value) === -1) { state.dentist = null; }
    } else if (t.name === 'bk-dentist') {
      state.dentist = t.value; state.date = null; state.time = null;
    } else if (t.name === 'bk-time') {
      state.time = parseInt(t.value, 10);
    } else { return; }
    $('bk-error').textContent = '';
    renderSummary();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var s = state.step;
    if (s === 1) { if (!state.treatment) { return fail('Please choose a treatment to continue.'); } showStep(2); }
    else if (s === 2) { if (!state.dentist) { return fail('Please choose a dentist, or pick \u201cFirst available\u201d.'); } showStep(3); }
    else if (s === 3) {
      if (!state.date) { return fail('Please pick a date on the calendar.'); }
      if (state.time == null) { return fail('Please choose a time for your visit.'); }
      showStep(4);
    } else if (s === 4) { if (validateDetails()) { confirmBooking(); } }
  });
  $('bk-back').addEventListener('click', function () { if (state.step > 1 && state.step < 5) { showStep(state.step - 1); } });

  FIELDS.forEach(function (f) {
    $(f.id).addEventListener('blur', function () { if ($(f.id).value !== '' || $(f.id).getAttribute('aria-invalid') === 'true') { validateField(f); } });
  });

  $('cal-prev').addEventListener('click', function () { shiftMonth(-1); });
  $('cal-next').addEventListener('click', function () { shiftMonth(1); });
  $('cal-body').addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-date]');
    if (!btn) { return; }
    state.focusDate = btn.getAttribute('data-date');
    if (btn.getAttribute('aria-disabled') === 'true') { renderCalendar(true); return; }
    state.date = state.focusDate;
    state.time = null;
    $('bk-error').textContent = '';
    renderCalendar(true);
    renderSlots();
    renderSummary();
  });
  $('cal-body').addEventListener('keydown', function (e) {
    var btn = e.target.closest('button[data-date]');
    if (!btn) { return; }
    var cur = btn.getAttribute('data-date'), to = null;
    switch (e.key) {
      case 'ArrowLeft': to = addDays(cur, -1); break;
      case 'ArrowRight': to = addDays(cur, 1); break;
      case 'ArrowUp': to = addDays(cur, -7); break;
      case 'ArrowDown': to = addDays(cur, 7); break;
      case 'Home': to = addDays(cur, -dowOf(cur)); break;
      case 'End': to = addDays(cur, 6 - dowOf(cur)); break;
      case 'PageUp': to = addMonths(cur, -1); break;
      case 'PageDown': to = addMonths(cur, 1); break;
      default: return;
    }
    e.preventDefault();
    moveFocus(to);
  });

  $('bk-ics').addEventListener('click', function () { downloadICS(state.last); });
  $('bk-again').addEventListener('click', function () {
    state.treatment = null; state.dentist = null; state.date = null; state.time = null; state.last = null;
    form.reset();
    FIELDS.forEach(function (f) { $(f.id).removeAttribute('aria-invalid'); $(f.err).textContent = ''; });
    $('pt-consent').removeAttribute('aria-invalid'); $('err-consent').textContent = '';
    showStep(1);
  });

  $('bk-saved').addEventListener('click', function (e) {
    var ics = e.target.closest('[data-ics]'), cancel = e.target.closest('[data-cancel]');
    var list = loadBookings();
    if (ics) { downloadICS(list.filter(function (b) { return b.ref === ics.getAttribute('data-ics'); })[0]); }
    if (cancel) {
      saveBookings(list.filter(function (b) { return b.ref !== cancel.getAttribute('data-cancel'); }));
      renderSaved();
      renderNextSlot();
      if (state.step === 3) { renderCalendar(false); renderSlots(); }
      $('bk-live').textContent = 'Booking cancelled.';
    }
  });

  // Shortcuts from treatment and team cards
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-book-treatment], [data-book-dentist]');
    if (!a) { return; }
    var t = a.getAttribute('data-book-treatment'), d = a.getAttribute('data-book-dentist');
    if (state.step === 5) { state.last = null; }
    if (t && byId(TREATMENTS, t)) {
      state.treatment = t; state.date = null; state.time = null;
      var cur = byId(DENTISTS, state.dentist);
      if (cur && cur.offers && cur.offers.indexOf(t) === -1) { state.dentist = null; }
      showStep(2, false);
    } else if (d && byId(DENTISTS, d)) {
      var doc = byId(DENTISTS, d);
      state.dentist = d; state.date = null; state.time = null;
      if (state.treatment && doc.offers && doc.offers.indexOf(state.treatment) === -1) { state.treatment = null; }
      showStep(state.treatment ? 3 : 1, false);
    }
  });

  /* ---------- init ---------- */
  showStep(1, false);
  renderSaved();
  renderNextSlot();
})();
