import { steps } from './steps.js';
import { process } from '../../content/process.js';
export default { title: 'Components/Steps', parameters: { layout: 'padded', surface: 'ink' } };
export const Default = { render: () => steps(process) };
