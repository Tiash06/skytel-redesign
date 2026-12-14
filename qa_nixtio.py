# QA via CDP (do NOT spawn headless) - hero map, glass, SVGs, dropdowns, pricing, viewports
import asyncio, json, os
from playwright.async_api import async_playwright

OUT = os.path.expanduser("~/automation-workspace/website/nixtio_redesign_qa")
BASE = "http://127.0.0.1:4321"

async def main():
    results = {}
    async with async_playwright() as p:
        browser = await p.chromium.connect_over_cdp("http://127.0.0.1:9222")
        # Always create fresh context to avoid cache
        ctx = await browser.new_context(
            viewport={"width":1440,"height":900},
            ignore_https_errors=True,
            bypass_csp=True
        )
        page = await ctx.new_page()
        # Disable cache
        await page.route("**/*", lambda route: route.continue_())
        await page.goto(BASE+"/", wait_until="networkidle")
        await page.wait_for_timeout(1500)
        results["title"] = await page.title()
        # Glass backdropFilter on real elements
        results["glass"] = await page.evaluate("""() => {
          const els=[...document.querySelectorAll('.glass-panel, .glass, .product-card')].slice(0,8);
          return els.map(e=>{const s=getComputedStyle(e); return {cls:e.className.toString().slice(0,80), backdropFilter:s.backdropFilter, webkitBackdropFilter:s.webkitBackdropFilter, bg:s.backgroundColor}});
        }""")
        # Hero map: count SVG paths, check stray: look for lines elements
        results["heroMap"] = await page.evaluate("""() => {
          const sec=document.querySelector('.hero-band');
          const svgs=[...document.querySelectorAll('.hero-band svg')];
          const lines=[...document.querySelectorAll('.hero-band line')];
          return {section: !!sec, svgCount: svgs.length, lineCount: lines.length,
            arcs: document.querySelectorAll('.hero-band path').length,
            text: sec ? sec.innerText.slice(0,300) : ''};
        }""")
        # Product 001-006
        results["products"] = await page.evaluate("""() => {
          const cards=[...document.querySelectorAll('.product-card')];
          return cards.map(c=>({text:c.innerText.slice(0,120), svgs:c.querySelectorAll('svg').length, href:(c.querySelector('a')||{}).getAttribute?.('href')}));
        }""")
        results["h1"] = await page.evaluate("() => {const h=document.querySelector('h1'); return h?{text:h.innerText, fontSize:getComputedStyle(h).fontSize, ls:getComputedStyle(h).letterSpacing}:null}")
        results["rateFinder"] = await page.evaluate("""() => {const s=document.getElementById('dest-select'); return s?{options:s.options.length, val:s.value, landline:document.getElementById('r-landline')?.textContent}:null}""")
        # Dropdown test desktop
        try:
            btn = page.locator("button:has-text('Products'), a:has-text('Products')").first
            await btn.click(timeout=3000); await page.wait_for_timeout(600)
            results["dropdownAfterClick"] = await page.evaluate("() => document.body.innerText.slice(0,500)")
        except Exception as e:
            results["dropdownError"] = str(e)[:300]
        await page.screenshot(path=f"{OUT}/01-hero-desktop.png", full_page=False)
        await page.screenshot(path=f"{OUT}/02-home-full-desktop.png", full_page=True)
        # Pricing
        await page.goto(BASE+"/pricing/", wait_until="networkidle"); await page.wait_for_timeout(1000)
        results["pricingTitle"] = await page.title()
        results["pricingHasCalc"] = await page.evaluate("() => ({inputs:document.querySelectorAll('input,select').length, text:document.body.innerText.slice(0,400)})")
        await page.screenshot(path=f"{OUT}/03-pricing-desktop.png", full_page=False)
        # Mobile
        await page.set_viewport_size({"width":390,"height":844})
        await page.goto(BASE+"/", wait_until="networkidle"); await page.wait_for_timeout(1000)
        await page.screenshot(path=f"{OUT}/04-hero-mobile.png", full_page=False)
        results["mobileW"] = await page.evaluate("() => ({w:innerWidth, h1:!!document.querySelector('h1')})")
        print(json.dumps(results, indent=2)[:10000])
        with open(f"{OUT}/results.json","w") as f: json.dump(results,f,indent=2)
        await page.close()
        await ctx.close()

asyncio.run(main())
