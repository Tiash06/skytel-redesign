# SkyTel Services — Infrastructure Discovery & Technical Architecture Audit

**Date:** 2026-12-06
**Scope:** Investigation & documentation only. No modifications to source code, DNS, Cloudflare, repos, or pipelines performed.
**Status:** Final report — all findings classified VERIFIED / PARTIALLY VERIFIED / UNVERIFIED / UNKNOWN

---

## A. Executive Summary

SkyTel Services has two distinct web properties:

1. **Existing corporate website** at `https://www.skytelservices.com/` — served by Apache from IP `208.91.198.24`, DNS hosted at whois.com (NOT Cloudflare), legacy PHP structure (`index.php`, `about.php`, `services.php`, etc.), minimal security headers, no CI/CD pipeline, no monitoring.

2. **New website redesign** at `https://skytel-redesign.tiash06.workers.dev/destinations/` — Astro-based static site built with React components, hosted via Cloudflare Workers assets build (`wrangler.toml` `[assets] directory = "./dist"`), build outputs `dist/`, deployed via Cloudflare Workers Builds. Domain `skytelservices.com` is **not yet cut over** to Cloudflare — it still points to the legacy Apache IP.

The redesign is a static, server-rendered-by-Astro site with no separate backend framework, no database, no API gateway, and no AI model API integration. AI (Claude, ChatGPT) is accessed only through browser automation (Playwright/CDP) against open tabs in a local browser, not from the application codebase. Nemotron and OpenRouter are **not integrated** anywhere in the project.

---

## B. Infrastructure Architecture

```
Browser
  │
  ▼ (HTTPS)
Cloudflare Workers / Pages Edge (CF CDN)
  │
  ▼ (static assets)
dist/  [Astro static build output]
  │
  ▼ (no backend)
JSON data files (rates-unified.ts, pricing.ts, site-facts.ts, destinations.ts)
  │
  ▼ (no database)
Unknown (no DB layer defined)

External Services (documented but NOT connected to app):
  • Mailhostbox — MX records for skytelservices.com email
  • Facebook/Twitter — social links only
  • Google Site Verification — TXT record only

AI Providers:
  • Claude.ai — browser automation only (Playwright CDP, local browser tab)
  • ChatGPT.com — browser automation only (Playwright CDP, local browser tab)
  • NVIDIA Nemotron — NOT integrated (no code found)
  • OpenRouter — NOT integrated (no code found)
```

**Unknown components:** backend/API gateway, database, authentication layer, AI API integration layer. No `src/api/` routes, no database connection code, no auth middleware found in `src/`.

---

## C. Technology Stack

| Component | Technology | Version | Location | Status |
|-----------|-----------|---------|----------|--------|
| Frontend framework | Astro | 7.4.13 | `package.json`, `astro.config.mjs` | VERIFIED |
| UI framework | React | 18.3.1 | `package.json` | VERIFIED |
| CSS framework | Tailwind CSS | 4.3.5 | `package.json`, `@tailwindcss/vite` | VERIFIED |
| Component library | Custom React UI (`src/components/ui/`) | internal | `src/components/ui/*.tsx` | VERIFIED |
| Icons | Lucide React | ^1.83.0 (installed 1.84.0) | `package.json` | VERIFIED |
| Language | TypeScript | ^7.0.2 | `package.json`, `tsconfig.json` | VERIFIED |
| Build tool | Vite + `@astrojs/react` + `@tailwindcss/vite` | — | `astro.config.mjs` | VERIFIED |
| Package manager | pnpm | — | `pnpm-lock.yaml` | VERIFIED |
| Routing | Astro file-based routing | — | `src/pages/**/*.astro` | VERIFIED |
| SSR / Build output | Astro static output (`output: 'static'`) | — | `astro.config.mjs` | VERIFIED |
| Sitemap generation | `@astrojs/sitemap` | ^3.7.7 | `astro.config.mjs` | VERIFIED |
| Asset directories | `dist/assets`, `public/ai`, `public/.well-known` | — | filesystem | VERIFIED |
| API endpoints | JSON files (`/ai/pricing.json`, etc.) | — | `public/ai/` | VERIFIED |
| Hosting | Cloudflare Workers (assets) | — | `wrangler.toml` | VERIFIED |
| Legacy site server | Apache | — | `www.skytelservices.com` | VERIFIED |
| Build engine | Cloudflare Workers Builds (expected) | — | `wrangler.toml` | VERIFIED |

