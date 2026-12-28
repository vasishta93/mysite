import '../src/styles/index.css';
import { initSite } from '../src/scripts/site.js';

/** Turn a story's HTML string into a live element and attach site behaviour (menu, case rail, header). */
const live = (storyFn) => {
  const out = storyFn();
  if (typeof out !== 'string') return out;
  const el = document.createElement('div');
  el.innerHTML = out;
  queueMicrotask(() => initSite(el));
  return el;
};

/** layout 'padded' puts a component in the page wrap; surface 'ink' puts it on the dark band it is made for. */
const frame = (storyFn, { parameters: { layout, surface } }) => {
  const out = storyFn();
  if (typeof out !== 'string' || (layout !== 'padded' && !surface)) return out;
  return `<div class="${surface ? 'surface-ink' : ''}">${layout === 'padded' ? `<div class="wrap" style="padding:48px 0">${out}</div>` : out}</div>`;
};

export default {
  decorators: [frame, live],
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    options: { storySort: { order: ['Start here', 'Foundations', 'Primitives', 'Components', 'Shells', 'Sections', 'Pages', 'Baselines'] } },
    a11y: { test: 'todo' },
    viewport: {
      options: {
        mobile: { name: 'Mobile 390', styles: { width: '390px', height: '844px' } },
        tablet: { name: 'Tablet 834', styles: { width: '834px', height: '1112px' } },
        desktop: { name: 'Desktop 1440', styles: { width: '1440px', height: '900px' } },
      },
    },
  },
  tags: ['autodocs'],
};
