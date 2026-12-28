import { html } from '../../lib/html.js';
import { sectionHead } from '../section-head/section-head.js';
import { steps } from '../steps/steps.js';

/** Dark "how I work" band: section head beside the numbered steps, then practice areas and a next-step link. */
export const approach = ({ id, head, items, areas, next }) => html`<section id="${id}" class="section approach surface-ink">
<div class="wrap">
${sectionHead(head)}
${steps(items)}
<p class="approach-areas">${areas.join(' <span>✳</span> ')}</p>
<p class="approach-next">${next.text} <a href="${next.href}">${next.label}</a></p>
</div>
</section>`;
