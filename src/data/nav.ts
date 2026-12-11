/**
 * Single source of truth for site navigation.
 * Used by NavMenu.astro (desktop + mobile) to render dropdowns.
 */
export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
  simple?: boolean;
  description?: string;
}

export const navigation = [
  {
    label: 'Products',
    children: [
      { label: 'Voice API', href: '/products/voice-api/', description: 'Programmable call control & media' },
      { label: 'WhatsApp API', href: '/products/whatsapp-api/', description: 'Programmable WhatsApp messaging, templates & voice-enabled flows' },
      { label: 'CC Routes', href: '/products/cc-routes/', description: 'High-CPS termination for dialers' },
      { label: 'SIP Trunking', href: '/products/sip-trunking/', description: 'Elastic channels & Teams Direct Routing' },
      { label: 'Phone Numbers', href: '/products/phone-numbers/', description: 'Local & toll-free DIDs in 150+ markets' },
      { label: 'Enterprise Voice', href: '/products/enterprise-voice/', description: 'Cloud PBX for teams' },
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
  { label: 'Pricing', href: '/pricing/', simple: true },
  { label: 'Destinations', href: '/destinations/', simple: true },
  { label: 'Developers', href: '/developers/', simple: true },
];

// Footer navigation groups (for Footer.astro)
export const footerNav = {
  products: [
    { label: 'Voice API', href: '/products/voice-api/' },
    { label: 'WhatsApp API', href: '/products/whatsapp-api/' },
    { label: 'CC Routes', href: '/products/cc-routes/' },
    { label: 'SIP Trunking', href: '/products/sip-trunking/' },
    { label: 'Phone Numbers', href: '/products/phone-numbers/' },
    { label: 'Enterprise Voice', href: '/products/enterprise-voice/' },
  ],
  useCases: [
    { label: 'AI Voice & WhatsApp Agents', href: '/use-cases/ai-voice-whatsapp-agents/' },
    { label: 'Outbound Contact Centers', href: '/use-cases/outbound-contact-centers/' },
    { label: 'Number Masking & Privacy', href: '/use-cases/number-masking/' },
    { label: 'Omnichannel 2FA', href: '/use-cases/omnichannel-verification/' },
    { label: 'Enterprise SIP & Teams', href: '/use-cases/enterprise-sip-migration/' },
    { label: 'All Playbooks', href: '/use-cases/' },
  ],
  developers: [
    { label: 'Documentation', href: '/developers/docs/' },
    { label: 'Quickstarts', href: '/developers/quickstarts/' },
    { label: 'MCP Server', href: '/developers/mcp/' },
    { label: 'Agent Skills', href: '/developers/agent-skills/' },
  ],
  pricing: [
    { label: 'Calculator', href: '/pricing/' },
  ],
} as const;