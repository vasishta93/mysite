import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/Hero' };
export const Default = { render: () => pages.home.sections.hero() };
export const Mobile = { render: Default.render, globals: { viewport: { value: 'mobile' } } };
