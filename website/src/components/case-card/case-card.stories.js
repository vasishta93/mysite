import { caseCard } from './case-card.js';
import { cases } from '../../content/cases.js';
export default { title: 'Components/Case card', parameters: { layout: 'padded' }, render: (a) => caseCard(cases[a.index]), args: { index: 1 }, argTypes: { index: { control: { type: 'range', min: 0, max: 5 } } } };
export const WithLogo = {};
export const WithTextMark = { args: { index: 0 } };
export const Mobile = { globals: { viewport: { value: 'mobile' } } };
