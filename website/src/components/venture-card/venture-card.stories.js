import { ventureCard, ventureGrid } from './venture-card.js';
import { ventures } from '../../content/ventures.js';
export default { title: 'Components/Venture card', parameters: { layout: 'padded' } };
export const Single = { render: () => `<div style="max-width:580px">${ventureCard(ventures[0])}</div>` };
export const Grid = { render: () => ventureGrid(ventures) };
