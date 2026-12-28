import { html, attrs } from '../../lib/html.js';
import { brand } from '../../components/brand/brand.js';
import { button } from '../../components/button/button.js';
import { site } from '../../content/site.js';

const links = (base, active) => site.nav.map(({ label, hash, key }) => html`<a${attrs({ href: `${base}${hash}`, 'aria-current': key === active ? 'page' : null })}>${label}</a>`);

/** Site header: monogram, nav, booking link; a details menu under 700px. base: '' on home, 'index.html' elsewhere. */
export const siteHeader = ({ base = '', active } = {}) => html`<header class="site-header">
${brand({ href: `${base}#top` })}
<nav class="site-nav" aria-label="Main navigation">${links(base, active)}</nav>
${button({ label: 'Book a call', href: site.booking.href, variant: 'outline' })}
<details class="site-menu"><summary>Menu</summary><nav class="site-nav" aria-label="Mobile navigation">${links(base, active)}<a href="${site.booking.href}">Book a call</a></nav></details>
</header>`;
