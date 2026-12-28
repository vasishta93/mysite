// Screenshot stories from a built Storybook (npm run build-storybook) and report render errors.
//   node scripts/shots.mjs                         -> check every story renders (no screenshots)
//   node scripts/shots.mjs --filter pages- --out design/baselines/x --widths 1440,390
// Needs Playwright with Chromium (`npm i -D playwright && npx playwright install chromium` if missing).
import http from 'node:http';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { createRequire } from 'node:module';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
const dir = arg('dir', 'storybook-static');
const filter = arg('filter', '');
const out = arg('out', null);
const widths = arg('widths', '1440,390').split(',').map(Number);
if (!existsSync(join(dir, 'index.json'))) { console.error(`No ${dir}/index.json. Run npm run build-storybook first.`); process.exit(2); }

let chromium;
try { ({ chromium } = createRequire(import.meta.url)('playwright')); }
catch { console.error('Playwright not found. Install: npm i -D playwright && npx playwright install chromium'); process.exit(2); }

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const server = http.createServer((q, r) => {
  const f = join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html'));
  try { const d = readFileSync(f); r.writeHead(200, { 'Content-Type': types[extname(f)] || 'application/octet-stream' }); r.end(d); }
  catch { r.writeHead(404); r.end(); }
}).listen(0);
const port = server.address().port;

const entries = Object.values(JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8')).entries)
  .filter((e) => e.type === 'story' && e.id.includes(filter));
const browser = await chromium.launch();
let failed = 0;
if (out) mkdirSync(out, { recursive: true });
const jobs = entries.flatMap((e) => (out ? widths : [1440]).map((w) => ({ e, w })));
const worker = async () => {
  for (let job; (job = jobs.shift());) {
    const { e, w } = job;
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(`http://localhost:${port}/iframe.html?id=${e.id}&viewMode=story`, { waitUntil: 'networkidle' });
    await page.waitForSelector('#storybook-root > *', { timeout: 10000 }).catch(() => errors.push('empty render'));
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 1) errors.push(`horizontal overflow ${overflow}px at ${w}`);
    if (out) await page.screenshot({ path: join(out, `${e.id}--${w}.png`), fullPage: true, animations: 'disabled' });
    if (errors.length) { failed++; console.log(`✗ ${e.id} @${w}: ${errors.join(' | ')}`); }
    await page.close();
  }
};
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close(); server.close();
console.log(`${entries.length} stories checked, ${failed} with problems${out ? `, screenshots in ${out}` : ''}`);
process.exit(failed ? 1 : 0);
