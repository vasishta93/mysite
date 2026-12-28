import { institutionList } from './institution-list.js';
import { institutions } from '../../content/institutions.js';
export default { title: 'Components/Institution list', parameters: { layout: 'padded' } };
export const Default = { render: () => institutionList({ label: 'Colleges and incubators', items: institutions }) };
export const Mobile = { render: Default.render, globals: { viewport: { value: 'mobile' } } };
