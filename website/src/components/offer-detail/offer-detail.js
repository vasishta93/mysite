import { html } from '../../lib/html.js';
import { button, linkAction } from '../button/button.js';

const block = (b) => (b.list ? html`<ul>${b.list.map((li) => html`<li>${li}</li>`)}</ul>` : html`<p>${b.p}</p>`);

/** One ruled block of an offer page: eyebrow, heading, then paragraphs or lists. */
export const offerDetail = ({ eyebrow, title, blocks }) => html`<section class="offer-detail"><p class="eyebrow">${eyebrow}</p><h2>${title}<span class="dot">.</span></h2>${blocks.map(block)}</section>`;

/** Closing block of an offer page: booking button, email and back link. */
export const offerNext = ({ eyebrow, title, text, action, email, back }) => html`<section class="offer-detail"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2><p>${text}</p>${button(action)}<p class="offer-detail-email">or email <a href="mailto:${email}">${email}</a></p>${linkAction(back)}</section>`;

/** Narrow column that holds the detail blocks. */
export const offerBody = (parts) => html`<div class="wrap offer-body">
${parts}
</div>`;
