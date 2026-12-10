/**
 * Single source of truth for all site facts, compliance claims, and configuration.
 * Update this file when real data is available.
 * NEEDS HUMAN INPUT items are marked with "TODO:" prefix.
 */

export interface SiteFacts {
  /** Total number of markets served — used everywhere "X Markets" appears */
  marketCount: number;

  /** Total countries covered — if different from markets */
  countryCount: number;

  /** Site URL for canonical/og URLs — single source for absolute URLs */
  siteUrl: string;

  /** Public API host for code samples and developer docs */
  apiHost: string;

  /** Compliance certification flags — default to false until verified */
  compliance: {
    /** ISO 27001 Information Security Management */
    iso27001: boolean;
    /** PCI DSS Payment Card Industry Data Security Standard */
    pciDss: boolean;
    /** GDPR / CCPA Privacy */
    gdprCcpa: boolean;
    /** POPIA — South Africa Protection of Personal Information Act */
    popia: boolean;
    /** TRAI — Telecom Regulatory Authority of India */
    trai: boolean;
    /** PTA — Pakistan Telecommunication Authority */
    pta: boolean;
    /** POTRAZ — Postal and Telecommunications Regulatory Authority of Zimbabwe */
    potraz: boolean;
  };

  /** Regulator display names for "Licensed in" row */
  regulators: {
    popia: string;
    trai: string;
    pta: string;
    potraz: string;
  };

  /** Trust page evidence URLs — set when verification pages exist */
  trustEvidenceUrls: {
    iso27001: string;
    pciDss: string;
    gdprCcpa: string;
    popia: string;
    trai: string;
    pta: string;
    potraz: string;
  };

  /** Rate preview configuration */
  ratePreview: {
    /** If true, use real rates from src/data/pricing.ts and destinations.ts */
    useRealData: boolean;
    /** Top N destinations to show in rate preview table */
    topDestinationsCount: number;
    /** Billing increment for preview (e.g., "1s/1s") */
    billingIncrement: string;
  };

  /** Hero differentiator headline */
  hero: {
    headline: string;
    subHeadline: string;
  };

  /** CTA standardization */
  cta: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };

  /** Footer link configuration */
  footer: {
    company: { label: string; href: string; isDraft: boolean }[];
    legal: { label: string; href: string; isDraft: boolean }[];
    status: { label: string; href: string; isDraft: boolean }[];
    social: { label: string; href: string; icon: string; verified: boolean }[];
  };
}

/** Default site facts — override with verified data when available */
export const siteFacts: SiteFacts = {
  marketCount: 6,
  countryCount: 15,
  siteUrl: 'https://skytelservices.com',
  apiHost: 'https://api.skytelservices.com',

  compliance: {
    iso27001: false, // TODO: Verify and set true when certified
    pciDss: false,   // TODO: Verify and set true when certified
    gdprCcpa: false, // TODO: Verify and set true when compliant
    popia: false,    // TODO: Verify and set true when licensed
    trai: false,     // TODO: Verify and set true when licensed
    pta: false,      // TODO: Verify and set true when licensed
    potraz: false,   // TODO: Verify and set true when licensed
  },

  regulators: {
    popia: 'Information Regulator (South Africa)',
    trai: 'TRAI (India)',
    pta: 'PTA (Pakistan)',
    potraz: 'POTRAZ (Zimbabwe)',
  },

  trustEvidenceUrls: {
    iso27001: '/trust/#iso27001',
    pciDss: '/trust/#pci-dss',
    gdprCcpa: '/trust/#gdpr-ccpa',
    popia: '/trust/#popia',
    trai: '/trust/#trai',
    pta: '/trust/#pta',
    potraz: '/trust/#potraz',
  },

  ratePreview: {
    useRealData: true,
    topDestinationsCount: 8,
    billingIncrement: '1s/1s',
  },

  hero: {
    headline: 'Voice termination with public rates and no minimums.',
    subHeadline: 'Retail VoIP routes, CC traffic, SIP trunking, and phone numbers — with published rates, 1s/1s billing, and no minimum commit.',
  },

  cta: {
    primaryLabel: 'Start free, $25 credit',
    primaryHref: '/signup/',
    secondaryLabel: 'Contact sales',
    secondaryHref: '/contact/',
  },

  footer: {
    company: [
      { label: 'About', href: '/about/', isDraft: true },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy/', isDraft: true },
      { label: 'Terms of Service', href: '/terms/', isDraft: true },
      { label: 'Acceptable Use Policy', href: '/acceptable-use/', isDraft: true },
      { label: 'SLA', href: '/sla/', isDraft: true },
    ],
    status: [
      { label: 'System Status', href: '/status/', isDraft: true },
    ],
    social: [
      { label: 'GitHub', href: 'https://github.com/skytel', icon: 'github', verified: true },
      { label: 'Twitter', href: 'https://twitter.com/skytel', icon: 'twitter', verified: false },
      { label: 'LinkedIn', href: 'https://linkedin.com/company/skytel', icon: 'linkedin', verified: true },
      { label: 'Discord', href: 'https://discord.gg/skytel', icon: 'discord', verified: false },
      { label: 'Email', href: 'mailto:hello@skytelservices.com', icon: 'mail', verified: false },
    ],
  },
};

/** Helper to get only verified compliance items */
export function getVerifiedCompliance() {
  return Object.entries(siteFacts.compliance)
    .filter(([, verified]) => verified)
    .map(([key]) => key);
}

/** Helper to get only licensed regulators */
export function getLicensedRegulators() {
  return Object.entries(siteFacts.compliance)
    .filter(([key, verified]) => verified && ['popia', 'trai', 'pta', 'potraz'].includes(key))
    .map(([key]) => key);
}