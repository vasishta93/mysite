import { button, linkAction } from './button.js';
import { site } from '../../content/site.js';
export default { title: 'Primitives/Button', parameters: { layout: 'padded' }, render: (a) => button(a),
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'outline'] }, size: { control: 'inline-radio', options: [undefined, 'lg'] } },
  args: { label: site.booking.label, href: site.booking.href, variant: 'primary' } };
export const Primary = {};
export const PrimaryLarge = { args: { label: 'See the work', href: '#work', size: 'lg' } };
export const OutlineOnDark = { args: { label: 'Book a call', variant: 'outline' }, parameters: { surface: 'ink' } };
export const LinkAction = { render: () => linkAction({ label: 'See what’s included →', href: 'gtm-diagnostic.html' }) };
