/* Northgate Plumbing & Heating — demo site. No network requests are made anywhere in this file. */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Header: sticky shadow + mobile nav ---------- */
  var header = $('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var toggle = $('.nav-toggle');
  var nav = $('#site-nav');
  if (toggle && nav) {
    var setNav = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setNav(false); toggle.focus(); }
    });
  }

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Scroll reveal ---------- */
  var reveals = $$('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* ---------- Quote form (validates locally, sends nothing) ---------- */
  var form = $('#quote-form');
  if (form) {
    var success = $('#quote-success');
    var validators = {
      name: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your name.'; },
      phone: function (v) {
        var d = v.replace(/\D/g, '');
        if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1);
        return d.length === 10 ? '' : 'Enter a 10-digit phone number.';
      },
      zip: function (v) { return /^\d{5}$/.test(v.trim()) ? '' : 'Enter a 5-digit ZIP code.'; },
      service: function (v) { return v ? '' : 'Choose the service you need.'; }
    };

    var check = function (field) {
      var rule = validators[field.name];
      if (!rule) return true;
      var msg = rule(field.value);
      var err = $('#' + field.id + '-error');
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
      return !msg;
    };

    $$('.input', form).forEach(function (field) {
      field.addEventListener('blur', function () { if (field.value || field.getAttribute('aria-invalid') === 'true') check(field); });
      field.addEventListener('input', function () { if (field.getAttribute('aria-invalid') === 'true') check(field); });
      field.addEventListener('change', function () { if (field.getAttribute('aria-invalid') === 'true') check(field); });
    });

    var phone = $('#q-phone');
    if (phone) {
      phone.addEventListener('input', function () {
        var d = phone.value.replace(/\D/g, '').slice(0, 10);
        if (phone.value.replace(/\D/g, '').length > 10) return;
        var out = d;
        if (d.length > 6) out = '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
        else if (d.length > 3) out = '(' + d.slice(0, 3) + ') ' + d.slice(3);
        if (phone.selectionStart === phone.value.length) phone.value = out;
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault(); // demo: nothing is sent anywhere
      var firstBad = null;
      $$('.input', form).forEach(function (field) {
        if (!check(field) && !firstBad) firstBad = field;
      });
      if (firstBad) { firstBad.focus(); return; }

      var first = form.elements.name.value.trim().split(/\s+/)[0];
      var svc = form.elements.service.options[form.elements.service.selectedIndex].text;
      $('#success-name').textContent = first;
      $('#success-service').textContent = svc.toLowerCase();
      form.hidden = true;
      success.hidden = false;
      success.focus();
    });

    var reset = $('#quote-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        form.reset();
        $$('.input', form).forEach(function (f) { f.removeAttribute('aria-invalid'); });
        $$('.error', form).forEach(function (er) { er.textContent = ''; });
        success.hidden = true;
        form.hidden = false;
        $('#q-name').focus();
      });
    }
  }

  /* ---------- Instant price estimator ---------- */
  var est = $('#estimator-form');
  if (est) {
    var SERVICES = {
      drain:  { label: 'Drain cleaning',            low: 149,  high: 329,  time: '45–90 min visit',
                includes: ['Cable or hydro-jet clearing', 'Camera check of the line', '90-day no-clog guarantee'] },
      heater: { label: 'Water heater replacement',  low: 1250, high: 2400, time: '3–5 hour install',
                includes: ['New tank or tankless unit', 'Haul-away of the old heater', '6-year parts & labor warranty'] },
      leak:   { label: 'Leak & pipe repair',        low: 189,  high: 620,  time: '1–3 hour visit',
                includes: ['Leak detection & pressure test', 'Copper or PEX repair', '1-year workmanship warranty'] },
      furnace:{ label: 'Furnace & boiler repair',   low: 179,  high: 690,  time: '1–2 hour visit',
                includes: ['Full diagnostic & safety check', 'Common parts stocked on the truck', '1-year repair warranty'] },
      ac:     { label: 'AC & heat pump repair',     low: 169,  high: 640,  time: '1–2 hour visit',
                includes: ['Diagnostic & refrigerant check', 'Capacitor, contactor & fan repairs', '1-year repair warranty'] },
      sewer:  { label: 'Sewer line service',        low: 299,  high: 1150, time: '2–4 hour visit',
                includes: ['HD camera inspection with video', 'Root removal & hydro-jetting', 'Written repair options'] }
    };
    var URGENCY = { scheduled: 1, sameday: 1.15, emergency: 1.45 };
    var SIZE = { small: 1, medium: 1.12, large: 1.28 };
    var SCALE_MAX = { drain: 700, heater: 4600, leak: 1200, furnace: 1300, ac: 1250, sewer: 2200 };

    var rangeEl = $('#est-range');
    var whatEl = $('#est-what');
    var incEl = $('#est-includes');
    var bar = $('#est-bar');
    var maxEl = $('#est-max');
    var lockBtn = $('#est-lock');
    var money = function (n) { return '$' + (Math.round(n / 5) * 5).toLocaleString('en-US'); };
    var picked = function (name) { var r = est.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : null; };

    var update = function () {
      var key = est.elements['est-service'].value;
      var s = SERVICES[key];
      var m = URGENCY[picked('urgency')] * SIZE[picked('size')];
      var lo = s.low * m, hi = s.high * m, max = SCALE_MAX[key];

      rangeEl.textContent = money(lo) + ' – ' + money(hi);
      rangeEl.classList.remove('bump');
      void rangeEl.offsetWidth;
      rangeEl.classList.add('bump');
      whatEl.textContent = s.label + ' · ' + s.time;
      maxEl.textContent = money(max) + '+';
      bar.style.left = Math.min(92, (lo / max) * 100) + '%';
      bar.style.width = Math.max(6, Math.min(100 - (lo / max) * 100, ((hi - lo) / max) * 100)) + '%';

      incEl.innerHTML = '';
      s.includes.forEach(function (text) {
        var li = document.createElement('li');
        li.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>';
        var span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);
        incEl.appendChild(li);
      });
    };

    est.addEventListener('change', update);
    est.addEventListener('submit', function (e) { e.preventDefault(); });
    update();

    if (lockBtn) {
      lockBtn.addEventListener('click', function () {
        var sel = $('#q-service');
        var qf = $('#quote-form');
        if (sel) sel.value = est.elements['est-service'].value;
        if (qf && qf.hidden) { var r = $('#quote-reset'); if (r) r.click(); }
        var target = $('#quote');
        if (target) target.scrollIntoView({ block: 'start' });
        var nameField = $('#q-name');
        if (nameField) window.setTimeout(function () { nameField.focus({ preventScroll: true }); }, 450);
      });
    }
  }

  /* ---------- ZIP service-area check (local list only) ---------- */
  var zipForm = $('#zip-form');
  if (zipForm) {
    var ZIPS = ['43004', '43016', '43017', '43026', '43035', '43054', '43065', '43068', '43081', '43082', '43085', '43110', '43119', '43123', '43125', '43147',
      '43201', '43202', '43203', '43204', '43205', '43206', '43207', '43209', '43210', '43211', '43212', '43213', '43214', '43215', '43219', '43220', '43221',
      '43222', '43223', '43224', '43227', '43228', '43229', '43230', '43231', '43232', '43235', '43240'];
    var zipMsg = $('#zip-msg');
    zipForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('#zip-input').value.trim();
      zipMsg.className = 'zip-msg';
      if (!/^\d{5}$/.test(v)) {
        zipMsg.classList.add('no');
        zipMsg.textContent = 'Please enter a 5-digit ZIP code.';
      } else if (ZIPS.indexOf(v) !== -1) {
        zipMsg.classList.add('ok');
        zipMsg.textContent = 'Yes — ' + v + ' is in our same-day service area.';
      } else {
        zipMsg.classList.add('no');
        zipMsg.textContent = v + ' is outside our regular area. Call us — we may still be able to help.';
      }
    });
  }

  /* ---------- FAQ: keep one answer open at a time ---------- */
  var faqs = $$('.faq details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
