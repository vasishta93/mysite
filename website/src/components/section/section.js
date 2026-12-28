import { html, attrs, cx } from '../../lib/html.js';

/**
 * Section: page band with vertical rhythm and a centred wrap.
 * tone: 'paper' (default) | 'soft'. tight: 'top' | 'bottom' | 'both' where two bands of the same tone meet. size: 'compact'.
 */
export const section = ({ id, tone = 'paper', tight, size, className, body }) => html`<section${attrs({ id, class: cx(
  'section', tone === 'soft' && 'section--soft', size === 'compact' && 'section--compact',
  (tight === 'top' || tight === 'both') && 'section--tight-top', (tight === 'bottom' || tight === 'both') && 'section--tight-bottom', className) })}>
<div class="wrap">
${body}
</div>
</section>`;
