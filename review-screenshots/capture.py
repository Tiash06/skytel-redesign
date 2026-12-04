import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.connect_over_cdp("http://127.0.0.1:9222")
        # Use default context
        context = browser.contexts[0]
        pages = ["/", "/pricing/", "/products/voice-api/"]
        viewports = [(375, 812, "375"), (768, 1024, "768"), (1440, 900, "1440")]
        color_schemes = ["light", "dark"]
        for url in pages:
            name = url.strip("/").replace("/", "-") or "home"
            for w, h, wp in viewports:
                for scheme in color_schemes:
                    page = await context.new_page()
                    await page.emulate_media(color_scheme=scheme)
                    if scheme == "dark":
                        # also set reduced motion if needed, but for now we'll do separate
                        pass
                    await page.set_viewport_size({"width": w, "height": h})
                    await page.goto(f"http://localhost:4321{url}", wait_until="networkidle")
                    # Add reduced motion emulation separately
                    await page.emulate_media(reduced_motion="reduce" if "reduced" in wp else "no-preference")
                    screenshot_path = f"review-screenshots/{name}-{wp}-{scheme}.png"
                    await page.screenshot(path=screenshot_path, full_page=True)
                    print(f"Saved {screenshot_path}")
                    await page.close()
        # Also do one with reduced motion for each page at one viewport
        for url in pages:
            name = url.strip("/").replace("/", "-") or "home"
            page = await context.new_page()
            await page.emulate_media(color_scheme="light", reduced_motion="reduce")
            await page.set_viewport_size({"width": 1440, "height": 900})
            await page.goto(f"http://localhost:4321{url}", wait_until="networkidle")
            screenshot_path = f"review-screenshots/{name}-1440-reduced.png"
            await page.screenshot(path=screenshot_path, full_page=True)
            print(f"Saved {screenshot_path}")
            await page.close()
        await browser.close()

asyncio.run(main())
