/**
 * Grounded Direct-Answer copy + FAQ data for AEO/GEO blocks and JSON-LD.
 * All numbers come from src/data/site-facts.ts and src/data/rates-unified.ts:
 * 6 core markets / 15 countries / 9 published rate cards / 1s/1s billing / $0.0015 lowest rate / $25 credit.
 */
import { siteFacts } from './site-facts';
import { rates } from './rates-unified';

export const COVERAGE_LINE = `${siteFacts.marketCount} core markets / ${siteFacts.countryCount} countries`;
export const RATE_CARD_COUNT = Object.keys(rates).length;
export const LOWEST_RATE = '$0.0015/min (United States landline and mobile)';

export interface FaqItem {
  q: string;
  a: string;
}

export interface AeoEntry {
  name: string;
  answer: string;
  points: string[];
  faq: FaqItem[];
}

const BILLING_VOICE = `Voice usage is billed per second (1s/1s) in 1-second increments at published per-minute rates, with no minimum commitment and no contract.`;
const PUBLISHED = `SkyTel publishes list rates for ${RATE_CARD_COUNT} destinations, starting at ${LOWEST_RATE}.`;

export const DEFAULT_FAQ: FaqItem[] = [
  { q: 'How is SkyTel billed?', a: 'Voice calls are billed per second (1s/1s) in 1-second increments at published per-minute rates with no minimum commitment and no contract.' },
  { q: 'Which countries does SkyTel cover?', a: 'SkyTel covers 6 core markets / 15 countries with published rate cards for 9 destinations, starting at $0.0015/min (United States).' },
  { q: 'Is there a minimum commitment?', a: 'No. Pay-as-you-go has a $0 minimum, no contract and no monthly spend requirement. Optional volume tiers are available at 100,000+ and 500,000+ min/mo.' },
  { q: 'What is the lowest published rate?', a: 'Voice rates start at $0.0015/min for United States landline and mobile, billed per second (1s/1s). Published rates cover 9 destinations.' },
  { q: 'How do I start?', a: 'Sign up to get $25 in free credit. Published rates and API keys are available immediately.' },
];

const defaultFaq = (name: string, answer: string): FaqItem[] => [
  { q: `What is ${name}?`, a: answer },
  {
    q: `How is ${name} billed?`,
    a: 'Voice calls are billed per second (1s/1s) in 1-second increments at the published per-minute rate. There is no minimum commitment, no contract and no minimum monthly spend. Optional volume tiers (5% off at 100,000+ min/mo, 10% off at 500,000+ min/mo) discount the same list rates; pay-as-you-go stays at $0 minimum.',
  },
  {
    q: `Which countries does SkyTel cover?`,
    a: `SkyTel covers ${COVERAGE_LINE}. Published rate cards are available for ${RATE_CARD_COUNT} destinations: United States, United Kingdom, India, Pakistan, Germany, Brazil, Philippines, South Africa and Zimbabwe.`,
  },
  {
    q: `Is there a minimum commitment?`,
    a: 'No. Pay-as-you-go has a $0 minimum, no contract and no monthly spend requirement. Volume commit tiers are optional.',
  },
  {
    q: `How do I start?`,
    a: 'Create an account at /signup/ to receive $25 in free credit. API keys, the sandbox and published rates are available immediately.',
  },
];

