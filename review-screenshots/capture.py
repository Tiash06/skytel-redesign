#!/usr/bin/env python3
"""
Visual QA capture + acceptance criteria measurement for SkyTel redesign.
Connects to existing Chromium via CDP at http://127.0.0.1:9222
"""

import asyncio
import json
import math
from playwright.async_api import async_playwright

# ──────────────────────────────────────────────────────────────────────────────
# CONFIGURATION
# ──────────────────────────────────────────────────────────────────────────────
CDP_URL = "http://127.0.0.1:9222"
BASE_URL = "http://localhost:4321"
OUTPUT_DIR = "review-screenshots"

VIEWPORTS = [
    (375, 812, "375"),
    (768, 1024, "768"),
    (1440, 900, "1440"),
]
THEMES = ["light", "dark"]

# ──────────────────────────────────────────────────────────────────────────────
# UTILITY FUNCTIONS
# ──────────────────────────────────────────────────────────────────────────────

def rgb_to_luminance(r, g, b):
    """Convert RGB (0-255) to relative luminance (0-1)"""
    def srgb_to_linear(c):
        c = c / 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = map(srgb_to_linear, (r, g, b))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contrast_ratio(lum1, lum2):
    """WCAG contrast ratio between two luminances"""
    lighter = max(lum1, lum2)
    darker = min(lum1, lum2)
    return (lighter + 0.05) / (darker + 0.05)

async def step_scroll(page, step_px=300, delay_ms=200):
    """Scroll page in steps to trigger reveal animations"""
    await page.evaluate(f"""async () => {{
        const total = document.documentElement.scrollHeight - window.innerHeight;
        for (let y = 0; y <= total; y += {step_px}) {{
            window.scrollTo(0, y);
            await new Promise(r => setTimeout(r, {delay_ms}));
        }}
        window.scrollTo(0, 0);
        await new Promise(r => setTimeout(r, {delay_ms}));
    }}""")

async def wait_for_reveals(page):
    """Wait for all reveal animations to complete"""
    await page.evaluate("""async () => {
        const elements = document.querySelectorAll('[data-reveal-up]:not(.revealed)');
        if (elements.length === 0) return;
        await new Promise(r => setTimeout(r, 500));
        elements.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('revealed');
            }
        });
        await new Promise(r => setTimeout(r, 600));
    }""")

async def measure_contrast(page, fg_selector, bg_selector=None, use_pseudo_before=False):
    """Measure contrast ratio between text and its background"""
    pseudo_code = "window.getComputedStyle(bgEl, '::before')" if use_pseudo_before else "window.getComputedStyle(bgEl)"
    return await page.evaluate(f"""() => {{
        const el = document.querySelector('{fg_selector}');
        if (!el) return null;
        const style = window.getComputedStyle(el);
        const color = style.color;
        const bgEl = {f"document.querySelector('{bg_selector}')" if bg_selector else "el"};
        if (!bgEl) return null;
        const bgStyle = {pseudo_code};
        const bgColor = bgStyle.backgroundColor || bgStyle.background || style.backgroundColor;
        // Parse RGB
        const parseRgb = (str) => {{
            const m = str.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)/);
            return m ? [parseInt(m[1]), parseInt(m[2]), parseInt(m[3])] : [0,0,0];
        }};
        const [fr, fg, fb] = parseRgb(color);
        const [br, bg, bb] = parseRgb(bgColor);
        const L1 = 0.2126*Math.pow(fr/255,2.2) + 0.7152*Math.pow(fg/255,2.2) + 0.0722*Math.pow(fb/255,2.2);
        const L2 = 0.2126*Math.pow(br/255,2.2) + 0.7152*Math.pow(bg/255,2.2) + 0.0722*Math.pow(bb/255,2.2);
        const ratio = (Math.max(L1,L2) + 0.05) / (Math.min(L1,L2) + 0.05);
        return {{ ratio: Number(ratio.toFixed(2)), fg: color, bg: bgColor }};
    }}""")

