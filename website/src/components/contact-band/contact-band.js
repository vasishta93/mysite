import { html } from '../../lib/html.js';
import { button } from '../button/button.js';

/** Closing call to action for the home page: big mint headline, booking button and email fallback. */
export const contactBand = ({ id, eyebrow, title, text, action, email }) => html`<section id="${id}" class="section contact-band surface-ink">
<div class="wrap"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2><p>${text}</p>${button(action)}<p>or email <a href="mailto:${email}">${email}</a></p></div>
</section>`;
