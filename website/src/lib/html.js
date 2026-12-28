// Tiny tagged-template helper shared by every component, shell and page.
// Values may be strings, numbers, arrays (joined) or null/false (skipped).
// Content strings are trusted, hand-authored HTML (entities already escaped).
const render = (v) =>
  v == null || v === false ? '' : Array.isArray(v) ? v.map(render).join('') : String(v);

export const html = (strings, ...values) =>
  strings.reduce((out, s, i) => out + s + (i < values.length ? render(values[i]) : ''), '');

/** Build an attribute string: attrs({ id: 'x', hidden: true, rel: null }) -> ' id="x" hidden' */
export const attrs = (o = {}) =>
  Object.entries(o)
    .filter(([, v]) => v != null && v !== false)
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${v}"`))
    .join('');

/** Join class names, skipping falsy entries. */
export const cx = (...c) => c.flat().filter(Boolean).join(' ');
