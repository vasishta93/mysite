import { html } from '../../lib/html.js';

/** Ruled grid of colleges and incubators from content/institutions.js. Text wordmark where there is no logo. */
export const institutionList = ({ label, items }) => html`<div class="institutions" role="group" aria-label="${label}">
${items.map(({ name, role, text, logo, wordmark }) => html`<article class="institution"><div class="institution-logo">${logo ? html`<img src="${logo}" alt="" loading="lazy">` : html`<span aria-hidden="true">${wordmark}</span>`}</div><div><p class="eyebrow">${role}</p><h3>${name}</h3><p>${text}</p></div></article>`)}
</div>`;
