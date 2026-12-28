export default { title: 'Foundations', parameters: { layout: 'padded' } };

const colors = [
  ['--ink', 'Dark surface, text on light'], ['--slate', 'Second dark surface'], ['--paper', 'Page, text on dark'], ['--paper-2', 'Alternate light band'],
  ['--mint', 'The accent'], ['--mint-hover', 'Accent hover'], ['--text', 'Body on light'], ['--text-muted', 'Captions on light'],
  ['--on-dark', 'Body on dark'], ['--on-dark-muted', 'Captions on dark'], ['--line', 'Hairline on light'], ['--line-dark', 'Hairline on ink'], ['--steel', 'Dot texture, inactive strokes'],
];
export const Colour = { render: () => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px 32px">${colors.map(([v, label]) =>
  `<div style="display:flex;gap:14px;align-items:center"><span style="width:56px;height:40px;border-radius:var(--radius-sm);border:1px solid var(--line);background:var(${v})"></span><span style="font-size:.85rem"><strong>${v}</strong><br>${label}</span></div>`).join('')}</div>` };

export const Type = { render: () => `
  <p class="eyebrow">EYEBROW · POPPINS 800, 12PX</p>
  <h2>Section title<br><em>second line, light</em></h2>
  <h3 style="font-size:1.6rem;letter-spacing:-.05em">Card title · Manrope 700</h3>
  <p style="color:var(--text);line-height:1.7;max-width:60ch">Body · Poppins 400. I help founders and teams turn ideas into action.</p>
  <p style="color:var(--text-muted);font-size:.85rem">Caption · Poppins 400, muted.</p>` };

export const Surfaces = { render: () => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px">
  <div style="padding:28px;border:1px solid var(--line);border-radius:var(--radius-md)">Card on paper · --radius-md</div>
  <div style="padding:28px;background:var(--paper-2);border-radius:var(--radius-sm)">Inset on paper-2 · --radius-sm</div>
  <div class="surface-ink" style="padding:28px;border-radius:var(--radius-lg)">Feature card on ink · --radius-lg</div>
  <div style="padding:28px;background:var(--mint);border-radius:var(--radius-lg)">Mint, one large moment per page</div></div>` };
