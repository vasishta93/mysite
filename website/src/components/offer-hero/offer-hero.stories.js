import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/Offer hero' };
export const Diagnostic = { render: () => pages.diagnostic.sections.hero() };
export const LongName = { render: () => pages.pipeline.sections.hero() };
export const Mobile = { render: LongName.render, globals: { viewport: { value: 'mobile' } } };
