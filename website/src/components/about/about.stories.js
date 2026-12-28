import { about } from './about.js';
import { home } from '../../content/home.js';
export default { title: 'Components/About', parameters: { layout: 'padded' }, render: () => about(home.about) };
export const Default = {};
export const Mobile = { globals: { viewport: { value: 'mobile' } } };
