// CI guard: fails the build on any broken internal href or unlinked HTML page in dist/.
import { readFile, readdir } from 'node:fs/promises';
import { join, extname, relative } from 'node:path';

const DIST_DIR = join(import.meta.dirname, '..', 'dist');
const ORPHAN_ALLOWLIST = new Set(['admin']); // CMS admin tool, intentionally not linked from public nav

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p));
    else if (e.isFile() && extname(e.name) === '.html') out.push(p);
  }
  return out;
}

// Turn "/products/voice-api/" or "products/voice-api/index.html" into "products/voice-api".
function norm(url: string): string {
  let u = url.replace(/^[/]+/, '').split('?')[0].split('#')[0];
  if (u.endsWith('/index.html')) u = u.slice(0, -'/index.html'.length);
  else if (u.endsWith('index.html')) u = u.slice(0, -'index.html'.length);
  else if (u.endsWith('/index')) u = u.slice(0, -'/index'.length);
  return u.replace(/\/$/, '');
}

function isSkippable(url: string): boolean {
  if (!url || url.startsWith('#')) return true;
  if (/^(https?:|data:|javascript:|mailto:|tel:)/i.test(url)) return true;
  // Static assets (anything with a file extension in the last segment) are not routes.
  const last = url.split('?')[0].split('#')[0].split('/').pop() ?? '';
  if (/\.[a-z0-9]{2,12}$/i.test(last)) return true;
  return false;
}

async function main() {
  const files = await walk(DIST_DIR);
  const routes = new Set(files.map((f) => norm(relative(DIST_DIR, f).replace(/\\/g, '/'))));
  const linked = new Set<string>();
  const broken: string[] = [];

  for (const f of files) {
    const html = await readFile(f, 'utf-8');
    const re = /href=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(html)) !== null) {
      const url = (m[1] ?? m[2] ?? m[3] ?? '').trim();
      if (isSkippable(url)) continue;
      const n = norm(url);
      if (!n) { linked.add(''); continue; }
      if (!routes.has(n)) broken.push(`${relative(DIST_DIR, f)}: href="${url}"`);
      else linked.add(n);
    }
  }

  const orphans = [...routes].filter((r) => r && !linked.has(r) && !ORPHAN_ALLOWLIST.has(r));

  if (broken.length || orphans.length) {
    if (broken.length) {
      console.error(`\n=== BROKEN INTERNAL LINKS (${broken.length}) ===`);
      for (const b of broken.slice(0, 100)) console.error('  - ' + b);
      if (broken.length > 100) console.error(`  ... and ${broken.length - 100} more`);
    }
    if (orphans.length) {
      console.error(`\n=== ORPHANED PAGES (${orphans.length}) ===`);
      for (const o of orphans) console.error('  - /' + o + '/');
    }
    process.exit(1);
  }

  console.log(`\n=== All internal links valid (${files.length} HTML files, 0 broken, 0 orphans) ===`);
}

main().catch((e) => { console.error(e); process.exit(1); });