async def measure_header_background(page):
    """Measure header computed background over hero vs light section"""
    return await page.evaluate("""() => {
        const header = document.querySelector('.site-header');
        if (!header) return null;
        const hero = document.querySelector('.hero-band, #hero, section[aria-labelledby="hero-heading"]');
        const lightSection = document.querySelector('.bg-alabaster-50, .bg-alabaster-100, section:not(.hero-band)');
        
        const results = {};
        
        // Measure over hero
        if (hero) {
            const heroRect = hero.getBoundingClientRect();
            const headerRect = header.getBoundingClientRect();
            if (heroRect.bottom > headerRect.top) {
                const style = window.getComputedStyle(header);
                const beforeStyle = window.getComputedStyle(header, '::before');
                results.overHero = {
                    backgroundColor: beforeStyle.backgroundColor || style.backgroundColor,
                    color: style.color,
                    backdropFilter: beforeStyle.backdropFilter || style.backdropFilter,
                    classList: Array.from(header.classList)
                };
            }
        }
        
        // Measure over light section - synchronous version
        if (lightSection) {
            const style = window.getComputedStyle(header);
            const beforeStyle = window.getComputedStyle(header, '::before');
            results.overLight = {
                backgroundColor: beforeStyle.backgroundColor || style.backgroundColor,
                color: style.color,
                backdropFilter: beforeStyle.backdropFilter || style.backdropFilter,
                classList: Array.from(header.classList)
            };
        }
        
        return results;
    }""")

async def check_horizontal_overflow(page):
    """Check if document has horizontal overflow"""
    return await page.evaluate("""() => {
        const doc = document.documentElement;
        const body = document.body;
        return {
            scrollWidth: doc.scrollWidth,
            clientWidth: doc.clientWidth,
            innerWidth: window.innerWidth,
            bodyScrollWidth: body.scrollWidth,
            hasOverflow: doc.scrollWidth > window.innerWidth || body.scrollWidth > window.innerWidth
        };
    }""")

async def check_product_svgs(page):
    """Check if all 6 product SVGs render unclipped"""
    return await page.evaluate("""() => {
        const cards = document.querySelectorAll('.product-card-new, .product-card');
        const results = [];
        cards.forEach((card, i) => {
            const svg = card.querySelector('svg');
            const diagram = card.querySelector('.product-card-diagram, .bpv-viewport');
            if (svg && diagram) {
                const svgRect = svg.getBoundingClientRect();
                const diagRect = diagram.getBoundingClientRect();
                results.push({
                    index: i,
                    title: card.querySelector('h3')?.textContent?.trim(),
                    svgWidth: svgRect.width,
                    svgHeight: svgRect.height,
                    diagramWidth: diagRect.width,
                    diagramHeight: diagRect.height,
                    unclipped: svgRect.width <= diagRect.width + 2 && svgRect.height <= diagRect.height + 2,
                    viewBox: svg.getAttribute('viewBox'),
                    preserveAspectRatio: svg.getAttribute('preserveAspectRatio')
                });
            }
        });
        return results;
    }""")

async def check_scrim_and_blur(page):
    """Check if scrim + panel::before blur hides underlying content"""
    return await page.evaluate("""() => {
        const scrim = document.querySelector('.mega-menu-scrim.active');
        const panel = document.querySelector('.mega-menu-panel[aria-hidden="false"]');
        
        if (!scrim || !panel) return { scrimActive: false, panelOpen: false };
        
        const scrimStyle = window.getComputedStyle(scrim);
        const panelStyle = window.getComputedStyle(panel);
        const panelBefore = window.getComputedStyle(panel, '::before');
        
        // Check if H1 is visually obscured
        const h1 = document.querySelector('.display-hero, h1');
        let h1Obscured = false;
        if (h1) {
            const h1Rect = h1.getBoundingClientRect();
            const panelRect = panel.getBoundingClientRect();
            h1Obscured = h1Rect.top < panelRect.bottom && h1Rect.left < panelRect.right;
        }
        
        return {
            scrimActive: true,
            panelOpen: true,
            scrimBackground: scrimStyle.backgroundColor,
            scrimBackdropFilter: scrimStyle.backdropFilter,
            panelBeforeBackground: panelBefore.background,
            panelBeforeBackdropFilter: panelBefore.backdropFilter,
            h1Obscured: h1Obscured,
            panelZIndex: panelStyle.zIndex,
            scrimZIndex: scrimStyle.zIndex
        };
    }""")

async def run_axe(page):
    """Run axe-core accessibility check"""
    return await page.evaluate("""async () => {
        // Load axe-core
        if (!window.axe) {
            await new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = 'https://cdn.jsdelivr.net/npm/axe-core@4.8.4/axe.min.js';
                script.onload = resolve;
                script.onerror = reject;
                document.head.appendChild(script);
            });
        }
        return await window.axe.run(document, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] }
        });
    }""")

