// CI link-check guard: fails build if any internal href in dist/ points to a missing HTML file
import { readFile, readdir } from 'node:fs/promises';
import { join, extname, relative } from 'node:path';

const DIST_DIR = join(import.meta.dirname, '..', 'dist');
const IGNORE_EXT = ['.css', '.js', '.png', '.jpg', '.svg', '.webp', '.json', '.ico', '.webmanifest', '.xml', '.txt'];

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p));
    else if (e.isFile() && extname(e.name) === '.html') out.push(p);
  }
  return out;
}

// Turn "products/voice-api/index.html" or "/products/voice-api/" into "products/voice-api"
function norm(url: string): string {
  let u = url.replace(/^[/]+/, '').split('?')[0].split('#')[0];
  if (u.endsWith('/index.html')) u = u.slice(0, -'/index.html'.length);
  else if (u.endsWith('index.html')) u = u.slice(0, -'index.html'.length);
  else if (u.endsWith('/index')) u = u.slice(0, -'/index'.length);
  return u.replace(/\/$/, '');
}

async function main() {
  const files = await walk(DIST_DIR);
  const set = new Set(files.map((f) => norm(relative(DIST_DIR, f).replace(/\\/g, '/'))));
  const broken: string[] = [];

  for (const f of files) {
    const html = await readFile(f, 'utf-8');
    const re = /href=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(html)) !== null) {
      const url = m[1] ?? m[2] ?? m[3];
      if (!url) continue;
      if (/^(https?:|data:|javascript:|mailto:|tel:|#)/.test(url)) continue;
      if (IGNORE_EXT.some((ext) => url.toLowerCase().endsWith('.' + ext))) continue;
      const n = norm(url);
      // Only check internal HTML links
      if (!n.endsWith('.html')) continue;
      if (!set.has(n)) broken.push(`${f}: href="${url}"`);
    }
  }

  if (broken.length) {
    console.error(`\n=== BROKEN INTERNAL LINKS (${broken.length}) ===`);
    for (const b of broken.slice(0, 50)) console.error('  - ' + b);
    if (broken.length > 50) console.error(`  ... and ${broken.length - 50} more`);
    process.exit(1);
  }
  console.log(`\n=== All internal links valid (${files.length} HTML files) ===`);
}

main().catch((e) => { console.error(e); process.exit(1); });
