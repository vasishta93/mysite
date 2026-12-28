import { html } from '../../lib/html.js';

/** Section head: eyebrow, two-line h2 (second line in <em>) and an aside paragraph. */
export const sectionHead = ({ eyebrow, title, aside }) => html`<div class="section-head">
<div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div>
${aside && html`<p>${aside}</p>`}
</div>`;
