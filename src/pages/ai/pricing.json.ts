import type { APIRoute } from "astro";
import { rates, needsHumanInput } from "../../data/rates-unified";

// Single source of truth: destination rates come from src/data/rates-unified.ts.
// Markets flagged NEEDS_HUMAN_INPUT carry duplicated rates (see final report).
export const GET: APIRoute = () => {
  const destinations = Object.fromEntries(
    Object.entries(rates).map(([code, r]) => [
      code.toUpperCase(),
      {
        name: r.name,
        landline: r.landline,
        mobile: r.mobile,
        sms: r.sms,
        ...(needsHumanInput(code) ? { needs_human_input: true } : {}),
      },
    ]),
  );

  const body = {
    schema_version: "1.0.0",
    updated: "2026-11-28T00:00:00Z",
    currency: "USD",
    billing_increment_seconds: 1,
    minimum_call_duration_seconds: 1,
    volume_tiers: [
      { threshold_minutes: 0, discount_pct: 0, name: "Standard" },
      { threshold_minutes: 100000, discount_pct: 5, name: "Growth" },
      { threshold_minutes: 500000, discount_pct: 10, name: "Scale" },
      { threshold_minutes: 1000000, discount_pct: null, name: "Enterprise", custom: true },
    ],
    products: {
      voice_api: {
        name: "Retail VoIP Routes",
        description: "International termination with CLI, NCLI, CC routes",
        unit: "minute",
        destinations,
      },
      sip_trunking: {
        name: "SIP Trunking",
        description: "Elastic SIP trunks, Teams Direct Routing, geo-redundant failover",
        plans: [
          { name: "Concurrent Channel", type: "channel", price_monthly: 12.0, includes: ["Unlimited inbound", "Failover trunk", "TLS/SRTP"] },
          { name: "Metered", type: "minute", price_per_minute: 0.0032, includes: ["Per-minute billing", "No channel minimum", "Failover trunk"] },
          { name: "Teams Direct Routing", type: "channel", price_monthly: 15.0, includes: ["Certified SBC", "TLS/SRTP", "Number porting"] },
        ],
      },
      phone_numbers: {
        name: "Global DID & Toll-Free Numbers",
        description: "Local, national, mobile, toll-free",
        did_monthly: {
          US: { local: 1.0, toll_free: 2.0, setup: 0 },
          GB: { local: 1.5, toll_free: 3.0, setup: 5.0 },
          IN: { local: 2.5, toll_free: 5.0, setup: 10.0 },
          PK: { local: 3.0, toll_free: 6.0, setup: 10.0 },
          PH: { local: 4.0, toll_free: 8.0, setup: 15.0 },
          ZA: { local: 2.0, toll_free: 4.0, setup: 5.0 },
          ZW: { local: 5.0, toll_free: 10.0, setup: 20.0 },
        },
        tfn_inbound_per_minute: { US: 0.005, GB: 0.015, IN: 0.025, PK: 0.035, PH: 0.045, ZA: 0.02, ZW: 0.05 },
        porting: { timeline_days: "7-21", zimbabwe_days: "14-30", fee_usd: 10 },
      },
      enterprise_voice: {
        name: "Enterprise VoIP",
        description: "Cloud PBX, CRM integration, white-label",
        extension_monthly: 8.0,
        features: ["Auto-attendant", "Call queues", "Voicemail-to-email", "Call recording", "CRM integration", "Mobile app", "Desktop app", "Analytics dashboard"],
      },
    },
    payment_terms: {
      prepaid: { description: "Top-up before use", minimum_usd: 25 },
      postpaid: { description: "Monthly invoice, net 30", credit_check: true },
      commit: { description: "Custom rate deck >$5,000/mo", minimum_revenue_usd: 5000 },
    },
    sla: {
      standard: { uptime_pct: 99.9, credit_per_0_1_pct: 5, response_critical_min: 30 },
      premium: { uptime_pct: 99.95, credit_per_0_1_pct: 10, response_critical_min: 15 },
    },
  };

  return new Response(JSON.stringify(body, null, 2), {
    headers: { "content-type": "application/json" },
  });
};
