import { html } from '../../lib/html.js';
import { button } from '../button/button.js';

/** Offer page hero (the page's h1): back link, duration, name, headline, lede and the booking button. */
export const offerHero = ({ back, duration, name, headline, lede, action }) => html`<section class="offer-hero surface-ink">
<div class="wrap"><a class="offer-hero-back" href="${back.href}">${back.label}</a><p class="eyebrow">${duration}</p><h1>${name}<span class="dot">.</span></h1><p class="offer-hero-headline">${headline}</p><p class="offer-hero-lede">${lede}</p>${button(action)}</div>
</section>`;
