import fs from 'node:fs';
import path from 'node:path';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const badge = (status) => {
  const cls = status === 'PASS' ? 'pass' : status === 'FAIL' ? 'fail' : 'review';
  return `<span class="badge ${cls}">${esc(status)}</span>`;
};

export function generateReport(summary, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'summary.json'), JSON.stringify(summary, null, 2));

  const countCards = `
    <div class="cards">
      <div class="card"><div class="n">${summary.counts.total}</div><div>Checks</div></div>
      <div class="card"><div class="n pass">${summary.counts.pass}</div><div>PASS</div></div>
      <div class="card"><div class="n review">${summary.counts.needsReview}</div><div>NEEDS REVIEW</div></div>
      <div class="card"><div class="n fail">${summary.counts.fail}</div><div>FAIL</div></div>
      <div class="card"><div class="n">${summary.routes.total}</div><div>Routes in inventory</div></div>
    </div>`;

  const issueRows = summary.issues.length
    ? summary.issues.map((i) => `<tr><td>${badge(i.severity)}</td><td><code>${esc(i.route)}</code></td><td>${esc(i.viewport || '—')}</td><td>${esc(i.type)}</td><td>${esc(i.detail)}</td></tr>`).join('')
    : '<tr><td colspan="5">No issues recorded.</td></tr>';

  const analyticsRows = summary.analytics.map((a) => `
    <tr>
      <td><code>${esc(a.path)}</code></td>
      <td>${esc(a.viewport.join('×'))}</td>
      <td>${badge(a.status)}</td>
      <td>${a.overflow.ok ? 'ok' : 'OVERFLOW ' + esc(a.overflow.scrollWidth) + '&gt;' + esc(a.overflow.clientWidth)}</td>
      <td>${a.brokenImages.length}</td>
      <td>${a.contrast.nodes}</td>
      <td>${a.errors.length}</td>
      <td>${a.svgCount}</td>
    </tr>`).join('');

  const scrollSections = summary.scrollTest.routes.map((r) => `
    <section class="block">
      <h3><code>${esc(r.path)}</code> <small>${r.steps} steps · ${r.height}px tall</small></h3>
      <div class="filmstrip">
        ${r.screenshots.map((s) => `<a href="${esc(s)}" target="_blank"><img loading="lazy" src="${esc(s)}" alt="scroll step"></a>`).join('')}
      </div>
      ${r.fullPage ? `<p><a href="${esc(r.fullPage)}" target="_blank">Full-page capture</a></p>` : ''}
    </section>`).join('');

  const ai = summary.aiInspector;
  const aiBlock = ai ? `
    <section class="block">
      <h2>AI Transcription Scroll Inspector</h2>
      <p>Desktop 1440×900 · Mobile 390×844 · downward and upward passes.</p>
      <table>
        <thead><tr><th>Viewport</th><th>Direction</th><th>Status</th><th>Checks</th><th>Failures</th><th>Shots</th></tr></thead>
        <tbody>
          ${ai.passes.map((p) => `<tr><td>${esc(p.viewport.join('×'))}</td><td>${esc(p.direction)}</td><td>${badge(p.status)}</td><td>${p.checks.length}</td><td>${p.failures.map(esc).join('<br>') || '—'}</td><td>${p.screenshots.length}</td></tr>`).join('')}
        </tbody>
      </table>
      <div class="filmstrip">
        ${ai.passes.flatMap((p) => p.screenshots).slice(0, 60).map((s) => `<a href="${esc(s)}" target="_blank"><img loading="lazy" src="${esc(s)}" alt="AI transcription scroll"></a>`).join('')}
      </div>
    </section>` : '';

  const interactions = summary.interactions.length ? `
    <section class="block">
      <h2>Interaction Checks</h2>
      <table>
        <thead><tr><th>Route</th><th>Viewport</th><th>Control</th><th>Result</th><th>Detail</th></tr></thead>
        <tbody>${summary.interactions.map((i) => `<tr><td><code>${esc(i.route)}</code></td><td>${esc(i.viewport)}</td><td>${esc(i.name)}</td><td>${badge(i.ok ? 'PASS' : 'FAIL')}</td><td>${esc(i.detail)}</td></tr>`).join('')}</tbody>
      </table>
    </section>` : '';

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Visual Audit — ${esc(summary.runId)}</title>
<style>
  body { font-family: ui-sans-serif, system-ui, sans-serif; background: #0b1326; color: #e2e8f0; margin: 0; padding: 2rem; }
  h1 { margin: 0 0 .25rem; font-size: 1.6rem; }
  h2 { margin-top: 2rem; font-size: 1.2rem; }
  h3 { font-size: .95rem; margin: 0 0 .5rem; }
  a { color: #7dd3fc; }
  code { background: rgba(148,163,184,.15); padding: .1rem .35rem; border-radius: 4px; font-size: .85em; }
  .meta { color: #94a3b8; font-size: .85rem; margin-bottom: 1.5rem; }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: .75rem; margin-bottom: 1.5rem; }
  .card { background: #111c33; border: 1px solid #1f334f; border-radius: 10px; padding: 1rem; text-align: center; }
  .card .n { font-size: 1.7rem; font-weight: 700; }
  .n.pass { color: #34d399; } .n.review { color: #fbbf24; } .n.fail { color: #f87171; }
  .badge { display: inline-block; padding: .12rem .5rem; border-radius: 999px; font-size: .68rem; font-weight: 700; letter-spacing: .04em; }
  .badge.pass { background: rgba(16,185,129,.2); color: #6ee7b7; border: 1px solid rgba(16,185,129,.4); }
  .badge.review { background: rgba(245,158,11,.18); color: #fcd34d; border: 1px solid rgba(245,158,11,.4); }
  .badge.fail { background: rgba(239,68,68,.2); color: #fca5a5; border: 1px solid rgba(239,68,68,.45); }
  table { width: 100%; border-collapse: collapse; font-size: .8rem; margin-bottom: 1.5rem; }
  th, td { text-align: left; padding: .45rem .55rem; border-bottom: 1px solid #1f334f; vertical-align: top; }
  th { color: #94a3b8; font-weight: 600; }
  .block { margin-bottom: 2rem; }
  .filmstrip { display: flex; gap: .5rem; overflow-x: auto; padding-bottom: .5rem; }
  .filmstrip img { height: 160px; width: auto; border: 1px solid #1f334f; border-radius: 6px; background: #071426; }
  small { color: #94a3b8; font-weight: 400; }
</style>
</head>
<body>
  <h1>Skytel Visual Audit</h1>
  <div class="meta">Run <code>${esc(summary.runId)}</code> · ${esc(summary.generatedAt)} · target <code>${esc(summary.baseUrl)}</code></div>
  ${countCards}
  <h2>Issues</h2>
  <table>
    <thead><tr><th>Status</th><th>Route</th><th>Viewport</th><th>Type</th><th>Detail</th></tr></thead>
    <tbody>${issueRows}</tbody>
  </table>
  ${aiBlock}
  <h2>Multi-Viewport Analytics</h2>
  <table>
    <thead><tr><th>Route</th><th>Viewport</th><th>Status</th><th>Horizontal overflow</th><th>Broken images</th><th>Contrast nodes</th><th>Errors</th><th>SVGs</th></tr></thead>
    <tbody>${analyticsRows}</tbody>
  </table>
  ${interactions}
  <h2>Chronological Scroll Filmstrips (75% viewport steps)</h2>
  ${scrollSections}
</body>
</html>`;

  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  return path.join(outDir, 'index.html');
}
