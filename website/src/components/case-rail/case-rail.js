import { html } from '../../lib/html.js';
import { caseCard } from '../case-card/case-card.js';

/** Horizontal, snapping rail of case cards. site.js adds the previous / next controls and the counter. */
export const caseRail = ({ hint, label, items }) => html`<p class="case-hint">${hint}</p>
<div class="case-rail" tabindex="0" role="region" aria-label="${label}">
${items.map(caseCard)}
</div>`;
