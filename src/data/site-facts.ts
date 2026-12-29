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

  /** Verified contact details used on contact/careers/footer pages */
  contact: {
    salesEmail: string;
    supportEmail: string;
    legalEntity: string;
    address: string;
    jurisdiction: string;
    phoneInternational: string;
    phoneSingapore: string;
  };

  /** Canonical promotional offer — one flag for the whole site */
  promo: {
    active: boolean;
    freeCreditUsd: number;
    label: string;
    termsNote: string;
  };

  /** Real external status page URL; empty until a monitoring page exists */
  statusUrl: string;

  /** Plain-language explanation of how the coverage numbers relate */
  coverageNote: string;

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

  contact: {
    salesEmail: 'info@skytelservices.com',
    supportEmail: 'info@skytelservices.com',
    legalEntity: 'Skytel Digicom Pte. Ltd.',
    address: 'Suite# 8 UBI Road, 2 Zervex #08-10, Singapore, 408538',
    jurisdiction: 'Republic of Singapore',
    phoneInternational: '+1-321-200-0018',
    phoneSingapore: '+65-316-30472',
  },

  promo: {
    active: true,
    freeCreditUsd: 25,
    label: 'Start free, $25 credit',
    // TODO: NEEDS HUMAN INPUT — credit expiry, eligible products and whether the $25 is a one-time signup credit or recurring
    termsNote: 'New accounts receive $25 in free credit to test the network. Credit terms, expiry and eligible products require confirmation.',
  },

  statusUrl: '',

  coverageNote: '6 core markets are our primary operating regions; those sit within 15 countries of total coverage, and 9 destinations currently have published rate cards.',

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
    topDestinationsCount: 9,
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
      { label: 'About Us', href: '/about/', isDraft: false },
      { label: 'Contact Us', href: '/contact/', isDraft: false },
      { label: 'Careers', href: '/careers/', isDraft: false },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy/', isDraft: true },
      { label: 'Terms of Service', href: '/terms/', isDraft: true },
      { label: 'Acceptable Use Policy', href: '/acceptable-use/', isDraft: true },
      { label: 'Cookie Policy', href: '/cookie-policy/', isDraft: true },
      { label: 'SLA', href: '/sla/', isDraft: true },
    ],
    status: [
      { label: 'System Status', href: '/status/', isDraft: true },
    ],
    // No social profiles verified — add them to site-facts.ts only once confirmed.
    social: [],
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