const productCopy: Record<string, { name: string; answer: string; points: string[] }> = {
  'voice-api': {
    name: 'Voice API',
    answer:
      'SkyTel Voice API is a programmable voice platform for call control, real-time media, SIP integration and webhooks, billed per second (1s/1s) with no minimum commitment.',
    points: [
      'REST endpoints /v1/calls and /v1/messages/whatsapp with API-key, OAuth 2.0 or mTLS authentication',
      'Webhooks for call lifecycle, recordings and transcripts; SDKs for Node.js, Python and Go',
      'Shares one account, webhooks and call-control logic with WhatsApp API and the MCP server',
    ],
  },
  'whatsapp-api': {
    name: 'WhatsApp API',
    answer:
      'SkyTel WhatsApp API is an official WhatsApp Business API for template messaging, webhooks and voice-enabled flows on the same account as Voice API. Messaging is billed per 24-hour conversation session (first 1,000 user-initiated service sessions per month free); WhatsApp voice calls are billed per second (1s/1s).',
    points: [
      'Messaging: per 24-hour session — service $0.005, marketing $0.015, utility $0.010, authentication $0.012 (USD)',
      'WhatsApp voice calls: $0.008/min, per-second (1s/1s) billing, same account as Voice API',
      'No monthly platform fee; $25 free credit on signup; no minimum commitment',
    ],
  },
  'cc-routes': {
    name: 'CC Routes',
    answer:
      'SkyTel CC Routes provide high-CPS voice termination for predictive, progressive and preview dialers, billed per second (1s/1s) with no minimum commitment.',
    points: [
      'Designed for contact-center dialers with premium CLI and real-time routing control',
      'Per-second billing with no minimum commitment',
      'Published termination rates starting at $0.0015/min',
    ],
  },
  'sip-trunking': {
    name: 'SIP Trunking',
    answer:
      'SkyTel SIP Trunking provides elastic SIP channels with Microsoft Teams Direct Routing and Operator Connect support, billed per second (1s/1s) with no minimum commitment.',
    points: [
      'Elastic channel capacity with IP whitelisting and Digest authentication',
      'Microsoft Teams Direct Routing and Operator Connect',
      'Local DID origination across 6 core markets / 15 countries',
    ],
  },
  'phone-numbers': {
    name: 'Phone Numbers',
    answer:
      'SkyTel Phone Numbers provides local, national, mobile and toll-free DIDs across 6 core markets / 15 countries with provisioning, porting and KYC handled.',
    points: [
      'DID and toll-free numbers across 6 core markets / 15 countries',
      'Automated provisioning, number porting API and regulatory/KYC support',
      'Numbers work across Voice API, SIP Trunking, WhatsApp API and Cloud PBX',
    ],
  },
  'enterprise-voice': {
    name: 'Enterprise Voice / Cloud PBX',
    answer:
      'SkyTel Enterprise Voice is a hosted Cloud PBX with IVR, call queues, recording, voicemail, conferencing, analytics and CRM integrations, with no hardware and no minimum commitment.',
    points: [
      'Auto-attendant / multi-level IVR, skills-based queues, find-me/follow-me and voicemail-to-email',
      'Call recording (on-demand or always-on), conferencing up to 50 participants and CDR analytics',
      'CRM integrations (Salesforce, HubSpot, Pipedrive) and number porting from legacy providers',
      'Priced on the same pay-as-you-go terms: no contract, no minimum commit, $25 free credit',
    ],
  },
  'cloud-pbx': {
    name: 'Cloud PBX',
    answer:
      'SkyTel Cloud PBX is a hosted business phone system with IVR, call queues, extensions, recording, voicemail and analytics — zero hardware and no minimum commitment.',
    points: ['Hosted PBX with extensions, ring groups and call queues', 'IVR, call recording, voicemail and analytics', 'CRM integrations and number porting from legacy PBX'],
  },
  'ai-transcription': {
    name: 'AI Call Transcription',
    answer:
      'SkyTel AI Call Transcription provides real-time speech-to-text, speaker diarization, call summaries and sentiment analysis synced to CRM platforms.',
    points: [
      'Real-time transcription, speaker diarization and automated call summaries',
      'CRM sync for Salesforce, HubSpot, Pipedrive and Zoho',
      'Available through the same Voice API account; voice usage billed per second (1s/1s)',
    ],
  },
  'ai-calling-workflows': {
    name: 'AI Calling Workflows',
    answer:
      'SkyTel AI Calling Workflows combine programmable Voice API calls, real-time transcription and webhooks into automated inbound and outbound voice flows.',
    points: ['Build voice agents with REST call control and webhooks', 'MCP server and agent skills for AI orchestration', 'Per-second (1s/1s) billing with no minimum commit'],
  },
  'toll-free-numbers': {
    name: 'Toll-Free Numbers',
    answer:
      'SkyTel Toll-Free Numbers provide inbound toll-free DIDs with IVR and routing, provisioned across SkyTel service coverage with published per-second rates.',
    points: ['Toll-free DIDs with IVR and routing', 'Provisioning, porting and KYC support', 'Works with Voice API and Cloud PBX'],
  },
  'number-portability': {
    name: 'Number Portability',
    answer:
      'SkyTel Number Portability moves existing local and toll-free numbers from legacy providers using a porting API and dedicated porting support.',
    points: ['Porting API for local and toll-free numbers', 'Regulatory documentation handled by SkyTel', 'Typical porting window 7–21 days on Cloud PBX'],
  },
  'number-management': {
    name: 'Number Management',
    answer:
      'SkyTel Number Management lets you search, provision, configure and release DIDs and toll-free numbers across one account.',
    points: ['Self-serve provisioning and number configuration', 'Works across Voice API, SIP Trunking and Cloud PBX', 'Coverage: 6 core markets / 15 countries'],
  },
  'number-provisioning': {
    name: 'Number Provisioning',
    answer:
      'SkyTel Number Provisioning provides instant DID and toll-free number activation through the dashboard or REST API.',
    points: ['Instant provisioning via dashboard or API', 'KYC and regulatory documents handled by SkyTel', 'Available across 6 core markets / 15 countries'],
  },
  'call-forwarding': {
    name: 'Call Forwarding',
    answer:
      'SkyTel Call Forwarding forwards inbound calls to any PSTN, SIP or WhatsApp endpoint, billed per second (1s/1s) with no minimum commitment.',
    points: ['Forward to landline, mobile, SIP URI or WhatsApp', 'Configure via API or dashboard', '1s/1s billing, no minimum commit'],
  },
  'call-transfer': {
    name: 'Call Transfer',
    answer:
      'SkyTel Call Transfer lets an active call be handed to another agent, department or endpoint using the Voice API or Cloud PBX.',
    points: ['Blind and attended transfer via API', 'Works with Cloud PBX queues and IVR', '1s/1s billing, no minimum commitment'],
  },
  'call-waiting': {
    name: 'Call Waiting',
    answer:
      'SkyTel Call Waiting keeps inbound callers queued and announces a second call to the agent while the active call continues.',
    points: ['Queue announcements and call placement', 'Part of Cloud PBX / Enterprise Voice', 'Uses the same published per-second rates'],
  },
  voicemail: {
    name: 'Voicemail',
    answer:
      'SkyTel Voicemail captures missed calls with voicemail-to-email delivery and optional transcription as part of Enterprise Voice.',
    points: ['Voicemail-to-email with automatic transcription', 'Per-extension greeting management', 'Included in hosted Cloud PBX'],
  },
  'call-analytics': {
    name: 'Call Analytics',
    answer:
      'SkyTel Call Analytics provides real-time dashboards, CDR exports and custom reporting for every call placed or received on the platform.',
    points: ['Real-time dashboards and CDR exports', 'Filter by destination, route, cost and outcome', 'Webhook event stream for external BI'],
  },
  'multi-user-calling': {
    name: 'Multi-User Calling',
    answer:
      'SkyTel Multi-User Calling provides extensions, role-based access and device assignments for teams on a single Cloud PBX account.',
    points: ['Extensions, departments and role-based access', 'Device assignment for desk phones and softphones', 'No per-seat contract; no minimum commitment'],
  },
  'voice-origination': {
    name: 'Voice Origination',
    answer:
      'SkyTel Voice Origination delivers inbound calls from 6 core markets / 15 countries with published termination rates and 1s/1s billing.',
    points: ['Inbound origination with local DID presence', 'SIP or API delivery to your infrastructure', 'Published rates, no minimum commit'],
  },
  'voice-termination': {
    name: 'Voice Termination',
    answer:
      'SkyTel Voice Termination routes outbound calls worldwide at published per-minute rates starting at $0.0015/min, billed per second (1s/1s).',
    points: ['Published list rates for 9 destinations', 'Per-second (1s/1s) billing, no minimum commitment', 'Retail VoIP, CC and wholesale routes'],
  },
  'global-voice-routing': {
    name: 'Global Voice Routing',
    answer:
      'SkyTel Global Voice Routing delivers least-cost and quality-based routing across carrier interconnects with real-time route control via API.',
    points: ['Least-cost and quality routing across carriers', 'Real-time route and CLI control via API', 'Per-second billing with published rates'],
  },
  'wholesale-voice': {
    name: 'Wholesale Voice',
    answer:
      'SkyTel Wholesale Voice provides carrier-grade termination to carriers, resellers and call centres at published rates with 1s/1s billing and no minimum commitment.',
    points: ['High-volume voice termination for carriers and resellers', 'Published rates, per-second (1s/1s) billing', 'No minimum commitment'],
  },
  'wholesale-voip': {
    name: 'Wholesale & Enterprise VoIP',
    answer:
      'SkyTel Wholesale & Enterprise VoIP provides carrier-grade voice termination and SIP trunks for businesses, carriers and call centers with published rates, 1s/1s billing and no minimum commitment.',
    points: ['Global SIP trunks and CC routes', 'Published rates from $0.0015/min', 'No minimum commitment, 6 core markets / 15 countries'],
  },
  'fraud-protection': {
    name: 'Fraud Protection',
    answer:
      'SkyTel Fraud Protection monitors calls for SIM-swap, VoIP and geo-velocity abuse with real-time blocking and rate limits.',
    points: ['Real-time call and registration anomaly detection', 'Configurable rate limits and destination blocks', 'Included on Voice API and SIP Trunking accounts'],
  },
  'automated-call-management': {
    name: 'Automated Call Management',
    answer:
      'SkyTel Automated Call Management runs scheduled outbound call campaigns with retry logic, DTMF capture and webhook reporting.',
    points: ['Campaign scheduling, retries and DTMF capture', 'Webhook reporting per call outcome', '1s/1s billing, no minimum commit'],
  },
  'class-5-calling': {
    name: 'Class 5 Calling',
    answer:
      'SkyTel Class 5 Calling provides enterprise voice and hosted Cloud PBX calling over SkyTel\u2019s global carrier network at published per-second rates, with IVR, queues, recording, voicemail and CRM integrations.',
    points: [
      'Cloud PBX feature set: auto-attendant/IVR, call queues, recording, voicemail-to-email, find-me/follow-me, conferencing, call analytics',
      'Works with local DIDs and toll-free numbers across 6 core markets / 15 countries',
      'Billed per second (1s/1s) at published rates with no minimum commitment',
    ],
  },
};

