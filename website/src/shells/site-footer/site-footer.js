import { html } from '../../lib/html.js';
import { brand } from '../../components/brand/brand.js';
import { site } from '../../content/site.js';

/** Site footer: monogram, contact links, back to top. */
export const siteFooter = ({ base = '' } = {}) => html`<footer class="site-footer wrap">
${brand({ href: `${base}#top`, label: 'Back to top', tone: 'ink' })}
<nav class="site-footer-links" aria-label="Contact and social links"><a href="${site.linkedin}">LinkedIn</a><a href="mailto:${site.email}">${site.email}</a><a href="${site.booking.href}">Book a call</a></nav>
<a class="site-footer-top" href="${base}#top">BACK TO TOP ↑</a>
</footer>`;
