// Cascade order for site/styles.css: foundations, components (parents before the parts they adjust come last), shells, motion.
// Adding a component? Add its CSS here; Storybook picks it up through src/styles/index.css.
export const cssOrder = [
  'styles/tokens', 'styles/base', 'styles/typography', 'styles/layout',
  ...['section', 'brand', 'button', 'section-head', 'hero-panel', 'journey', 'hero', 'metrics', 'case-card', 'case-rail', 'steps', 'approach',
    'offer-card', 'about', 'venture-card', 'institution-list', 'contact-band', 'offer-hero', 'offer-detail'].map((c) => `components/${c}/${c}`),
  'shells/site-header/site-header', 'shells/site-footer/site-footer',
  'styles/motion',
];
