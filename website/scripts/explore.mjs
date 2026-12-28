// Build the variants gallery for one ideation round (design-ideate skill).
//   node scripts/explore.mjs design/explorations/<exploration>/round-01 [--shots]
// Reads round.json (+ vN.css / vN.html), writes _build/: index.html (gallery), baseline.html,
// previous.html (round > 1), vN.html. Every file is self-contained (fonts/images inlined) so the
// folder can be published as one design artifact (publish from files) or opened locally.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { root, renderTarget, documentFor, inlineDocument } from './lib/render.mjs';

const dir = resolve(process.argv[2] || '');
if (!existsSync(join(dir, 'round.json'))) { console.error('Usage: explore.mjs <round folder containing round.json>'); process.exit(2); }
const round = JSON.parse(readFileSync(join(dir, 'round.json'), 'utf8'));
const out = join(dir, '_build');
mkdirSync(out, { recursive: true });

const baseDir = join(root, 'design/baselines', round.baseline);
const baselineMd = readFileSync(join(baseDir, 'baseline.md'), 'utf8');
const target = round.target || baselineMd.match(/^target:\s*(.+)$/m)[1].trim();
const invariants = (baselineMd.split('## Invariants')[1] || '').split('\n## ')[0].split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2));

// Each frame reports its height so the gallery can size it (works locally and in the artifact sandbox).
const heightPing = `<script>{const p=()=>parent.postMessage({frameHeight:document.documentElement.scrollHeight,frame:document.title},'*');addEventListener('load',p);new ResizeObserver(p).observe(document.body)}</script>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Baseline = the frozen snapshot, not the live code: variants are judged against what was agreed.
const frozen = readFileSync(join(baseDir, 'snapshot.html'), 'utf8').replace('<title>', '<title>baseline · ').replace('</body>', `${heightPing}</body>`);
writeFileSync(join(out, 'baseline.html'), inlineDocument(frozen, baseDir));

const live = await renderTarget(target);
const frames = [{ id: 'baseline', name: 'Baseline (frozen)', intent: 'The agreed starting point. Every variant is judged against this.', changes: [] }];

if (round.previous) {
  const prev = join(dir, '..', round.previous.round, '_build', `${round.previous.id}.html`);
  if (existsSync(prev)) {
    writeFileSync(join(out, 'previous.html'), readFileSync(prev, 'utf8').replace(/<title>[^<]*/, '<title>previous'));
    frames.push({ id: 'previous', name: `Previous pick (${round.previous.round} · ${round.previous.id})`, intent: 'Where the last round landed.', changes: [] });
  }
}

for (const v of round.variants) {
  const css = [
    v.tokens && Object.keys(v.tokens).length ? `:root{${Object.entries(v.tokens).map(([k, val]) => `${k}:${val}`).join(';')}}` : '',
    v.css ? readFileSync(join(dir, v.css), 'utf8') : '',
  ].join('\n');
  const body = v.markup ? `<main id="main">${readFileSync(join(dir, v.markup), 'utf8')}</main>` : live.body;
  const fonts = (v.googleFonts || []).length
    ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${v.googleFonts.map((f) => `family=${encodeURIComponent(f).replace(/%20/g, '+').replace(/%3A/g, ':').replace(/%40/g, '@').replace(/%3B/g, ';')}`).join('&')}&display=swap">`
    : '';
  writeFileSync(join(out, `${v.id}.html`), documentFor({ title: v.id, body }, { inline: true, css, head: fonts, tail: heightPing }));
  frames.push(v);
}

