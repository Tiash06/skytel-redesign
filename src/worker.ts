/**
 * SkyTel edge lead handler — serves POST /api/lead and POST /api/quote.
 * Runs as a Cloudflare Worker in front of the static Astro assets (see wrangler.toml).
 * Secrets: TURNSTILE_SECRET_KEY, SLACK_LEADS_WEBHOOK_URL, RESEND_API_KEY (all optional in dev).
 */

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<unknown>;
  all<T = unknown>(): Promise<{ results?: T[] }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

export interface Env {
  DB?: D1Database;
  TURNSTILE_SECRET_KEY?: string;
  SLACK_LEADS_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM?: string;
}

interface LeadInput {
  full_name?: string;
  work_email?: string;
  company?: string;
  phone_whatsapp?: string;
  monthly_volume?: string;
  interest_product?: string;
  target_markets?: string[] | string;
  source_page?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referrer_page?: string;
  details?: string;
  quote_summary?: string;
  turnstile_token?: string;
}

const MAX_BODY_BYTES = 16_384;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Disposable / throwaway domains rejected outright.
const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.com', 'temp-mail.org',
  'throwawaymail.com', 'yopmail.com', 'getnada.com', 'sharklasers.com', 'trashmail.com',
  'dispostable.com', 'maildrop.cc', 'fakeinbox.com', 'mintemail.com', 'spamgourmet.com',
  'emailondeck.com', 'moakt.com', 'tmpmail.org', 'discard.email', 'mailnesia.com',
]);

const PRODUCTS = new Set([
  'Voice API', 'WhatsApp API', 'CC Routes', 'SIP Trunking', 'Cloud PBX', 'DID/TFN',
  'Pricing Quote', 'Other',
]);

const MARKETS = new Set(['India', 'UK', 'Pakistan', 'Philippines', 'South Africa', 'Zimbabwe', 'US']);

const LEAD_COLUMNS: Array<[string, string]> = [
  ['id', 'TEXT'],
  ['created_at', 'TEXT'],
  ['full_name', 'TEXT'],
  ['work_email', 'TEXT'],
  ['company', 'TEXT'],
  ['phone_whatsapp', 'TEXT'],
  ['monthly_volume', 'TEXT'],
  ['interest_product', 'TEXT'],
  ['target_markets', 'TEXT'],
  ['source_page', 'TEXT'],
  ['utm_source', 'TEXT'],
  ['utm_medium', 'TEXT'],
  ['utm_campaign', 'TEXT'],
  ['referrer_page', 'TEXT'],
  ['details', 'TEXT'],
  ['status', "TEXT DEFAULT 'new'"],
];

const CREATE_LEADS_SQL = `CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, ${LEAD_COLUMNS.filter(
  ([name]) => name !== 'id'
)
  .map(([name, def]) => `${name} ${def}`)
  .join(', ')})`;

interface ColumnInfo {
  name: string;
  type?: string;
}

async function ensureLeadsSchema(db: D1Database): Promise<Map<string, string>> {
  await db.prepare(CREATE_LEADS_SQL).run();
  const info = await db.prepare('PRAGMA table_info(leads)').all<ColumnInfo>();
  const existing = new Map(
    (info.results ?? []).map((col) => [col.name, (col.type ?? '').toUpperCase()])
  );
  for (const [name, def] of LEAD_COLUMNS) {
    if (!existing.has(name)) {
      await db.prepare(`ALTER TABLE leads ADD COLUMN ${name} ${def}`).run();
      existing.set(name, def.split(' ')[0].toUpperCase());
    }
  }
  return existing;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

function clean(v: unknown, max = 200): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function validateEmail(email: string): string | null {
  if (!EMAIL_RE.test(email)) return 'Enter a valid work email address.';
  const domain = email.split('@')[1]?.toLowerCase() ?? '';
  if (DISPOSABLE_DOMAINS.has(domain)) return 'Disposable email addresses are not accepted — use your work email.';
  return null;
}

async function verifyTurnstile(token: string, secret: string, ip: string | null): Promise<boolean> {
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  });
  const out = (await res.json()) as { success?: boolean };
  return out.success === true;
}

