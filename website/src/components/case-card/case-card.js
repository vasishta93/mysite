import { html } from '../../lib/html.js';
import { metrics } from '../metrics/metrics.js';

/** One client result, from content/cases.js: tags and logo (or a text mark), name, summary, AI note and four metrics. */
export const caseCard = ({ name, tags, logo, logoAlt, mark, summary, ai, metrics: items }) => html`<article class="case-card surface-ink">
<div class="case-card-top"><span>${tags}</span>${logo ? html`<img src="${logo}" alt="${logoAlt}">` : html`<span class="case-card-mark">${mark}</span>`}</div>
<h3>${name}</h3>
<p class="case-card-summary">${summary}<span class="case-card-ai"><strong>AI in the work</strong> ${ai}</span></p>
${metrics(items)}
</article>`;
