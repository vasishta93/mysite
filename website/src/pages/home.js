import { html } from '../lib/html.js';
import { site } from '../content/site.js';
import { home } from '../content/home.js';
import { cases } from '../content/cases.js';
import { process } from '../content/process.js';
import { offerList } from '../content/offers.js';
import { ventures } from '../content/ventures.js';
import { institutions } from '../content/institutions.js';
import { section } from '../components/section/section.js';
import { sectionHead } from '../components/section-head/section-head.js';
import { hero } from '../components/hero/hero.js';
import { caseRail } from '../components/case-rail/case-rail.js';
import { approach } from '../components/approach/approach.js';
import { offerGrid } from '../components/offer-card/offer-card.js';
import { about } from '../components/about/about.js';
import { ventureGrid } from '../components/venture-card/venture-card.js';
import { institutionList } from '../components/institution-list/institution-list.js';
import { contactBand } from '../components/contact-band/contact-band.js';

const description = 'Vasishta Chary helps founders and teams make ideas work through marketing, community and practical AI and automation systems.';
const id = (x) => `${site.url}#${x}`;

export const meta = {
  file: 'index.html',
  title: 'Vasishta Chary | Marketing &amp; AI Automation',
  description,
  schema: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Person', '@id': id('vasishta'), name: site.name, url: site.url, description, image: `${site.url}assets/vasishta-portrait.jpg`, sameAs: [site.linkedin] },
    { '@type': 'WebSite', '@id': id('website'), url: site.url, name: site.name, publisher: { '@id': id('vasishta') }, inLanguage: 'en' },
    { '@type': 'ProfilePage', '@id': id('webpage'), url: site.url, name: 'Vasishta Chary | Marketing & AI Automation', isPartOf: { '@id': id('website') }, mainEntity: { '@id': id('vasishta') } },
  ] },
};

export const sections = {
  hero: () => hero(home.hero),
  work: () => section({ id: 'work', tight: 'both', body: [sectionHead(home.work.head), caseRail({ ...home.work.rail, items: cases })] }),
  approach: () => approach({ id: 'approach', ...home.approach, items: process }),
  services: () => section({ id: 'services', body: [sectionHead(home.services), offerGrid(offerList)] }),
  about: () => section({ id: 'about', tight: 'bottom', body: about(home.about) }),
  ventures: () => section({ id: 'ventures', tone: 'soft', tight: 'top', body: [sectionHead(home.ventures), ventureGrid(ventures)] }),
  speaking: () => section({ id: 'speaking', tone: 'soft', size: 'compact', body: html`${sectionHead(home.speaking.head)}
<p class="speaking-intro">${home.speaking.intro}</p>
${institutionList({ label: home.speaking.label, items: institutions })}
<p class="speaking-invite">${home.speaking.invite}</p>` }),
  contact: () => contactBand({ id: 'connect', ...home.contact, action: site.booking, email: site.email }),
};

export const main = () => Object.values(sections).map((s) => s()).join('\n');