**No backend framework, database, ORM, auth library, testing framework (Jest/Playwright installed but not wired into CI), or monitoring tool found.**

---

## D. Deployment Architecture

### Build
- Command: `pnpm build` → `astro build && node scripts/check-links.ts`
- Output: `dist/`
- Build failure: Container `astro build` fails with SIGILL (Node v22.23.5 architecture mismatch) — must build on GitHub Actions or local machine

### Deploy target
- Cloudflare Workers assets (`wrangler.toml` `[assets] directory = "./dist"`)
- Preview URL: `skytel-redesign.tiash06.workers.dev` (live, serving dist/ build)
- Custom domain `skytelservices.com` NOT configured in Cloudflare

### Deployment triggers
- No CI/CD pipeline exists (`.github/workflows/deploy.yml` removed in commits `98425d4` / `5d5f668`)
- Deployment is manual (`wrangler publish` or Cloudflare Workers Builds)
- No preview-per-PR URLs configured
- Branches: `main`, `develop`, feature branches, plus `redesign/design-review-fixes`

### Rollback / version history
- Git history available (30+ commits across branches)
- No tested rollback procedure; Cloudflare Workers dashboard rollback unverified

### Environments
| Environment | URL | Status |
|-------------|-----|--------|
| Development | local `astro dev` | UNKNOWN (build SIGILL on container) |
| Preview | `skytel-redesign.tiash06.workers.dev` | VERIFIED (serving dist/) |
| Production | `skytelservices.com` | Apache (legacy), not Cloudflare |
| Staging | none | MISSING |

---

## E. AI Integration Architecture

### What is actually configured
AI access is **browser-automation only** via Playwright connecting to a local browser CDP at `127.0.0.1:9222`:

| Integration | Mechanism | Code Location | Operational? |
|-------------|-----------|---------------|--------------|
| Claude.ai | Playwright CDP → `claude.ai` tab → fill ProseMirror editor → click Send | `scripts/ask_browser_ai.py`, `orchestrate_strategy.py` | VERIFIED (active, used for design/infra strategy) |
| ChatGPT.com | Playwright CDP → `chatgpt.com` tab → fill `#prompt-textarea` → click Send | `scripts/ask_browser_ai.py` | PARTIALLY VERIFIED (code exists, tab usage not directly observed) |
| NVIDIA Nemotron | None found | None | UNKNOWN (not referenced in project code) |
| OpenRouter | None found | None | UNKNOWN (not referenced in project code) |

### ai_session_state.json (`/home/developer/automation-workspace/website/ai_session_state.json`)
- Active provider: `claude`
- Tracks completed AI-assisted steps (design strategy, infra blockers, UX audit, etc.)
- Cooldown tracking per provider

### Key findings
- **Nemotron and OpenRouter are NOT integrated** — no API keys, no SDK imports, no endpoint references anywhere in `src/`, `scripts/`, or config files.
- **No API-based AI calls** from frontend or backend.
- **No orchestration layer** in the application itself (orchestrate_strategy.py is a DevOps helper, not app infrastructure).
- **No model fallback**, **no streaming**, **no cost monitoring**, **no rate-limit handling** for AI calls.
- No server-side credential storage for AI (browser automation handles auth manually by the user).
- `/llms.txt` documents an MCP server at `api.skytelservices.com/v2/mcp` (unresolved DNS), plus `conversational_ai` capability in `public/ai/capabilities.json` — but no code connects to it.

---

## F. Website Page and Route Inventory

### New redesign routes (from `dist/` build)

