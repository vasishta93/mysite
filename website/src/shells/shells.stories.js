import { siteHeader } from './site-header/site-header.js';
import { siteFooter } from './site-footer/site-footer.js';
import { pageFrame } from './page/page.js';
export default { title: 'Shells' };
export const Header = { render: () => siteHeader({ active: 'services' }), parameters: { surface: 'ink' } };
export const HeaderMobile = { render: Header.render, parameters: { surface: 'ink' }, globals: { viewport: { value: 'mobile' } } };
export const Footer = { render: () => siteFooter() };
export const EmptyPageFrame = { render: () => pageFrame({ meta: { file: 'new.html' }, main: '<section class="section surface-ink"><div class="wrap"><p>Page content goes here. Start pages with a dark hero: the header is transparent over it.</p></div></section>' }) };
