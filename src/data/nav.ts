/**
 * Single source of truth for site navigation (header + footer).
 * Used by NavMenu.astro (desktop + mobile) and Footer.tsx.
 */
export const clientPortal = {
  label: 'Client Login',
  href: 'https://mycare.skytelservices.com/login',
};

export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
  simple?: boolean;
  description?: string;
}

export const navigation: NavItem[] = [
  {
    label: 'Products',
    children: [
      { label: 'Voice API', href: '/products/voice-api/', description: 'Programmable call control & media' },
      { label: 'WhatsApp API', href: '/products/whatsapp-api/', description: 'Programmable WhatsApp messaging, templates & voice-enabled flows' },
      { label: 'CC Routes', href: '/products/cc-routes/', description: 'High-CPS termination for dialers' },
      { label: 'SIP Trunking', href: '/products/sip-trunking/', description: 'Elastic channels & Teams Direct Routing' },
      { label: 'Phone Numbers', href: '/products/phone-numbers/', description: 'Local & toll-free DIDs in 15 countries' },
      { label: 'Enterprise Voice', href: '/products/enterprise-voice/', description: 'Cloud PBX for teams' },
      { label: 'AI Transcription', href: '/products/ai-transcription/', description: 'Real-time speech-to-text, call summaries, CRM sync' },
    ],
  },
  {
    label: 'Solutions',
    children: [
      { label: 'AI Voice Agents', href: '/use-cases/ai-voice-whatsapp-agents/', description: 'Conversational agents that call and message' },
      { label: 'Outbound Contact Centers', href: '/use-cases/outbound-contact-centers/', description: 'High-CPS termination with routing control' },
      { label: 'Global Number Masking', href: '/use-cases/number-masking/', description: 'Anonymize caller identity across voice & WhatsApp' },
      { label: 'Omnichannel 2FA', href: '/use-cases/omnichannel-verification/', description: 'Voice, SMS & WhatsApp OTP delivery with fallback' },
      { label: 'Business Communications', href: '/solutions/business-voip/', description: 'Hosted Cloud PBX with IVR, queues and recording' },
      { label: 'All Solutions', href: '/solutions/', description: 'Overview of packaged solutions' },
    ],
  },
  {
    label: 'Use Cases',
    children: [
      { label: 'AI Voice & WhatsApp Agents', href: '/use-cases/ai-voice-whatsapp-agents/', description: 'Build conversational agents that call and message' },
      { label: 'Outbound Contact Centers & Dialers', href: '/use-cases/outbound-contact-centers/', description: 'High-CPS termination with real-time routing control' },
      { label: 'Global Number Masking & Privacy', href: '/use-cases/number-masking/', description: 'Anonymize caller identity across voice & WhatsApp' },
      { label: '2FA & Omnichannel Verification', href: '/use-cases/omnichannel-verification/', description: 'Voice, SMS & WhatsApp OTP delivery with fallback' },
      { label: 'Enterprise SIP & Teams Migration', href: '/use-cases/enterprise-sip-migration/', description: 'Direct Routing & Operator Connect for Microsoft Teams' },
      { label: 'All Playbooks & Blueprints', href: '/use-cases/', description: 'Browse complete implementation guides' },
    ],
  },
  {
    label: 'Industries',
    children: [
      { label: 'Hospitality & Travel', href: '/industries/hospitality/', description: 'Booking confirmations, concierge bots, global guest DIDs' },
      { label: 'Logistics & Supply Chain', href: '/industries/logistics/', description: 'Number masking, delivery alerts, dispatch SIP trunks' },
      { label: 'BPO & Contact Centers', href: '/industries/bpo-contact-centers/', description: 'High-CPS dialer termination, 1s/1s billing, CLI routes' },
      { label: 'Financial Services & Fintech', href: '/industries/fintech/', description: 'Voice & WhatsApp OTP fallback, call recording, fraud shield' },
      { label: 'Healthcare & Telemedicine', href: '/industries/healthcare/', description: 'Appointment reminders, voice workflows, virtual clinic numbers' },
      { label: 'E-Commerce & Retail', href: '/industries/ecommerce/', description: 'COD verification calls, abandoned-cart WhatsApp, toll-free support' },
      { label: 'All Industries Overview', href: '/industries/', description: 'Explore all vertical solutions' },
    ],
  },
  {
    label: 'Developers',
    children: [
      { label: 'Documentation', href: '/developers/docs/', description: 'REST, WebSocket and webhook reference' },
      { label: 'Quickstarts', href: '/developers/quickstarts/', description: 'Copy-paste integration guides' },
      { label: 'API Reference', href: '/developers/docs/#api-reference', description: 'Endpoints, auth and payloads' },
      { label: 'MCP Server', href: '/developers/mcp/', description: 'Tools for AI agents and IDEs' },
      { label: 'Webhooks', href: '/developers/docs/#webhooks', description: 'Signed event delivery and retries' },
      { label: 'Integration Guides', href: '/integrations/ai/', description: 'CRM and AI integration patterns' },
    ],
  },
  {
    label: 'Resources',
    children: [
      { label: 'Pricing', href: '/pricing/', description: 'Published rates and cost calculator' },
      { label: 'Global Destinations', href: '/destinations/', description: 'Coverage and per-country rate cards' },
      { label: 'Use Cases', href: '/use-cases/', description: 'Implementation playbooks' },
      { label: 'Playbooks', href: '/use-cases/#playbooks', description: 'Architecture blueprints' },
      { label: 'Blog', href: '/blog/', description: 'Engineering and product notes' },
      { label: 'Trust & Compliance', href: '/trust/', description: 'Security and regulatory posture' },
      { label: 'About Us', href: '/about/', description: 'Who we are and how we operate' },
      { label: 'Contact Us', href: '/contact/', description: 'Talk to sales or support' },
      { label: 'Support', href: '/support/', description: 'Help and escalation paths' },
    ],
  },
];

