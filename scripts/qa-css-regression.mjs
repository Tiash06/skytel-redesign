import { chromium } from 'playwright';

const BASE = 'http://127.0.0.1:4321';
const ROUTES = ['/', '/products/', '/products/whatsapp-api/', '/products/class-5-calling/', '/solutions/business-voip/', '/use-cases/outbound-contact-centers/', '/industries/hospitality/', '/developers/', '/pricing/', '/contact/', '/signup/', '/destinations/india/'];
const VIEWPORTS = [[1920,1080],[1440,900],[1280,800],[1024,768],[768,1024],[390,844],[360,800]];

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0];
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

const results = { overflow: [], contrast: [], svg: [], header: [], dropdown: {}, errors: [], routesTested: ROUTES.length };

// Deterministic QA: clear persisted theme, wait for load, disable transitions/animations during measurements.
await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await page.evaluate(() => { try { localStorage.clear(); } catch {} });

const contrastFn = () => {
  const cv = document.createElement('canvas'); const cx = cv.getContext('2d');
  function parse(c) {
    if (!c) return null;
    let s = c;
    if (!/^rgba?\(/.test(c)) {
      cx.fillStyle = '#000000'; cx.fillStyle = c; s = cx.fillStyle;
    }
    if (s.startsWith('#')) {
      const h = s.slice(1); const n = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
      return { r: parseInt(n.slice(0,2),16), g: parseInt(n.slice(2,4),16), b: parseInt(n.slice(4,6),16), a: 1 };
    }
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,\/]+/).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] };
  }
  function lum(c) {
    const s = [c.r, c.g, c.b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
  }
  function blend(fg, bg) {
    const a = fg.a;
    return { r: fg.r * a + bg.r * (1 - a), g: fg.g * a + bg.g * (1 - a), b: fg.b * a + bg.b * (1 - a), a: 1 };
  }
  function bgFor(el) {
    let cur = el, acc = null;
    while (cur && cur !== document.documentElement) {
      const cs = getComputedStyle(cur);
      const rawBg = cs.backgroundColor;
      if (rawBg && rawBg !== 'rgba(0, 0, 0, 0)' && rawBg !== 'transparent') {
        const c = parse(rawBg);
        if (!c) return null; // unparseable color (e.g. oklch): skip
        if (c.a > 0) {
          acc = acc ? blend(acc, c) : c;
          if (c.a >= 0.99) return c;
        }
      }
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null; // gradient/image background: inconclusive
      cur = cur.parentElement;
    }
    const root = parse(getComputedStyle(document.body).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 };
    return acc ? blend(acc, root) : root;
  }
  const bad = [];
  const els = document.querySelectorAll('main p, main h1, main h2, main h3, main h4, main h5, main h6, main a, main li, main span, main button, main dt, main dd, main label, main strong, main td, main th, main summary, main small, main div');
  for (const el of els) {
    if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) === 0) continue;
    // skip element if it has no direct text (avoid container false positives)
    const direct = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join('');
    if (!direct) continue;
    const fg = parse(cs.color); if (!fg) continue;
    const bg = bgFor(el);
    if (!bg) continue;
    const f = blend(fg, bg);
    const l1 = lum(f), l2 = lum(bg);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    if (ratio < 4.5) {
      const cls = (el.className || '').toString().slice(0, 70);
      bad.push({ tag: el.tagName, cls, ratio: +ratio.toFixed(2), color: cs.color, bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`, text: direct.slice(0, 50) });
    }
  }
  // dedupe by class+color
  const seen = new Set();
  return bad.filter((b) => { const k = b.cls + b.color + b.bg; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 25);
};

// Overflow + contrast + SVG fit over routes/viewports/themes
for (const route of ROUTES) {
  await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(160);
  for (const dark of [false, true]) {
    await page.evaluate((d) => {
      document.documentElement.classList.toggle('dark', d);
      let st = document.getElementById('__qa_style');
      if (!st) { st = document.createElement('style'); st.id = '__qa_style'; st.textContent = '*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}'; document.head.appendChild(st); }
    }, dark);
    for (const [w, h] of VIEWPORTS) {
      await page.setViewportSize({ width: w, height: h });
      await page.waitForTimeout(35);
      const ov = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
      if (ov.sw > ov.iw + 1) results.overflow.push({ route, width: w, dark, ...ov });
      {
        // SVG fit inside parent containers
        const badSvg = await page.evaluate(() => {
          const out = [];
          for (const svg of document.querySelectorAll('main svg')) {
            const r = svg.getBoundingClientRect();
            const p = svg.parentElement?.getBoundingClientRect();
            if (!p || r.width < 120) continue; // diagrams only
            if (r.right > p.right + 1 || r.left < p.left - 1 || r.right > window.innerWidth + 1) {
              out.push({ cls: (svg.getAttribute('class') || '').slice(0, 60), r: Math.round(r.right), pr: Math.round(p.right), iw: window.innerWidth });
            }
          }
          return out;
        });
        if (badSvg.length) results.svg.push({ route, width: w, dark, badSvg: badSvg.slice(0, 3) });
        // Contrast check once per route/theme at key widths
        if (w === 1440 || w === 390) {
          const bad = await page.evaluate(contrastFn);
          if (bad.length) results.contrast.push({ route, width: w, dark, bad });
        }
      }
      // Header overlap at 1024 and 1280 and 768
      if (w === 1024 || w === 1280 || w === 768) {
        const hdr = await page.evaluate(() => {
          const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; };
          const header = document.querySelector('.site-header');
          if (!header) return null;
          // check overflow of header content
          const box = header.getBoundingClientRect();
          const items = [...header.querySelectorAll('a, button')].filter(visible).map((el) => { const r = el.getBoundingClientRect(); return { label: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24), left: r.left, right: r.right, top: r.top, bottom: r.bottom }; });
          const overlaps = [];
          for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
            const a = items[i], b = items[j];
            if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) overlaps.push([a.label, b.label]);
          }
          return { headerH: Math.round(box.height), headerSW: header.scrollWidth, headerCW: header.clientWidth, itemCount: items.length, overlaps: overlaps.slice(0, 5) };
        });
        if (hdr && (hdr.overlaps.length || hdr.headerSW > hdr.headerCW + 1 || hdr.headerH > 70)) results.header.push({ route, width: w, dark, hdr });
      }
    }
  }
  await page.evaluate(() => document.documentElement.classList.remove('dark'));
}

// Dropdown behavior at 1440 and 1024
for (const width of [1440, 1024]) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);
  const dres = { width, panels: [], closeTests: {} };
  const triggers = page.locator('[data-mega-menu] > button[aria-haspopup="true"]');
  const n = await triggers.count();
  for (let i = 0; i < n; i++) {
    const tr = triggers.nth(i);
    await tr.click();
    await page.waitForTimeout(80);
    const info = await tr.evaluate((btn) => {
      const wrap = btn.closest('[data-mega-menu]');
      const panel = wrap.querySelector('.mega-menu-panel');
      const b = btn.getBoundingClientRect(), p = panel.getBoundingClientRect();
      const openPanels = document.querySelectorAll('.mega-menu-panel[aria-hidden="false"]').length;
      return { label: btn.textContent.trim(), trigger: { left: b.left, right: b.right, bottom: b.bottom }, panel: { left: p.left, right: p.right, top: p.top, width: p.width }, openPanels };
    });
    dres.panels.push(info);
  }
  // close on Escape
  await page.keyboard.press('Escape');
  await page.waitForTimeout(60);
  const escClosed = await page.evaluate(() => document.querySelectorAll('.mega-menu-panel[aria-hidden="false"]').length === 0 && document.activeElement?.getAttribute('aria-haspopup') === 'true');
  dres.closeTests.escapeClosedAndFocused = escClosed;
  // close on outside click
  await triggers.first().click();
  await page.waitForTimeout(60);
  await page.mouse.click(width / 2, 600);
  await page.waitForTimeout(80);
  dres.closeTests.outsideClickClosed = await page.evaluate(() => document.querySelectorAll('.mega-menu-panel[aria-hidden="false"]').length === 0);
  // close on scroll > 24px
  await triggers.first().click();
  await page.waitForTimeout(60);
  await page.evaluate(() => window.scrollBy(0, 200));
  await page.waitForTimeout(150);
  dres.closeTests.scrollClosed = await page.evaluate(() => document.querySelectorAll('.mega-menu-panel[aria-hidden="false"]').length === 0);
  results.dropdown[width] = dres;
}

results.errors = [...new Set(errors)].slice(0, 20);
await page.close();
console.log(JSON.stringify(results, null, 2));
process.exit(0);
