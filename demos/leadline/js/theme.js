// Theme preference: 'system' | 'light' | 'dark'. Kept outside the demo data so a reset leaves it alone.
const KEY = 'leadline:theme';
const mq = window.matchMedia('(prefers-color-scheme: dark)');
const subs = new Set();

export function getTheme() {
  try {
    const t = localStorage.getItem(KEY);
    return t === 'light' || t === 'dark' ? t : 'system';
  } catch {
    return 'system';
  }
}
export const resolved = () => (getTheme() === 'system' ? (mq.matches ? 'dark' : 'light') : getTheme());
export function applyTheme() {
  const r = resolved();
  document.documentElement.dataset.theme = r;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', r === 'dark' ? '#0b0b0d' : '#fafafa');
  subs.forEach((fn) => fn(r));
}
export function setTheme(t) {
  try {
    t === 'system' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, t);
  } catch {
    document.documentElement.dataset.theme = t === 'system' ? (mq.matches ? 'dark' : 'light') : t;
    subs.forEach((fn) => fn(document.documentElement.dataset.theme));
    return;
  }
  applyTheme();
}
export function onTheme(fn) {
  subs.add(fn);
  return () => subs.delete(fn);
}
mq.addEventListener('change', applyTheme);