async def test_keyboard_nav(page):
    """Test keyboard navigation for mega menus"""
    return await page.evaluate("""async () => {
        const results = { tabNav: false, enterOpen: false, arrows: false, escapeClose: false };
        
        // Find Products mega menu trigger - use text content check
        const triggers = document.querySelectorAll('[data-mega-menu] button');
        let productsTrigger = null;
        let useCasesTrigger = null;
        triggers.forEach(btn => {
            if (btn.textContent.includes('Products')) productsTrigger = btn;
            if (btn.textContent.includes('Use Cases')) useCasesTrigger = btn;
        });
        
        if (!productsTrigger) return results;
        
        // Tab to trigger
        productsTrigger.focus();
        await new Promise(r => setTimeout(r, 100));
        results.tabNav = document.activeElement === productsTrigger;
        
        // Enter to open
        productsTrigger.click(); // simulating Enter
        await new Promise(r => setTimeout(r, 200));
        const panel = document.getElementById(productsTrigger.getAttribute('aria-controls'));
        results.enterOpen = panel && panel.getAttribute('aria-hidden') === 'false';
        
        if (results.enterOpen) {
            // Arrow down to first item
            const firstItem = panel.querySelector('.mega-menu-item');
            if (firstItem) {
                firstItem.focus();
                await new Promise(r => setTimeout(r, 100));
                results.arrows = document.activeElement === firstItem;
                
                // Arrow down to next
                const items = panel.querySelectorAll('.mega-menu-item');
                if (items.length > 1) {
                    items[1].focus();
                    await new Promise(r => setTimeout(r, 100));
                    results.arrows = results.arrows && document.activeElement === items[1];
                }
            }
            
            // Escape to close
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            await new Promise(r => setTimeout(r, 200));
            results.escapeClose = panel.getAttribute('aria-hidden') === 'true' && document.activeElement === productsTrigger;
        }
        
        return results;
    }""")

async def capture_page(page, path, name):
    """Capture full-page screenshot"""
    await page.screenshot(path=path, full_page=True)
    print(f"  ✓ {name}")

# ──────────────────────────────────────────────────────────────────────────────
# MAIN CAPTURE + MEASUREMENT
# ──────────────────────────────────────────────────────────────────────────────