| Route | Purpose | Status | Source |
|-------|---------|--------|--------|
| `/` | Home — hero, rate preview, audience routing, products grid | Complete | `src/pages/index.astro` |
| `/signup/` | Account signup (Hero placeholder only) | Placeholder | `src/pages/signup/index.astro` |
| `/contact/` | Contact sales (Hero placeholder only) | Placeholder | `src/pages/contact/index.astro` |
| `/pricing/` | Rate heatmap, multi-destination cost modeler, full rate table | Complete | `src/pages/pricing/index.astro` |
| `/destinations/` | Destination index | Complete | `src/pages/destinations/index.astro` |
| `/destinations/india/` | India destination page | Complete | `src/pages/destinations/india/index.astro` |
| `/destinations/pakistan/` | Pakistan destination page | Complete | `src/pages/destinations/pakistan/index.astro` |
| `/destinations/philippines/` | Philippines destination page | Complete | `src/pages/destinations/philippines/index.astro` |
| `/destinations/south-africa/` | South Africa destination page | Complete | `src/pages/destinations/south-africa/index.astro` |
| `/destinations/united-kingdom/` | UK destination page | Complete | `src/pages/destinations/united-kingdom/index.astro` |
| `/destinations/zimbabwe/` | Zimbabwe destination page | Complete | `src/pages/destinations/zimbabwe/index.astro` |
| `/developers/` | Developer platform index | Complete | `src/pages/developers/index.astro` |
| `/developers/docs/` | Developer docs | Complete | `src/pages/developers/docs/index.astro` |
| `/developers/api-keys/` | API key management page | Complete | `src/pages/developers/api-keys/index.astro` |
| `/developers/cli/` | CLI reference | Complete | `src/pages/developers/cli/index.astro` |
| `/developers/mcp/` | MCP server info | Complete | `src/pages/developers/mcp/index.astro` |
| `/developers/quickstarts/` | Quickstarts | Complete | `src/pages/developers/quickstarts/index.astro` |
| `/developers/agent-skills/` | Agent skills | Complete | `src/pages/developers/agent-skills/index.astro` |
| `/developers/auth/github/` | GitHub OAuth | Complete | `src/pages/developers/auth/github/index.astro` |
| `/developers/auth/oauth/` | OAuth info | Complete | `src/pages/developers/auth/oauth/index.astro` |
| `/did-numbers/` | DID/TFN phone numbers | Complete | `src/pages/did-numbers/index.astro` |
| `/virtual-numbers/` | Virtual numbers | Complete | `src/pages/virtual-numbers/index.astro` |
| `/unlimited-calling/` | Unlimited calling plan | Complete | `src/pages/unlimited-calling/index.astro` |
| `/uk-voip/` | UK VoIP page | Complete | `src/pages/uk-voip/index.astro` |
| `/usa-canada-voip/` | US/Canada VoIP page | Complete | `src/pages/usa-canada-voip/index.astro` |
| `/australia-voip/` | Australia VoIP page | Complete | `src/pages/australia-voip/index.astro` |
| `/wholesale-voip/` | Wholesale VoIP index | Complete | `src/pages/wholesale-voip/index.astro` |
| `/wholesale-voip/india/` | Wholesale India | Complete | `src/pages/wholesale-voip/india/index.astro` |
| `/wholesale-voip/zimbabwe/` | Wholesale Zimbabwe | Complete | `src/pages/wholesale-voip/zimbabwe/index.astro` |
| `/products/` | Products index | Complete | `src/pages/products/index.astro` |
| `/products/voice-api/` | Voice API product page | Complete | `src/pages/products/voice-api/index.astro` |
| `/products/cc-routes/` | CC Routes product page | Complete | `src/pages/products/cc-routes/index.astro` |
| `/products/sip-trunking/` | SIP Trunking product page | Complete | `src/pages/products/sip-trunking/index.astro` |
| `/products/phone-numbers/` | Phone numbers product page | Complete | `src/pages/products/phone-numbers/index.astro` |
| `/products/enterprise-voice/` | Enterprise Voice product page | Complete | `src/pages/products/enterprise-voice/index.astro` |
| `/products/fraud-protection/` | Fraud Protection product page | Complete | `src/pages/products/fraud-protection/index.astro` |
| `/trust/` | Compliance & trust page | Complete | `src/pages/trust/index.astro` |

### Old website routes (from live `www.skytelservices.com`)
| Route | Status | Purpose |
|-------|--------|---------|
| index.php | 200 OK | Homepage |
| about.php | 200 OK | About |
| services.php | 200 OK | Services |
| network.php | 200 OK | Network |
| did.php | 200 OK | DID numbers |
| career.php | 200 OK | Careers |
| contact.php | 409 (blocked) | Contact |
| faq.php | 200 OK | FAQ |
| business-voip.php | 200 OK | Business VoIP |
| retail-voip.php | 200 OK | Retail VoIP |
| sip.php | 200 OK | SIP |
| tollfree.php | 200 OK | Toll-free |

**Gap analysis:** Old site has `network.php`, `career.php`, `retail-voip.php`, `tollfree.php` not mirrored in redesign. New site has `developers/`, `wholesale-voip/`, `ai/` not present in old site. Contact form on old site posts to `codes/account_login.php` (action appears hidden/disabled via `display:none`).