function buildSlackBlocks(lead: Record<string, string>) {
  const line = (label: string, value: string) =>
    value ? `*${label}:* ${escapeHtml(value)}\n` : '';
  const text =
    line('Contact', `${lead.full_name}${lead.company ? ` (${lead.company})` : ''}`) +
    line('Email', lead.work_email) +
    line('Phone/WhatsApp', lead.phone_whatsapp) +
    line('Monthly volume', lead.monthly_volume) +
    line('Interest', lead.interest_product) +
    line('Markets', lead.target_markets) +
    line('Details', lead.details) +
    line('Source', lead.source_page) +
    line('UTM', [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(' / ')) +
    line('Referrer', lead.referrer_page);

  return {
    text: `New SkyTel lead: ${lead.full_name} <${lead.work_email}>`,
    blocks: [
      { type: 'header', text: { type: 'plain_text', text: 'New SkyTel lead 🎯', emoji: true } },
      { type: 'section', text: { type: 'mrkdwn', text: text.trim() || 'No details' } },
      {
        type: 'context',
        elements: [{ type: 'mrkdwn', text: `Lead ID \`${lead.id}\` · ${lead.created_at}` }],
      },
    ],
  };
}

async function notifySlack(env: Env, lead: Record<string, string>): Promise<void> {
  if (!env.SLACK_LEADS_WEBHOOK_URL) return;
  try {
    await fetch(env.SLACK_LEADS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(buildSlackBlocks(lead)),
    });
  } catch (err) {
    console.error('slack webhook failed', err);
  }
}

async function sendConfirmation(env: Env, lead: Record<string, string>): Promise<void> {
  if (!env.RESEND_API_KEY) return;
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: env.RESEND_FROM || 'SkyTel Services <leads@skytelservices.com>',
        to: [lead.work_email],
        subject: 'We received your question — SkyTel Services',
        text:
          `Hi ${lead.full_name || 'there'},\n\n` +
          `Thanks for reaching out. Our team has your request` +
          `${lead.interest_product ? ` about ${lead.interest_product}` : ''} and will reply shortly.\n\n` +
          `Every new account includes $25 in free credit to test the network: https://skytelservices.com/signup/\n\n` +
          `— SkyTel Services`,
      }),
    });
  } catch (err) {
    console.error('resend email failed', err);
  }
}

