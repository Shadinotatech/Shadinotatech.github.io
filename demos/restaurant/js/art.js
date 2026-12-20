/* Ember & Rye — dish illustrations, drawn as inline SVG (no image files).
   One consistent style: 120×120 viewBox, flat colour, fine ink outline. */
(function (root) {
  'use strict';

  var INK = '#2b2320', PLATE = '#fbf6ec', RIM = '#dccdb2';
  var S = ' stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"';

  function at(x, y, r, inner) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')">' + inner + '</g>';
  }
  function dots(list, r, fill) {
    return list.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + fill + '"/>'; }).join('');
  }
  function shadow() { return '<ellipse cx="62" cy="65" rx="52" ry="51" fill="#2b2320" opacity=".13"/>'; }
  function plate() {
    return shadow() + '<circle cx="60" cy="60" r="52" fill="' + PLATE + '"' + S + '/>' +
      '<circle cx="60" cy="60" r="42" fill="none" stroke="' + RIM + '" stroke-width="1.1"/>';
  }
  function sprig(x, y, r, len, col) {
    var s = '<path d="M0 0L' + len + ' 0" fill="none" stroke="' + col + '" stroke-width="1.3" stroke-linecap="round"/>';
    for (var i = 3; i < len; i += 4) {
      s += '<path d="M' + i + ' 0l3 -4M' + i + ' 0l3 4" fill="none" stroke="' + col + '" stroke-width="1.1" stroke-linecap="round"/>';
    }
    return at(x, y, r, s);
  }
  function leaf(x, y, r, col) {
    return at(x, y, r, '<path d="M0 -7C5 -5 6 3 0 8C-6 3 -5 -5 0 -7Z" fill="' + (col || '#4f7a3a') + '"' + S + '/><path d="M0 -4V5" fill="none" stroke="#2f4f22" stroke-width=".8"/>');
  }
  function citrus(x, y, r, rind, flesh) {
    var s = '<circle r="' + r + '" fill="' + rind + '"' + S + '/><circle r="' + (r - 2.4) + '" fill="' + flesh + '"/>';
    for (var a = 0; a < 6; a++) {
      var t = a * Math.PI / 3;
      s += '<path d="M0 0L' + ((r - 3) * Math.cos(t)).toFixed(1) + ' ' + ((r - 3) * Math.sin(t)).toFixed(1) + '" stroke="' + rind + '" stroke-width=".9"/>';
    }
    return at(x, y, 0, s);
  }

  /* ---------- pizza ---------- */
  var SPOTS = [[60, 35], [41, 46], [79, 46], [34, 66], [60, 60], [86, 66], [45, 83], [75, 83], [60, 88]];
  var TOP = {
    mozz: function (i) { return '<ellipse rx="8" ry="6.5" transform="rotate(' + (i * 40) + ')" fill="#fdf6e3" stroke="#2b2320" stroke-opacity=".45" stroke-width="1"/>'; },
    taleggio: function (i) { return '<ellipse rx="8" ry="6" transform="rotate(' + (i * 55) + ')" fill="#f6e3a8" stroke="#2b2320" stroke-opacity=".45" stroke-width="1"/>'; },
    basil: function (i) { return leaf(0, 0, i * 47); },
    sopp: function () { return '<circle r="7" fill="#a8321f"' + S + '/>' + dots([[-2, -2], [2.5, 1], [-1, 3]], 1.1, '#e0957a'); },
    jalapeno: function () { return '<circle r="5" fill="#cfe0a0" stroke="#4f7a3a" stroke-width="2.2"/>' + dots([[-1.5, -1], [1.5, .5], [0, 2]], .8, '#f3ecc8'); },
    brisket: function (i) { return '<g transform="rotate(' + (i * 35) + ')"><rect x="-8.5" y="-4.5" width="17" height="9" rx="3" fill="#6b3d26"' + S + '/><path d="M-5 -1h10M-4 2h8" stroke="#3d2114" stroke-width=".9" fill="none"/></g>'; },
    mushroom: function (i) { return '<g transform="rotate(' + (i * 50 - 20) + ')"><rect x="-2.2" y="0" width="4.4" height="6.5" rx="1.5" fill="#eadbc2"' + S + '/><path d="M-8 1a8 7 0 0 1 16 0z" fill="#b99670"' + S + '/></g>'; },
    zucchini: function () { return '<circle r="6.5" fill="#dfe9b4" stroke="#5b8a3a" stroke-width="1.6"/>' + dots([[-2, -1], [2, -1], [0, 2.4]], .8, '#b8cc84'); },
    onion: function (i) { return '<g transform="rotate(' + (i * 60) + ')"><path d="M-7 2a7 7 0 0 1 14 0M-4 3a4 4 0 0 1 8 0" fill="none" stroke="#b8507a" stroke-width="1.6" stroke-linecap="round"/></g>'; },
    pepita: function (i) { return '<g transform="rotate(' + (i * 70) + ')"><ellipse cx="-4" cy="-2" rx="3.2" ry="1.7" fill="#4f7a3a"/><ellipse cx="4" cy="2" rx="3.2" ry="1.7" fill="#6f9a4a"/><ellipse cx="1" cy="-5" rx="3" ry="1.5" fill="#4f7a3a"/></g>'; }
  };
  function pizza(a) {
    var s = shadow() + '<circle cx="60" cy="60" r="52" fill="#dba565"' + S + '/>';
    for (var i = 0; i < 14; i++) {
      var t = i * 0.449 + 0.3, rr = 47.5;
      s += '<ellipse cx="' + (60 + rr * Math.cos(t)).toFixed(1) + '" cy="' + (60 + rr * Math.sin(t)).toFixed(1) + '" rx="' + (i % 3 === 0 ? 3.4 : 2) + '" ry="1.5" transform="rotate(' + ((t * 180 / Math.PI) + 90).toFixed(0) + ' ' + (60 + rr * Math.cos(t)).toFixed(1) + ' ' + (60 + rr * Math.sin(t)).toFixed(1) + ')" fill="#5a3a22" opacity="' + (i % 2 ? '.75' : '.45') + '"/>';
    }
    s += '<circle cx="60" cy="60" r="42.5" fill="' + a.base + '" stroke="#2b2320" stroke-opacity=".35" stroke-width="1"/>';
    s += '<path d="M60 18V102M23.6 39L96.4 81M23.6 81L96.4 39" stroke="#2b2320" stroke-opacity=".16" stroke-width="1" fill="none"/>';
    (a.top || []).forEach(function (name, idx) {
      var p = SPOTS[idx % SPOTS.length];
      if (TOP[name]) { s += at(p[0], p[1], 0, TOP[name](idx)); }
    });
    if (a.drizzle) {
      s += '<path d="M28 52c10-8 16 8 26 0s14 10 24 2 12 6 16 2M30 74c10 6 14-8 24-2s14-8 24-2 10 4 14 0" fill="none" stroke="#eaa92a" stroke-width="2" stroke-linecap="round"/>';
      s += dots([[50, 40], [70, 62], [38, 60], [66, 76], [82, 54]], 1, '#7a1d10');
    }
    return s;
  }

  /* ---------- plates ---------- */
  var FOOD = {
    olives: function () {
      var s = plate() + '<circle cx="60" cy="60" r="35" fill="#c7663a"' + S + '/><circle cx="60" cy="60" r="29" fill="#8f4424"/>';
      [[49, 49, 20, '#7d8a3c'], [64, 45, -30, '#3d2f3a'], [74, 57, 40, '#7d8a3c'], [59, 61, 0, '#3d2f3a'], [45, 64, -20, '#7d8a3c'],
        [68, 72, 25, '#7d8a3c'], [54, 76, -40, '#3d2f3a'], [77, 70, 10, '#3d2f3a']].forEach(function (o) {
        s += at(o[0], o[1], o[2], '<ellipse rx="7" ry="5.4" fill="' + o[3] + '"' + S + '/><path d="M-3.5 -2q3 -2 6 -.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1" stroke-linecap="round"/>');
      });
      s += '<path d="M40 56q9 -12 22 -6" fill="none" stroke="#f0a13a" stroke-width="3.2" stroke-linecap="round"/>';
      s += sprig(56, 84, -62, 26, '#dfe9b4');
      s += dots([[70, 50], [52, 56], [62, 70]], 1, '#e8632b');
      return s;
    },
    bread: function () {
      var slice = '<path d="M-17 5c-4-13 4-21 17-21s21 8 17 21c-1 4-4 5-6 5h-22c-2 0-5-1-6-5z" fill="#c4833f"' + S + '/>' +
        '<path d="M-13 4c-3-10 3-16 13-16s16 6 13 16c-.6 2.4-2.4 3-4 3h-18c-1.600 0-3.400-.6-4-3z" fill="#f4e2b8"/>' +
        '<path d="M-7 -4l4 3M3 -6l5 2M-3 3l5 1" stroke="#b9853f" stroke-width="1.1" stroke-linecap="round" fill="none"/>' +
        '<path d="M-12 -9l5 -3M8 -12l5 3" stroke="#5a3a22" stroke-width="1.4" stroke-linecap="round" fill="none" opacity=".7"/>';
      return plate() + at(45, 50, -22, slice) + at(72, 48, 16, slice) + at(56, 74, 4, slice) +
        '<circle cx="85" cy="78" r="12.5" fill="#fff"' + S + '/><ellipse cx="85" cy="78" rx="8.5" ry="6" fill="#f7e29a"' + S + '/>' +
        dots([[82, 77], [86, 80], [88, 76]], .8, '#7a5a2a');
    },
    shishitos: function () {
      var pep = '<path d="M-15 0c2-7 11-9 20-6 5 2 10 4 11 7-6 4-15 6-23 4-4-1-8-2-8-5z" fill="#6f9a3c"' + S + '/>' +
        '<path d="M-15 0l-5 -2.500" stroke="#3f5a22" stroke-width="2.2" stroke-linecap="round"/>' +
        '<ellipse cx="2" cy="-.5" rx="3.6" ry="1.6" fill="#2b3518" opacity=".6"/><ellipse cx="9" cy="2" rx="2" ry="1" fill="#2b3518" opacity=".5"/>';
      var s = plate();
      [[47, 42, -28], [72, 42, 22], [40, 62, 12], [63, 58, -12], [82, 64, 62], [52, 79, 26], [72, 82, -24]].forEach(function (p) { s += at(p[0], p[1], p[2], pep); });
      s += at(33, 80, -30, '<path d="M-9 0a9 9 0 0 1 18 0z" fill="#cfe07a"' + S + '/><path d="M0 0v-7M0 0l-5 -5M0 0l5 -5" stroke="#8aa33a" stroke-width=".9"/>');
      s += dots([[56, 48], [78, 54], [46, 70], [64, 70], [60, 36], [86, 76], [38, 50]], 1, '#f3e6c0');
      return s;
    },
    carrots: function () {
      var c = '<path d="M-24 -4.500c15-2 32 0 47 4.500-15 4.500-32 6.500-47 4.500-3.400-1-3.400-8 0-9z" fill="#e2792e"' + S + '/>' +
        '<path d="M-24 0l-7 -4M-24 0l-8 0M-24 0l-7 4" stroke="#4f7a3a" stroke-width="1.6" stroke-linecap="round" fill="none"/>' +
        '<path d="M-10 -3v6M2 -2.500v5M12 -1.500v3" stroke="#6b2f12" stroke-width="1.3" stroke-linecap="round" opacity=".6" fill="none"/>';
      var s = plate() + '<path d="M26 64c4-18 24-28 44-24 15 3 24 15 20 28-5 15-26 22-44 18-13-3-23-11-20-22z" fill="#fffaf0" stroke="' + RIM + '" stroke-width="1.2"/>';
      s += at(60, 46, -12, c) + at(63, 57, 5, c) + at(58, 68, -5, c) + at(64, 79, 12, c);
      s += dots([[40, 52], [84, 48], [46, 80], [82, 70], [70, 40]], 1.6, '#eaa92a');
      s += dots([[36, 62], [50, 40], [88, 60], [74, 88], [44, 72], [78, 78]], 1, '#7a5a2a');
      s += dots([[42, 60], [86, 54], [56, 88]], 1.2, '#8aa34a');
      return s;
    },
    croquettes: function () {
      var s = plate() + '<circle cx="60" cy="61" r="11" fill="#f3df9a"' + S + '/>' + dots([[57, 59], [62, 63], [63, 58], [58, 64]], 1, '#a5761e');
      [[41, 44], [79, 44], [38, 74], [82, 74], [60, 86], [60, 34]].forEach(function (p, i) {
        s += at(p[0], p[1], i * 40, '<circle r="11.5" fill="#c98a3c"' + S + '/>' + dots([[-4, -3], [3, -5], [5, 2], [-2, 5], [-6, 2], [1, 0]], 1, '#9a6222') +
          '<path d="M-6 -6q4 -3 8 -2" fill="none" stroke="#f0c98a" stroke-width="1.2" stroke-linecap="round"/>');
      });
      return s;
    },
    chicken: function () {
      var s = plate();
      s += '<path d="M72 76c8-4 16 0 18 6s-4 12-12 12-12-6-12-10 2-6 6-8z" fill="#7d9a3a"' + S + '/>' + dots([[76, 82], [82, 86], [80, 79], [74, 88]], 1, '#3f5a22');
      s += '<path d="M30 56c0-15 13-25 30-25s28 10 28 23c0 14-12 24-31 24-14 0-27-8-27-22z" fill="#c9812f"' + S + '/>';
      s += '<path d="M40 46q10 -9 24 -8M70 42q8 3 11 10" fill="none" stroke="#efb66a" stroke-width="1.6" stroke-linecap="round"/>';
      s += '<path d="M44 58l6 -6M52 62l7 -7M62 64l7 -7M72 62l5 -5M46 66l4 -4" stroke="#5a2f12" stroke-width="1.3" stroke-linecap="round" opacity=".65" fill="none"/>';
      s += at(44, 80, -32, '<rect x="-22" y="-2.500" width="14" height="5" rx="2.500" fill="#f6ecd8"' + S + '/><ellipse rx="14" ry="9" fill="#b86f28"' + S + '/><path d="M-6 -3q6 -3 12 0" fill="none" stroke="#efb66a" stroke-width="1.4" stroke-linecap="round"/>');
      s += citrus(86, 40, 10.500, '#d9a21e', '#f8e58a') + '<path d="M78 34a10.500 10.500 0 0 1 14 -2" fill="none" stroke="#5a3a22" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
      return s;
    },
    steak: function () {
      var sl = '<rect x="-6.500" y="-14" width="13" height="28" rx="5.500" fill="#5c3423"' + S + '/><rect x="-3.600" y="-10.500" width="7.200" height="21" rx="3.200" fill="#d06a5c"/>';
      var s = plate();
      [[50, 84, -70], [58, 88, 80], [66, 82, -85], [74, 88, 70], [82, 80, -60], [44, 90, 85], [70, 78, 60]].forEach(function (f) {
        s += at(f[0], f[1], f[2], '<rect x="-10" y="-2" width="20" height="4" rx="1" fill="#edc254"' + S + '/>');
      });
      [[36, 56, -20], [47, 52, -13], [58, 50, -6], [69, 50, 2], [80, 53, 10]].forEach(function (p) { s += at(p[0], p[1], p[2], sl); });
      s += '<path d="M34 44q24 -10 50 -2" fill="none" stroke="#5f8a2c" stroke-width="3.400" stroke-linecap="round" stroke-dasharray="1 5"/>';
      s += dots([[42, 48], [54, 44], [66, 43], [78, 46], [60, 56], [48, 60]], 1.300, '#7da33a');
      return s;
    },
    fish: function () {
      var s = '<rect x="12" y="29" width="100" height="68" rx="7" fill="#2b2320" opacity=".13"/>' +
        '<rect x="10" y="26" width="100" height="68" rx="7" fill="#bd8755"' + S + '/>' +
        '<path d="M18 38h84M18 50q40 -4 84 0M18 62h84M18 74q42 4 84 0M18 84h84" fill="none" stroke="#8f5f36" stroke-width="1" opacity=".7"/>' +
        '<circle cx="100" cy="36" r="2.400" fill="#8f5f36"/>';
      s += '<path d="M22 62c8-17 32-24 54-18 9 2.500 16 8 18 14-7 11-24 20-46 18-13-1-22-6-26-14z" fill="#f3cfa6"' + S + '/>';
      s += '<path d="M36 52l6 18M46 48l6 22M56 46l6 24M66 46l5 22M76 48l4 16" fill="none" stroke="#c98a5a" stroke-width="1.200" stroke-linecap="round"/>';
      s += '<path d="M30 60q12 -8 26 -2t30 -2" fill="none" stroke="#c9872f" stroke-width="2" stroke-linecap="round"/>';
      s += dots([[42, 60], [54, 66], [64, 56], [72, 64], [50, 54], [82, 60]], 1.900, '#6f7d3a');
      s += citrus(92, 80, 9.500, '#d9a21e', '#f8e58a');
      s += sprig(22, 84, -18, 22, '#3f6b2f');
      return s;
    },
    cauliflower: function () {
      var s = plate() + '<circle cx="60" cy="61" r="33" fill="#f1e3c0" stroke="' + RIM + '" stroke-width="1"/>';
      [[48, 52, 13], [66, 47, 14], [77, 60, 12], [57, 67, 14], [71, 74, 11], [44, 68, 11], [60, 56, 10]].forEach(function (c) {
        s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#f3e2ae"' + S + '/>';
        s += '<path d="M' + (c[0] - 6) + ' ' + (c[1] - 5) + 'q6 -6 12 -1" fill="none" stroke="#6b3d1a" stroke-width="2.200" stroke-linecap="round" opacity=".7"/>';
      });
      s += '<path d="M34 76q10 8 20 0t20 0 14 -2" fill="none" stroke="#fffaf0" stroke-width="2.400" stroke-linecap="round"/>';
      s += dots([[40, 44], [84, 46], [86, 76], [50, 86], [70, 36], [36, 60], [64, 88]], 2, '#b3243a');
      s += dots([[52, 38], [90, 62], [42, 80], [76, 86], [58, 78]], 1.300, '#8aa34a');
      return s;
    },
    rigatoni: function () {
      var tube = '<rect x="-9" y="-4.500" width="18" height="9" rx="2.500" fill="#f3d38e"' + S + '/><path d="M-5 -4.500v9M-1 -4.500v9M3 -4.500v9" stroke="#c99a4a" stroke-width=".9" fill="none"/><ellipse cx="8" cy="0" rx="1.800" ry="3" fill="#b8612e"/>';
      var s = plate() + '<circle cx="60" cy="60" r="37" fill="#e08355"' + S + '/>';
      [[44, 46, 20], [64, 42, -30], [80, 54, 70], [50, 62, -60], [68, 60, 10], [82, 72, -20], [44, 78, 40], [62, 80, -10], [36, 62, 80], [58, 50, 50]].forEach(function (p) { s += at(p[0], p[1], p[2], tube); });
      s += leaf(60, 66, 30) + leaf(68, 70, 100);
      s += dots([[50, 40], [74, 46], [40, 54], [72, 84], [54, 74], [86, 62]], 1, '#8c1d10');
      s += dots([[46, 56], [66, 50], [76, 66], [52, 86], [60, 38]], 1.200, '#fff6dc');
      return s;
    },
    cheesecake: function () {
      var w = 'M30 84L66 28a52 52 0 0 1 32 38z';
      var s = plate() + '<path d="' + w + '" fill="#f4dc9e"' + S + '/>';
      s += '<g transform="translate(-3 -6)"><path d="' + w + '" fill="#6f3c22"' + S + '/>' +
        '<path d="M56 50q10 -10 22 -4q8 6 2 16q-10 8 -22 2q-6 -6 -2 -14z" fill="#8f5530" opacity=".8"/>' +
        '<path d="M62 54q6 -4 12 0q2 6 -4 8q-8 0 -8 -8z" fill="#b87a42" opacity=".7"/>' +
        '<path d="M44 72q8 -4 14 0" fill="none" stroke="#3d1f10" stroke-width="2" stroke-linecap="round" opacity=".6"/></g>';
      s += '<path d="M28 44q6 -10 16 -12" fill="none" stroke="#b9722a" stroke-width="2.600" stroke-linecap="round"/>' + dots([[34, 52], [42, 36]], 1.800, '#b9722a');
      return s;
    },
    cookie: function () {
      var s = '<ellipse cx="58" cy="62" rx="46" ry="45" fill="#2b2320" opacity=".13"/>';
      s += '<rect x="90" y="54" width="30" height="10" rx="5" transform="rotate(38 90 59)" fill="#2f2a27"' + S + '/>';
      s += '<circle cx="56" cy="58" r="45" fill="#2f2a27"' + S + '/><circle cx="56" cy="58" r="40" fill="#1f1b19"/>';
      s += '<circle cx="56" cy="58" r="37" fill="#c98d52"' + S + '/>';
      [[40, 44, 20], [66, 38, 50], [78, 58, 10], [46, 70, 70], [64, 80, 30], [34, 58, 0]].forEach(function (c) {
        s += at(c[0], c[1], c[2], '<rect x="-3.500" y="-3" width="7" height="6" rx="1.500" fill="#4a2a1a"/>');
      });
      [[54, 52], [70, 66], [50, 84], [58, 34], [38, 76]].forEach(function (m) {
        s += '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="6.500" fill="#fff8ea"' + S + '/><circle cx="' + (m[0] - 1) + '" cy="' + (m[1] - 1) + '" r="3.400" fill="#c98a4a" opacity=".85"/>';
      });
      s += dots([[46, 56], [62, 60], [72, 48], [56, 72], [44, 36]], .9, '#fff');
      return s;
    },
    sorbet: function () {
      var s = plate() + '<circle cx="60" cy="60" r="33" fill="#e6dccb"' + S + '/><circle cx="60" cy="60" r="27" fill="#fbf6ec"/>';
      s += '<circle cx="51" cy="55" r="14.500" fill="#f4a66a"' + S + '/><path d="M42 50q5 -7 13 -6" fill="none" stroke="#fcd9b4" stroke-width="2" stroke-linecap="round"/>';
      s += '<circle cx="69" cy="66" r="14.500" fill="#ee9358"' + S + '/><path d="M60 62q5 -7 13 -6" fill="none" stroke="#fcd9b4" stroke-width="2" stroke-linecap="round"/>';
      s += leaf(62, 48, 35, '#5b8f4a') + leaf(68, 46, 80, '#5b8f4a');
      s += dots([[48, 62], [56, 50], [72, 72], [64, 70]], .9, '#b8612e');
      return s;
    }
  };

  /* ---------- drinks (side view, same line style) ---------- */
  function glass(top, wTop, wBot, fillTop, liquid) {
    var l = 60 - wTop / 2, r = 60 + wTop / 2, lb = 60 - wBot / 2, rb = 60 + wBot / 2, bottom = 102;
    var k = (fillTop - top) / (bottom - top);
    var fl = l + (lb - l) * k, fr = r + (rb - r) * k;
    return {
      back: '<ellipse cx="60" cy="105" rx="32" ry="5" fill="#2b2320" opacity=".13"/>' +
        '<path d="M' + l + ' ' + top + 'L' + r + ' ' + top + 'L' + rb + ' ' + bottom + 'L' + lb + ' ' + bottom + 'Z" fill="#ffffff" fill-opacity=".55"/>' +
        '<path d="M' + fl.toFixed(1) + ' ' + fillTop + 'L' + fr.toFixed(1) + ' ' + fillTop + 'L' + rb + ' ' + bottom + 'L' + lb + ' ' + bottom + 'Z" fill="' + liquid + '"/>',
      front: '<path d="M' + l + ' ' + top + 'L' + r + ' ' + top + 'L' + rb + ' ' + bottom + 'L' + lb + ' ' + bottom + 'Z" fill="none"' + S + '/>' +
        '<path d="M' + (l + 5) + ' ' + (top + 8) + 'L' + (lb + 4) + ' ' + (bottom - 10) + '" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round" fill="none"/>'
    };
  }
  function ice(x, y, r, size) {
    size = size || 13;
    return at(x, y, r, '<rect x="' + (-size / 2) + '" y="' + (-size / 2) + '" width="' + size + '" height="' + size + '" rx="2.500" fill="#fff" fill-opacity=".5" stroke="#2b2320" stroke-opacity=".4" stroke-width="1"/>');
  }
  var DRINK = {
    lemonade: function () {
      var g = glass(24, 42, 32, 36, '#f4dc72');
      return g.back + ice(54, 50, 12) + ice(66, 64, -15) + ice(55, 80, 25) +
        '<path d="M68 100L78 8" stroke="#e8632b" stroke-width="3" stroke-linecap="round"/>' +
        sprig(52, 44, -100, 34, '#4f7a3a') + g.front + citrus(81, 26, 10, '#e2b21e', '#f8e58a');
    },
    highball: function () {
      var g = glass(46, 54, 46, 58, '#c9812f');
      return g.back + ice(60, 78, 8, 26) +
        '<path d="M62 60q14 -22 24 -8q4 8 -6 8" fill="none" stroke="#f0902e" stroke-width="4.500" stroke-linecap="round"/>' +
        dots([[44, 70], [78, 66], [46, 90]], 1.300, '#f6d9a0') + g.front;
    },
    coldbrew: function () {
      var g = glass(24, 42, 32, 34, '#3a2418');
      return g.back +
        '<path d="M40.600 34L79.400 34L78 56q-6 6 -10 0t-8 4 -8 -2 -9 2z" fill="#f1dfc0"/>' +
        '<path d="M50 58q2 12 -2 22M62 60q-2 10 3 20M71 58q1 8 -2 14" fill="none" stroke="#c9a57a" stroke-width="2.400" stroke-linecap="round" opacity=".8"/>' +
        ice(55, 72, 14) + ice(65, 88, -20, 11) + g.front + dots([[52, 30], [60, 29], [68, 30]], 1, '#7a4a22');
    },
    sparkling: function () {
      var g = glass(30, 46, 38, 40, '#cfe9e6');
      var b = '';
      [[50, 90, 2], [56, 74, 1.500], [64, 84, 2.200], [70, 66, 1.500], [52, 58, 1.800], [66, 50, 1.300], [60, 96, 1.500], [72, 92, 1.300], [58, 46, 1.200]].forEach(function (p) {
        b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#fff" stroke="#2b2320" stroke-opacity=".45" stroke-width=".8"/>';
      });
      return g.back + ice(54, 68, 10, 12) + ice(67, 76, -18, 12) + b + g.front +
        at(82, 30, 35, '<path d="M-10 0a10 10 0 0 1 20 0z" fill="#9cc24a"' + S + '/><path d="M-7 0a7 7 0 0 1 14 0z" fill="#dff0a8"/><path d="M0 0v-6.500M0 0l-4.500 -4.500M0 0l4.500 -4.500" stroke="#9cc24a" stroke-width=".9"/>');
    }
  };

  function inner(a) {
    if (!a) { return plate(); }
    if (a.kind === 'pizza') { return pizza(a); }
    if (FOOD[a.kind]) { return FOOD[a.kind](); }
    if (DRINK[a.kind]) { return DRINK[a.kind](); }
    return plate();
  }

  function render(a) {
    return '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + inner(a) + '</svg>';
  }

  var api = { render: render };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  root.ER_ART = api;
})(typeof window !== 'undefined' ? window : globalThis);
