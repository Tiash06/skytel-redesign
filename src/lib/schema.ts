/**
 * Route-aware JSON-LD builder. Every page rendered through BaseLayout gets
 * WebPage + BreadcrumbList + a domain entity (Service / SoftwareApplication /
 * OfferCatalog) + FAQPage where grounded AEO FAQs exist.
 */
import { siteFacts } from '../data/site-facts';
import { rates } from '../data/rates-unified';
import { getAeoFor, COVERAGE_LINE, RATE_CARD_COUNT, LOWEST_RATE, DEFAULT_FAQ, type FaqItem } from '../data/aeo-content';

const SITE = siteFacts.siteUrl;

const LABELS: Record<string, string> = {
  products: 'Products',
  solutions: 'Solutions',
  industries: 'Industries',
  'use-cases': 'Use Cases',
  destinations: 'Destinations',
  developers: 'Developers',
  pricing: 'Pricing',
  trust: 'Trust',
  about: 'About',
  blog: 'Blog',
  guides: 'Guides',
  contact: 'Contact',
  support: 'Support',
  signup: 'Signup',
  integrations: 'Integrations',
  'wholesale-voip': 'Wholesale VoIP',
  'did-numbers': 'DID Numbers',
  'virtual-numbers': 'Virtual Numbers',
  'australia-voip': 'Australia VoIP',
  'uk-voip': 'UK VoIP',
  'usa-canada-voip': 'USA & Canada VoIP',
  'unlimited-calling': 'Unlimited Calling',
};

const SOFTWARE_PRODUCTS = new Set(['voice-api', 'whatsapp-api', 'ai-transcription', 'ai-calling-workflows', 'call-analytics', 'fraud-protection', 'automated-call-management']);

