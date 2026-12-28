import { journey } from './journey.js';
import { home } from '../../content/home.js';
export default { title: 'Components/Journey', parameters: { layout: 'padded', surface: 'ink' }, render: () => journey(home.hero.path) };
export const Default = {};
export const Mobile = { globals: { viewport: { value: 'mobile' } } };
