// Self-check for src/worker.ts — run: node --experimental-strip-types scripts/check-worker.mjs
import assert from 'node:assert/strict';
import worker from '../src/worker.ts';

const calls = { db: [], fetch: [] };
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  calls.fetch.push({ url: String(url), body: init?.body });
  if (String(url).includes('siteverify')) {
    const token = init.body instanceof FormData ? init.body.get('response') : String(init.body);
    const ok = token === 'good-token';
    return new Response(JSON.stringify({ success: ok }), { status: 200 });
  }
  return new Response('{}', { status: 200 });
};

const existingColumns = new Set([
  'id', 'created_at', 'full_name', 'work_email', 'company', 'phone_whatsapp',
  'monthly_volume', 'interest_product', 'target_markets', 'source_page', 'utm_source', 'status',
]);

const fakeDB = {
  prepare(sql) {
    return {
      bind(...args) { this.args = args; return this; },
      async run() {
        calls.db.push({ sql, args: this.args });
        const added = sql.match(/^ALTER TABLE leads ADD COLUMN (\w+)/i);
        if (added) existingColumns.add(added[1]);
        return { success: true };
      },
      async all() {
        if (/PRAGMA table_info\(leads\)/i.test(sql)) {
          return { results: [...existingColumns].map((name) => ({ name })) };
        }
        return { results: [] };
      },
    };
  },
};

const env = {
  DB: fakeDB,
  SLACK_LEADS_WEBHOOK_URL: 'https://hooks.slack.test/abc',
  RESEND_API_KEY: 're_test',
};

const post = (path, body) =>
  worker.fetch(
    new Request('https://skytelservices.com' + path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
    env
  );

const validLead = {
  full_name: 'Jane Smith',
  work_email: 'jane@acme-telecom.com',
  company: 'Acme Telecom',
  phone_whatsapp: '+15550100000',
  monthly_volume: '100,000 – 500,000 min/mo',
  interest_product: 'Voice API',
  target_markets: ['India', 'UK'],
  source_page: '/products/voice-api/',
  utm_source: 'chatgpt.com',
};

// 1. valid lead
let res = await post('/api/lead', validLead);
let json = await res.json();
assert.equal(res.status, 200);
assert.equal(json.ok, true);
const firstInserts = calls.db.filter((c) => c.sql.includes('INSERT INTO leads'));
assert.equal(firstInserts.length, 1);
assert.equal(firstInserts[0].args[2], 'Jane Smith');
assert.equal(firstInserts[0].args[8], 'India, UK');
for (const col of ['utm_medium', 'utm_campaign', 'referrer_page', 'details']) {
  assert.ok(calls.db.some((c) => c.sql === `ALTER TABLE leads ADD COLUMN ${col} TEXT`), `added missing column ${col}`);
}
const slack = calls.fetch.find((c) => c.url.includes('hooks.slack.test'));
assert.ok(slack, 'slack webhook called');
assert.ok(String(slack.body).includes('Jane Smith'));
assert.ok(calls.fetch.some((c) => c.url.includes('api.resend.com')), 'resend called');

// 2. disposable email rejected
res = await post('/api/lead', { ...validLead, work_email: 'x@mailinator.com' });
assert.equal(res.status, 400);
// 3. malformed email rejected
res = await post('/api/lead', { ...validLead, work_email: 'not-an-email' });
assert.equal(res.status, 400);
// 4. unknown interest rejected
res = await post('/api/lead', { ...validLead, interest_product: '<script>' });
assert.equal(res.status, 400);
// 5. quote requires summary
res = await post('/api/quote', { ...validLead, quote_summary: '' });
assert.equal(res.status, 400);
res = await post('/api/quote', { ...validLead, quote_summary: 'United States: $12.00/mo' });
json = await res.json();
assert.equal(res.status, 200);
assert.equal(calls.db.filter((c) => c.sql.includes('INSERT INTO leads')).at(-1).args[7], 'Pricing Quote');

// 6. turnstile enforced when secret set
const secureEnv = { ...env, TURNSTILE_SECRET_KEY: 'secret' };
res = await worker.fetch(
  new Request('https://skytelservices.com/api/lead', { method: 'POST', body: JSON.stringify(validLead) }),
  secureEnv
);
assert.equal(res.status, 400); // missing token
res = await worker.fetch(
  new Request('https://skytelservices.com/api/lead', {
    method: 'POST',
    body: JSON.stringify({ ...validLead, turnstile_token: 'bad-token' }),
  }),
  secureEnv
);
assert.equal(res.status, 400); // invalid token
res = await worker.fetch(
  new Request('https://skytelservices.com/api/lead', {
    method: 'POST',
    body: JSON.stringify({ ...validLead, turnstile_token: 'good-token' }),
  }),
  secureEnv
);
assert.equal(res.status, 200);

// 7. method + route guards
res = await worker.fetch(new Request('https://skytelservices.com/api/lead'), env);
assert.equal(res.status, 405);
res = await worker.fetch(
  new Request('https://skytelservices.com/api/nope', { method: 'POST', body: '{}' }),
  env
);
assert.equal(res.status, 404);

globalThis.fetch = realFetch;
console.log('worker checks passed');
