/* Loomhaus demo store — inline SVG product illustrations.
   No photographs: every "product photo" is drawn here, in one consistent style,
   and recoloured from the selected variant. */
(function (root) {
  'use strict';
  var uid = 0;

  function rgb(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function hex(a) { return '#' + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function mix(a, b, t) { var x = rgb(a), y = rgb(b); return hex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]); }
  function lum(h) {
    var c = rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function tones(h) {
    var light = lum(h) > 0.4;
    return {
      base: h,
      hi: mix(h, '#ffffff', light ? 0.38 : 0.16),
      lo: mix(h, '#2a2118', light ? 0.13 : 0.28),
      deep: mix(h, '#2a2118', light ? 0.32 : 0.5),
      line: light ? mix(h, '#2a2118', 0.45) : mix(h, '#ffffff', 0.42),
      accent: light ? '#a4502f' : mix(h, '#ffffff', 0.72)
    };
  }
  function backdrop(h) {
    var l = lum(h);
    if (l > 0.7) return '#e2d7c4';
    if (l < 0.08) return mix(h, '#f3ecdf', 0.86);
    return mix(h, '#f5efe3', 0.8);
  }

  function defs(id, t, texture, scale) {
    var pat;
    if (texture === 'waffle') {
      pat = '<pattern id="t' + id + '" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="scale(' + scale + ')">' +
        '<rect x="1.5" y="1.5" width="9" height="9" rx="1.5" fill="' + t.deep + '" fill-opacity=".1" stroke="' + t.line + '" stroke-opacity=".42" stroke-width=".8"/></pattern>';
    } else if (texture === 'herringbone') {
      pat = '<pattern id="t' + id + '" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="scale(' + scale + ')">' +
        '<path d="M0 6L6 0L12 6M0 12L6 6L12 12" fill="none" stroke="' + t.line + '" stroke-width="1" opacity=".4"/></pattern>';
    } else {
      pat = '<pattern id="t' + id + '" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="scale(' + scale + ')">' +
        '<path d="M0 .5H5M.5 0V5" fill="none" stroke="' + t.line + '" stroke-width=".5" opacity=".3"/></pattern>';
    }
    return '<defs>' +
      '<linearGradient id="g' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + t.hi + '"/><stop offset=".5" stop-color="' + t.base + '"/><stop offset="1" stop-color="' + t.lo + '"/></linearGradient>' +
      '<linearGradient id="h' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + t.hi + '"/><stop offset=".4" stop-color="' + t.base + '"/><stop offset="1" stop-color="' + t.lo + '"/></linearGradient>' +
      '<radialGradient id="r' + id + '" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="' + t.hi + '"/><stop offset=".55" stop-color="' + t.base + '"/><stop offset="1" stop-color="' + t.lo + '"/></radialGradient>' +
      pat + '</defs>';
  }

  function label(x, y, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
      '<rect width="84" height="26" rx="1.5" fill="#f7f1e5" stroke="#c9bb9d" stroke-width=".8"/>' +
      '<rect x="3" y="3" width="78" height="20" fill="none" stroke="#b9a988" stroke-width=".6" stroke-dasharray="2 2.5"/>' +
      '<text x="42" y="17" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" font-size="8.5" letter-spacing="2.6" fill="#4a4034">LOOMHAUS</text></g>';
  }

  /* A neat stack of folded cloth on a shelf. */
  function stack(id, t, o, bgc) {
    var n = o.layers, h = o.thick, step = h - 2, total = n * step + 2;
    var baseY = Math.round(262 + total / 2), w = 252, out = '';
    out += '<rect y="' + (baseY - 6) + '" width="400" height="' + (506 - baseY) + '" fill="' + mix(bgc, '#2a2118', 0.07) + '"/>';
    out += '<ellipse cx="200" cy="' + (baseY + 5) + '" rx="158" ry="13" fill="#2a2118" opacity=".14"/>';
    var topY = baseY;
    for (var i = 0; i < n; i++) {
      var lw = w - (i % 2) * 16 - i * 5, x = 200 - lw / 2 + ((i % 2) ? 6 : -4), y = baseY - (i + 1) * step - 2, r = h * 0.42;
      topY = y;
      if (i > 0) out += '<ellipse cx="' + (x + lw / 2) + '" cy="' + (y + h - 1) + '" rx="' + (lw / 2 - 6) + '" ry="5" fill="#2a2118" opacity=".16"/>';
      out += '<rect x="' + x + '" y="' + y + '" width="' + lw + '" height="' + h + '" rx="' + r + '" fill="url(#g' + id + ')"/>';
      out += '<rect x="' + x + '" y="' + y + '" width="' + lw + '" height="' + h + '" rx="' + r + '" fill="url(#t' + id + ')"/>';
      if (o.stripe) {
        out += '<rect x="' + (x + lw - 66) + '" y="' + (y + 1) + '" width="6" height="' + (h - 2) + '" fill="' + t.accent + '" opacity=".72"/>';
        out += '<rect x="' + (x + lw - 54) + '" y="' + (y + 1) + '" width="2" height="' + (h - 2) + '" fill="' + t.accent + '" opacity=".72"/>';
      }
      /* hairpin fold line: reads as cloth folded back on itself */
      var a = h * 0.14, fx = x + h * 0.55;
      out += '<path d="M' + (x + lw - 7) + ' ' + (y + h * 0.36) + 'H' + fx + 'a' + a + ' ' + a + ' 0 0 0 0 ' + (a * 2) + 'H' + (x + lw - 7) + '" fill="none" stroke="' + t.deep + '" stroke-width="1.3" stroke-linecap="round" opacity=".5"/>';
      out += '<path d="M' + (x + lw * 0.1) + ' ' + (y + 3) + 'H' + (x + lw * 0.9) + '" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".34"/>';
    }
    if (o.band) {
      out += '<rect x="191" y="' + (topY - 1) + '" width="18" height="' + (baseY - topY + 1) + '" fill="#cdb891"/>';
      out += '<path d="M191 ' + (topY - 1) + 'V' + baseY + 'M209 ' + (topY - 1) + 'V' + baseY + '" stroke="#a8926a" stroke-width=".8" opacity=".7"/>';
      out += label(158, Math.round((topY + baseY) / 2 - 13), 0);
    }
    return out;
  }

  /* Two plump pillows leaning on a shelf. */
  function pillowPath(x, y, w, h) {
    return 'M' + (x + 14) + ' ' + (y + 10) + 'Q' + (x + w / 2) + ' ' + (y - 5) + ' ' + (x + w - 14) + ' ' + (y + 10) +
      'Q' + (x + w + 3) + ' ' + (y + h / 2) + ' ' + (x + w - 14) + ' ' + (y + h - 10) +
      'Q' + (x + w / 2) + ' ' + (y + h + 6) + ' ' + (x + 14) + ' ' + (y + h - 10) +
      'Q' + (x - 3) + ' ' + (y + h / 2) + ' ' + (x + 14) + ' ' + (y + 10) + 'Z';
  }
  function pillow(id, t, x, y, w, h) {
    var d = pillowPath(x, y, w, h);
    return '<path d="' + d + '" fill="url(#r' + id + ')"/><path d="' + d + '" fill="url(#t' + id + ')"/>' +
      '<path d="' + pillowPath(x + 15, y + 15, w - 30, h - 30) + '" fill="none" stroke="' + t.line + '" stroke-width="1" stroke-dasharray="3 4" opacity=".55"/>' +
      '<path d="M' + (x + 44) + ' ' + (y + 40) + 'q22 16 52 12M' + (x + w - 50) + ' ' + (y + h - 44) + 'q-26 -12 -54 -6" fill="none" stroke="' + t.deep + '" stroke-width="2" stroke-linecap="round" opacity=".16"/>';
  }
  function pillows(id, t, bgc) {
    var out = '<rect y="392" width="400" height="108" fill="' + mix(bgc, '#2a2118', 0.07) + '"/>';
    out += '<ellipse cx="200" cy="402" rx="160" ry="13" fill="#2a2118" opacity=".14"/>';
    out += '<g transform="rotate(-8 215 235)">' + pillow(id, t, 98, 138, 226, 168) + '</g>';
    out += '<ellipse cx="196" cy="398" rx="124" ry="9" fill="#2a2118" opacity=".12"/>';
    out += pillow(id, t, 66, 226, 262, 172);
    return out;
  }

  /* Cloth draped over a wooden rail. */
  function drape(id, t, o) {
    var front = 'M112 104Q200 97 288 104L294 404Q200 414 106 404Z', out = '';
    out += '<path d="M128 114H292L297 322Q212 330 123 322Z" fill="' + t.deep + '"/>';
    out += '<rect x="52" y="103" width="296" height="13" rx="6.5" fill="#b08d63"/>';
    out += '<rect x="56" y="105" width="288" height="3" rx="1.5" fill="#fff" opacity=".28"/>';
    out += '<circle cx="52" cy="109.5" r="8" fill="#8f6f49"/><circle cx="348" cy="109.5" r="8" fill="#8f6f49"/>';
    out += '<clipPath id="c' + id + '"><path d="' + front + '"/></clipPath>';
    if (o.fringe) {
      for (var x = 110; x <= 290; x += 6) {
        var by = 404 + 5 * (1 - Math.pow((x - 200) / 94, 2)), j = ((x * 37) % 5) - 2;
        out += '<path d="M' + x + ' ' + (by - 1).toFixed(1) + 'l' + j + ' 19" stroke="' + t.lo + '" stroke-width="1.7" stroke-linecap="round"/>';
      }
    }
    out += '<path d="' + front + '" fill="url(#h' + id + ')"/>';
    out += '<g clip-path="url(#c' + id + ')">';
    out += '<rect x="100" y="96" width="200" height="324" fill="url(#t' + id + ')"/>';
    if (o.stripe) {
      out += '<rect x="100" y="340" width="200" height="9" fill="' + t.accent + '" opacity=".74"/><rect x="100" y="356" width="200" height="3" fill="' + t.accent + '" opacity=".74"/>';
      out += '<rect x="100" y="142" width="200" height="3" fill="' + t.accent + '" opacity=".74"/>';
    }
    out += '<path d="M158 112C152 210 166 316 156 412" fill="none" stroke="' + t.deep + '" stroke-width="7" opacity=".1"/>';
    out += '<path d="M236 112C244 220 230 320 240 412" fill="none" stroke="' + t.deep + '" stroke-width="9" opacity=".09"/>';
    out += '<path d="M196 112C192 220 202 320 196 412" fill="none" stroke="#fff" stroke-width="10" opacity=".1"/>';
    out += '<rect x="100" y="98" width="200" height="16" fill="#fff" opacity=".16"/>';
    out += '<path d="M104 392Q200 402 296 392V420H104Z" fill="' + t.deep + '" opacity=".1"/>';
    out += '</g>';
    return out;
  }

  /* Close-up of the weave with a turned corner and woven label. */
  function detail(id, t, o, bgc) {
    var fab = 'M0 0H400V340L240 500H0Z', out = '';
    out += '<path d="' + fab + '" fill="url(#h' + id + ')"/><path d="' + fab + '" fill="url(#t' + id + ')"/>';
    if (o.stripe) out += '<rect y="64" width="400" height="16" fill="' + t.accent + '" opacity=".72"/><rect y="90" width="400" height="5" fill="' + t.accent + '" opacity=".72"/>';
    out += '<path d="M-20 150C120 108 260 200 420 138" fill="none" stroke="' + t.deep + '" stroke-width="28" opacity=".09"/>';
    out += '<path d="M-20 296C100 258 220 330 330 288" fill="none" stroke="#fff" stroke-width="20" opacity=".12"/>';
    out += '<path d="M230 500L400 330L226 328Z" fill="#2a2118" opacity=".16"/>';
    out += '<path d="M240 500L400 340H240Z" fill="' + t.hi + '"/><path d="M240 500L400 340H240Z" fill="url(#t' + id + ')" opacity=".6"/>';
    out += '<path d="M240 500L400 340" stroke="' + t.deep + '" stroke-width="1" opacity=".35"/>';
    out += label(52, 396, -5);
    return out;
  }

  /* render(product, colourId, view, opts) -> SVG string.
     view: 0 main · 1 weave detail · 2 alternate arrangement */
  function render(p, colourId, view, opts) {
    opts = opts || {};
    var colours = root.LH.COLOURS, c = colours[colourId] || colours[p.colours[0]];
    var t = tones(c.hex), bgc = backdrop(c.hex), id = ++uid, o = p.art;
    var kind = o.main;
    if (view === 1) kind = 'detail';
    else if (view === 2) kind = (o.main === 'stack') ? 'drape' : 'stack';
    var scale = kind === 'detail' ? 3.2 : (p.texture === 'waffle' ? 1 : 1.15);
    var body;
    if (kind === 'stack') body = stack(id, t, o, bgc);
    else if (kind === 'pillows') body = pillows(id, t, bgc);
    else if (kind === 'drape') body = drape(id, t, o);
    else body = detail(id, t, o, bgc);
    var a11y = opts.decorative ? ' aria-hidden="true" focusable="false"' : ' role="img" aria-label="' + String(opts.label || (p.name + ' in ' + c.name)).replace(/"/g, '&quot;') + '"';
    return '<svg class="art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"' + a11y + '>' +
      defs(id, t, p.texture, scale) + '<rect width="400" height="500" fill="' + bgc + '"/>' + body + '</svg>';
  }

  var api = { render: render, backdrop: backdrop, VIEW_NAMES: ['Product view', 'Weave close-up', 'Alternate view'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.LHArt = api;
})(typeof window !== 'undefined' ? window : globalThis);
