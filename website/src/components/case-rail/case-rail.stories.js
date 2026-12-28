import { caseRail } from './case-rail.js';
import { cases } from '../../content/cases.js';
import { home } from '../../content/home.js';
export default { title: 'Components/Case rail', parameters: { layout: 'padded' }, render: () => caseRail({ ...home.work.rail, items: cases }) };
export const Default = {};
export const Mobile = { globals: { viewport: { value: 'mobile' } } };