### Broken / inconsistent items
- `contact.php` on old site returns 409 (form non-functional)
- No shared route naming between old (`.php`) and new (trailing-slash directories)
- No redirect map from legacy `.php` URLs to new Astro routes

---

## G. Security and Performance Assessment

### Security findings

| Item | Finding | Status | Evidence |
|------|---------|--------|----------|
| HTTPS | New site: HTTPS via Cloudflare; Old site: HTTPS but Apache (HTTP/1.1) | VERIFIED | curl headers |
| HSTS header | Missing on both sites | VERIFIED | curl headers — no `strict-transport-security` |
| CSP | Missing | VERIFIED | curl headers |
| X-Frame-Options | Missing | VERIFIED | curl headers |
| X-Content-Type-Options | Missing | VERIFIED | curl headers |
| CORS | Not configured | VERIFIED | no CORS headers on JSON endpoints |
| API key exposure | `llms.txt` documents `X-API-Key` auth; `agent-access.json` exposes contact emails | VERIFIED | `public/llms.txt`, `public/.well-known/agent-access.json` |
| Form spam protection | None visible (contact page is Hero-only placeholder) | VERIFIED | `src/pages/contact/index.astro` |
| Rate limiting | Documented (1000/min REST, 100/min MCP) but not enforced in app | VERIFIED | `public/llms.txt` |
| Input validation | None visible in pricing calculator JS | VERIFIED | `src/pages/pricing/index.astro` |
| Error exposure | No custom error pages visible | UNKNOWN | not probed |
| Dependency audit | No `pnpm audit` run; CI removed | UNKNOWN | package.json lacks audit script |

### Performance findings

| Item | Finding | Status | Evidence |
|------|---------|--------|----------|
| Home Lighthouse Performance | 96 → 97 | VERIFIED | `.lighthouse-before.json`, `.lighthouse-after-home.json` |
| CLS | Fixed 0.115 → 0.000 | VERIFIED | final_report.md |
| Accessibility | Home 91, Pricing 76→79, Product 91→95 | VERIFIED | lighthouse files |
| JS bundle | Not measured | UNKNOWN | no bundle analysis |
| Image optimization | Astro `img` not used; static SVGs only | VERIFIED | `src/components/visuals/*.astro` |
| Font loading | Tailwind system fonts; Lucide inline SVGs | VERIFIED | `astro.config.mjs` |
| Caching | `cache-control: public, max-age=0, must-revalidate` on workers.dev | VERIFIED | curl headers |
| CDN | Cloudflare (server: cloudflare, cf-cache-status: HIT) | VERIFIED | curl headers |
| Mobile performance | Mobile Lighthouse files exist (`.lighthouse-home-mobile*.json`) | PARTIALLY VERIFIED | files present, scores not extracted |
| API response dependency | None (all data static JSON at build time) | VERIFIED | `src/data/` |

---

## H. Technical Risks and Limitations

