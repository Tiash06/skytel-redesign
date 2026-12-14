# Debug CSS application
import asyncio, json, os
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:4321"

async def main():
    results = {}
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        ctx = await browser.new_context(viewport={"width":1440,"height":900})
        page = await ctx.new_page()
        
        # Log all CSS errors
        page.on("console", lambda msg: print(f"CONSOLE: {msg.type}: {msg.text}"))
        page.on("pageerror", lambda err: print(f"PAGE ERROR: {err}"))
        
        await page.goto(BASE+"/", wait_until="networkidle")
        await page.wait_for_timeout(2000)
        
        # Check computed styles in detail
        results["glassDetail"] = await page.evaluate("""() => {
          const el = document.querySelector('.rate-finder.glass-panel');
          if (!el) return {found: false};
          const s = getComputedStyle(el);
          // Get all CSS rules that match
          const rules = [];
          for (const sheet of document.styleSheets) {
            try {
              for (const rule of sheet.cssRules || []) {
                if (rule.selectorText && rule.selectorText.includes('glass-panel')) {
                  rules.push({selector: rule.selectorText, css: rule.cssText.slice(0,300)});
                }
              }
            } catch(e) {}
          }
          return {
            found: true,
            backdropFilter: s.backdropFilter,
            webkitBackdropFilter: s.webkitBackdropFilter,
            background: s.background,
            backgroundColor: s.backgroundColor,
            border: s.border,
            boxShadow: s.boxShadow,
            borderRadius: s.borderRadius,
            matchingRules: rules.slice(0,10)
          };
        }""")
        
        # Check if CSS file loaded
        results["styleSheets"] = await page.evaluate("""() => {
          return [...document.styleSheets].map(s => ({href: s.href, rules: s.cssRules?.length || 0, ownerNode: s.ownerNode?.tagName}));
        }""")
        
        print(json.dumps(results, indent=2)[:10000])
        await browser.close()

asyncio.run(main())
