# QA via CDP - check network requests for CSS
import asyncio, json, os
from playwright.async_api import async_playwright

OUT = os.path.expanduser("~/automation-workspace/website/nixtio_redesign_qa")
BASE = "http://127.0.0.1:4321"

async def main():
    results = {}
    async with async_playwright() as p:
        browser = await p.chromium.connect_over_cdp("http://127.0.0.1:9222")
        ctx = await browser.new_context(viewport={"width":1440,"height":900})
        page = await ctx.new_page()
        
        # Capture CSS responses
        css_responses = []
        page.on("response", lambda r: css_responses.append({"url": r.url, "status": r.status, "type": r.resource_type}) if r.resource_type == "stylesheet" else None)
        
        await page.goto(BASE+"/", wait_until="networkidle")
        await page.wait_for_timeout(2000)
        
        results["cssResponses"] = css_responses
        
        # Check glass again
        results["glass"] = await page.evaluate("""() => {
          const els=[...document.querySelectorAll('.glass-panel')].slice(0,4);
          return els.map(e=>{const s=getComputedStyle(e); return {cls:e.className.toString().slice(0,80), backdropFilter:s.backdropFilter, webkitBackdropFilter:s.webkitBackdropFilter, bg:s.backgroundColor}});
        }""")
        
        # Force reload with cache bypass
        await page.reload(wait_until="networkidle")
        await page.wait_for_timeout(1500)
        
        results["glassAfterReload"] = await page.evaluate("""() => {
          const els=[...document.querySelectorAll('.glass-panel')].slice(0,4);
          return els.map(e=>{const s=getComputedStyle(e); return {cls:e.className.toString().slice(0,80), backdropFilter:s.backdropFilter, webkitBackdropFilter:s.webkitBackdropFilter, bg:s.backgroundColor}});
        }""")
        
        print(json.dumps(results, indent=2)[:8000])
        with open(f"{OUT}/results-network.json","w") as f: json.dump(results,f,indent=2)
        await page.close()
        await ctx.close()

asyncio.run(main())
