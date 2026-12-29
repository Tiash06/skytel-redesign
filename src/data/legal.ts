/** Draft legal documents — placeholders, pending legal review. Do not invent company facts. */
export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDoc {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: LegalSection[];
}

const entity = 'Skytel Digicom Pte. Ltd.';
const address = 'Suite# 8 UBI Road, 2 Zervex #08-10, Singapore, 408538';
const jurisdiction = 'Republic of Singapore';
const contact = 'info@skytelservices.com';

export const legalDocs: Record<string, LegalDoc> = {
  privacy: {
    slug: 'privacy',
    title: 'Privacy Policy',
    description: 'Draft privacy policy for SkyTel Services voice and messaging platform, pending legal review.',
    intro: `This draft describes how ${entity} ("SkyTel", "we") handles personal data in connection with voice, SIP, messaging, number and API services. It is pending legal review.`,
    sections: [
      {
        heading: '1. Controller and contact details',
        paragraphs: [
          `Controller: ${entity}, ${address}, ${jurisdiction}. Privacy contact: ${contact}.`,
        ],
      },
      {
        heading: '2. Data we process',
        paragraphs: ['Depending on the services you use, we may process:'],
        bullets: [
          'Account data: name, business contact details, billing details and login credentials.',
          'Call and message metadata: caller and callee numbers, timestamps, duration, delivery status, SIP signalling headers and IP addresses.',
          'Content data: call recordings, transcripts and message bodies only where you enable or send them through the services.',
          'Telemetry and support data: API logs, webhook delivery logs, device and browser information, and support correspondence.',
        ],
      },
      {
        heading: '3. Purposes and legal bases',
        paragraphs: [
          'We process data to provide and secure the services, bill usage, prevent fraud and abuse, comply with telecommunications and tax obligations in the markets where we operate, and improve the platform.',
          'Where applicable law requires a legal basis, we rely on contract performance, legitimate interests, consent (for optional features such as recording or marketing), and legal obligation. Specific bases must be confirmed during legal review.',
        ],
      },
      {
        heading: '4. Sharing and subprocessors',
        paragraphs: [
          'We share data with carriers, interconnect partners and infrastructure providers as necessary to route calls and messages, and with professional advisers where required. A current subprocessor list must be maintained and published before launch.',
        ],
      },
      {
        heading: '5. International transfers',
        paragraphs: [
          `Data may be processed outside your country, including in ${jurisdiction}. Transfer mechanisms (for example standard contractual clauses) must be confirmed by counsel.`,
        ],
      },
      {
        heading: '6. Retention',
        paragraphs: [
          'Retention periods depend on the service, contract and applicable telecommunications rules. Records required for billing, tax, fraud prevention or regulatory compliance are retained for the period required by law. Concrete retention periods must be confirmed.',
        ],
      },
      {
        heading: '7. Security',
        paragraphs: [
          'We apply access controls, encryption in transit, logging and least-privilege administration. Security certifications are only claimed where verified and evidenced in site-facts.',
        ],
      },
      {
        heading: '8. Your rights',
        paragraphs: [
          `Depending on your jurisdiction (${jurisdiction} and any market where you or your end users are located), you may have rights to access, correct, delete, restrict, port or object to processing, and to withdraw consent. Requests can be sent to ${contact}.`,
        ],
      },
      {
        heading: '9. Cookies and tracking',
        paragraphs: ['See the Cookie Policy for information about cookies used on the website.'],
      },
      {
        heading: '10. Changes',
        paragraphs: ['We will post updates on this page and, where required, notify account administrators.'],
      },
    ],
  },
  terms: {
    slug: 'terms',
    title: 'Terms of Service',
    description: 'Draft terms of service for SkyTel Services voice and messaging platform, pending legal review.',
    intro: `These draft terms govern access to and use of the voice, SIP, messaging, number and API services provided by ${entity}. They are pending legal review.`,
    sections: [
      {
        heading: '1. Agreement and eligibility',
        paragraphs: [
          `The contracting party is ${entity}, ${address}, ${jurisdiction}. You must be able to form a binding contract and, where required, hold the permits needed to originate or terminate traffic in the relevant market.`,
        ],
      },
      {
        heading: '2. Services and accounts',
        paragraphs: [
          'We provide wholesale and retail voice termination, origination, SIP trunking, phone numbers, messaging APIs and related software. Account credentials must be kept secure and you are responsible for activity under your account.',
        ],
      },
      {
        heading: '3. Rates, billing and credit',
        paragraphs: [
          'Usage is billed at the rates published in the rate schedule and the rates-unified data source, in one-second increments unless a product states otherwise. Billing increments, minimum charges, taxes and currency conversion must be confirmed in the final terms.',
          'Promotional credit is governed by the specific offer terms displayed at signup. Credit is not cash and may expire or be limited to eligible products as stated in those terms.',
        ],
      },
      {
        heading: '4. Acceptable use',
        paragraphs: ['Use of the services is subject to the Acceptable Use Policy and applicable telecommunications, privacy, sanctions and anti-spam law.'],
      },
      {
        heading: '5. Number and regulatory obligations',
        paragraphs: [
          'You are responsible for end-user consent, caller identification accuracy, emergency-calling limitations, and any registration, KYC or licensing obligations that apply to your traffic. Number availability and porting are subject to carrier and regulator approval.',
        ],
      },
      {
        heading: '6. Service levels',
        paragraphs: ['Any service level commitments are set out in the SLA. Figures must be confirmed before they are described as contractual.'],
      },
      {
        heading: '7. Suspension and termination',
        paragraphs: [
          'We may suspend or terminate services for fraud, unlawful traffic, non-payment, security risk or regulatory requirement. You may stop using the services at any time; outstanding usage remains payable.',
        ],
      },
      {
        heading: '8. Liability',
        paragraphs: [
          `Liability caps, exclusions and indemnities are to be set by counsel under ${jurisdiction} law. Nothing in these draft terms limits liability that cannot be limited by law.`,
        ],
      },
      {
        heading: '9. Governing law and disputes',
        paragraphs: [`Governing law: ${jurisdiction}. Venue and dispute process: [to be confirmed].`],
      },
      {
        heading: '10. Contact',
        paragraphs: [`Legal notices: ${contact}.`],
      },
    ],
  },
  'acceptable-use': {
    slug: 'acceptable-use',
    title: 'Acceptable Use Policy',
    description: 'Draft acceptable use policy for SkyTel Services voice and messaging traffic, pending legal review.',
    intro: `This draft policy sets out prohibited traffic and conduct for ${entity}'s voice, SIP, messaging and number services. It is pending legal review.`,
    sections: [
      {
        heading: '1. Scope',
        paragraphs: ['This policy applies to all accounts, APIs, SIP trunks, phone numbers, messages and calls carried over the SkyTel network, and to any reseller or downstream customer you enable.'],
      },
      {
        heading: '2. Prohibited traffic and conduct',
        paragraphs: ['You must not use the services for:'],
        bullets: [
          'Unsolicited bulk calling, robocalling, spam or messaging without valid consent and lawful opt-out handling.',
          'Caller ID spoofing, CLI manipulation intended to deceive, or impersonation of another person or organisation.',
          'Traffic that violates telecommunications, anti-spam, privacy, sanctions or consumer-protection law in the origin, transit or destination country.',
          'Fraud, phishing, vishing, smishing, premium-rate abuse, revenue-share fraud, Wangiri or artificial traffic inflation.',
          'Illegal, harmful or exploitative content, or content that facilitates violence, fraud or child exploitation.',
          'Interference with network security, probing, unauthorised access, or resale of emergency-calling as a substitute for regulated emergency service.',
        ],
      },
      {
        heading: '3. Consent, identification and records',
        paragraphs: [
          'You must obtain and keep evidence of consent where required, honour do-not-call and opt-out requests, and transmit accurate caller identification. You must maintain records sufficient to respond to lawful requests and complaints.',
        ],
      },
      {
        heading: '4. Monitoring and enforcement',
        paragraphs: [
          'We may monitor signalling, traffic patterns and complaint rates to detect abuse. We may block, filter, suspend or terminate traffic or accounts, with or without notice where required to protect the network, third parties or regulatory compliance.',
        ],
      },
      {
        heading: '5. Reporting abuse',
        paragraphs: [`Report suspected abuse or unlawful traffic to ${contact} with call/message examples, timestamps and account details.`],
      },
      {
        heading: '6. Consequences',
        paragraphs: ['Violations may result in immediate suspension, termination, withholding of numbers, reporting to authorities and recovery of costs or fines caused by the traffic.'],
      },
    ],
  },
  'cookie-policy': {
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    description: 'Draft cookie policy for the SkyTel Services website, pending legal review.',
    intro: `This draft explains how ${entity} uses cookies and similar technologies on the SkyTel website. It is pending legal review.`,
    sections: [
      {
        heading: '1. What cookies are',
        paragraphs: ['Cookies are small files stored on your device. Similar technologies include local storage and pixels.'],
      },
      {
        heading: '2. Cookies we use',
        paragraphs: ['The current site is designed to operate with minimal client-side storage:'],
        bullets: [
          'Strictly necessary: theme preference and security/abuse-prevention tokens needed for the site and contact form to function.',
          'Analytics: [to be confirmed — add only if a real analytics provider is deployed].',
          'Marketing: [to be confirmed — none are currently configured].',
        ],
      },
      {
        heading: '3. Managing cookies',
        paragraphs: ['You can clear or block cookies through your browser settings. Blocking strictly necessary cookies may affect theme persistence or form security.'],
      },
      {
        heading: '4. Contact',
        paragraphs: [`Cookie questions: ${contact}.`],
      },
    ],
  },
  sla: {
    slug: 'sla',
    title: 'Service Level Agreement',
    description: 'Draft SLA for SkyTel Services voice and messaging platform, pending legal review.',
    intro: `This draft describes proposed availability and support commitments for ${entity}. It is pending legal review and must not be read as a current guarantee.`,
    sections: [
      {
        heading: '1. Scope',
        paragraphs: ['This SLA applies to production voice termination, origination, SIP trunking, messaging APIs and number provisioning, subject to exclusions below.'],
      },
      {
        heading: '2. Availability targets',
        paragraphs: [
          'Availability percentages, measurement methodology and maintenance windows are [to be confirmed]. No specific uptime percentage is claimed until it is verified and contractually approved.',
        ],
      },
      {
        heading: '3. Support and response',
        paragraphs: [
          'Support is available by email at the verified contact address. Severity definitions, response targets, escalation contacts and support hours are [to be confirmed].',
        ],
      },
      {
        heading: '4. Exclusions',
        paragraphs: [
          'Targets do not apply to outages caused by customer systems, third-party carrier or destination-network faults outside our control, force majeure, scheduled maintenance, misuse, or regulatory action.',
        ],
      },
      {
        heading: '5. Service credits',
        paragraphs: ['Credit eligibility, calculation and claim procedure are [to be confirmed]. Credits are the exclusive remedy for missed targets unless agreed otherwise in writing.'],
      },
      {
        heading: '6. Reporting incidents',
        paragraphs: [`Report incidents to the support address with timestamps, call/message IDs, source and destination numbers, and affected routes.`],
      },
    ],
  },
};
