import { brand } from './brand.js';
export default { title: 'Primitives/Brand', parameters: { layout: 'padded' } };
export const OnDark = { render: () => brand(), parameters: { surface: 'ink' } };
export const OnLight = { render: () => brand({ tone: 'ink' }) };
