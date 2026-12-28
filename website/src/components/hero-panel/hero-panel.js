import { html } from '../../lib/html.js';

/** Mint poster beside the hero copy, with exactly three stickers (positions are set per sticker). Decorative type; the link carries the label. */
export const heroPanel = ({ href, label, stickers, kicker, lines, footer }) => html`<div class="hero-art">
${stickers.map((s) => html`<span class="hero-sticker" aria-hidden="true">${s}</span>`)}
<a href="${href}" class="hero-panel" aria-label="${label}">
<div class="hero-panel-top"><span>${kicker}</span><span aria-hidden="true">↗</span></div>
<div class="hero-panel-main">${lines.map(([small, big]) => html`<span>${small}</span><strong>${big}</strong>`)}</div>
<div class="hero-panel-bottom">${footer.map((f) => html`<span>${f}</span>`)}</div>
</a>
</div>`;
