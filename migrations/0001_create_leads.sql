-- SkyTel lead storage (Cloudflare D1)
-- Apply with: wrangler d1 migrations apply skytel-leads --remote
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  full_name TEXT NOT NULL,
  work_email TEXT NOT NULL,
  company TEXT,
  phone_whatsapp TEXT,
  monthly_volume TEXT,
  interest_product TEXT,
  target_markets TEXT,
  source_page TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  referrer_page TEXT,
  details TEXT,
  status TEXT NOT NULL DEFAULT 'new'
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads (status);
