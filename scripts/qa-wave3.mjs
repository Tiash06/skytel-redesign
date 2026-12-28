import { chromium } from 'playwright';
import { readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';

const BASE = 'http://127.0.0.1:4321';
const DIST = join(process.cwd(), 'dist');

async function routes() {
  const out = [];
  async function walk(dir) {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (e.name === 'index.html') {
        const r = '/' + relative(DIST, dir).replace(/\\/g, '/') + '/';
        if (!r.startsWith('/admin')) out.push(r === '//' ? '/' : r.replace(/\/\//g, '/'));
      }
    }
  }
  await walk(DIST);
  return out.sort();
}

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0];
const page = await ctx.newPage();
const consoleErrors = [];
page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });

const results = { icons: null, overflow: [], interactions: {}, consoleErrors: [] };

// 1. Mega menu icons
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(500);
results.icons = await page.evaluate(() => {
  const names = [...document.querySelectorAll('.mega-menu-name')];
  const bad = [];
  for (const name of names) {
    const a = name.closest('.mega-menu-item');
    const svg = a?.querySelector('svg');
    const childCount = svg ? svg.children.length : 0;
    const w = svg ? Number(svg.getAttribute('width')) : 0;
    const h = svg ? Number(svg.getAttribute('height')) : 0;
    if (!svg || childCount < 1 || w < 16 || h < 16) bad.push(name.textContent?.trim());
  }
  return { count: names.length, bad, escapedLeak: document.body.innerText.includes('&lt;polyline') || document.body.innerText.includes('<polyline') };
});

// 2. Theme toggle
const beforeDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
await page.locator('[data-theme-toggle]:visible').first().click();
const afterDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
results.interactions.themeToggle = { beforeDark, afterDark, toggled: beforeDark !== afterDark };
await page.locator('[data-theme-toggle]:visible').first().click();

// 3. Pricing calculator
await page.goto(BASE + '/pricing/', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(300);
await page.fill('.landline-min[data-code="us"]', '1000');
await page.click('#calc-btn');
const stdTotal = (await page.textContent('#calc-total'))?.trim();
await page.fill('.landline-min[data-code="us"]', '150000');
await page.selectOption('#tier-select', { label: 'Growth — 5% off (100,000+ min/mo)' });
await page.click('#calc-btn');
const growthTotal = (await page.textContent('#calc-total'))?.trim();
await page.fill('.landline-min[data-code="us"]', '1000');
await page.click('#calc-btn');
const belowThresholdNote = (await page.textContent('#quote-modal input[name="quote_summary"]').catch(() => '')) || '';
// read quote summary value directly
const quoteSummary = await page.evaluate(() => document.querySelector('#quote-modal input[name="quote_summary"]')?.value || '');
results.interactions.calculator = { stdTotal, growthTotal, quoteSummary: quoteSummary.slice(0, 200) };

// 4. Code tabs
await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(300);
const tab = page.locator('[role="tab"][data-tab="node"]');
if (await tab.count()) {
  await tab.click();
  results.interactions.codeTabs = await tab.evaluate((el) => ({
    selected: el.getAttribute('aria-selected'),
    panelVisible: getComputedStyle(document.getElementById(el.getAttribute('aria-controls'))).display !== 'none',
  }));
} else {
  results.interactions.codeTabs = { error: 'tab not found' };
}

// 5. Contact validation + intercepted real submit path
await page.goto(BASE + '/contact/', { waitUntil: 'domcontentloaded' });
await page.waitForTimeout(300);
await page.locator('form.lead-form button[type="submit"]').first().click();
const invalidMsg = (await page.locator('form.lead-form .form-status').first().textContent())?.trim();
let posted = null;
await page.route('**/api/lead', async (route) => {
  posted = JSON.parse(route.request().postData() || '{}');
  await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, message: 'Thanks — test success.' }) });
});
await page.fill('input[name="full_name"]', 'QA Tester');
await page.fill('input[name="work_email"]', 'qa@example.com');
await page.fill('input[name="company"]', 'QA Co');
await page.selectOption('select[name="interest_product"]', { index: 1 });
await page.locator('form.lead-form button[type="submit"]').first().click();
await page.waitForTimeout(500);
const successMsg = (await page.locator('form.lead-form .form-status').first().textContent())?.trim();
results.interactions.contactForm = { invalidMsg, successMsg, postedEndpoint: posted ? Object.keys(posted).slice(0, 6) : null, postedEmail: posted?.work_email };

// 6. Overflow across all routes, light+dark, 375/768/1440
const all = await routes();
for (const r of all) {
  await page.goto(BASE + r, { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(120);
  for (const dark of [false, true]) {
    await page.evaluate((d) => document.documentElement.classList.toggle('dark', d), dark);
    for (const width of [375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const res = await page.evaluate(() => {
        const sw = document.documentElement.scrollWidth;
        const iw = window.innerWidth;
        let offender = null;
        if (sw > iw + 1) {
          const all = [...document.querySelectorAll('body *')];
          for (const el of all) {
            const rc = el.getBoundingClientRect();
            if (rc.right > iw + 2 && rc.width > 0) { offender = (el.tagName + '.' + (el.className || '')).slice(0, 120); break; }
          }
        }
        return { sw, iw, offender };
      });
      if (res.sw > res.iw + 1) results.overflow.push({ route: r, width, dark, ...res });
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
}

// console errors dedupe
results.consoleErrors = [...new Set(consoleErrors)].slice(0, 30);
results.routesChecked = all.length;
await page.close();
console.log(JSON.stringify(results, null, 2));
process.exit(0);
