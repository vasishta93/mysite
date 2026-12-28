// Freeze the current design of a page or section as a baseline.
//   node scripts/baseline.mjs <slug> --target section:home/services
//   node scripts/baseline.mjs <slug> --refresh      (after translate: archive the old snapshot, take a new one)
// Writes design/baselines/<slug>/{baseline.md, snapshot.html, desktop.png, tablet.png, mobile.png}
// and the story src/baselines/<slug>.stories.js (Baselines/<slug>: Frozen vs Current).
import { mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';
import { root, renderTarget, documentFor, arg, flag, chromium } from './lib/render.mjs';

const slug = process.argv[2];
if (!slug || slug.startsWith('--') || !/^[a-z0-9-]+$/.test(slug)) { console.error('Usage: baseline.mjs <kebab-slug> --target <page:key|section:page/section> [--refresh]'); process.exit(2); }
const dir = join(root, 'design/baselines', slug);
const mdPath = join(dir, 'baseline.md');
let target = arg('target');
if (flag('refresh')) {
  if (!existsSync(mdPath)) { console.error(`No baseline "${slug}" to refresh.`); process.exit(2); }
  target = readFileSync(mdPath, 'utf8').match(/^target:\s*(.+)$/m)[1].trim();
  const hist = join(dir, 'history', new Date().toISOString().slice(0, 10));
  mkdirSync(hist, { recursive: true });
  for (const f of ['snapshot.html', 'desktop.png', 'tablet.png', 'mobile.png']) if (existsSync(join(dir, f))) renameSync(join(dir, f), join(hist, f));
  console.log(`archived previous snapshot to ${hist}`);
}
if (!target) { console.error('--target is required for a new baseline'); process.exit(2); }

mkdirSync(dir, { recursive: true });
const rendered = await renderTarget(target);
const commit = (() => { try { return execSync('git rev-parse --short HEAD', { cwd: root }).toString().trim(); } catch { return 'unknown'; } })();

// 1. Frozen snapshot (relative paths resolve to site/ from this folder, and to / inside Storybook)
writeFileSync(join(dir, 'snapshot.html'), documentFor(rendered, { base: '../../../site/' }));

// 2. Screenshots
const browser = await (await chromium()).launch();
const sizes = { desktop: 1440, tablet: 834, mobile: 390 };
const overflow = {};
for (const [name, width] of Object.entries(sizes)) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await page.goto('file://' + join(dir, 'snapshot.html'));
  await page.evaluate(() => document.fonts.ready);
  overflow[name] = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await page.screenshot({ path: join(dir, `${name}.png`), fullPage: true, animations: 'disabled' });
  await page.close();
}
await browser.close();

// 3. Inventory: which design-system classes appear, mapped to the component that owns them
const ownership = {};
const walk = (d) => readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = join(d, e.name);
  if (e.isDirectory()) return walk(p);
  if (!e.name.endsWith('.css')) return;
  const owner = p.replace(join(root, 'src') + '/', '').replace(/\.css$/, '');
  const css = readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  // A class belongs to the file whose selectors START with it (its defining rule); other mentions are fallbacks.
  for (const m of css.matchAll(/([^{}]+)\{/g)) for (const sel of m[1].split(',')) {
    const lead = sel.trim().match(/^\.([a-z][a-z0-9-]*)/);
    if (lead) defining[lead[1]] ??= owner;
  }
  for (const m of css.matchAll(/\.([a-z][a-z0-9-]*)/g)) ownership[m[1]] ??= owner;
});
const defining = {};
walk(join(root, 'src'));
Object.assign(ownership, defining);
const used = new Set([...rendered.body.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)));
const owners = {};
for (const c of used) if (ownership[c]) (owners[ownership[c]] ??= []).push(c);
const inventory = Object.entries(owners).sort().map(([o, cs]) => `- \`${o}\`: ${cs.map((c) => `.${c}`).join(' ')}`).join('\n');

// 4. baseline.md (only created once; refresh updates the machine-written block)
const auto = `<!-- auto:start (rewritten by scripts/baseline.mjs) -->
Snapshot: \`snapshot.html\` · Screenshots: \`desktop.png\` (1440) · \`tablet.png\` (834) · \`mobile.png\` (390)
Source commit: ${commit} · Taken: ${new Date().toISOString().slice(0, 10)} · Horizontal overflow: ${Object.entries(overflow).map(([k, v]) => `${k} ${v}px`).join(', ')}

### Components and classes in play
${inventory}
<!-- auto:end -->`;
if (existsSync(mdPath)) {
  writeFileSync(mdPath, readFileSync(mdPath, 'utf8').replace(/<!-- auto:start[\s\S]*?<!-- auto:end -->/, auto));
} else {
  writeFileSync(mdPath, `---
slug: ${slug}
target: ${target}
status: draft   # draft -> reviewed -> exploring -> translated
---

# Baseline: ${slug}

${auto}

## Intent
<!-- What this surface must do for the visitor, in one or two sentences. Mode: persuade / read / operate. -->

## Invariants (must survive every variant)
<!-- Facts, copy, metrics, links, a11y floor, brand rules this surface must keep. Be specific. -->
- Copy, metrics and client names stay exactly as they are (from src/content/).
- One accent colour (mint); ink and paper bands unless the exploration brief says otherwise.
- AA contrast, visible focus, no horizontal overflow at 390 / 834 / 1440.

## Free to change
<!-- What variants may change: layout, density, type scale, decoration, motion... -->

## Known issues
<!-- Filled by design-review. -->

## Open questions
`);
}

// 5. Story: Frozen (snapshot in an iframe) vs Current (live render)
mkdirSync(join(root, 'src/baselines'), { recursive: true });
const [kind, rest] = target.split(':');
const current = kind === 'page'
  ? `import { pageFrame } from '../shells/page/page.js';\nconst current = () => pageFrame({ meta: pages['${rest}'].meta, main: pages['${rest}'].main() });`
  : `const current = () => pages['${rest.split('/')[0]}'].sections['${rest.split('/')[1]}']();`;
writeFileSync(join(root, `src/baselines/${slug}.stories.js`), `// Generated by scripts/baseline.mjs. Frozen = design/baselines/${slug}/snapshot.html; Current = live code.
import snapshot from '../../design/baselines/${slug}/snapshot.html?raw';
import { pages } from '../pages/index.pages.js';
${current}

const frozen = () => {
  const f = document.createElement('iframe');
  f.title = 'Frozen baseline: ${slug}';
  f.style.cssText = 'width:100%;border:0;display:block;min-height:400px';
  f.srcdoc = snapshot.replaceAll('../../../site/', '/');
  f.onload = () => { f.style.height = f.contentDocument.documentElement.scrollHeight + 'px'; };
  return f;
};

export default { title: 'Baselines/${slug}', parameters: { layout: 'fullscreen', docs: { description: { component: 'Target: \`${target}\`. Compare Frozen (the agreed baseline) with Current (what the code renders now). Notes: design/baselines/${slug}/baseline.md' } } } };
export const Frozen = { render: frozen };
export const Current = { render: current };
export const FrozenMobile = { name: 'Frozen (mobile)', render: frozen, globals: { viewport: { value: 'mobile' } } };
export const CurrentMobile = { name: 'Current (mobile)', render: current, globals: { viewport: { value: 'mobile' } } };
`);
console.log(`baseline "${slug}" → design/baselines/${slug}/ (+ src/baselines/${slug}.stories.js)`);
