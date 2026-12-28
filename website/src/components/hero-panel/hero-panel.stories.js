import { heroPanel } from './hero-panel.js';
import { home } from '../../content/home.js';
export default { title: 'Components/Hero panel', parameters: { layout: 'padded', surface: 'ink' } };
export const Default = { render: () => `<div style="max-width:620px;margin:auto">${heroPanel(home.hero.panel)}</div>` };
