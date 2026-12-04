/**
 * Single source of truth for site navigation.
 * Used by NavMenu.astro (desktop + mobile) to render dropdowns.
 */
export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
  /** If true, renders as a top-level link without dropdown */
  simple?: boolean;
}

export const navigation = [
  {
    label: 'Products',
    children: [
      { label: 'Voice API', href: '/products/voice-api/', description: 'Programmatic call control & media' },
      { label: 'CC Routes', href: '/products/cc-routes/', description: 'High-CPS termination for dialers' },
      { label: 'SIP Trunking', href: '/products/sip-trunking/', description: 'Elastic channels, Teams Direct Routing' },
      { label: 'Phone Numbers', href: '/products/phone-numbers/', description: 'DID + Toll-free in 15+ markets' },
      { label: 'Enterprise Voice', href: '/products/enterprise-voice/', description: 'Cloud PBX, 50+ features' },
    ],
  },
  { label: 'Pricing', href: '/pricing/', simple: true },
  { label: 'Destinations', href: '/destinations/', simple: true },
  {
    label: 'Developers',
    children: [
      { label: 'Documentation', href: '/developers/docs/' },
      { label: 'Quickstarts', href: '/developers/quickstarts/' },
      { label: 'MCP Server', href: '/developers/mcp/' },
      { label: 'Agent Skills', href: '/developers/agent-skills/' },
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