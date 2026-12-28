// Shared recipe for the three offer pages. Each page file passes its entry from content/offers.js.
import { site } from '../content/site.js';
import { offerHero } from '../components/offer-hero/offer-hero.js';
import { offerBody, offerDetail, offerNext } from '../components/offer-detail/offer-detail.js';

const names = ['who', 'deliverables', 'process', 'scope', 'terms'];

export function offerPage(offer) {
  const meta = {
    file: offer.href, active: 'services', title: offer.metaTitle, description: offer.metaDescription,
    schema: { '@context': 'https://schema.org', '@type': 'Service', name: offer.serviceName, description: offer.metaDescription, url: site.url + offer.href, provider: { '@type': 'Person', name: site.name, url: site.url } },
  };
  const body = Object.fromEntries(offer.sections.map((s, i) => [names[i], () => offerBody(offerDetail(s))]));
  const sections = {
    hero: () => offerHero({ ...offer, back: { label: '← All services', href: 'index.html#services' }, action: site.booking }),
    ...body,
    next: () => offerBody(offerNext({
      eyebrow: 'NEXT STEP', title: 'Start with a<br><em>conversation</em>', text: 'A 20-minute call to check fit, scope and timing',
      action: site.booking, email: site.email, back: { label: 'Back to all services', href: 'index.html#services' },
    })),
  };
  return { meta, sections, main: () => Object.values(sections).map((s) => s()).join('\n') };
}
