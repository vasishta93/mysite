import { section } from './section.js';
const body = '<p>Band content sits in the 1200px wrap.</p>';
export default { title: 'Primitives/Section' };
export const Paper = { render: () => section({ body }) };
export const Soft = { render: () => section({ tone: 'soft', body }) };
export const TightTop = { render: () => section({ tone: 'soft', tight: 'top', body }) };
