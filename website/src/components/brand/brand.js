import { html, cx } from '../../lib/html.js';

/** VC monogram link. tone: 'paper' (on dark) | 'ink' (on light). */
export const brand = ({ href = '#top', label = 'Vasishta, home', tone = 'paper' } = {}) =>
  html`<a class="${cx('brand', tone === 'ink' && 'brand--ink')}" href="${href}" aria-label="${label}"><img src="assets/vc-monogram.png" alt="" width="408" height="204"></a>`;