const solutionCopy: Record<string, { name: string; answer: string; points: string[] }> = {
  'ai-dialer': {
    name: 'AI Dialer Solution',
    answer:
      'SkyTel AI Dialer combines high-CPS CC Routes with programmable Voice API controls for predictive, progressive and preview dialing, billed per second (1s/1s) with no minimum commitment.',
    points: ['High-CPS termination for predictive dialers', 'Real-time routing control and CLI via API', 'Published rates from $0.0015/min, no minimum commit'],
  },
  'business-voip': {
    name: 'Business VoIP Solution',
    answer:
      'SkyTel Business VoIP delivers hosted Cloud PBX calling with IVR, queues, recording, voicemail and CRM integrations at published per-second rates with no minimum commitment.',
    points: ['Hosted Cloud PBX with 50+ calling features', 'Local DIDs and toll-free numbers across 6 core markets / 15 countries', 'No contract, no minimum commitment, $25 free credit'],
  },
  'contact-centers': {
    name: 'Contact Center Solution',
    answer:
      'SkyTel Contact Center solutions pair CC Routes high-CPS termination with Voice API, WhatsApp API and Cloud PBX queueing on one account, with 1s/1s billing and no minimum commitment.',
    points: ['Predictive/progressive dialing at high CPS', 'Voice, WhatsApp and SMS on one account and webhook stream', 'Per-second billing at published rates'],
  },
  'enterprise-voice': {
    name: 'Enterprise Voice Solution',
    answer:
      'SkyTel Enterprise Voice unifies Cloud PBX, SIP trunking, local DIDs and programmable APIs for enterprise calling with no minimum commitment.',
    points: ['Cloud PBX, SIP trunks (Teams Direct Routing/Operator Connect) and DIDs', 'Number porting from legacy providers', 'Published rates, 1s/1s billing, no contract'],
  },
  'telecom-operators': {
    name: 'Telecom Operators Solution',
    answer:
      'SkyTel Telecom Operators solution supplies wholesale voice termination, global SIP interconnect and DID origination at published rates with 1s/1s billing and no minimum commitment.',
    points: ['Wholesale termination and carrier interconnect', 'DID origination and number porting', 'Published rates, per-second billing, volume tiers optional'],
  },
};

