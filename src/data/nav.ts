/**
 * Single source of truth for site navigation.
 * Used by NavMenu.astro (desktop + mobile) to render dropdowns.
 */
export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
  simple?: boolean;
}

export const navigation = [
  {
    label: 'Solutions',
    children: [
      { label: 'Telecom Operators', href: '/solutions/telecom-operators/' },
      { label: 'Enterprise Voice', href: '/solutions/enterprise-voice/' },
      { label: 'Business VoIP', href: '/solutions/business-voip/' },
      { label: 'Contact Centers', href: '/solutions/contact-centers/' },
      { label: 'AI Dialer', href: '/solutions/ai-dialer/' },
    ],
  },
  {
    label: 'Products',
    children: [
      { label: 'SIP Trunking', href: '/products/sip-trunking/' },
      { label: 'Phone Numbers', href: '/products/phone-numbers/' },
      { label: 'Toll-Free Numbers', href: '/products/toll-free-numbers/' },
      { label: 'Class 5 Calling', href: '/products/class-5-calling/' },
      { label: 'Call Forwarding', href: '/products/call-forwarding/' },
      { label: 'Voice API', href: '/products/voice-api/' },
    ],
  },
  {
    label: 'Integrations',
    children: [
      { label: 'CRM Integrations', href: '/integrations/crm/' },
      { label: 'AI Integrations', href: '/integrations/ai/' },
      { label: 'Developer Resources', href: '/developers/' },
    ],
  },
  {
    label: 'Company',
    children: [
      { label: 'About Skytel', href: '/about/' },
      { label: 'Contact', href: '/contact/' },
      { label: 'Support', href: '/support/' },
    ],
  },
];

// Footer navigation groups (for Footer.astro)
export const footerNav = {
  products: [
    { label: 'Voice API', href: '/products/voice-api/' },
    { label: 'CC Routes', href: '/products/cc-routes/' },
    { label: 'SIP Trunking', href: '/products/sip-trunking/' },
    { label: 'Phone Numbers', href: '/products/phone-numbers/' },
    { label: 'Enterprise Voice', href: '/products/enterprise-voice/' },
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
