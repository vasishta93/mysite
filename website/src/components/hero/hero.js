import { html } from '../../lib/html.js';
import { button } from '../button/button.js';
import { heroPanel } from '../hero-panel/hero-panel.js';
import { journey } from '../journey/journey.js';

const underline = '<svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none"><path d="M2 9 C60 2 120 13 180 6 S270 4 298 8"/></svg>';

/** Home hero (the page's h1): copy, two actions, the mint panel and the stuck-to-working journey. `mark` is the underlined phrase. */
export const hero = ({ eyebrow, title, mark, intro, focus, primary, secondary, panel, path }) => html`<section class="hero surface-ink" id="top">
<div class="hero-inner">
<div class="hero-grid">
<div class="hero-copy">
<p class="hero-eyebrow">${eyebrow}</p>
<h1>${title} <em>${mark}${underline}</em></h1>
<p class="hero-intro">${intro}</p>
<p class="hero-focus">${focus}</p>
<div class="hero-actions">${button({ ...primary, size: 'lg' })}<a class="hero-secondary" href="${secondary.href}">${secondary.label}</a></div>
</div>
${heroPanel(panel)}
</div>
${journey(path)}
</div>
</section>`;
