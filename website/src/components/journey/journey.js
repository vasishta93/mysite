import { html } from '../../lib/html.js';

const scribble = '<svg viewBox="0 0 140 56" aria-hidden="true"><path d="M4 30 C20 -2 44 56 62 20 C76 -2 96 40 84 32 C72 24 100 6 108 28 C112 40 124 30 138 28"/></svg>';

/** The stuck-to-working path: a scribble, then icon stops joined by lines; the last stop is filled. Built for five stops. */
export const journey = ({ caption, label, start, stops }) => html`<p class="journey-caption">${caption}</p>
<div class="journey" aria-label="${label}" role="group"><div class="journey-stop">${scribble}<span>${start}</span></div>${stops.map(([icon, name]) =>
  html`<i></i><div class="journey-stop"><b aria-hidden="true">${icon}</b><span>${name}</span></div>`)}</div>`;
