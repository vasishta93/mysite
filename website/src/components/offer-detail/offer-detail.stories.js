import { offerDetail } from './offer-detail.js';
import { offers } from '../../content/offers.js';
import { pages } from '../../pages/index.pages.js';
export default { title: 'Components/Offer detail', parameters: { layout: 'padded' } };
export const Paragraphs = { render: () => offerDetail(offers.diagnostic.sections[0]) };
export const List = { render: () => offerDetail(offers.diagnostic.sections[1]) };
export const NextStep = { render: () => pages.diagnostic.sections.next() };