function humanize(slug: string): string {
  return slug
    .split('-')
    .map((w) => (w === 'voip' ? 'VoIP' : w === 'did' ? 'DID' : w === 'sip' ? 'SIP' : w === 'api' ? 'API' : w === 'pbx' ? 'PBX' : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

function normalize(pathname: string): string {
  const p = pathname.split('?')[0].split('#')[0];
  return p.endsWith('/') ? p : `${p}/`;
}

function cleanTitle(title: string): string {
  return title.replace(/&amp;/g, '&').replace(/\s*[—|]\s*SkyTel Services.*$/i, '').replace(/\s*\|\s*SkyTel.*$/i, '').trim() || 'SkyTel Services';
}

export interface PageSchemaInput {
  pathname: string;
  title: string;
  description: string;
  customJsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function buildPageSchema({ pathname, title, description }: PageSchemaInput): Record<string, unknown> {
  const path = normalize(pathname);
  const name = cleanTitle(title);
  const url = `${SITE}${path}`;
  const segs = path.split('/').filter(Boolean);
  const graph: Record<string, unknown>[] = [];

  graph.push({
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': `${SITE}/#organization` },
    inLanguage: 'en',
  });

  // Breadcrumb trail
  const crumbs: { name: string; item: string }[] = [{ name: 'Home', item: `${SITE}/` }];
  segs.forEach((seg, i) => {
    const p = `/${segs.slice(0, i + 1).join('/')}/`;
    crumbs.push({ name: i === segs.length - 1 ? name : (LABELS[seg] ?? humanize(seg)), item: `${SITE}${p}` });
  });
  graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
  });

  const section = segs[0] ?? '';
  const slug = segs[1];
  const aeo = getAeoFor(path);
  const areaServed = [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'Pakistan' },
    { '@type': 'Country', name: 'Germany' },
    { '@type': 'Country', name: 'Brazil' },
    { '@type': 'Country', name: 'Philippines' },
    { '@type': 'Country', name: 'South Africa' },
    { '@type': 'Country', name: 'Zimbabwe' },
  ];

  const baseOffer = {
    '@type': 'Offer',
    priceCurrency: 'USD',
    price: 0.0015,
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: 0.0015,
      priceCurrency: 'USD',
      unitText: 'minute',
      billingIncrement: 1,
      unitCode: 'SEC',
    },
    availability: 'https://schema.org/InStock',
    url: `${SITE}/pricing/`,
    description: `1s/1s per-second billing, no minimum commitment. Published list rates from ${LOWEST_RATE}.`,
  };

  const entitySections = ['products', 'solutions', 'industries', 'use-cases', 'destinations', 'wholesale-voip'];
  if (entitySections.includes(section)) {
    const isSoftware = section === 'products' && SOFTWARE_PRODUCTS.has(slug ?? '');
    const entity: Record<string, unknown> = {
      '@type': isSoftware ? 'SoftwareApplication' : 'Service',
      '@id': `${url}#service`,
      name: aeo?.name ?? name,
      description: aeo?.answer ?? description,
      provider: { '@id': `${SITE}/#organization` },
      areaServed,
      url,
      offers: baseOffer,
    };
    if (isSoftware) {
      entity.applicationCategory = 'BusinessApplication';
      entity.operatingSystem = 'Web, REST API';
    }
    graph.push(entity);
  } else if (section !== 'pricing') {
    // Generic domain entity so every remaining page carries Service + Offer schema.
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: aeo?.name ?? name,
      description: aeo?.answer ?? description,
      provider: { '@id': `${SITE}/#organization` },
      areaServed,
      url,
      offers: baseOffer,
    });
  }

  if (section === 'pricing') {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: aeo?.name ?? name,
      description: aeo?.answer ?? description,
      provider: { '@id': `${SITE}/#organization` },
      areaServed,
      url,
      offers: baseOffer,
    });
    graph.push({
      '@type': 'OfferCatalog',
      '@id': `${url}#rate-card`,
      name: 'SkyTel published voice and SMS list rates',
      url,
      provider: { '@id': `${SITE}/#organization` },
      numberOfItems: RATE_CARD_COUNT,
      itemListElement: Object.values(rates).map((r) => ({
        '@type': 'Offer',
        name: `${r.name} voice termination`,
        priceCurrency: 'USD',
        price: r.landline,
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: r.landline,
          priceCurrency: 'USD',
          unitText: 'minute',
          billingIncrement: 1,
          unitCode: 'SEC',
          referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MIN' },
        },
        areaServed: { '@type': 'Country', name: r.name },
        url: `${SITE}/pricing/`,
      })),
    });
  }

  if (section === 'trust') {
    const faqs: FaqItem[] = [
      {
        q: 'Which compliance certifications does SkyTel hold?',
        a: 'Compliance certifications (ISO 27001, PCI DSS, GDPR/CCPA, POPIA, TRAI, PTA, POTRAZ) are shown only when verified in SkyTel\u2019s source-of-truth records. Unverified items are listed as pending verification on /trust/.',
      },
      {
        q: 'How does SkyTel handle billing data?',
        a: `Voice usage is billed per second (1s/1s) at published rates with no minimum commitment. SkyTel publishes list rates for ${RATE_CARD_COUNT} destinations across ${COVERAGE_LINE}.`,
      },
    ];
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  if (path === '/') {
    // Matches the visible FAQ accordion on the homepage.
    const homeFaqs: FaqItem[] = [
      { q: 'Is there a minimum commit?', a: 'No. Pay-as-you-go has a $0 minimum and no contract. Optional volume tiers (5% off at 100,000+ min/month, 10% off at 500,000+ min/month) discount the same published rates.' },
      { q: 'How is billing calculated?', a: 'Voice calls are billed per second (1s/1s): published per-minute rate \u00f7 60 \u00d7 billable seconds, 1-second minimum. WhatsApp messaging is billed per 24-hour conversation session by category; WhatsApp voice calls use 1s/1s billing.' },
      { q: 'Can I see rates before I sign up?', a: 'Yes. The rate table and cost calculator are public.' },
      { q: 'What do I get when I sign up?', a: '$25 in free credit to test the network.' },
      { q: 'Can AI agents use SkyTel?', a: 'Yes, through the Voice API, WhatsApp API, SIP trunks, the MCP server and agent skills.' },
      { q: 'Is WhatsApp Business API included?', a: 'Yes. Official WhatsApp Business API with template management, webhooks, and voice-enabled flows.' },
    ];
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: homeFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  if (aeo?.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: aeo.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  // Every remaining page renders the shared AEO FAQ block, so its FAQPage schema matches visible copy.
  if (!graph.some((n) => n['@type'] === 'FAQPage')) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: DEFAULT_FAQ.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Collect @type values present in a custom JSON-LD prop so we don't duplicate them. */
export function collectTypes(jsonLd: Record<string, unknown> | Record<string, unknown>[] | undefined): Set<string> {
  const out = new Set<string>();
  if (!jsonLd) return out;
  const walk = (o: unknown) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (o && typeof o === 'object') {
      const obj = o as Record<string, unknown>;
      const t = obj['@type'];
      if (typeof t === 'string') out.add(t);
      else if (Array.isArray(t)) t.forEach((x) => typeof x === 'string' && out.add(x));
      Object.values(obj).forEach(walk);
    }
  };
  walk(jsonLd);
  return out;
}
