import { Container, Stack, Inline, Grid } from '../layout';
import { Button } from '../ui';
import { X, Mail, MessageSquare } from 'lucide-react';

const footerLinks = {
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
};

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy/', isDraft: true },
  { label: 'Terms of Service', href: '/terms/', isDraft: true },
  { label: 'Acceptable Use Policy', href: '/acceptable-use/', isDraft: true },
  { label: 'SLA', href: '/sla/', isDraft: true },
];

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const socialLinks = [
  { icon: <GithubIcon />, href: 'https://github.com/skytel', label: 'GitHub' },
  { icon: <X size={20} />, href: 'https://twitter.com/skytel', label: 'Twitter' },
  { icon: <LinkedinIcon />, href: 'https://linkedin.com/company/skytel', label: 'LinkedIn' },
  { icon: <MessageSquare size={20} />, href: 'https://discord.gg/skytel', label: 'Discord' },
  { icon: <Mail size={20} />, href: 'mailto:hello@skytelservices.com', label: 'Email' },
];

export function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border" role="contentinfo">
      <Container className="py-16 lg:py-24">
        <Grid cols={4} gap="lg" className="mb-12 lg:mb-16">
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-2 mb-6" aria-label="SkyTel Services Home">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="text-primary">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
                <path d="M16 6v20M6 16h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="font-display font-bold text-xl text-fg">SkyTel</span>
            </a>
            <p className="text-fg-secondary max-w-xs mb-6">
              Infrastructure for global voice connectivity. Retail VoIP routes, CC traffic, SIP trunking, and phone numbers — with published rates, per-second billing, and no minimum commit.
            </p>
            <Inline gap="md">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-2 rounded-lg text-fg-muted hover:text-fg hover:bg-muted transition-colors"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </Inline>
          </div>

          <div>
            <h3 className="font-semibold text-fg mb-4">Products</h3>
            <Stack gap="sm">
              {footerLinks.products.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-fg-secondary hover:text-fg transition-colors">
                  {link.label}
                </a>
              ))}
            </Stack>
          </div>

          <div>
            <h3 className="font-semibold text-fg mb-4">Developers</h3>
            <Stack gap="sm">
              {footerLinks.developers.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-fg-secondary hover:text-fg transition-colors">
                  {link.label}
                </a>
              ))}
            </Stack>
          </div>

          <div>
            <h3 className="font-semibold text-fg mb-4">Pricing</h3>
            <Stack gap="sm">
              {footerLinks.pricing.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-fg-secondary hover:text-fg transition-colors">
                  {link.label}
                </a>
              ))}
            </Stack>
          </div>

          <div>
            <h3 className="font-semibold text-fg mb-4">Company</h3>
            <Stack gap="sm">
              <a href="/about/" className="text-sm text-fg-secondary hover:text-fg transition-colors">About</a>
              <a href="/careers/" className="text-sm text-fg-secondary hover:text-fg transition-colors">Careers</a>
            </Stack>
          </div>

          <div>
            <h3 className="font-semibold text-fg mb-4">Legal</h3>
            <Stack gap="sm">
              {legalLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-sm text-fg-secondary hover:text-fg transition-colors">
                  {link.label}
                </a>
              ))}
              {legalLinks.filter(l => l.isDraft).map((link) => (
                <span key={`draft-${link.label}`} className="text-xs text-fg-muted ml-2">(draft)</span>
              ))}
            </Stack>
          </div>

          <div>
            <h3 className="font-semibold text-fg mb-4">Status</h3>
            <a href="/status/" className="text-sm text-fg-secondary hover:text-fg transition-colors">System Status</a>
          </div>
        </Grid>

        <div className="pt-8 border-t border-border">
          <Inline justify="between" align="center" wrap gap="md">
            <p className="text-sm text-fg-muted">
              © {new Date().getFullYear()} SkyTel Services. All rights reserved.
            </p>
            <Inline gap="lg">
              <a href="/signup/" className="text-sm text-fg-muted hover:text-fg transition-colors">Start free, $25 credit</a>
              <a href="/contact/" className="text-sm text-fg-muted hover:text-fg transition-colors">Contact</a>
            </Inline>
          </Inline>
        </div>
      </Container>
    </footer>
  );
}
