/* Harbor Smile Dental — shared helpers, navigation, opening hours */
(function () {
  'use strict';

  // Opening hours in minutes from midnight, clinic local time (America/New_York). 0 = Sunday.
  var HOURS = { 0: null, 1: [480, 1080], 2: [480, 1080], 3: [480, 1080], 4: [480, 1080], 5: [480, 960], 6: [540, 780] };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var TZ = 'America/New_York';

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // Current date and time at the clinic, wherever the visitor is.
  function clinicNow() {
    var y, m, d, mins;
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric',
        hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
      }).formatToParts(new Date());
      var p = {};
      parts.forEach(function (x) { p[x.type] = parseInt(x.value, 10); });
      y = p.year; m = p.month; d = p.day; mins = (p.hour % 24) * 60 + p.minute;
      if (!y || !m || !d || isNaN(mins)) { throw new Error('bad parts'); }
    } catch (e) {
      var n = new Date();
      y = n.getFullYear(); m = n.getMonth() + 1; d = n.getDate(); mins = n.getHours() * 60 + n.getMinutes();
    }
    return { y: y, m: m, d: d, mins: mins, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay(), iso: y + '-' + pad(m) + '-' + pad(d) };
  }

  function fmtTime(mins) {
    var h = Math.floor(mins / 60), m = mins % 60, ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + pad(m) + ' ' + ap;
  }

  function openStatus() {
    var n = clinicNow(), h = HOURS[n.dow];
    if (h && n.mins >= h[0] && n.mins < h[1]) { return { open: true, label: 'Open now', detail: 'closes ' + fmtTime(h[1]), dow: n.dow }; }
    if (h && n.mins < h[0]) { return { open: false, label: 'Closed', detail: 'opens today at ' + fmtTime(h[0]), dow: n.dow }; }
    for (var i = 1; i <= 7; i++) {
      var d = (n.dow + i) % 7;
      if (HOURS[d]) { return { open: false, label: 'Closed', detail: 'opens ' + (i === 1 ? 'tomorrow' : DAYS[d]) + ' at ' + fmtTime(HOURS[d][0]), dow: n.dow }; }
    }
    return { open: false, label: 'Closed', detail: '', dow: n.dow };
  }

  window.HSD = { HOURS: HOURS, DAYS: DAYS, TZ: TZ, pad: pad, clinicNow: clinicNow, fmtTime: fmtTime, openStatus: openStatus };

  function renderStatus() {
    var s = openStatus();
    var nodes = document.querySelectorAll('[data-open-status]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      el.classList.toggle('is-open', s.open);
      el.classList.toggle('is-closed', !s.open);
      var t = el.querySelector('[data-status-text]');
      if (t) {
        t.textContent = '';
        var strong = document.createElement('strong');
        strong.textContent = s.label;
        t.appendChild(strong);
        if (s.detail) { t.appendChild(document.createTextNode(' · ' + s.detail)); }
      }
    }
    var rows = document.querySelectorAll('.hours tr[data-day]');
    for (var j = 0; j < rows.length; j++) {
      rows[j].classList.toggle('is-today', parseInt(rows[j].getAttribute('data-day'), 10) === s.dow);
    }
  }
  renderStatus();
  setInterval(renderStatus, 60000);

  // Mobile navigation
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) { setOpen(false); } });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
  }

  var yr = document.getElementById('year');
  if (yr) { yr.textContent = String(clinicNow().y); }
})();
