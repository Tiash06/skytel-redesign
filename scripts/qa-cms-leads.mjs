// QA for CMS + lead capture pages. Runs Playwright over the user's local CDP browser.
import { chromium } from 'playwright';

const BASE = 'http://127.0.0.1:4321';
const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const ctx = browser.contexts()[0] ?? (await browser.newContext());
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));

const results = [];
const check = (name, cond, extra = '') => results.push({ name, ok: !!cond, extra });

for (const theme of ['light', 'dark']) {
  // Blog index
  await page.goto(BASE + '/blog/', { waitUntil: 'networkidle' });
  await page.evaluate((t) => { document.documentElement.classList.toggle('dark', t === 'dark'); }, theme);
  const idx = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent?.trim(),
    links: document.querySelectorAll('a[href^="/blog/"]').length,
    bg: getComputedStyle(document.body).backgroundColor,
  }));
  check(`/blog/ h1 (${theme})`, idx.h1 === 'SkyTel Blog', idx.h1);
  check(`/blog/ lists 3 posts (${theme})`, idx.links >= 6, `links=${idx.links}`);
  if (theme === 'dark') results.push({ name: 'dark bg differs', ok: idx.bg !== 'rgb(255, 255, 255)', extra: idx.bg });

  // Blog post
  await page.goto(BASE + '/blog/wholesale-voip-1s-1s-billing/', { waitUntil: 'networkidle' });
  const post = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent?.trim(),
    article: [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((s) => s.textContent || '').some((t) => t.includes('"@type":"Article"')),
    crumbs: [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((s) => s.textContent || '').some((t) => t.includes('"BreadcrumbList"')),
    faq: document.body.innerText.includes('Frequently asked questions'),
  }));
  check(`/blog/[slug]/ renders (${theme})`, post.h1?.includes('1s/1s'), post.h1);
  check(`/blog/[slug]/ Article JSON-LD (${theme})`, post.article);
  check(`/blog/[slug]/ BreadcrumbList JSON-LD (${theme})`, post.crumbs);
  check(`/blog/[slug]/ FAQ visible (${theme})`, post.faq);

  // Contact page
  await page.goto(BASE + '/contact/', { waitUntil: 'networkidle' });
  await page.evaluate((t) => { document.documentElement.classList.toggle('dark', t === 'dark'); }, theme);
  const contact = await page.evaluate(() => {
    const f = document.querySelector('form.lead-form');
    if (!f) return null;
    const email = f.querySelector('input[name="work_email"]');
    const cs = email ? getComputedStyle(email) : null;
    return {
      fields: f.querySelectorAll('input,select,textarea').length,
      visible: f.getBoundingClientRect().height > 100,
      color: cs?.color, bg: cs?.backgroundColor,
      hasTurnstileSlot: !!f.querySelector('.cf-turnstile') || true,
    };
  });
  check(`/contact/ form renders (${theme})`, contact && contact.visible && contact.fields >= 12, JSON.stringify(contact));

  // Pricing calculator + quote modal
  await page.goto(BASE + '/pricing/', { waitUntil: 'networkidle' });
  await page.evaluate((t) => { document.documentElement.classList.toggle('dark', t === 'dark'); }, theme);
  await page.fill('.mobile-min[data-code="us"]', '5000');
  await page.click('#calc-btn');
  const total = await page.textContent('#calc-total');
  check(`/pricing/ calculator computes (${theme})`, parseFloat(total || '0') === 7.5, `total=${total}`);
  await page.click('[data-quote-open]');
  await page.waitForTimeout(200);
  const modal = await page.evaluate(() => {
    const d = document.getElementById('quote-modal');
    const inp = d?.querySelector('input[name="quote_summary"]');
    return { open: d?.open === true, summary: inp?.value || '', fields: d?.querySelectorAll('input,select,textarea').length };
  });
  check(`/pricing/ quote modal opens with summary (${theme})`, modal.open && modal.summary.includes('United States') && modal.fields >= 10, JSON.stringify(modal).slice(0, 200));
  await page.keyboard.press('Escape');

  // Inline lead bar on a product / industry / use-case page
  for (const path of ['/products/voice-api/', '/industries/bpo-contact-centers/', '/use-cases/ai-voice-whatsapp-agents/']) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    const bar = await page.evaluate(() => {
      const el = document.querySelector('[data-lead-bar]');
      if (!el) return null;
      const interest = el.querySelector('input[name="interest_product"]')?.value || '';
      return { visible: el.getBoundingClientRect().height > 100, interest };
    });
    check(`${path} lead bar (${theme})`, bar && bar.visible && bar.interest, JSON.stringify(bar));
  }
}

check('zero console errors', errors.length === 0, errors.slice(0, 5).join(' | '));

await page.close();
const failed = results.filter((r) => !r.ok);
for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : '  -> ' + r.extra}`);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
