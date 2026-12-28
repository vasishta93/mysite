import { sectionHead } from './section-head.js';
export default { title: 'Primitives/Section head', parameters: { layout: 'padded' }, render: (a) => sectionHead(a),
  args: { eyebrow: 'SELECTED WORK', title: 'The work<br><em>The way forward</em>', aside: 'Six projects across marketing, community and growth' } };
export const Default = {};
export const WithoutAside = { args: { aside: null } };
