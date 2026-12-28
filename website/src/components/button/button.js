import { html, attrs, cx } from '../../lib/html.js';

/** Button: pill action. variant: primary (mint, one per view) | outline (header, on dark). size: 'lg' for the hero. */
export const button = ({ label, href, variant = 'primary', size } = {}) =>
  html`<a${attrs({ class: cx('button', `button--${variant}`, size && `button--${size}`), href })}>${label}</a>`;

/** Underlined text action, for secondary links and card links. */
export const linkAction = ({ label, href }) => html`<a class="link-action" href="${href}">${label}</a>`;