// Footer navigation groups (for Footer.tsx) — exact 6-column structure.
export const footerNav = {
  products: [
    { label: 'Voice API', href: '/products/voice-api/' },
    { label: 'WhatsApp Business API', href: '/products/whatsapp-api/' },
    { label: 'CC Routes', href: '/products/cc-routes/' },
    { label: 'SIP Trunking', href: '/products/sip-trunking/' },
    { label: 'Phone Numbers', href: '/products/phone-numbers/' },
    { label: 'Enterprise Voice', href: '/products/enterprise-voice/' },
    { label: 'AI Transcription', href: '/products/ai-transcription/' },
  ],
  solutions: [
    { label: 'AI Voice Agents', href: '/use-cases/ai-voice-whatsapp-agents/' },
    { label: 'Outbound Contact Centers', href: '/use-cases/outbound-contact-centers/' },
    { label: 'Global Number Masking', href: '/use-cases/number-masking/' },
    { label: 'Omnichannel 2FA', href: '/use-cases/omnichannel-verification/' },
    { label: 'Business Communications', href: '/solutions/business-voip/' },
  ],
  developers: [
    { label: 'Documentation', href: '/developers/docs/' },
    { label: 'Quickstarts', href: '/developers/quickstarts/' },
    { label: 'API Reference', href: '/developers/docs/#api-reference' },
    { label: 'MCP Server', href: '/developers/mcp/' },
    { label: 'Webhooks', href: '/developers/docs/#webhooks' },
    { label: 'Integration Guides', href: '/integrations/ai/' },
  ],
  resources: [
    { label: 'Pricing', href: '/pricing/' },
    { label: 'Global Destinations', href: '/destinations/' },
    { label: 'Use Cases', href: '/use-cases/' },
    { label: 'Playbooks', href: '/use-cases/#playbooks' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Trust & Compliance', href: '/trust/' },
    { label: 'Client Portal Login', href: 'https://mycare.skytelservices.com/login' },
  ],
  company: [
    { label: 'About Us', href: '/about/' },
    { label: 'Contact Us', href: '/contact/' },
    { label: 'Careers', href: '/careers/' },
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'Terms of Service', href: '/terms/' },
    { label: 'Acceptable Use Policy', href: '/acceptable-use/' },
    { label: 'Cookie Policy', href: '/cookie-policy/' },
    { label: 'SLA', href: '/sla/' },
    { label: 'Status', href: '/status/' },
  ],
} as const;
