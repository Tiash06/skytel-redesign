import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = '/home/developer/automation-workspace/website/button_fix_qa';
const URL = 'http://127.0.0.1:4321/';

await fs.mkdir(OUT_DIR, { recursive: true });

function parseRgb(input) {
  const match = input.match(/rgba?\(([^)]+)\)/i);
  if (!match) throw new Error(`Unsupported color: ${input}`);
  const [r, g, b] = match[1].split(',').slice(0, 3).map((part) => Number(part.trim()));
  return [r, g, b];
}

function luminanceChannel(value) {
  const channel = value / 255;
  return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function contrastRatio(foreground, background) {
  const [fr, fg, fb] = parseRgb(foreground);
  const [br, bg, bb] = parseRgb(background);
  const fgLum = 0.2126 * luminanceChannel(fr) + 0.7152 * luminanceChannel(fg) + 0.0722 * luminanceChannel(fb);
  const bgLum = 0.2126 * luminanceChannel(br) + 0.7152 * luminanceChannel(bg) + 0.0722 * luminanceChannel(bb);
  const lighter = Math.max(fgLum, bgLum);
  const darker = Math.min(fgLum, bgLum);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

async function setTheme(page, theme) {
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.evaluate((mode) => {
    localStorage.setItem('skytel-theme', mode);
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, theme);
  await page.reload({ waitUntil: 'networkidle' });
}

async function collect(page, theme, viewport, suffix) {
  const consoleErrors = [];
  const pageErrors = [];
  page.removeAllListeners('console');
  page.removeAllListeners('pageerror');
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (error) => pageErrors.push(String(error)));

  await page.setViewportSize(viewport);
  await setTheme(page, theme);

  const state = await page.evaluate(() => {
    const pick = (selector) => {
      const node = document.querySelector(selector);
      if (!node) return null;
      const style = getComputedStyle(node);
      return {
        selector,
        backgroundColor: style.backgroundColor,
        color: style.color,
        borderColor: style.borderColor,
        height: style.height,
        display: style.display,
        visibility: style.visibility,
      };
    };

    const desktopPanel = document.querySelector('[data-nav-content]');
    const desktopPanelStyle = desktopPanel ? getComputedStyle(desktopPanel) : null;
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuStyle = mobileMenu ? getComputedStyle(mobileMenu) : null;

    return {
      primary: pick('.btn-primary'),
      secondary: pick('.btn-secondary'),
      desktopDropdown: desktopPanelStyle ? {
        display: desktopPanelStyle.display,
        visibility: desktopPanelStyle.visibility,
        ariaHidden: desktopPanel.getAttribute('aria-hidden'),
      } : null,
      mobileMenu: mobileMenuStyle ? {
        display: mobileMenuStyle.display,
        visibility: mobileMenuStyle.visibility,
        hidden: mobileMenu.hidden,
        ariaHidden: mobileMenu.getAttribute('aria-hidden'),
      } : null,
      srOnlyLabels: [...document.querySelectorAll('#products .sr-only')].map((el) => ({
        text: el.textContent.trim(),
        position: getComputedStyle(el).position,
        width: getComputedStyle(el).width,
        height: getComputedStyle(el).height,
        overflow: getComputedStyle(el).overflow,
      })),
    };
  });

  if (!state.primary || !state.secondary) {
    throw new Error(`Missing button variant on ${theme}/${suffix}`);
  }

  const primaryContrast = contrastRatio(state.primary.color, state.primary.backgroundColor);
  const secondaryContrast = contrastRatio(state.secondary.color, state.secondary.backgroundColor);
  const primaryHeight = parseFloat(state.primary.height);
  const secondaryHeight = parseFloat(state.secondary.height);

  if (primaryContrast < 4.5) throw new Error(`Primary contrast ${primaryContrast} < 4.5 on ${theme}/${suffix}`);
  if (secondaryContrast < 4.5) throw new Error(`Secondary contrast ${secondaryContrast} < 4.5 on ${theme}/${suffix}`);
  if (Math.abs(primaryHeight - secondaryHeight) > 0.5) {
    throw new Error(`Button heights differ on ${theme}/${suffix}: ${primaryHeight} vs ${secondaryHeight}`);
  }
  if (state.desktopDropdown?.display !== 'none') {
    throw new Error(`Desktop dropdown visible by default on ${theme}/${suffix}`);
  }
  if (!state.mobileMenu?.hidden || state.mobileMenu.display !== 'none') {
    throw new Error(`Mobile menu visible by default on ${theme}/${suffix}`);
  }
  if (state.srOnlyLabels.length !== 5 || state.srOnlyLabels.some((label) => label.position !== 'absolute' || label.overflow !== 'hidden')) {
    throw new Error(`sr-only labels not hidden correctly on ${theme}/${suffix}`);
  }

  const shot = path.join(OUT_DIR, `${theme}-${suffix}.png`);
  await page.screenshot({ path: shot, fullPage: true });

  return {
    theme,
    suffix,
    viewport,
    screenshot: shot,
    consoleErrors,
    pageErrors,
    primaryContrast,
    secondaryContrast,
    primary: state.primary,
    secondary: state.secondary,
    desktopDropdown: state.desktopDropdown,
    mobileMenu: state.mobileMenu,
    srOnlyLabels: state.srOnlyLabels,
  };
}

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
try {
  const context = browser.contexts()[0] ?? await browser.newContext();
  const page = await context.newPage();

  const results = [];
  results.push(await collect(page, 'light', { width: 1440, height: 900 }, 'desktop'));
  results.push(await collect(page, 'light', { width: 390, height: 844 }, 'mobile'));
  results.push(await collect(page, 'dark', { width: 1440, height: 900 }, 'desktop'));
  results.push(await collect(page, 'dark', { width: 390, height: 844 }, 'mobile'));

  await page.close();
  const reportPath = path.join(OUT_DIR, 'qa-report.json');
  await fs.writeFile(reportPath, JSON.stringify({ url: URL, results }, null, 2));
  console.log(JSON.stringify({ url: URL, reportPath, results }, null, 2));
} finally {
  await browser.close();
}
