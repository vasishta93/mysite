// Shared rendering for the design tooling (standalone, baseline, audit, explore).
// Targets: "page:<key>" (full page frame) or "section:<page>/<section>" (one section).
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

// The built site: run `npm run build` first so its CSS and script are current.
export const site = join(root, 'site');

export async function loadPages() {
  // Cache-bust so long-running processes see edits.
  const mod = await import(pathToFileURL(join(root, 'src/pages/index.pages.js')).href + `?t=${Date.now()}`);
  return mod.pages;
}

export async function renderTarget(spec) {
  const pages = await loadPages();
  const [kind, rest] = spec.split(':');
  if (kind === 'page') {
    const p = pages[rest];
    if (!p) throw new Error(`Unknown page "${rest}". Pages: ${Object.keys(pages).join(', ')}`);
    const { pageFrame } = await import(pathToFileURL(join(root, 'src/shells/page/page.js')).href);
    return { title: p.meta.title, body: pageFrame({ meta: p.meta, main: p.main() }) };
  }
  if (kind === 'section') {
    const [pk, sk] = rest.split('/');
    const fn = pages[pk]?.sections?.[sk];
    if (!fn) throw new Error(`Unknown section "${rest}". Try: ${Object.entries(pages).map(([k, p]) => Object.keys(p.sections).map((s) => `${k}/${s}`).join(' ')).join(' ')}`);
    return { title: `${pk} / ${sk}`, body: `<main id="main">${fn()}</main>` };
  }
  throw new Error(`Target must be page:<key> or section:<page>/<section>, got "${spec}"`);
}

const mime = { '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const dataUrl = (file) => `data:${mime[extname(file)] || 'application/octet-stream'};base64,${readFileSync(file).toString('base64')}`;

/**
 * Wrap rendered markup in a self-contained document.
 * inline: embed fonts and images as data URLs (for design artifacts / sharing). Otherwise paths stay relative to site/ (pass `base` to reach it from another folder).
 * css: extra CSS appended after the site CSS (variant overrides).
 */
export function documentFor({ title, body }, { inline = false, css = '', base = '', head = '', tail = '' } = {}) {
  let fontsCss = readFileSync(join(site, 'fonts.css'), 'utf8');
  let siteCss = readFileSync(join(site, 'styles.css'), 'utf8');
  let markup = body;
  if (inline) {
    fontsCss = fontsCss.replace(/url\('([^']+)'\)/g, (m, p) => (existsSync(join(site, p)) ? `url('${dataUrl(join(site, p))}')` : m));
    markup = markup.replace(/src="((?:assets|logos|college-logos|venture-logos)\/[^"]+)"/g, (m, p) => (existsSync(join(site, p)) ? `src="${dataUrl(join(site, p))}"` : m));
  } else if (base) {
    fontsCss = fontsCss.replace(/url\('fonts\//g, `url('${base}fonts/`);
    markup = markup.replace(/src="(assets|logos|college-logos|venture-logos)\//g, `src="${base}$1/`);
  }
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>${fontsCss}</style>
<style>${siteCss}</style>
${head}
${css ? `<style>/* variant overrides */\n${css}</style>` : ''}
</head><body>
${markup}
<script>${readFileSync(join(site, 'script.js'), 'utf8')}</script>
${tail}
</body></html>`;
}

export const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
export const flag = (k) => process.argv.includes(`--${k}`);

export async function chromium() {
  const { createRequire } = await import('node:module');
  try { return createRequire(import.meta.url)('playwright').chromium; }
  catch { console.error('Playwright not found. Install: npm i -D playwright && npx playwright install chromium'); process.exit(2); }
}

/** Inline every relative url('…') and src="…" in a document, resolving paths against baseDir. */
export function inlineDocument(doc, baseDir) {
  const inl = (p) => { const f = join(baseDir, p); return existsSync(f) && mime[extname(f)] ? dataUrl(f) : null; };
  return doc
    .replace(/url\('(?!data:|https?:)([^']+)'\)/g, (m, p) => { const d = inl(p); return d ? `url('${d}')` : m; })
    .replace(/src="(?!data:|https?:)([^"]+\.(?:png|jpe?g|svg|webp))"/g, (m, p) => { const d = inl(p); return d ? `src="${d}"` : m; });
}
