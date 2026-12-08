import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.connect_over_cdp("http://127.0.0.1:9222")
        ctx = browser.contexts[0]
        page = await ctx.new_page()
        await page.set_viewport_size({"width": 1440, "height": 900})
        await page.goto("http://localhost:4321/", wait_until="networkidle")
        await page.wait_for_timeout(1500)
        await page.screenshot(path="review-screenshots/home-1440-light-fixed.png", full_page=True)
        await page.set_viewport_size({"width": 375, "height": 812})
        await page.wait_for_timeout(500)
        await page.screenshot(path="review-screenshots/home-375-light-fixed.png", full_page=True)
        await page.close()
        print("Screenshots saved")

asyncio.run(main())
