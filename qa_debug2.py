# Debug CSS application - simplified
import asyncio, json, os
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:4321"

async def main():
    results = {}
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        ctx = await browser.new_context(viewport={"width":1440,"height":900})
        page = await ctx.new_page()
        
        await page.goto(BASE+"/", wait_until="networkidle")
        await page.wait_for_timeout(2000)
        
        # Check computed styles in detail for rate-finder
        results["rateFinderStyle"] = await page.evaluate("""() => {
          const el = document.querySelector('.rate-finder.glass-panel');
          if (!el) return {found: false};
          const s = getComputedStyle(el);
          return {
            found: true,
            backdropFilter: s.backdropFilter,
            webkitBackdropFilter: s.webkitBackdropFilter,
            background: s.background,
            backgroundColor: s.backgroundColor,
            backgroundImage: s.backgroundImage,
            border: s.border,
            boxShadow: s.boxShadow,
            borderRadius: s.borderRadius,
            classes: el.className
          };
        }""")
        
        # Check product card
        results["productCardStyle"] = await page.evaluate("""() => {
          const el = document.querySelector('.product-card');
          if (!el) return {found: false};
          const s = getComputedStyle(el);
          return {
            found: true,
            backdropFilter: s.backdropFilter,
            webkitBackdropFilter: s.webkitBackdropFilter,
            background: s.background,
            backgroundColor: s.backgroundColor,
            backgroundImage: s.backgroundImage,
            border: s.border,
            boxShadow: s.boxShadow,
            borderRadius: s.borderRadius,
            classes: el.className
          };
        }""")
        
        # Check if the CSS file has the glass-panel rule by fetching it
        results["cssFetch"] = await page.evaluate("""async () => {
          const links = [...document.querySelectorAll('link[rel="stylesheet"]')].map(l => l.href);
          for (const href of links) {
            try {
              const resp = await fetch(href);
              const text = await resp.text();
              if (text.includes('glass-panel') && text.includes('backdrop-filter')) {
                return {href, hasGlassPanel: true, hasBackdropFilter: true, snippet: text.slice(text.indexOf('glass-panel'), text.indexOf('glass-panel')+500)};
              }
            } catch(e) {}
          }
          return {checked: links, found: false};
        }""")
        
        print(json.dumps(results, indent=2)[:10000])
        await browser.close()

asyncio.run(main())