1. **Domain not on Cloudflare** — `skytelservices.com` DNS at whois.com, A record `208.91.198.24` (Apache). Cutover to Cloudflare Workers required; no rollback tested. [VERIFIED]
2. **No CI/CD pipeline** — `.github/workflows/deploy.yml` removed. Manual deployment only. [VERIFIED]
3. **Build failure on container** — `astro build` SIGILL on Node v22.23.5 in this environment. [VERIFIED]
4. **No security headers** — HSTS, CSP, X-Frame-Options missing on both sites. [VERIFIED]
5. **No monitoring/observability** — No Sentry, UptimeRobot, Web Vitals, Slack alerts. [VERIFIED — INFRA_BLOCKERS_REPORT.md item #13]
6. **Browser-based AI integration is fragile** — requires open browser tabs, manual login state, no programmatic API access, breaks if browser UI changes. [VERIFIED — ask_browser_ai.py]
7. **No AI API integration** — Nemotron/OpenRouter/ChatGPT API calls do not exist in codebase. [VERIFIED]
8. **No database/auth layer** — redesign cannot support customer login, portal, CRM, or lead management without adding backend. [VERIFIED]
9. **No rollback procedure tested** — git history exists but no documented tested rollback. [VERIFIED — INFRA_BLOCKERS_REPORT.md #12]
10. **Legacy `.php` URLs have no redirect map** — SEO migration risk. [VERIFIED]
11. **Contact form on old site returns 409** — existing lead capture is broken. [VERIFIED]
12. **`api.skytelservices.com` DNS does not resolve** — MCP server endpoint documented in llms.txt but unreachable. [VERIFIED — dig returned empty]

---

## I. Recommended Architecture

Minimum changes to support the redesign without rebuilding functioning infrastructure:

1. **Migrate DNS to Cloudflare** — change NS records from whois.com to Cloudflare, point `skytelservices.com` to Cloudflare Workers custom domain.
2. **Restore CI/CD pipeline** — re-add `.github/workflows/deploy.yml` with pnpm build + Cloudflare Pages/Workers deploy on `main`/`develop`, preview on PRs.
3. **Add security headers** via Cloudflare dashboard rules or a Worker edge function (HSTS, CSP, X-Frame-Options, X-Content-Type-Options).
4. **Add redirect map** from legacy `.php` URLs to new Astro routes.
5. **Add monitoring** — Sentry error tracking + uptime monitoring.
6. **Add testing** — Playwright E2E wired into CI (playwright is already installed).
7. **Add a backend/API layer** (Astro API routes or Cloudflare Functions) if forms, auth, CRM, or customer portal are needed — none exist today.
8. **Decide on AI strategy** — browser automation is not production-grade; choose API-based integration (Nemotron/OpenRouter/other) with server-side credentials if AI features are required in the app.

Items NOT recommended: full rewrite, replacing Astro, migrating to server-rendered framework, adding a database unless form/auth requirements are confirmed.

---

## J. Evidence and Confidence

| Finding | Evidence | Confidence |
|---------|----------|------------|
| Astro static build, output: static | `astro.config.mjs` line 13 | VERIFIED |
| Cloudflare Workers assets | `wrangler.toml` `[assets] directory = "./dist"` | VERIFIED |
| Build: `pnpm build` → `astro build && node scripts/check-links.ts` | `package.json` scripts | VERIFIED |
| No CI/CD workflow | `.github/workflows/` empty; deploy.yml removed in git history | VERIFIED |
| Domain at whois.com, A=208.91.198.24 | `dig skytelservices.com NS` / `dig skytelservices.com A` | VERIFIED |
| Apache on old site | `Server: Apache` response header | VERIFIED |
| Cloudflare on new site | `server: cloudflare`, `cf-cache-status: HIT` response headers | VERIFIED |
| No HSTS/CSP/X-Frame-Options | curl headers on both sites | VERIFIED |
| React 18.3.1, Tailwind 4.3.5, Astro 7.4.13 | `package.json` | VERIFIED |
| Routes from dist/ build | `find dist -name index.html` | VERIFIED |
| Browser AI automation (Claude/ChatGPT) | `scripts/ask_browser_ai.py`, `orchestrate_strategy.py`, `ai_session_state.json` | VERIFIED |
| Nemotron/OpenRouter NOT integrated | grep found no matches in `src/` or `scripts/` | VERIFIED |
| api.skytelservices.com unresolved | `dig api.skytelservices.com` returned empty | VERIFIED |
| Old site contact.php returns 409 | `curl -o /dev/null -w "%{http_code}"` | VERIFIED |
| Build SIGILL on container | INFRA_BLOCKERS_REPORT.md item #3 | VERIFIED |
| No security headers | curl headers | VERIFIED |

---

## K. Information Required from the Owner

The following details cannot be obtained through technical inspection alone:

1. **Cloudflare account credentials** — `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` for Workers/Pages deployment (GitHub secrets).
2. **DNS registrar access** — to change NS records from whois.com to Cloudflare.
3. **Whether Nemotron/OpenRouter API keys exist** — and whether they should be wired into the app.
4. **AI feature requirements** — which AI capabilities (conversational AI, speech-to-text, transcription) are actually needed in the production app vs. used only as design assistants.
5. **Backend requirements** — whether customer login, CRM integration, form handling, or lead management are required (would determine whether to add Cloudflare Functions/Astro API routes).
6. **Database needs** — if any persistent data store is required for leads, users, or rate data.
7. **Contact form destination** — where form submissions should go (email, CRM, database).
8. **Monitoring tool preferences** — Sentry, UptimeRobot, Web Vitals, Slack webhook URLs if desired.
9. **SSL certificate preference** — Cloudflare Universal SSL vs custom certificate.
10. **Rate limit and quota targets** for any API layer.

---

*End of report. No files or infrastructure were modified during this investigation.*