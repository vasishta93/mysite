// Registry of every page. The build, the stories and the design scripts all read this list.
import * as home from './home.js';
import { offerPage } from './offer-page.js';
import { offers } from '../content/offers.js';

export const pages = {
  home,
  diagnostic: offerPage(offers.diagnostic),
  pipeline: offerPage(offers.pipeline),
  build: offerPage(offers.build),
};