async function handleLead(request: Request, env: Env, ctx: ExecutionContext | undefined, kind: 'lead' | 'quote'): Promise<Response> {
  let body: LeadInput;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return json({ ok: false, error: 'Request too large.' }, 413);
    body = JSON.parse(text) as LeadInput;
  } catch {
    return json({ ok: false, error: 'Invalid JSON body.' }, 400);
  }

  const full_name = clean(body.full_name, 120);
  const work_email = clean(body.work_email, 200).toLowerCase();
  const company = clean(body.company, 160);
  const phone_whatsapp = clean(body.phone_whatsapp, 40);
  const monthly_volume = clean(body.monthly_volume, 40);
  const interest_product = kind === 'quote' ? 'Pricing Quote' : clean(body.interest_product, 60);
  const source_page = clean(body.source_page, 300);
  const utm_source = clean(body.utm_source, 120);
  const utm_medium = clean(body.utm_medium, 120);
  const utm_campaign = clean(body.utm_campaign, 160);
  const referrer_page = clean(body.referrer_page, 300);
  const details = clean(body.details ?? body.quote_summary, 2000);

  const rawMarkets = Array.isArray(body.target_markets)
    ? body.target_markets
    : typeof body.target_markets === 'string'
      ? body.target_markets.split(',')
      : [];
  const target_markets = rawMarkets
    .map((m) => clean(m, 40))
    .filter((m) => MARKETS.has(m));

  if (!full_name) return json({ ok: false, error: 'Full name is required.' }, 400);
  const emailError = validateEmail(work_email);
  if (emailError) return json({ ok: false, error: emailError }, 400);
  if (!company) return json({ ok: false, error: 'Company name is required.' }, 400);
  if (kind === 'quote' && !details) return json({ ok: false, error: 'Quote summary is required.' }, 400);
  if (!interest_product) return json({ ok: false, error: 'Select a product or use case.' }, 400);
  if (kind === 'lead' && !PRODUCTS.has(interest_product)) {
    return json({ ok: false, error: 'Unknown interest product.' }, 400);
  }

  // Turnstile: enforced whenever the secret is configured. Unset = local dev only.
  if (env.TURNSTILE_SECRET_KEY) {
    const token = clean(body.turnstile_token, 2048);
    if (!token) return json({ ok: false, error: 'Complete the human verification checkbox.' }, 400);
    const ok = await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get('cf-connecting-ip'));
    if (!ok) return json({ ok: false, error: 'Verification failed. Please try again.' }, 400);
  }

  const id = crypto.randomUUID();
  const created_at = new Date().toISOString();
  const lead: Record<string, string> = {
    id,
    created_at,
    full_name,
    work_email,
    company,
    phone_whatsapp,
    monthly_volume,
    interest_product,
    target_markets: target_markets.join(', '),
    source_page,
    utm_source,
    utm_medium,
    utm_campaign,
    referrer_page,
    details,
    status: 'new',
  };

  if (env.DB) {
    try {
      const columnTypes = await ensureLeadsSchema(env.DB);
      // Live D1 may define id as INTEGER PRIMARY KEY AUTOINCREMENT — omit it so SQLite assigns the rowid.
      const includeId = !(columnTypes.get('id') ?? '').includes('INT');
      const columns = [
        ...(includeId ? ['id'] : []),
        'created_at', 'full_name', 'work_email', 'company', 'phone_whatsapp',
        'monthly_volume', 'interest_product', 'target_markets', 'source_page', 'utm_source',
        'utm_medium', 'utm_campaign', 'referrer_page', 'details', 'status',
      ];
      const values = [
        ...(includeId ? [lead.id] : []),
        lead.created_at, lead.full_name, lead.work_email, lead.company,
        lead.phone_whatsapp, lead.monthly_volume, lead.interest_product, lead.target_markets,
        lead.source_page, lead.utm_source, lead.utm_medium, lead.utm_campaign,
        lead.referrer_page, lead.details, lead.status,
      ];
      await env.DB.prepare(
        `INSERT INTO leads (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`
      )
        .bind(...values)
        .run();
    } catch (err) {
      console.error("LEAD_API_ERROR:", err);
      return json({ ok: false, error: err instanceof Error ? err.message : String(err) }, 500);
    }
  } else {
    console.warn('DB binding missing — lead not persisted');
  }

  const notifications = Promise.all([notifySlack(env, lead), sendConfirmation(env, lead)]);
  if (ctx?.waitUntil) ctx.waitUntil(notifications);
  else await notifications;
  const message =
    kind === 'quote'
      ? 'Quote sent — check your inbox and claim your $25 Free Sandbox Credit.'
      : 'Thanks — our team will reply shortly. Check your inbox for confirmation.';
  return json({ ok: true, id, message });
}

export default {
  async fetch(request: Request, env: Env, ctx?: ExecutionContext): Promise<Response> {
    try {
      const url = new URL(request.url);
      if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
      if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed.' }, 405);
      if (url.pathname === '/api/lead') return await handleLead(request, env, ctx, 'lead');
      if (url.pathname === '/api/quote') return await handleLead(request, env, ctx, 'quote');
      return json({ ok: false, error: 'Not found.' }, 404);
    } catch (err) {
      console.error("LEAD_API_ERROR:", err);
      return json({ ok: false, error: err instanceof Error ? err.message : String(err) }, 500);
    }
  },
};
