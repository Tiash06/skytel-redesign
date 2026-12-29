#!/usr/bin/env node
/**
 * Visual Analytics & Scroll Inspector Engine.
 * Connects to an already-running Chromium via CDP (never launches a browser).
 * Target: `npx astro preview --port 4321`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { generateReport } from './report-generator.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const OUT_DIR = path.join(ROOT, 'artifacts/visual-audit');
const BASE_URL = process.env.AUDIT_BASE_URL || 'http://127.0.0.1:4321';
const CDP_URL = process.env.CDP_URL || 'http://127.0.0.1:9222';
const AXE_SOURCE = fs.readFileSync(path.join(__dirname, 'vendor/axe.min.js'), 'utf8');

const VIEWPORTS = [
  [1920, 1080],
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [360, 800],
];

const PRIORITY = [
  '/',
  '/products/ai-transcription/',
  '/products/voice-api/',
  '/products/whatsapp-api/',
  '/products/class-5-calling/',
  '/solutions/',
  '/use-cases/',
  '/industries/',
  '/pricing/',
  '/contact/',
  '/destinations/india/',
];

const slug = (p) => (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-'));

function loadRoutes() {
  const found = new Map();
  const add = (p, source) => {
    if (!p || !p.startsWith('/')) return;
    const clean = p.split('#')[0].split('?')[0];
    if (!clean.endsWith('/') && !path.extname(clean)) return;
    const normalized = clean.endsWith('/') ? clean : clean + '/';
    if (!found.has(normalized)) found.set(normalized, new Set());
    found.get(normalized).add(source);
  };

  // 1. dist sitemap (sitemap-index → child sitemaps)
  const distDir = path.join(ROOT, 'dist');
  const sitemapIndex = path.join(distDir, 'sitemap-index.xml');
  if (fs.existsSync(sitemapIndex)) {
    const indexXml = fs.readFileSync(sitemapIndex, 'utf8');
    const locs = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    for (const loc of locs) {
      const file = path.join(distDir, path.basename(new URL(loc).pathname));
      if (!fs.existsSync(file)) continue;
      const xml = fs.readFileSync(file, 'utf8');
      for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const u = new URL(m[1]);
        add(u.pathname, 'sitemap');
      }
    }
  } else {
    console.warn('! dist/sitemap-index.xml not found — run npm run build first');
  }

  // 2. src/data/nav.ts hrefs
  const navFile = path.join(ROOT, 'src/data/nav.ts');
  if (fs.existsSync(navFile)) {
    const src = fs.readFileSync(navFile, 'utf8');
    for (const m of src.matchAll(/href:\s*['"]([^'"]+)['"]/g)) add(m[1], 'nav');
  }

  // 3. priority list always included
  for (const p of PRIORITY) add(p, 'priority');

  const priorityOrder = new Map(PRIORITY.map((p, i) => [p, i]));
  const routes = [...found.entries()]
    .map(([p, sources]) => ({ path: p, priority: priorityOrder.has(p) ? priorityOrder.get(p) : null, sources: [...sources] }))
    .sort((a, b) => {
      const pa = a.priority ?? 999;
      const pb = b.priority ?? 999;
      return pa !== pb ? pa - pb : a.path.localeCompare(b.path);
    });

  const data = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    priority: PRIORITY,
    totalRoutes: routes.length,
    routes,
  };
  fs.writeFileSync(path.join(__dirname, 'routes.json'), JSON.stringify(data, null, 2));
  return data;
}

async function gotoPage(page, route) {
  await page.goto(BASE_URL + route, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(250);
}

async function pageMetrics(page) {
  return page.evaluate(() => {
    const de = document.documentElement;
    const offenders = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      const st = getComputedStyle(el);
      if (st.position === 'fixed' || st.visibility === 'hidden' || st.display === 'none') continue;
      if (r.right > window.innerWidth + 1 || r.left < -1) {
        offenders.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className && typeof el.className === 'string' ? el.className : '').slice(0, 80),
          left: Math.round(r.left),
          right: Math.round(r.right),
        });
        if (offenders.length >= 8) break;
      }
    }
    const brokenImages = [...document.images]
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src);
    const svgs = [];
    for (const svg of document.querySelectorAll('svg')) {
      if (svgs.length >= 30) break;
      const r = svg.getBoundingClientRect();
      const st = getComputedStyle(svg);
      // Skip hidden/zero-size decorative icons (e.g. closed mobile menus, lazy icons)
      if ((r.width === 0 && r.height === 0) || st.display === 'none' || st.visibility === 'hidden') continue;
      svgs.push({
        viewBox: svg.getAttribute('viewBox'),
        width: Math.round(r.width),
        height: Math.round(r.height),
        left: Math.round(r.left),
        right: Math.round(r.right),
        clipped: r.left < -1 || r.right > window.innerWidth + 1 || r.width === 0 || r.height === 0,
      });
    }
    return {
      scrollWidth: de.scrollWidth,
      clientWidth: de.clientWidth,
      innerHeight: window.innerHeight,
      scrollHeight: Math.max(de.scrollHeight, document.body.scrollHeight),
      offenders,
      brokenImages,
      svgs,
    };
  });
}

async function runAxe(page) {
  try {
    await page.addScriptTag({ content: AXE_SOURCE });
    const res = await page.evaluate(async () => {
      const r = await window.axe.run(document, { runOnly: { type: 'rule', values: ['color-contrast'] } });
      return r.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')),
      }));
    });
    return { violations: res.length, nodes: res.reduce((n, v) => n + v.nodes, 0), details: res };
  } catch (e) {
    return { violations: 0, nodes: 0, details: [{ id: 'axe-error', impact: 'error', nodes: 0, targets: [String(e.message || e)] }] };
  }
}

async function runScrollTest(page, route, runRelDir) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoPage(page, route);
  const dir = path.join(runRelDir, 'screenshots', slug(route));
  const absDir = path.join(OUT_DIR, dir);
  fs.mkdirSync(absDir, { recursive: true });

  let height = await page.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
  const vh = 900;
  const stepSize = Math.round(vh * 0.75);
  const screenshots = [];
  let steps = 0;
  for (let y = 0; y <= Math.max(0, height - vh) && steps < 30; y += stepSize) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, left: 0, behavior: 'instant' }), y);
    await page.waitForTimeout(350);
    steps += 1;
    const file = `step-${String(steps).padStart(2, '0')}.png`;
    await page.screenshot({ path: path.join(absDir, file) });
    screenshots.push(path.posix.join(dir, file));
    height = await page.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
  }
  await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
  await page.waitForTimeout(200);
  const fullRel = path.posix.join(dir, 'full-page.png');
  await page.screenshot({ path: path.join(OUT_DIR, fullRel), fullPage: true });
  return { path: route, steps, height, screenshots, fullPage: fullRel };
}

async function inspectAiTranscriptionStep(page, pass) {
  const data = await page.evaluate(() => {
    const root = document.querySelector('[data-ats-root]');
    if (!root) return { missing: true };
    const svg = root.querySelector('svg.ats-wave');
    const frame = svg?.closest('.ats-wave-frame');
    const s = svg.getBoundingClientRect();
    const f = frame.getBoundingClientRect();
    const labels = [...root.querySelectorAll('.ats-head, .ats-speakers, .ats-meta, .ats-toggle, .ats-disclaimer, .ats-crm')];
    const overlaps = [];
    for (const el of labels) {
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) continue;
      const overlap = r.left < s.right - 1 && r.right > s.left + 1 && r.top < s.bottom - 1 && r.bottom > s.top + 1;
      if (overlap) overlaps.push(el.className);
    }
    const header = document.querySelector('header.site-header')?.getBoundingClientRect();
    const stageCollisions = [];
    for (const stage of root.querySelectorAll('.ats-stage')) {
      const r = stage.getBoundingClientRect();
      if (header && r.top < header.bottom - 1 && r.bottom > header.top + 1) {
        stageCollisions.push({ top: Math.round(r.top), headerBottom: Math.round(header.bottom) });
      }
    }
    const steps = [...root.querySelectorAll('.ats-step')];
    const minOpacity = steps.length ? Math.min(...steps.map((el) => parseFloat(getComputedStyle(el).opacity))) : 1;
    return {
      missing: false,
      viewBox: svg.getAttribute('viewBox'),
      svg: { left: Math.round(s.left), right: Math.round(s.right), width: Math.round(s.width), height: Math.round(s.height) },
      frame: { left: Math.round(f.left), right: Math.round(f.right), width: Math.round(f.width), height: Math.round(f.height) },
      svgTextNodes: svg.querySelectorAll('text').length,
      inline: s.left >= -1 && s.right <= window.innerWidth + 1 && s.width > 0,
      withinFrame: s.left >= f.left - 1 && s.right <= f.right + 1 && s.top >= f.top - 1 && s.bottom <= f.bottom + 1,
      overlaps,
      stageCollisions,
      rootClasses: root.className,
      minOpacity,
      overflow: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    };
  });
  if (data.missing) return [{ name: 'console-present', ok: false, detail: 'data-ats-root missing' }];

  const active = data.rootClasses.includes('is-active');
  return [
    { name: 'waveform-unclipped', ok: data.inline && data.withinFrame && data.svg.width > 0 && data.svg.height > 0, detail: `svg ${data.svg.width}×${data.svg.height} left=${data.svg.left} right=${data.svg.right}; frame ${data.frame.width}; within=${data.withinFrame}` },
    { name: 'svg-viewBox', ok: data.viewBox === '0 0 520 150', detail: String(data.viewBox) },
    { name: 'labels-outside-svg', ok: data.svgTextNodes === 0 && data.overlaps.length === 0, detail: `svgText=${data.svgTextNodes} overlaps=${data.overlaps.join(',') || 'none'}` },
    { name: 'no-header-collision', ok: data.stageCollisions.length === 0, detail: data.stageCollisions.length ? JSON.stringify(data.stageCollisions) : 'none at this scroll step' },
    { name: 'no-horizontal-overflow', ok: data.overflow, detail: `${data.scrollWidth}/${data.clientWidth}` },
    { name: 'transitions-active', ok: active && data.minOpacity >= 0.99, detail: `active=${active} minOpacity=${data.minOpacity}` },
  ];
}

async function runAiInspector(page, runRelDir) {
  const passes = [];
  const cases = [
    { vp: [1440, 900], label: 'desktop' },
    { vp: [390, 844], label: 'mobile' },
  ];
  for (const { vp, label } of cases) {
    for (const direction of ['down', 'up']) {
      await page.setViewportSize({ width: vp[0], height: vp[1] });
      await gotoPage(page, '/products/ai-transcription/');
      const dir = path.join(runRelDir, 'screenshots', `ai-transcription-${label}-${direction}`);
      const absDir = path.join(OUT_DIR, dir);
      fs.mkdirSync(absDir, { recursive: true });

      // Scroll into view of the console and let the staged reveal finish.
      await page.evaluate(() => document.querySelector('[data-ats-root]').scrollIntoView({ block: 'center', behavior: 'instant' }));
      await page.waitForTimeout(2600);

      const height = await page.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
      const stepSize = Math.round(vp[1] * 0.75);
      const starts = [];
      if (direction === 'down') {
        for (let y = 0; y <= Math.max(0, height - vp[1]); y += stepSize) starts.push(y);
      } else {
        for (let y = Math.max(0, height - vp[1]); y >= 0; y -= stepSize) starts.push(y);
        starts.push(0);
      }

      const screenshots = [];
      const checks = [];
      const failures = [];
      let idx = 0;
      for (const y of starts.slice(0, 30)) {
        await page.evaluate((yy) => window.scrollTo({ top: yy, left: 0, behavior: 'instant' }), y);
        await page.waitForTimeout(350);
        idx += 1;
        const file = `step-${String(idx).padStart(2, '0')}.png`;
        await page.screenshot({ path: path.join(absDir, file) });
        screenshots.push(path.posix.join(dir, file));
        if (idx === 1 || idx === Math.ceil(starts.length / 2) || idx === Math.min(starts.length, 30)) {
          const stepChecks = await inspectAiTranscriptionStep(page, { label, direction });
          for (const c of stepChecks) {
            checks.push(c);
            if (!c.ok) failures.push(`${c.name}: ${c.detail}`);
          }
        }
      }

      // Explicit focus check per stage: scrolled to 80px below header, stage must not sit under sticky header.
      const stageChecks = await page.evaluate(async () => {
        const root = document.querySelector('[data-ats-root]');
        const header = document.querySelector('header.site-header');
        const out = [];
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        for (let i = 0; i < root.querySelectorAll('.ats-stage').length; i += 1) {
          const stage = root.querySelectorAll('.ats-stage')[i];
          const absTop = window.scrollY + stage.getBoundingClientRect().top;
          window.scrollTo({ top: Math.max(0, absTop - 90), left: 0, behavior: 'instant' });
          await wait(500);
          const sr = stage.getBoundingClientRect();
          const hr = header ? header.getBoundingClientRect() : { bottom: 0 };
          out.push({ stage: i + 1, ok: sr.top >= hr.bottom - 1, stageTop: Math.round(sr.top), headerBottom: Math.round(hr.bottom) });
        }
        return out;
      });
      for (const sc of stageChecks) {
        const c = { name: `stage-${sc.stage}-focus-below-header`, ok: sc.ok, detail: `stageTop=${sc.stageTop} headerBottom=${sc.headerBottom}` };
        checks.push(c);
        if (!c.ok) failures.push(`${c.name}: ${c.detail}`);
      }

      passes.push({
        viewport: vp,
        direction,
        status: failures.length ? 'FAIL' : 'PASS',
        checks,
        failures,
        screenshots,
      });
      console.log(`  AI inspector ${label} ${direction}: ${passes[passes.length - 1].status} (${screenshots.length} shots)`);
    }
  }
  return { passes };
}

async function runInteractions(page, route, vp, ctx) {
  const results = [];
  await page.setViewportSize({ width: vp[0], height: vp[1] });
  await gotoPage(page, route);
  const add = (name, ok, detail) => results.push({ route, viewport: `${vp[0]}×${vp[1]}`, name, ok, detail });

  // Theme toggle
  try {
    const before = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    const clicked = await page.evaluate(() => {
      const btns = [...document.querySelectorAll('[data-theme-toggle]')];
      const b = btns.find((el) => el.offsetParent !== null) || btns[0];
      if (!b) return false;
      b.click();
      return true;
    });
    await page.waitForTimeout(150);
    const after = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    add('theme-toggle', clicked && before !== after, `dark ${before} → ${after}`);
    if (clicked) {
      await page.evaluate(() => {
        const b = [...document.querySelectorAll('[data-theme-toggle]')].find((el) => el.offsetParent !== null);
        b?.click();
      });
      await page.waitForTimeout(100);
    }
  } catch (e) { add('theme-toggle', false, String(e.message || e)); }

  // Dropdown / mega menu (desktop only)
  if (vp[0] >= 1024) {
    try {
      const opened = await page.evaluate(() => {
        const trigger = document.querySelector('[data-mega-menu] > button[aria-haspopup="true"]');
        if (!trigger) return null;
        trigger.click();
        return trigger.getAttribute('aria-expanded');
      });
      await page.waitForTimeout(250);
      const panelVisible = await page.evaluate(() => {
        const panel = document.querySelector('.mega-panel');
        if (!panel) return false;
        const r = panel.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(panel).visibility !== 'hidden';
      });
      add('dropdown-mega-menu', opened === 'true' && panelVisible, `aria-expanded=${opened} panelVisible=${panelVisible}`);
      await page.keyboard.press('Escape');
    } catch (e) { add('dropdown-mega-menu', false, String(e.message || e)); }
  } else {
    // Mobile menu
    try {
      const res = await page.evaluate(() => {
        const btn = document.getElementById('mobile-menu-button');
        if (!btn) return null;
        btn.click();
        return { expanded: btn.getAttribute('aria-expanded'), hidden: document.getElementById('mobile-menu')?.hasAttribute('hidden') };
      });
      await page.waitForTimeout(200);
      const visible = await page.evaluate(() => {
        const m = document.getElementById('mobile-menu');
        return !!m && !m.hasAttribute('hidden') && m.getBoundingClientRect().height > 0;
      });
      add('mobile-menu', res?.expanded === 'true' && visible, `expanded=${res?.expanded} visible=${visible}`);
      await page.evaluate(() => document.querySelector('[data-mobile-close]')?.click());
    } catch (e) { add('mobile-menu', false, String(e.message || e)); }
  }

  // Accordion / disclosure buttons (excluding header nav)
  try {
    const res = await page.evaluate(async () => {
      const btn = [...document.querySelectorAll('button[aria-expanded], [data-accordion-trigger]')]
        .find((el) => !el.closest('header') && el.offsetParent !== null && el.getAttribute('aria-haspopup') !== 'true');
      if (!btn) return { present: false };
      const before = btn.getAttribute('aria-expanded');
      btn.click();
      await new Promise((r) => setTimeout(r, 150));
      return { present: true, before, after: btn.getAttribute('aria-expanded') };
    });
    if (!res.present) add('accordion', true, 'no accordion on page (skipped)');
    else add('accordion', res.before !== res.after, `aria-expanded ${res.before} → ${res.after}`);
  } catch (e) { add('accordion', false, String(e.message || e)); }

  return results;
}

async function main() {
  const started = Date.now();
  const runId = new Date().toISOString().replace(/[:.]/g, '-');
  const runRelDir = path.posix.join('runs', runId);
  fs.mkdirSync(path.join(OUT_DIR, runRelDir, 'screenshots'), { recursive: true });

  const routeData = loadRoutes();
  console.log(`Routes: ${routeData.totalRoutes} total, ${PRIORITY.length} priority. Connecting to ${CDP_URL} → ${BASE_URL}`);

  const browser = await chromium.connectOverCDP(CDP_URL);
  const ctx = browser.contexts()[0];
  if (!ctx) throw new Error('No browser context available over CDP');
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);

  let currentErrors = [];
  page.on('pageerror', (e) => currentErrors.push(`pageerror: ${e.message}`));
  page.on('console', (msg) => { if (msg.type() === 'error') currentErrors.push(`console: ${msg.text()}`); });

  const analytics = [];
  const issues = [];
  const scrollRoutes = [];
  const interactions = [];

  // 1. Incremental full-page scroll tests (priority routes)
  console.log('▶ Scroll tests');
  for (const route of PRIORITY) {
    const res = await runScrollTest(page, route, runRelDir);
    scrollRoutes.push(res);
    console.log(`  ${route}: ${res.steps} steps, ${res.height}px`);
  }

  // 2. AI transcription inspector
  console.log('▶ AI transcription scroll inspector');
  const aiInspector = await runAiInspector(page, runRelDir);
  for (const p of aiInspector.passes) {
    if (p.status === 'FAIL') issues.push({ severity: 'FAIL', route: '/products/ai-transcription/', viewport: p.viewport.join('×'), type: `ai-inspector-${p.direction}`, detail: p.failures.join('; ') });
  }

  // 3. Multi-viewport analytics
  console.log('▶ Multi-viewport analytics');
  for (const route of PRIORITY) {
    for (const vp of VIEWPORTS) {
      currentErrors = [];
      await page.setViewportSize({ width: vp[0], height: vp[1] });
      await gotoPage(page, route);
      const m = await pageMetrics(page);
      const contrast = await runAxe(page);
      const errors = [...currentErrors];

      const overflowOk = m.scrollWidth <= m.clientWidth + 1;
      const clippedSvgs = m.svgs.filter((s) => s.clipped);
      const entry = {
        path: route,
        viewport: vp,
        status: 'PASS',
        overflow: { ok: overflowOk, scrollWidth: m.scrollWidth, clientWidth: m.clientWidth, offenders: m.offenders },
        svgCount: m.svgs.length,
        svgs: m.svgs,
        brokenImages: m.brokenImages,
        contrast,
        errors,
      };

      const vpLabel = `${vp[0]}×${vp[1]}`;
      if (!overflowOk) {
        issues.push({ severity: 'FAIL', route, viewport: vpLabel, type: 'horizontal-overflow', detail: `${m.scrollWidth} > ${m.clientWidth}${m.offenders.length ? ' — ' + m.offenders.map((o) => `${o.tag}.${o.cls.split(' ')[0]}(${o.left}→${o.right})`).join(', ') : ''}` });
      }
      if (m.brokenImages.length) issues.push({ severity: 'FAIL', route, viewport: vpLabel, type: 'broken-images', detail: m.brokenImages.slice(0, 5).join(', ') });
      if (clippedSvgs.length) issues.push({ severity: 'FAIL', route, viewport: vpLabel, type: 'clipped-svg', detail: clippedSvgs.slice(0, 3).map((s) => `${s.viewBox || 'no-viewBox'} ${s.width}×${s.height} @${s.left}..${s.right}`).join('; ') });
      if (errors.length) issues.push({ severity: 'FAIL', route, viewport: vpLabel, type: 'console-errors', detail: [...new Set(errors)].slice(0, 3).join(' | ') });
      if (contrast.nodes > 0) issues.push({ severity: 'NEEDS REVIEW', route, viewport: vpLabel, type: 'axe-color-contrast', detail: contrast.details.map((d) => `${d.id}: ${d.nodes} node(s) [${d.targets.slice(0, 3).join('; ')}]`).join(' | ') });

      entry.status = issues.some((i) => i.route === route && i.viewport === vpLabel && i.severity === 'FAIL') ? 'FAIL'
        : contrast.nodes > 0 ? 'NEEDS REVIEW' : 'PASS';
      analytics.push(entry);
    }
    console.log(`  ${route}: done`);
  }

  // 4. Interactions
  console.log('▶ Interaction checks');
  for (const route of ['/', '/products/ai-transcription/']) {
    for (const vp of [[1440, 900], [390, 844]]) {
      const res = await runInteractions(page, route, vp, ctx);
      interactions.push(...res);
      for (const r of res) if (!r.ok) issues.push({ severity: 'FAIL', route, viewport: r.viewport, type: `interaction-${r.name}`, detail: r.detail });
    }
  }

  await page.close();
  await browser.close();

  const bySeverity = (sev) => issues.filter((i) => i.severity === sev).length;
  const summary = {
    generatedAt: new Date().toISOString(),
    runId,
    baseUrl: BASE_URL,
    durationSeconds: Math.round((Date.now() - started) / 1000),
    viewports: VIEWPORTS,
    routes: { total: routeData.totalRoutes, priority: PRIORITY },
    scrollTest: { routes: scrollRoutes },
    aiInspector,
    analytics,
    interactions,
    issues,
    counts: {
      total: analytics.length + aiInspector.passes.length + interactions.length,
      pass: analytics.filter((a) => a.status === 'PASS').length + aiInspector.passes.filter((p) => p.status === 'PASS').length + interactions.filter((i) => i.ok).length,
      fail: bySeverity('FAIL'),
      needsReview: bySeverity('NEEDS REVIEW'),
    },
  };

  const reportPath = generateReport(summary, OUT_DIR);
  console.log(`\nDone in ${summary.durationSeconds}s — PASS ${summary.counts.pass} · NEEDS REVIEW ${summary.counts.needsReview} · FAIL ${summary.counts.fail}`);
  console.log(`Report: ${reportPath}`);
  console.log(`Summary: ${path.join(OUT_DIR, 'summary.json')}`);
  if (issues.length) console.log(`Issues: ${issues.length} (see summary.json)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
