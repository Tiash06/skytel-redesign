# QA with headless browser in container (bypasses CDP network issues)
import asyncio, json, os
from playwright.async_api import async_playwright

OUT = os.path.expanduser("~/automation-workspace/website/nixtio_redesign_qa")
BASE = "http://127.0.0.1:4321"

async def main():
    results = {}
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        ctx = await browser.new_context(viewport={"width":1440,"height":900})
        page = await ctx.new_page()
        await page.goto(BASE+"/", wait_until="networkidle")
        await page.wait_for_timeout(1500)
        results["title"] = await page.title()
        # Glass backdropFilter
        results["glass"] = await page.evaluate("""() => {
          const els=[...document.querySelectorAll('.glass-strong, .glass')].slice(0,6);
          return els.map(e=>{const s=getComputedStyle(e); return {cls:e.className.toString().slice(0,80), backdropFilter:s.backdropFilter, webkitBackdropFilter:s.webkitBackdropFilter, bg:s.backgroundColor}});
        }""")
        # Hero map
        results["heroMap"] = await page.evaluate("""() => {
          const sec=document.querySelector('.hero-band');
          return {section: !!sec, svgCount: document.querySelectorAll('.hero-band svg').length,
            lineCount: document.querySelectorAll('.hero-band line').length,
            arcs: document.querySelectorAll('.hero-band path').length};
        }""")
        # Products
        results["products"] = await page.evaluate("""() => {
          const cards=[...document.querySelectorAll('.product-card')];
          return cards.map(c=>({text:c.innerText.slice(0,120), svgs:c.querySelectorAll('svg').length, href:(c.querySelector('a')||{}).getAttribute?.('href')}));
        }""")
        results["h1"] = await page.evaluate("() => {const h=document.querySelector('h1'); return h?{text:h.innerText, fontSize:getComputedStyle(h).fontSize, ls:getComputedStyle(h).letterSpacing}:null}")
        results["rateFinder"] = await page.evaluate("""() => {const s=document.getElementById('dest-select'); return s?{options:s.options.length, val:s.value, landline:document.getElementById('r-landline')?.textContent}:null}""")
        # Dropdown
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
        await browser.close()

asyncio.run(main())
