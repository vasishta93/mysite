import { html } from '../../lib/html.js';

/** Tilted 2×2 board of figures; the second cell is mint. Sits on dark surfaces. */
export const metrics = (items) => html`<div class="metrics">${items.map(({ num, label }) => html`<div><strong>${num}</strong><span>${label}</span></div>`)}</div>`;
