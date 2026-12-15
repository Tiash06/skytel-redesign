/**
 * Industry vertical data for /industries/* pages
 * Each entry maps to a route and provides content for the industry page
 */
export interface Industry {
  slug: string;
  label: string;
  tagline: string;
  description: string;
  heroVisual: string; // key for BentoProductVisuals
  useCases: IndustryUseCase[];
  products: string[]; // Product slugs that are most relevant
  stats?: IndustryStat[];
  cta: {
    label: string;
    href: string;
  };
}

export interface IndustryUseCase {
  title: string;
  description: string;
  icon: string; // lucide icon name
  products: string[];
}

export interface IndustryStat {
  label: string;
  value: string;
  description?: string;
}

export const industries: Industry[] = [
  {
    slug: 'hospitality',
    label: 'Hospitality & Travel',
    tagline: 'Automated booking confirmations, concierge voice/WhatsApp bots, global guest DIDs',
    description: 'From boutique hotels to global chains, SkyTel powers guest communications at every touchpoint. Automate booking confirmations via WhatsApp, deploy AI concierge agents for 24/7 support, and provision local DIDs in 150+ markets so guests always reach you on familiar numbers.',
    heroVisual: 'phone-numbers',
    useCases: [
      {
        title: 'Automated Booking & Confirmations',
        description: 'Send instant WhatsApp confirmations with check-in details, upsells, and modification links. Reduce no-shows by 40% with timed reminders.',
        icon: 'calendar-check',
        products: ['WhatsApp API', 'Voice API'],
      },
      {
        title: 'AI Concierge Voice & Chat Agents',
        description: 'Deploy multilingual AI agents that handle room service orders, local recommendations, and late-night requests without staffing night shifts.',
        icon: 'bot',
        products: ['Voice API', 'WhatsApp API', 'Enterprise Voice'],
      },
      {
        title: 'Global Guest DIDs & Toll-Free',
        description: 'Provision local numbers in 150+ markets so international guests call familiar numbers. Instant provisioning, number porting, and KYC handled.',
        icon: 'phone',
        products: ['Phone Numbers', 'SIP Trunking'],
      },
      {
        title: 'Emergency & Safety Alerts',
        description: 'Broadcast critical alerts (weather, safety, evacuation) via voice call and WhatsApp simultaneously. Delivery receipts and fallback chains guaranteed.',
        icon: 'alert-triangle',
        products: ['Voice API', 'WhatsApp API', 'CC Routes'],
      },
    ],
    products: ['voice-api', 'whatsapp-api', 'phone-numbers', 'sip-trunking', 'enterprise-voice'],
    stats: [
      { label: 'Markets covered', value: '150+', description: 'Local DIDs in every major destination' },
      { label: 'Languages supported', value: '50+', description: 'AI agents speak your guests\' language' },
      { label: 'Uptime SLA', value: '99.999%', description: 'Carrier-grade reliability for guest communications' },
    ],
    cta: { label: 'Build for Hospitality', href: '/contact/?industry=hospitality' },
  },
  {
    slug: 'logistics',
    label: 'Logistics & Supply Chain',
    tagline: 'Driver-customer number masking, delivery status WhatsApp alerts, dispatch SIP trunks',
    description: 'Keep goods moving and customers informed. Mask driver and customer numbers for privacy, send real-time delivery updates via WhatsApp, and connect dispatch centers with elastic SIP trunks that scale with your fleet.',
    heroVisual: 'cc-routes',
    useCases: [
      {
        title: 'Driver-Customer Number Masking',
        description: 'Protect privacy on every delivery. Assign temporary masked numbers that route calls/SMS between driver and customer without exposing personal numbers.',
        icon: 'shield',
        products: ['Voice API', 'Phone Numbers'],
      },
      {
        title: 'Delivery Status WhatsApp Alerts',
        description: 'Real-time "out for delivery", "delivered", and "exception" notifications via WhatsApp with tracking links and photo proof of delivery.',
        icon: 'truck',
        products: ['WhatsApp API', 'Voice API'],
      },
      {
        title: 'Dispatch Center SIP Trunks',
        description: 'Elastic SIP channels for dispatch consoles. Scale from 10 to 10,000 concurrent calls. Direct Routing for Teams, Operator Connect ready.',
        icon: 'headphones',
        products: ['SIP Trunking', 'Enterprise Voice'],
      },
      {
        title: 'High-Volume Notification Blasts',
        description: 'Send 100k+ delivery updates per minute via CC Routes. Per-second billing, premium CLI, real-time routing control for time-critical alerts.',
        icon: 'megaphone',
        products: ['CC Routes', 'Voice API'],
      },
    ],
    products: ['voice-api', 'whatsapp-api', 'cc-routes', 'sip-trunking', 'phone-numbers'],
    stats: [
      { label: 'Concurrent calls', value: '10K+', description: 'Elastic SIP scales with your fleet' },
      { label: 'Masked numbers', value: 'Unlimited', description: 'Privacy for every driver-customer interaction' },
      { label: 'WhatsApp throughput', value: '100k/min', description: 'Delivery alerts at scale' },
    ],
    cta: { label: 'Optimize Logistics Comms', href: '/contact/?industry=logistics' },
  },
  {
    slug: 'bpo-contact-centers',
    label: 'BPO & Contact Centers',
    tagline: 'High-CPS predictive dialer termination, 1s/1s billing, multi-country CLI routes',
    description: 'Power your outbound and inbound operations with carrier-grade termination built for predictive dialers. Premium CLI, true per-second billing, and local CLI in 60+ countries — so your agents always present a local presence.',
    heroVisual: 'voice-api',
    useCases: [
      {
        title: 'Predictive Dialer Termination',
        description: 'High-CPS routes optimized for predictive and preview dialers. Real-time routing control, AMD detection, and carrier-grade audio quality.',
        icon: 'phone-call',
        products: ['CC Routes', 'Voice API'],
      },
      {
        title: 'Local CLI in 60+ Countries',
        description: 'Present local caller ID in every market. Improve answer rates by 300% with in-country CLI. Fully compliant, registered routes.',
        icon: 'globe',
        products: ['Phone Numbers', 'CC Routes'],
      },
      {
        title: 'Per-Second Billing (1s/1s)',
        description: 'True per-second billing — no 30s or 60s minimums. Save 15-40% vs. per-minute billing on short-duration outbound campaigns.',
        icon: 'dollar-sign',
        products: ['CC Routes', 'Voice API'],
      },
      {
        title: 'Omnichannel Contact Center',
        description: 'Unify voice, WhatsApp, and SMS in one agent desktop. AI routing, real-time transcription, and CRM integrations (Salesforce, HubSpot, Zendesk).',
        icon: 'message-square',
        products: ['Enterprise Voice', 'WhatsApp API', 'Voice API'],
      },
    ],
    products: ['cc-routes', 'voice-api', 'phone-numbers', 'enterprise-voice', 'whatsapp-api'],
    stats: [
      { label: 'Countries with local CLI', value: '60+', description: 'Boost answer rates with local presence' },
      { label: 'Billing granularity', value: '1 second', description: 'True per-second — no minimums' },
      { label: 'Concurrent CPS', value: '5,000+', description: 'Carrier-grade capacity for dialers' },
    ],
    cta: { label: 'Power Your Contact Center', href: '/contact/?industry=bpo' },
  },
  {
    slug: 'fintech',
    label: 'Financial Services & Fintech',
    tagline: 'Voice & WhatsApp OTP fallback, PCI/ISO-aligned call recording, fraud shield',
    description: 'Secure, compliant communications for financial services. Deliver OTPs via voice and WhatsApp with intelligent fallback, record calls to PCI-DSS and ISO standards, and deploy fraud detection on every interaction.',
    heroVisual: 'sip-trunking',
    useCases: [
      {
        title: 'Voice & WhatsApp OTP with Fallback',
        description: 'Send OTPs via WhatsApp first (lower cost, higher deliverability), auto-fallback to voice call if undelivered. 99.9% delivery rate, sub-second latency.',
        icon: 'lock',
        products: ['WhatsApp API', 'Voice API'],
      },
      {
        title: 'PCI-DSS & ISO Call Recording',
        description: 'Full call recording with encryption at rest, access controls, and audit logs. PCI-DSS Level 1, ISO 27001, SOC 2 compliant. Pause/resume for sensitive data.',
        icon: 'database',
        products: ['Enterprise Voice', 'Voice API', 'SIP Trunking'],
      },
      {
        title: 'Fraud Shield & Number Verification',
        description: 'Real-time number intelligence — detect porting, SIM swap, VoIP, and virtual numbers. Block high-risk transactions before they happen.',
        icon: 'shield-alert',
        products: ['Phone Numbers', 'Voice API'],
      },
      {
        title: 'Secure Customer Verification Flows',
        description: 'Build compliant KYC/AML voice flows: identity verification, document collection via WhatsApp, and audit trails for regulators.',
        icon: 'user-check',
        products: ['WhatsApp API', 'Voice API', 'Enterprise Voice'],
      },
    ],
    products: ['whatsapp-api', 'voice-api', 'enterprise-voice', 'phone-numbers', 'sip-trunking'],
    stats: [
      { label: 'OTP delivery rate', value: '99.9%', description: 'WhatsApp + voice fallback chain' },
      { label: 'Compliance certifications', value: 'PCI-DSS, ISO 27001, SOC 2', description: 'Call recording & data handling' },
      { label: 'Fraud detection latency', value: '<100ms', description: 'Real-time number intelligence' },
    ],
    cta: { label: 'Secure FinTech Comms', href: '/contact/?industry=fintech' },
  },
  {
    slug: 'healthcare',
    label: 'Healthcare & Telemedicine',
    tagline: 'Appointment reminders, HIPAA/GDPR-ready voice workflows, virtual clinic numbers',
    description: 'Patient communications that are secure, compliant, and automated. Reduce no-shows with voice/WhatsApp reminders, run telemedicine on HIPAA-ready infrastructure, and give every clinic a local virtual number.',
    heroVisual: 'enterprise-voice',
    useCases: [
      {
        title: 'Automated Appointment Reminders',
        description: 'Voice calls and WhatsApp messages with confirm/cancel/reschedule options. Reduce no-shows by 35%. Multi-language support, timezone-aware scheduling.',
        icon: 'calendar',
        products: ['Voice API', 'WhatsApp API'],
      },
      {
        title: 'HIPAA/GDPR Telemedicine Voice',
        description: 'End-to-end encrypted voice for virtual visits. BAA-ready, audit logs, consent recording. Integrates with EHR (Epic, Cerner, Athena).',
        icon: 'video',
        products: ['Voice API', 'Enterprise Voice', 'SIP Trunking'],
      },
      {
        title: 'Virtual Clinic Numbers',
        description: 'Local DIDs for every clinic location. Patients call familiar numbers. Call routing to on-call providers, after-hours IVR, and voicemail-to-email.',
        icon: 'building',
        products: ['Phone Numbers', 'Enterprise Voice', 'SIP Trunking'],
      },
      {
        title: 'Medication Adherence & Follow-ups',
        description: 'Automated post-discharge check-ins via voice and WhatsApp. Symptom surveys, refill reminders, escalation to care team on red flags.',
        icon: 'pill',
        products: ['Voice API', 'WhatsApp API', 'Enterprise Voice'],
      },
    ],
    products: ['voice-api', 'whatsapp-api', 'enterprise-voice', 'phone-numbers', 'sip-trunking'],
    stats: [
      { label: 'No-show reduction', value: '35%', description: 'With automated voice/WhatsApp reminders' },
      { label: 'Compliance', value: 'HIPAA, GDPR, BAA', description: 'End-to-end encryption & audit logs' },
      { label: 'EHR integrations', value: 'Epic, Cerner, Athena+', description: 'Native telemedicine voice integration' },
    ],
    cta: { label: 'Enable Healthcare Comms', href: '/contact/?industry=healthcare' },
  },
  {
    slug: 'ecommerce',
    label: 'E-Commerce & Retail',
    tagline: 'COD order verification calls, abandoned-cart WhatsApp flows, toll-free support',
    description: 'Convert more shoppers and support buyers globally. Verify cash-on-delivery orders with automated calls, recover abandoned carts via WhatsApp, and provide toll-free support in every market.',
    heroVisual: 'whatsapp-api',
    useCases: [
      {
        title: 'COD Order Verification Calls',
        description: 'Automated voice calls to verify cash-on-delivery orders before dispatch. Reduce RTO (return to origin) by 50%. Multi-language, retry logic, DTMF confirmation.',
        icon: 'package-check',
        products: ['Voice API', 'CC Routes'],
      },
      {
        title: 'Abandoned Cart WhatsApp Recovery',
        description: 'Send personalized WhatsApp messages with product images, discount codes, and one-tap checkout links. 20-30% recovery rate on abandoned carts.',
        icon: 'shopping-cart',
        products: ['WhatsApp API', 'Voice API'],
      },
      {
        title: 'Global Toll-Free Support',
        description: 'Toll-free numbers in 50+ markets. Intelligent IVR routes to local language agents. Queue callbacks, WhatsApp handoff, CRM screen-pop.',
        icon: 'headset',
        products: ['Phone Numbers', 'Enterprise Voice', 'SIP Trunking'],
      },
      {
        title: 'Flash Sale & Promo Blasts',
        description: 'Send 1M+ promotional WhatsApp messages in minutes. Template management, opt-in compliance, real-time delivery analytics.',
        icon: 'zap',
        products: ['WhatsApp API', 'CC Routes'],
      },
    ],
    products: ['voice-api', 'whatsapp-api', 'phone-numbers', 'enterprise-voice', 'cc-routes'],
    stats: [
      { label: 'RTO reduction (COD)', value: '50%', description: 'Automated verification calls before dispatch' },
      { label: 'Cart recovery rate', value: '20-30%', description: 'WhatsApp abandoned cart flows' },
      { label: 'Toll-free markets', value: '50+', description: 'Local support numbers globally' },
    ],
    cta: { label: 'Grow E-Commerce Revenue', href: '/contact/?industry=ecommerce' },
  },
];

export const getIndustry = (slug: string): Industry | undefined => {
  return industries.find((i) => i.slug === slug);
};

export const getAllIndustrySlugs = (): string[] => {
  return industries.map((i) => i.slug);
};