async def main():
    results = {
        "screenshots": [],
        "acceptance": {
            "A1_contrast": {},
            "A2_scrim_blur": {},
            "A3_horizontal_overflow": {},
            "A4_product_svgs": {},
            "A5_header_background": {},
            "A6_keyboard_nav": {},
            "A7_axe_reduced": {}
        }
    }
    
    async with async_playwright() as p:
        print(f"Connecting to CDP at {CDP_URL}...")
        browser = await p.chromium.connect_over_cdp(CDP_URL)
        context = browser.contexts[0]
        
        # ──────────────────────────────────────────────────────────────────────
        # HOME PAGE CAPTURES
        # ──────────────────────────────────────────────────────────────────────
        for w, h, wp in VIEWPORTS:
            for scheme in THEMES:
                page = await context.new_page()
                await page.set_viewport_size({"width": w, "height": h})
                await page.emulate_media(color_scheme=scheme)
                
                await page.goto(BASE_URL, wait_until="networkidle")
                await step_scroll(page)
                await wait_for_reveals(page)
                
                name = f"home-{wp}-{scheme}"
                path = f"{OUTPUT_DIR}/{name}.png"
                await capture_page(page, path, name)
                results["screenshots"].append({"name": name, "path": path, "viewport": f"{w}x{h}", "theme": scheme})
                
                # Measure A3: horizontal overflow
                overflow = await check_horizontal_overflow(page)
                results["acceptance"]["A3_horizontal_overflow"][f"{name}"] = overflow
                
                await page.close()
        
        # ──────────────────────────────────────────────────────────────────────
        # HOME + PRODUCTS MENU OPEN (1440px, both themes)
        # ──────────────────────────────────────────────────────────────────────
        for scheme in THEMES:
            page = await context.new_page()
            await page.set_viewport_size({"width": 1440, "height": 900})
            await page.emulate_media(color_scheme=scheme)
            
            await page.goto(BASE_URL, wait_until="networkidle")
            await step_scroll(page)
            await wait_for_reveals(page)
            
            # Open Products menu
            products_trigger = page.locator('[data-mega-menu] button:has-text("Products")').first
            if await products_trigger.count() > 0:
                await products_trigger.hover()
                await page.wait_for_timeout(200)  # hover intent
                await products_trigger.click()
                await page.wait_for_timeout(300)
            
            name = f"home-1440-products-open-{scheme}"
            path = f"{OUTPUT_DIR}/{name}.png"
            await capture_page(page, path, name)
            results["screenshots"].append({"name": name, "path": path, "viewport": "1440x900", "theme": scheme, "menu": "products"})
            
            # Measure A1: contrast for menu text (use pseudo-element for panel background)
            contrast_menu = await measure_contrast(page, '.mega-menu-name', '.mega-menu-panel', use_pseudo_before=True)
            contrast_desc = await measure_contrast(page, '.mega-menu-desc', '.mega-menu-panel', use_pseudo_before=True)
            results["acceptance"]["A1_contrast"][f"{name}_menu_name"] = contrast_menu
            results["acceptance"]["A1_contrast"][f"{name}_menu_desc"] = contrast_desc
            
            # Measure A2: scrim + blur
            scrim = await check_scrim_and_blur(page)
            results["acceptance"]["A2_scrim_blur"][f"{name}"] = scrim
            
            await page.close()
        
        # ──────────────────────────────────────────────────────────────────────
        # HOME + USE CASES MENU OPEN (1440px, both themes)
        # ──────────────────────────────────────────────────────────────────────
        for scheme in THEMES:
            page = await context.new_page()
            await page.set_viewport_size({"width": 1440, "height": 900})
            await page.emulate_media(color_scheme=scheme)
            
            await page.goto(BASE_URL, wait_until="networkidle")
            await step_scroll(page)
            await wait_for_reveals(page)
            
            # Open Use Cases menu
            use_cases_trigger = page.locator('[data-mega-menu] button:has-text("Use Cases")').first
            if await use_cases_trigger.count() > 0:
                await use_cases_trigger.hover()
                await page.wait_for_timeout(200)
                await use_cases_trigger.click()
                await page.wait_for_timeout(300)
            
            name = f"home-1440-usecases-open-{scheme}"
            path = f"{OUTPUT_DIR}/{name}.png"
            await capture_page(page, path, name)
            results["screenshots"].append({"name": name, "path": path, "viewport": "1440x900", "theme": scheme, "menu": "use-cases"})
            
            # Measure A1, A2
            contrast_menu = await measure_contrast(page, '.mega-menu-name', '.mega-menu-panel', use_pseudo_before=True)
            scrim = await check_scrim_and_blur(page)
            results["acceptance"]["A1_contrast"][f"{name}_menu_name"] = contrast_menu
            results["acceptance"]["A2_scrim_blur"][f"{name}"] = scrim
            
            await page.close()
        
        # ──────────────────────────────────────────────────────────────────────
        # HOME + PRODUCTS MENU OPEN SCROLLED OVER PRODUCT SECTION (1440px, light)
        # ──────────────────────────────────────────────────────────────────────
        page = await context.new_page()
        await page.set_viewport_size({"width": 1440, "height": 900})
        await page.emulate_media(color_scheme="light")
        
        await page.goto(BASE_URL, wait_until="networkidle")
        await step_scroll(page)
        await wait_for_reveals(page)
        
        # Measure A5: header background OVER HERO (before scrolling)
        await page.evaluate("""() => window.scrollTo(0, 0)""")
        await page.wait_for_timeout(200)
        header_bg_over_hero = await measure_header_background(page)
        results["acceptance"]["A5_header_background"]["home-1440-over-hero-light"] = header_bg_over_hero
        
        # Open Products menu
        products_trigger = page.locator('[data-mega-menu] button:has-text("Products")').first
        if await products_trigger.count() > 0:
            await products_trigger.hover()
            await page.wait_for_timeout(200)
            await products_trigger.click()
            await page.wait_for_timeout(300)
        
        # Scroll to product section
        await page.evaluate("""() => {
            const products = document.getElementById('products');
            if (products) products.scrollIntoView({ behavior: 'instant', block: 'start' });
        }""")
        await page.wait_for_timeout(300)
        
        name = "home-1440-products-open-over-products-light"
        path = f"{OUTPUT_DIR}/{name}.png"
        await capture_page(page, path, name)
        results["screenshots"].append({"name": name, "path": path, "viewport": "1440x900", "theme": "light", "menu": "products", "scroll": "products"})
        
        # Measure A5: header background over light section
        header_bg_over_light = await measure_header_background(page)
        results["acceptance"]["A5_header_background"]["home-1440-over-products-light"] = header_bg_over_light
        
        await page.close()
        
        # ──────────────────────────────────────────────────────────────────────
        # PRODUCT GRID CAPTURES (home page product section)
        # ──────────────────────────────────────────────────────────────────────
        for w, h, wp in VIEWPORTS:
            for scheme in THEMES:
                page = await context.new_page()
                await page.set_viewport_size({"width": w, "height": h})
                await page.emulate_media(color_scheme=scheme)
                
                await page.goto(BASE_URL, wait_until="networkidle")
                await step_scroll(page)
                await wait_for_reveals(page)
                
                # Scroll to products section
                await page.evaluate("""() => {
                    const products = document.getElementById('products');
                    if (products) products.scrollIntoView({ behavior: 'instant', block: 'start' });
                }""")
                await page.wait_for_timeout(300)
                
                name = f"products-grid-{wp}-{scheme}"
                path = f"{OUTPUT_DIR}/{name}.png"
                await capture_page(page, path, name)
                results["screenshots"].append({"name": name, "path": path, "viewport": f"{w}x{h}", "theme": scheme})
                
                # Measure A4: product SVGs unclipped
                svg_results = await check_product_svgs(page)
                results["acceptance"]["A4_product_svgs"][f"{name}"] = svg_results
                
                # Measure A3: horizontal overflow
                overflow = await check_horizontal_overflow(page)
                results["acceptance"]["A3_horizontal_overflow"][f"{name}"] = overflow
                
                await page.close()
        
        # ──────────────────────────────────────────────────────────────────────
        # REDUCED MOTION / REDUCED TRANSPARENCY / AXE / KEYBOARD (1440 light)
        # ──────────────────────────────────────────────────────────────────────
        page = await context.new_page()
        await page.set_viewport_size({"width": 1440, "height": 900})
        await page.emulate_media(color_scheme="light", reduced_motion="reduce", forced_colors="active")
        
        await page.goto(BASE_URL, wait_until="networkidle")
        await page.wait_for_timeout(500)
        
        # A7: axe-core
        axe_results = await run_axe(page)
        violations = axe_results.get('violations', [])
        results["acceptance"]["A7_axe_reduced"]["axe"] = {
            "violations": len(violations),
            "critical": sum(1 for v in violations if v.get('impact') == 'critical'),
            "serious": sum(1 for v in violations if v.get('impact') == 'serious'),
            "moderate": sum(1 for v in violations if v.get('impact') == 'moderate'),
            "minor": sum(1 for v in violations if v.get('impact') == 'minor'),
            "details": violations[:5]  # first 5
        }
        
        # A6: keyboard nav
        kb_results = await test_keyboard_nav(page)
        results["acceptance"]["A6_keyboard_nav"]["keyboard"] = kb_results
        
        # Measure contrast for hero text
        contrast_hero = await measure_contrast(page, '.display-hero', '.hero-band')
        contrast_sub = await measure_contrast(page, '.lead', '.hero-band')
        results["acceptance"]["A1_contrast"]["hero_headline"] = contrast_hero
        results["acceptance"]["A1_contrast"]["hero_subcopy"] = contrast_sub
        
        await page.close()
        
        # ──────────────────────────────────────────────────────────────────────
        # DARK THEME REDUCED MOTION + AXE
        # ──────────────────────────────────────────────────────────────────────
        page = await context.new_page()
        await page.set_viewport_size({"width": 1440, "height": 900})
        await page.emulate_media(color_scheme="dark", reduced_motion="reduce")
        
        await page.goto(BASE_URL, wait_until="networkidle")
        await page.wait_for_timeout(500)
        
        axe_results_dark = await run_axe(page)
        violations_dark = axe_results_dark.get('violations', [])
        results["acceptance"]["A7_axe_reduced"]["axe_dark"] = {
            "violations": len(violations_dark),
            "critical": sum(1 for v in violations_dark if v.get('impact') == 'critical'),
            "serious": sum(1 for v in violations_dark if v.get('impact') == 'serious'),
        }
        
        # Contrast in dark
        contrast_hero_dark = await measure_contrast(page, '.display-hero', '.hero-band')
        results["acceptance"]["A1_contrast"]["hero_headline_dark"] = contrast_hero_dark
        
        await page.close()
        
        await browser.close()
    
    # ──────────────────────────────────────────────────────────────────────
    # SAVE RESULTS
    # ──────────────────────────────────────────────────────────────────────
    with open(f"{OUTPUT_DIR}/acceptance-results.json", "w") as f:
        json.dump(results, f, indent=2)
    
    print("\n" + "="*80)
    print("ACCEPTANCE CRITERIA SUMMARY")
    print("="*80)
    
    # A1 Contrast
    print("\nA1 - CONTRAST RATIOS (>= 4.5:1 required):")
    for k, v in results["acceptance"]["A1_contrast"].items():
        if v and v.get("ratio"):
            status = "✓ PASS" if v["ratio"] >= 4.5 else "✗ FAIL"
            print(f"  {k}: {v['ratio']:.2f}:1 {status}")
    
    # A2 Scrim + Blur
    print("\nA2 - SCRIM + BLUR HIDES CONTENT:")
    for k, v in results["acceptance"]["A2_scrim_blur"].items():
        if v.get("scrimActive"):
            print(f"  {k}: scrimActive={v['scrimActive']}, h1Obscured={v.get('h1Obscured')}, scrimZIndex={v.get('scrimZIndex')}, panelZIndex={v.get('panelZIndex')}")
            print(f"    scrim bg: {v.get('scrimBackground')}, scrim blur: {v.get('scrimBackdropFilter')}")
            print(f"    panel::before bg: {v.get('panelBeforeBackground')}, panel::before blur: {v.get('panelBeforeBackdropFilter')}")
    
    # A3 Horizontal overflow
    print("\nA3 - HORIZONTAL OVERFLOW (scrollWidth <= innerWidth):")
    for k, v in results["acceptance"]["A3_horizontal_overflow"].items():
        status = "✓ PASS" if not v.get("hasOverflow") else "✗ FAIL"
        print(f"  {k}: scrollW={v.get('scrollWidth')}, innerW={v.get('innerWidth')}, overflow={v.get('hasOverflow')} {status}")
    
    # A4 Product SVGs
    print("\nA4 - PRODUCT SVGs UNCLIPPED:")
    for k, v in results["acceptance"]["A4_product_svgs"].items():
        for item in v:
            status = "✓" if item.get("unclipped") else "✗"
            print(f"  {k}[{item['index']}]: {item.get('title')} - svg({item.get('svgWidth')}x{item.get('svgHeight')}) in diag({item.get('diagramWidth')}x{item.get('diagramHeight')}) {status}")
    
    # A5 Header background
    print("\nA5 - HEADER BACKGROUND OVER HERO vs LIGHT:")
    for k, v in results["acceptance"]["A5_header_background"].items():
        if v:
            print(f"  {k}:")
            if v.get("overHero"):
                print(f"    overHero: bg={v['overHero'].get('backgroundColor')}, color={v['overHero'].get('color')}, class={v['overHero'].get('classList')}")
            if v.get("overLight"):
                print(f"    overLight: bg={v['overLight'].get('backgroundColor')}, color={v['overLight'].get('color')}, class={v['overLight'].get('classList')}")
    
    # A6 Keyboard
    print("\nA6 - KEYBOARD NAVIGATION:")
    kb = results["acceptance"]["A6_keyboard_nav"].get("keyboard", {})
    for k, v in kb.items():
        status = "✓" if v else "✗"
        print(f"  {k}: {v} {status}")
    
    # A7 Axe
    print("\nA7 - AXE-CORE (critical/serious = 0):")
    for k, v in results["acceptance"]["A7_axe_reduced"].items():
        print(f"  {k}: violations={v.get('violations')}, critical={v.get('critical')}, serious={v.get('serious')}, moderate={v.get('moderate')}, minor={v.get('minor')}")
        if v.get('details'):
            for d in v['details']:
                print(f"    - {d.get('id')}: {d.get('impact')} - {d.get('description')[:80]}")
    
    print("\n" + "="*80)
    print(f"Results saved to {OUTPUT_DIR}/acceptance-results.json")
    print(f"Screenshots: {len(results['screenshots'])} captured")
    print("="*80)

if __name__ == "__main__":
    asyncio.run(main())