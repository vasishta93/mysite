import { html } from '../../lib/html.js';
import { linkAction } from '../button/button.js';

/** Offer teaser from content/offers.js: duration, name, one-line teaser and a link to the offer page. */
export const offerCard = ({ duration, name, teaser, href }) => html`<article class="offer-card"><p class="eyebrow">${duration}</p><h3>${name}</h3><p>${teaser}</p>${linkAction({ label: 'See what’s included →', href })}</article>`;

/** Three-up grid of offer teasers. */
export const offerGrid = (offers) => html`<div class="offer-grid">${offers.map(offerCard)}</div>`;
