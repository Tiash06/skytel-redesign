# SkyTel Services — Design Refactoring Strategy

Source: Claude Design Review via CDP browser on port 9222
Prompt: "Act as Principal SaaS & Telecom Product Designer and CRO Architect"
Review Date: 2026-12-01
Artifacts: STAGING_SNAPSHOT.md, RESEARCH_INSIGHTS.md

## Surface-First: This is a Decide/Learn surface (marketing/landing pages)

### Priority 1 — Visual Compliance Badges (Easiest High-Impact Fix)

**Problem:** Text-only pill indicators (⓿ POPIA, TRAI etc.) — not visual, not recognizable at a glance.

**Fix:** Replace with visual badges using flag icons + badge text.

**Files to modify:**
- `src/pages/index.astro` — Homepage hero badge strip (already partially done, needs visual enhancement)
- `src/pages/pricing/index.astro` — Pricing table compliance badges

**Implementation:**
- Add flag emoji or SVG icon alongside badge text
- Keep existing `Badge variant="outline"` styling
- Pattern: `🇿🇦 POTRAZ (ZW)` or `🇮🇳 TRAI (IN)` format

**Components used:** `Badge` (already in codebase), `Flag` inline emoji

### Priority 2 — SIP/API Code Snippets (Add to Developers Page)

**Problem:** No code examples for SIP trunk config, API endpoints, WebSocket events.

**Fix:** Add CodeBlock components with copy-to-clipboard under Authentication section.

**Files to modify:**
- `src/pages/developers/index.astro` — Add under "Authentication & Security" section

**Implementation:**
- Add 2 CodeBlocks: SIP trunk config example, OAuth 2.0 / OIDC token flow
- Use existing `CodeBlock` component with `showLineNumbers`, `copyToClipboard`
- Languages: `bash` for SIP config, `javascript` for API endpoints

**Components used:** `CodeBlock` (already in codebase, proven in developers page)

### Priority 3 — Interactive Rate Calculator Widget (Pricing Page)

**Problem:** Rate calculator exists only as JSON download link; no inline widget for self-serve cost estimation.

**Fix:** Add simple JavaScript-powered rate calculator inline on pricing page.

**Files to modify:**
- `src/pages/pricing/index.astro` — After the rate table, before CTABar

**Implementation:**
- Add HTML form: input[minutes] + select[destination] → output[USD cost]
- Use published rates from the rate table
- Simple math: rate × minutes
- Add "Calculate" button, show result inline

**Code pattern:**
```html
<form className="rate-calculator">
  <label>
    <span>Minutes:</span>
    <input type="number" min="1" step="1" required />
  </label>
  <label>
    <span>Destination:</span>
    <select>
      <option>United States</option>
      <option>United Kingdom</option>
      <option>India</option>
      <!-- ... -->
    </select>
  </label>
  <button type="submit" className="button primary">Calculate</button>
</form>
<p className="result">Estimated cost: $<span>0</span></p>
<script>
  // Simple rate lookup + calculation
  // ...
</script>

### Priority 4 — Country Landing Pages (Already Partially Done)

**Problem:** Zimbabwe is priority #4 from research but only partial page exists.

**Fix:** Expand Zimbabwe page + add rate table + compliance badges.

**Files:**
- `src/pages/wholesale-voip/zimbabwe/index.astro` — Already created, expand with rates
- Consider: `src/pages/wholesale-voip/india/index.astro`, `src/pages/wholesale-voip/pakistan/index.astro`

### Priority 5 — Hero Visual (Lowest Code Priority)

**Problem:** Hero uses subtle SVG grid pattern; no compelling telecom/connectivity illustration.

**Fix:** Add submarine cable map SVG or connectivity diagram as Hero background.

**Implementation note:** Requires actual illustration asset. Code fix: add decorative `<svg>` pattern or replace grid with simpler visual. Can skip if asset unavailable.

---

## Implementation Order

1. **Visual compliance badges** — Homepage + Pricing (15 min)
2. **SIP/API code snippets** — Developers page (20 min)
3. **Rate calculator widget** — Pricing page (25 min)
4. **Country page expansion** — Zimbabwe + 1 more market (20 min)
5. **Hero visual** — If asset available, otherwise defer

## Verification

- `tsc --noEmit` must pass (already verified ✅)
- `astro build` blocked by Node v18 SIGILL — requires nvm use 22
- Manual: open each page, check badges render, code copies, calculator math is correct

---

## Competitor Benchmark (Telnyx & Low DID)

**Goal:** Measure SEO and design quality against top VoIP/DID/CPaaS competitors.

### Telnyx Pricing Page Structure (Reference)
- Categorized products: AI, Communications, Identity, Network, Edge
- Per-unit pricing ($0.002/min Voice API, $1/mo Numbers, etc.)
- Three plan tiers: Pay-as-you-go $0, Growth $2,000/mo, volume

**Key findings from web_extract:**
- Voice API: **$0.002/min**
- SIP Trunking: **$0.0032/min**
- Numbers: **$1/mo**
- Plan tiers: Free tier, Growth at $2k/mo, Volume at higher rates

### Low DID / telnyx SSL Issues
- `lowdid.com` returned `CRAWL_SSL_ERROR` — inaccessible via direct fetch.
- Workaround: search-based URL discovery or proxy-access via browser CDP on port 9222.
- Status: **Unverified** — need alternate domain or DNS resolution.

### Benchmark Metrics
| Metric | SkyTel (current) | Telnyx | Target |
|--------|-----------------|--------|--------|
| Voice API rate (USD/min) | $0.0015–$0.0030 | $0.0020 | Match or beat |
| SIP trunk cost (USD/min) | $0.0030 | $0.0032 | ≤ Telnyx |
| Rate table UX | Animated SVG + hover transitions | Categorized product cards | Clearer hierarchy |
| Compliance badges | Flag emoji + outline variant | Branded icons | Visible at glance |
| Code examples | SIP config, API call JS | Interactive widgets | Copy-to-clipboard |

### Design Comparison
- **Before:** Text-only pages, zero images, no animation.
- **After:** Decorative inline SVGs (concentric circles, crosshairs, gears), keyframe animations (`fadeUp`, `floatGlow`, `pulseSoft`), staggered grid entrance, animated badges with `.animate-pulse-soft`.
- **Competitive edge:** Real motion, visual identity, interactive calculators, country-specific landing pages mirroring Telnyx's three-tier pricing structure.

