const { test, expect } = require('@playwright/test');

test.describe('SkyTel Website Functional Verification', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4321');
  });

  test('NavMenu dropdowns open target pages', async ({ page }) => {
    // Find all dropdown items in NavMenu
    const dropdownItems = await page.locator('nav a').filter({ has: 'dropdown' });
    const dropdownItemsCount = await dropdownItems.count();
    
    for (let i = 0; i < dropdownItemsCount; i++) {
      await dropdownItems.nth(i).hover();
      await page.waitForLoadState('networkidle');
      const response = await page.response();
      expect(response?.status()).toBe(200);
    }
  });

  test('Astro View Transitions keep dropdowns responsive', async ({ page }) => {
    // Navigate to homepage
    await page.goto('http://localhost:4321');
    
    // Click on NavMenu dropdown
    await page.click('nav a:has("dropdown")');
    await page.waitForTimeout(1000); // Wait for transition
    
    // Check if dropdown items are still accessible
    const items = page.locator('nav a:has("dropdown")');
    expect(items).toBeVisible();
  });

  test('Zero console errors on desktop and mobile', async ({ page }) => {
    // Set viewport to desktop size
    await page.setViewportSize({ width: 1440, height: 900 });
    
    // Enable console log
    await page.context().addInitScript(() => {
      window.chrome = { log: [] };
      const originalLog = console.log;
      console.log = (...args) => window.chrome.log.push(...args);
    });

    // Navigate and interact with pages
    await page.goto('http://localhost:4321');
    await page.click('nav a:has("dropdown")');
    await page.waitForTimeout(1000);
    await page.click('nav a:has("dropdown")');
    await page.waitForTimeout(1000);
    await page.goto('http://localhost:4321/products/phone-numbers/');
    await page.waitForTimeout(1000);
    await page.goto('http://localhost:4321/products/fraud-protection/');
    await page.waitForTimeout(1000);

    // Get console logs
    const consoleLogs = window.chrome.log;
    const errors = consoleLogs.filter(line => line.includes('error') || line.includes('Exception'));
    
    // Check for errors
    expect(errors).toHaveLength(0);
  });
});