const card = (f) => `<article class="card" id="${f.id}">
  <header><h2><span class="id">${esc(f.id)}</span> ${esc(f.name)}</h2><p>${esc(f.intent || '')}</p>
  ${f.changes?.length ? `<ul class="changes">${f.changes.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
  ${f.drift ? `<p class="drift"><b>Drift check:</b> ${esc(f.drift)}</p>` : ''}</header>
  <div class="stage"><iframe src="${f.id}.html" title="${esc(f.name)}" loading="lazy"></iframe></div>
</article>`;

writeFileSync(join(out, 'index.html'), `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(round.title || `${round.exploration} · round ${round.round}`)}</title>
<meta name="claude:search" content="Design exploration gallery comparing ${frames.length - 1} variants of a website section against a frozen baseline. Switch between desktop, tablet and mobile widths and read what each variant changes. A side-by-side design review board.">
<style>
:root{color-scheme:dark;--bg:#171c20;--panel:#20262b;--line:#34444a;--ink:#f2f4f1;--mute:#c4d0cd;--acc:#8df0ce}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,sans-serif}
.top{padding:28px clamp(16px,4vw,48px) 12px;border-bottom:1px solid var(--line)}h1{font-size:clamp(24px,3vw,34px);margin:0 0 6px;line-height:1.1}
.top p{margin:4px 0;color:var(--mute);max-width:90ch}.top b{color:var(--ink)}
.bar{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px clamp(16px,4vw,48px);background:var(--bg);border-bottom:1px solid var(--line)}
.bar button{font:inherit;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:8px 14px;min-height:40px;cursor:pointer}
.bar button[aria-pressed=true]{border-color:var(--acc);color:var(--acc)}.bar button:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.bar .jump{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}.bar a{color:var(--mute);text-decoration:none;padding:8px 6px}.bar a:hover{color:var(--acc)}
main{display:grid;gap:28px;padding:24px clamp(16px,4vw,48px) 64px}main.side{grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr))}
.card{background:var(--panel);border:1px solid var(--line);border-radius:10px;overflow:hidden}
.card header{padding:16px 18px;border-bottom:1px solid var(--line)}.card h2{font-size:18px;margin:0 0 4px}.id{color:var(--acc);font-family:ui-monospace,monospace;font-size:14px;margin-right:6px}
.card header p{margin:2px 0;color:var(--mute)}.changes{margin:8px 0 0;padding-left:18px;color:var(--mute)}.drift{font-size:14px}
.stage{overflow:hidden;background:#f2f4f1}.stage iframe{border:0;display:block;transform-origin:0 0}
@media (prefers-reduced-motion:no-preference){.stage iframe{transition:height .2s}}
</style></head><body>
<div class="top">
  <h1>${esc(round.title || round.exploration)} · round ${round.round}</h1>
  ${round.prompt ? `<p><b>Brief:</b> ${esc(round.prompt)}</p>` : ''}
  ${round.reference ? `<p><b>Reference:</b> ${esc(round.reference)}</p>` : ''}
  <p><b>Baseline:</b> ${esc(round.baseline)} (${esc(target)}), frozen. ${invariants.length ? `<b>Invariants:</b> ${invariants.map(esc).join(' · ')}` : ''}</p>
  ${round.addresses?.length ? `<p><b>Review findings addressed:</b> ${round.addresses.map(esc).join(' · ')}</p>` : ''}
  <p>To choose, tell Claude which variant to keep and what to change next (for example: "v2, with v3's type scale").</p>
</div>
<nav class="bar" aria-label="View controls">
  <button data-w="1440" aria-pressed="true">Desktop 1440</button><button data-w="834" aria-pressed="false">Tablet 834</button><button data-w="390" aria-pressed="false">Mobile 390</button>
  <button id="layout" aria-pressed="false">Side by side</button>
  <span class="jump">${frames.map((f) => `<a href="#${f.id}">${esc(f.id)}</a>`).join('')}</span>
</nav>
<main id="frames">
${frames.map(card).join('\n')}
</main>
<script>{
  let w=1440;const heights={};const frames=[...document.querySelectorAll('.stage iframe')];
  const fit=()=>frames.forEach(f=>{const box=f.parentElement.clientWidth;const s=Math.min(1,box/w);f.style.width=w+'px';f.style.transform='scale('+s+')';const h=heights[f.title]||900;f.style.height=h+'px';f.parentElement.style.height=(h*s)+'px'});
  addEventListener('message',e=>{const d=e.data||{};if(!d.frameHeight)return;const f=frames.find(x=>x.contentWindow===e.source);if(f){heights[f.title]=d.frameHeight;fit()}});
  document.querySelectorAll('[data-w]').forEach(b=>b.addEventListener('click',()=>{w=+b.dataset.w;document.querySelectorAll('[data-w]').forEach(x=>x.setAttribute('aria-pressed',x===b));fit()}));
  const lay=document.getElementById('layout');lay.addEventListener('click',()=>{const on=lay.getAttribute('aria-pressed')!=='true';lay.setAttribute('aria-pressed',on);document.getElementById('frames').classList.toggle('side',on);fit()});
  new ResizeObserver(fit).observe(document.getElementById('frames'));fit();
}</script>
</body></html>
`);
console.log(`built ${frames.length} frames → ${out}/index.html`);

// --shots: screenshot every frame at 1440 and 390 so the agent can look before showing the user.
if (process.argv.includes('--shots')) {
  const { chromium } = await import('./lib/render.mjs').then((m) => m.chromium().then((c) => ({ chromium: c })));
  const browser = await chromium.launch();
  for (const f of frames) for (const w of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    await page.goto('file://' + join(out, `${f.id}.html`));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(out, `${f.id}-${w}.png`), fullPage: true, animations: 'disabled' });
    await page.close();
  }
  await browser.close();
  console.log(`screenshots → ${out}/<frame>-<1440|390>.png`);
}
