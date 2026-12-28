import { metrics } from './metrics.js';
import { cases } from '../../content/cases.js';
export default { title: 'Components/Metrics', parameters: { layout: 'padded', surface: 'ink' } };
export const Default = { render: () => `<div style="max-width:520px;margin:auto">${metrics(cases[4].metrics)}</div>` };
