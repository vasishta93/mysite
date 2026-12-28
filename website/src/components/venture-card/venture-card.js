import { html } from '../../lib/html.js';

/** One of Vasishta's own ventures: logo plate, role, name, line and an index number. */
export const ventureCard = ({ name, role, text, logo, logoAlt }, i = 0) => html`<article class="venture-card surface-ink"><div class="venture-logo"><img src="${logo}" alt="${logoAlt}"></div><p class="eyebrow">${role}</p><h3>${name}</h3><p>${text}</p><span aria-hidden="true">0${i + 1}</span></article>`;

/** Two-up grid; the second card is slate. */
export const ventureGrid = (items) => html`<div class="venture-grid">${items.map(ventureCard)}</div>`;
