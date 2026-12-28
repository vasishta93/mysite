// Automated checks for a page or section (used by design-review and design-translate).
//   node scripts/audit.mjs section:home/services [--json]
//   node scripts/audit.mjs --file design/explorations/x/round-01/v2.html   (audit a variant document)
// Checks: axe-core (WCAG 2.x A/AA), horizontal overflow at 390/834/1440, h1 count, images without alt,
// external requests, and text contrast of every visible text node below AA.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root, renderTarget, documentFor, arg, flag, chromium } from './lib/render.mjs';

const fileArg = arg('file');
const spec = fileArg ? null : process.argv[2];
if (!fileArg && (!spec || spec.startsWith('--'))) { console.error('Usage: audit.mjs <page:key|section:page/section> | --file <doc.html> [--json]'); process.exit(2); }
const doc = fileArg ? readFileSync(fileArg, 'utf8') : documentFor(await renderTarget(spec), { inline: true });
const tmp = join(root, 'node_modules', '.audit-target.html');
writeFileSync(tmp, doc);

const browser = await (await chromium()).launch();
const report = { target: spec || fileArg, widths: {}, axe: [], contrast: [], external: [], h1: null, imgNoAlt: 0 };
for (const width of [1440, 834, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.on('request', (r) => { const u = r.url(); if (/^https?:/.test(u)) report.external.push(u); });
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  report.widths[width] = { overflow: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth) };
  if (width === 1440) {
    Object.assign(report, await page.evaluate(() => ({ h1: document.querySelectorAll('h1').length, imgNoAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length })));
    await page.addScriptTag({ path: join(root, 'node_modules/axe-core/axe.min.js') });
    const axe = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations);
    // A section is not a page: landmark/h1 rules only apply to page:/--file targets.
    const pageOnly = new Set(['page-has-heading-one', 'region', 'landmark-one-main', 'document-title']);
    const isSection = spec ? spec.startsWith('section:') : report.h1 === 0;
    report.axe = axe.filter((v) => !(isSection && pageOnly.has(v.id))).map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, sample: v.nodes[0]?.target?.join(' ') }));
    report.contrast = await page.evaluate(() => {
      const parse = (c) => { const m = c.match(/[\d.]+/g)?.map(Number) || [0, 0, 0, 1]; return { r: m[0], g: m[1], b: m[2], a: m[3] ?? 1 }; };
      const lum = ({ r, g, b }) => [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
      // What is actually painted behind the text: walk the stack at its centre, so a transparent header is judged on the band under it.
      const bgOf = (el) => {
        el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
        const r = el.getBoundingClientRect();
        const stack = document.elementsFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        const from = stack.indexOf(el);
        const layers = from > -1 ? stack.slice(from) : [];
        if (from < 0) for (let e = el; e; e = e.parentElement) layers.push(e);
        for (const e of layers) { const c = parse(getComputedStyle(e).backgroundColor); if (c.a > 0.5) return c; }
        return parse('rgb(242,244,241)');
      };
      const out = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const seen = new Set();
      while (walker.nextNode()) {
        const el = walker.currentNode.parentElement;
        if (!/[\p{L}\p{N}]/u.test(walker.currentNode.textContent) || !el.checkVisibility() || seen.has(el) || el.closest('[aria-hidden="true"]')) continue;
        seen.add(el);
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) continue;
        const fg = parse(cs.color), bg = bgOf(el);
        const [L1, L2] = [lum(fg), lum(bg)].sort((a, b) => b - a);
        const ratio = (L1 + 0.05) / (L2 + 0.05);
        const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700;
        const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
        if (ratio < need) out.push({ text: walker.currentNode.textContent.trim().slice(0, 40), ratio: +ratio.toFixed(2), need, cls: el.className || el.tagName.toLowerCase() });
      }
      return out;
    });
  }
  await page.close();
}
await browser.close();
report.external = [...new Set(report.external)];

if (flag('json')) { console.log(JSON.stringify(report, null, 2)); process.exit(0); }
console.log(`Audit: ${report.target}`);
console.log(`- h1 count: ${report.h1} · images without alt: ${report.imgNoAlt} · external requests: ${report.external.length}`);
console.log(`- overflow: ${Object.entries(report.widths).map(([w, v]) => `${w}px → ${v.overflow}px`).join(', ')}`);
console.log(`- axe violations: ${report.axe.length}`);
report.axe.forEach((v) => console.log(`  · [${v.impact}] ${v.id}: ${v.help} (${v.nodes}× e.g. ${v.sample})`));
console.log(`- text below AA contrast: ${report.contrast.length}`);
report.contrast.slice(0, 15).forEach((c) => console.log(`  · ${c.ratio}:1 (needs ${c.need}) "${c.text}" .${c.cls}`));
