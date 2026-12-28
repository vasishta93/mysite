// Render a page or section into one self-contained HTML file.
//   node scripts/standalone.mjs section:home/services --inline --out /tmp/services.html
//   node scripts/standalone.mjs page:home                (prints to stdout, relative asset paths)
import { writeFileSync } from 'node:fs';
import { renderTarget, documentFor, arg, flag } from './lib/render.mjs';

const spec = process.argv[2];
if (!spec || spec.startsWith('--')) { console.error('Usage: standalone.mjs <page:key|section:page/section> [--inline] [--out file]'); process.exit(2); }
const doc = documentFor(await renderTarget(spec), { inline: flag('inline') });
const out = arg('out');
if (out) { writeFileSync(out, doc); console.log(`wrote ${out} (${Math.round(doc.length / 1024)} KB)`); } else process.stdout.write(doc);
