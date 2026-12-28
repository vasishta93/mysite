import { html } from '../../lib/html.js';

/** Portrait beside the personal introduction. */
export const about = ({ eyebrow, portrait, title, paragraphs, location }) => html`<div class="about">
<div class="about-portrait"><p class="eyebrow">${eyebrow}</p><img src="${portrait.src}" alt="${portrait.alt}" width="${portrait.width}" height="${portrait.height}" loading="lazy"></div>
<div class="about-copy"><h2>${title}</h2>${paragraphs.map((p) => html`<p>${p}</p>`)}<p class="about-location">${location}</p></div>
</div>`;