function normalize(pathname: string): string {
  const p = pathname.split('?')[0].split('#')[0];
  return p.endsWith('/') ? p : `${p}/`;
}

function humanize(slug: string): string {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/** Returns grounded AEO copy for product/solution/destination/category routes. */
export function getAeoFor(pathname: string): AeoEntry | null {
  const path = normalize(pathname);
  const segs = path.split('/').filter(Boolean);
  if (segs.length === 0) return null;
  const [section, slug] = segs;

  if (section === 'products' && slug && productCopy[slug]) {
    const c = productCopy[slug];
    return { ...c, faq: defaultFaq(c.name, c.answer) };
  }
  if (section === 'solutions' && slug && solutionCopy[slug]) {
    const c = solutionCopy[slug];
    return { ...c, faq: defaultFaq(c.name, c.answer) };
  }
  if (section === 'destinations' && slug) {
    const rate = rates[slug === 'united-kingdom' ? 'gb' : slug.slice(0, 2)];
    const name = rate?.name ?? humanize(slug);
    const answer = `SkyTel provides retail VoIP, SIP trunking and local DID numbers in ${name}, with published per-second (1s/1s) rates starting at ${LOWEST_RATE} and no minimum commitment.`;
    const points = [
      `Published ${name} landline/mobile rates from rates-unified source data`,
      'Local DID provisioning, porting and KYC handled by SkyTel',
      '1s/1s billing, no minimum commit, $25 free credit',
    ];
    return { name: `${name} VoIP`, answer, points, faq: defaultFaq(`${name} VoIP`, answer) };
  }
  if (section === 'industries' && slug) {
    const name = humanize(slug);
    const answer = `SkyTel supports ${name} teams with programmable voice, WhatsApp messaging, local DIDs and Cloud PBX on one account, priced per second (1s/1s) at published rates with no minimum commitment.`;
    return { name: `${name} Solution`, answer, points: ['Published rates for 9 destinations', '6 core markets / 15 countries', 'No minimum commitment, $25 free credit'], faq: defaultFaq(`${name} communications`, answer) };
  }
  if (section === 'use-cases' && slug) {
    const name = humanize(slug);
    const answer = `SkyTel ${name} is an implementation playbook built on SkyTel Voice API, WhatsApp API, SIP trunking and phone numbers, billed per second (1s/1s) at published rates with no minimum commitment.`;
    return { name, answer, points: ['Built on one SkyTel account and API', 'Published rates from $0.0015/min', 'No minimum commitment, $25 free credit'], faq: defaultFaq(name, answer) };
  }
  if (segs.length === 1 && ['products', 'solutions', 'industries', 'use-cases', 'destinations', 'pricing'].includes(section)) {
    const roots: Record<string, { name: string; answer: string; points: string[] }> = {
      products: { name: 'SkyTel Products', answer: 'SkyTel offers Voice API, WhatsApp API, CC Routes, SIP Trunking, Phone Numbers, Enterprise Voice / Cloud PBX, AI Transcription and more on one account, with published rates for 9 destinations, 1s/1s voice billing and no minimum commitment.', points: ['27 products on one account and API', 'Published rates for 9 destinations', '1s/1s billing, no minimum commitment, $25 free credit'] },
      solutions: { name: 'SkyTel Solutions', answer: 'SkyTel packages voice, WhatsApp, SIP and number products into five solutions — AI Dialer, Business VoIP, Contact Centers, Enterprise Voice and Telecom Operators — all on one account with published rates, 1s/1s voice billing and no minimum commitment.', points: ['Five solutions, one account', 'Published rates for 9 destinations', 'No minimum commitment, $25 free credit'] },
      industries: { name: 'SkyTel Industries', answer: 'SkyTel provides voice, WhatsApp messaging, local DIDs and Cloud PBX for BPO/contact centers, e-commerce, fintech, healthcare, hospitality and logistics teams, billed per second (1s/1s) at published rates with no minimum commitment.', points: ['Workflows tailored to six verticals', '6 core markets / 15 countries', 'No minimum commitment, $25 free credit'] },
      'use-cases': { name: 'SkyTel Use Cases', answer: 'SkyTel implementation playbooks cover AI voice and WhatsApp agents, outbound contact centers, number masking, omnichannel verification and enterprise SIP migration, built on one account with published per-second rates.', points: ['Five end-to-end implementation playbooks', 'Built on Voice API, WhatsApp API, SIP and numbers', 'Published rates, 1s/1s billing, no minimum commitment'] },
      destinations: { name: 'SkyTel Destinations', answer: 'SkyTel serves 6 core markets across 15 countries, with published rate cards for 9 destinations: United States, United Kingdom, India, Pakistan, Germany, Brazil, Philippines, South Africa and Zimbabwe.', points: ['Published rate cards for 9 destinations', '6 core markets / 15 countries', '1s/1s billing, no minimum commitment'] },
      pricing: { name: 'SkyTel Pricing', answer: 'SkyTel publishes list rates for 9 destinations starting at $0.0015/min (United States landline and mobile), billed per second (1s/1s) with no minimum commitment, no contract and a $25 signup credit.', points: ['Per-second (1s/1s) voice billing', '9 published destination rate cards', 'No minimum commitment; optional volume tiers'] },
    };
    const r = roots[section];
    return { name: r.name, answer: r.answer, points: r.points, faq: DEFAULT_FAQ };
  }
  return null;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

const destinationRateRows = () =>
  Object.values(rates).map((r) => [r.name, `$${r.landline.toFixed(4)}`, `$${r.mobile.toFixed(4)}`, `$${r.sms.toFixed(4)}`]);

/** Grounded comparison table for every internal page, keyed by route. */
export function getComparisonFor(pathname: string): ComparisonTable {
  const path = normalize(pathname);
  const [section, slug] = path.split('/').filter(Boolean);

  if (section === 'products' && slug === 'whatsapp-api') {
    return {
      title: 'WhatsApp messaging vs voice pricing',
      headers: ['Channel', 'Billing unit', 'Published price'],
      rows: [
        ['WhatsApp service conversation', '24-hour session', '$0.005'],
        ['WhatsApp marketing conversation', '24-hour session', '$0.015'],
        ['WhatsApp utility conversation', '24-hour session', '$0.010'],
        ['WhatsApp authentication conversation', '24-hour session', '$0.012'],
        ['WhatsApp voice call', 'Per second (1s/1s)', '$0.008/min'],
        ['SkyTel Voice API call', 'Per second (1s/1s)', 'From $0.0015/min'],
      ],
      note: 'First 1,000 user-initiated service sessions per month are free. Messaging is billed per 24-hour session; voice is billed per second (1s/1s).',
    };
  }

  const numbersProduct = ['phone-numbers', 'toll-free-numbers', 'call-forwarding', 'number-management', 'number-portability', 'number-provisioning'].includes(slug ?? '');
  if ((section === 'products' && numbersProduct) || ['virtual-numbers', 'did-numbers'].includes(section)) {
    return {
      title: 'DID vs Toll-Free Number (TFN)',
      headers: ['Feature', 'Local DID', 'Toll-Free Number (TFN)'],
      rows: [
        ['Inbound calls', 'Local number, local presence', 'Toll-free line for inbound callers'],
        ['Outbound caller ID', 'Yes, where regulation allows', 'Yes'],
        ['Provisioning', 'Dashboard or API', 'Dashboard or API, subject to availability'],
        ['Porting', 'Number portability supported', 'Supported where available'],
        ['Best for', 'Local presence, 2FA, number masking', 'Support and sales lines'],
        ['Usage billing', 'Per second (1s/1s) at published rates', 'Per second (1s/1s) at published rates'],
      ],
      note: `Coverage: ${COVERAGE_LINE} with published rate cards for ${RATE_CARD_COUNT} destinations.`,
    };
  }

  const pbxProduct = ['class-5-calling', 'enterprise-voice', 'cloud-pbx'].includes(slug ?? '');
  const pbxSolution = section === 'solutions' && ['business-voip', 'enterprise-voice', 'contact-centers'].includes(slug ?? '');
  if ((section === 'products' && pbxProduct) || pbxSolution) {
    return {
      title: 'Cloud PBX feature matrix',
      headers: ['Capability', 'What it does', 'Included'],
      rows: [
        ['Auto attendant / IVR', 'Multi-level menus, schedules, time-based routing', 'Yes'],
        ['Hunt groups & call queues', 'Ring strategies, queues, caller wait handling', 'Yes'],
        ['Global extensions', 'DIDs, mobile, SIP devices and web apps', 'Yes'],
        ['Voicemail-to-email', 'Voicemail delivered to inbox', 'Yes'],
        ['Call recording', 'Consent-aware recording and storage', 'Yes'],
        ['Call analytics', 'Real-time dashboards and CDRs', 'Yes'],
        ['CRM integrations', 'Sync calls and contacts with your CRM', 'Yes'],
        ['Conferencing', 'Multi-party calling', 'Yes'],
      ],
      note: 'Cloud PBX is part of the Enterprise Voice / Class 5 product stack, billed per second (1s/1s) with no minimum commitment.',
    };
  }

  if (section === 'destinations') {
    return {
      title: 'Published rate card — 9 destinations',
      headers: ['Destination', 'Landline ($/min)', 'Mobile ($/min)', 'SMS ($/msg)'],
      rows: destinationRateRows(),
      note: `Voice is billed per second (1s/1s) at the published per-minute rate. Lowest rate: ${LOWEST_RATE}.`,
    };
  }

  return {
    title: 'Per-second (1s/1s) vs 60s/60s billing math',
    headers: ['Call length', 'SkyTel 1s/1s @ $0.0015/min', '60s/60s @ $0.0015/min'],
    rows: [
      ['3 seconds', '$0.000075', '$0.0015'],
      ['15 seconds', '$0.000375', '$0.0015'],
      ['30 seconds', '$0.00075', '$0.0015'],
      ['60 seconds', '$0.0015', '$0.0015'],
    ],
    note: 'Formula: rate per minute ÷ 60 × billable seconds, 1-second minimum. No minimum commitment and no contract.',
  };
}

const DEST_CODES: Record<string, string> = {
  india: 'IN',
  pakistan: 'PK',
  philippines: 'PH',
  'south-africa': 'ZA',
  'united-kingdom': 'GB',
  zimbabwe: 'ZW',
};

/** Grounded quickstart cURL/JSON snippet for every internal page, keyed by route. */
export function getQuickstartFor(pathname: string): { title: string; code: string } {
  const path = normalize(pathname);
  const [section, slug] = path.split('/').filter(Boolean);

  if (section === 'products' && slug === 'whatsapp-api') {
    return {
      title: 'Send a WhatsApp template message',
      code: `curl -X POST ${siteFacts.apiHost}/v1/messages/whatsapp \\\n  -H "Authorization: Bearer $SKYTEL_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"from":"+14155550123","to":"+447700900123","template":"order_update","variables":["ORD-1042"]}'`,
    };
  }

  if (section === 'destinations' && slug) {
    const cc = DEST_CODES[slug] ?? 'US';
    return {
      title: 'Provision a local DID',
      code: `curl -X POST ${siteFacts.apiHost}/v1/numbers \\\n  -H "Authorization: Bearer $SKYTEL_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"country":"${cc}","type":"local","capabilities":["voice","sms"]}'`,
    };
  }

  return {
    title: 'Create an outbound call',
    code: `curl -X POST ${siteFacts.apiHost}/v1/calls \\\n  -H "Authorization: Bearer $SKYTEL_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{"from":"+14155550123","to":"+447700900123","webhook_url":"https://app.example.com/webhooks/calls"}'`,
  };
}

export const aeoEntries = { productCopy, solutionCopy };
