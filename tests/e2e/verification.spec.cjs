const { test, expect } = require('@playwright/test');

const baseURL = 'http://localhost:4321';

test.describe('SkyTel Website Functional Verification', () => {
  test('NavMenu dropdowns open target internal pages (HTTP 200)', async ({ page }) => {
    const responses = new Map();
    page.on('response', response => {
      if (response.request().method() === 'GET' && response.url().startsWith(baseURL)) {
        responses.set(response.url(), response.status());
      }
    });

    // Go to homepage
    await page.goto(baseURL);
    await page.waitForLoadState('networkidle');

    // Get all dropdown toggle buttons
    const dropdownToggles = page.locator('[data-nav-toggle]');
    const toggleCount = await dropdownToggles.count();

    for (let i = 0; i < toggleCount; i++) {
      const toggle = dropdownToggles.nth(i);
      
      // Hover to open dropdown (there's a hover bridge)
      await toggle.hover();
      await page.waitForTimeout(300);
      
      // Get dropdown items for this toggle
      const dropdownContent = toggle.locator('xpath=following-sibling::div[data-nav-content][1]');
      const links = dropdownContent.locator('a');
      const linkCount = await links.count();

      for (let j = 0; j < linkCount; j++) {
        const link = links.nth(j);
        const href = await link.getAttribute('href');
        
        if (href && !href.startsWith('#')) {
          // Click the link
          await link.click();
          await page.waitForLoadState('networkidle');
          
          // Check response status
          const fullURL = new URL(href, baseURL).href;
          const status = responses.get(fullURL);
          if (status !== undefined) {
            expect(status).toBe(200);
          }
          
          // Go back to homepage
          await page.goto(baseURL);
          await page.waitForLoadState('networkidle');
          
          // Re-hover the toggle to reopen menu
          await toggle.hover();
          await page.waitForTimeout(300);
        }
      }
    }
  });

  test('Zero console errors on desktop (1440x900) and mobile (390x844)', async ({ page }) => {
    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', err => consoleErrors.push(err.message));

    for (const [name, size] of [
      ['desktop', { width: 1440, height: 900 }],
      ['mobile', { width: 390, height: 844 }]
    ]) {
      await page.setViewportSize(size);
      await page.goto(baseURL);
      await page.waitForLoadState('networkidle');

      // Test dropdown interaction
      const toggle = page.locator('[data-nav-toggle]').first();
      await toggle.hover();
      await page.waitForTimeout(300);
      await toggle.click();
      await page.waitForTimeout(300);

      // Navigate to key pages
      const testPages = [
        '/products/phone-numbers/',
        '/products/fraud-protection/',
        '/destinations/',
        '/pricing/',
      ];

      for (const path of testPages) {
        await page.goto(`${baseURL}${path}`);
        await page.waitForLoadState('networkidle');
      }
    }

    if (consoleErrors.length > 0) {
      console.log('Console errors found:', consoleErrors);
    }
    expect(consoleErrors).toHaveLength(0);
  });
});
