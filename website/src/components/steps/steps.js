import { html } from '../../lib/html.js';

/** Numbered, ruled list of steps for dark surfaces. `service` names the offer that covers the step. */
export const steps = (items) => html`<div class="steps">${items.map(({ title, text, service }, i) =>
  html`<article><span>0${i + 1}</span><h3>${title}</h3><p>${text}</p>${service && html`<p class="steps-service">${service}</p>`}</article>`)}</div>`;
