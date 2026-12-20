// Hash routing: #/view, #/view/id, with an optional ?query for linkable filters.
export function parse(hash = location.hash) {
  const raw = hash.replace(/^#\/?/, '');
  const [path, qs = ''] = raw.split('?');
  let parts = [];
  try {
    parts = path.split('/').filter(Boolean).map(decodeURIComponent);
  } catch {
    parts = [];
  }
  return { name: parts[0] || 'dashboard', id: parts[1] || null, query: Object.fromEntries(new URLSearchParams(qs)) };
}
export function go(path) {
  location.hash = '#/' + path;
}
/** Update the query part in place (no history entry, no re-route). */
export function setQuery(q) {
  const r = parse();
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(q)) if (v != null && v !== '') p.set(k, v);
  const s = p.toString();
  history.replaceState(null, '', '#/' + r.name + (r.id ? '/' + encodeURIComponent(r.id) : '') + (s ? '?' + s : ''));
}
