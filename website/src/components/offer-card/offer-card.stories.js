import { offerCard, offerGrid } from './offer-card.js';
import { offers, offerList } from '../../content/offers.js';
export default { title: 'Components/Offer card', parameters: { layout: 'padded' } };
export const Single = { render: () => `<div style="max-width:380px">${offerCard(offers.diagnostic)}</div>` };
export const Grid = { render: () => offerGrid(offerList) };
