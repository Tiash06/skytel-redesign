# Visual Analytics & Scroll Inspector Engine

Browser-based QA for the Skytel site. It attaches to an **already-running Chromium** over CDP (never launches a browser binary) and audits the local Astro preview.

## Usage

```bash
npm run build
npx astro preview --port 4321 &
npm run visual:audit
```

Environment overrides:

- `CDP_URL` — default `http://127.0.0.1:9222`
- `AUDIT_BASE_URL` — default `http://127.0.0.1:4321`

## What runs

1. **Route inventory** — `loadRoutes()` parses `dist/sitemap-index.xml` (and its child sitemap), all `href`s in `src/data/nav.ts`, and the built-in priority list, then writes `scripts/visual-audit/routes.json`.
2. **Incremental full-page scroll test** — priority routes at `1440×900`, scrolling in 75% viewport steps with a 350ms settle, capturing `step-01.png`, `step-02.png`, … and a `full-page.png` into `artifacts/visual-audit/runs/<runId>/screenshots/<route>/`.
3. **AI Transcription scroll inspector** — `/products/ai-transcription/` scrolled downward and upward at `1440×900` and `390×844`. Verifies the waveform SVG is unclipped (`viewBox="0 0 520 150"`), no labels overlap it, stage panels never sit under the sticky header when focused, horizontal overflow is absent, and scroll transitions reach full opacity.
4. **Multi-viewport analytics** — priority routes across `1920×1080`, `1440×900`, `1280×800`, `1024×768`, `768×1024`, `390×844`, `360×800`: horizontal overflow (`scrollWidth <= clientWidth`), SVG `viewBox`/bounding boxes, broken images, `axe-core` `color-contrast` (vendored in `vendor/axe.min.js`), console/page errors.
5. **Interaction checks** — theme toggle, desktop mega-menu dropdown, mobile menu, and accordion/disclosure buttons on `/` and `/products/ai-transcription/`.

## Outputs

- `artifacts/visual-audit/index.html` — report with PASS / FAIL / NEEDS REVIEW badges and chronological filmstrips.
- `artifacts/visual-audit/summary.json` — machine-readable results.
- `artifacts/visual-audit/runs/<runId>/screenshots/…` — chronological captures. Existing `baseline/` folders are never overwritten.

`artifacts/` is gitignored.
