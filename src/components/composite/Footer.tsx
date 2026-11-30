import { Container, Stack, Inline, Grid } from '/src/components/layout';
import { Button } from '/src/components/ui';
import { X, Mail, MessageSquare } from 'lucide-react';

const footerLinks = {
  products: [
    { label: 'Voice API', href: '/products/voice-api/' },
    { label: 'CC Routes', href: '/products/cc-routes/' },
    { label: 'SIP Trunking', href: '/products/sip-trunking/' },
    { label: 'Phone Numbers', href: '/products/phone-numbers/' },
    { label: 'Enterprise Voice', href: '/products/enterprise-voice/' },
  ],
  pricing: [
    { label: 'Voice API Rates', href: '/pricing/voice-api/' },
    { label: 'CC Routes Rates', href: '/pricing/cc-routes/' },
    { label: 'SIP Trunking', href: '/pricing/sip-trunking/' },
    { label: 'Phone Numbers', href: '/pricing/phone-numbers/' },
    { label: 'Calculator', href: '/pricing/calculator/' },
  ],
  markets: [
    { label: 'India', href: '/markets/in/' },
    { label: 'United Kingdom', href: '/markets/gb/' },
    { label: 'Pakistan', href: '/markets/pk/' },
    { label: 'Philippines', href: '/markets/ph/' },
    { label: 'South Africa', href: '/markets/za/' },
    { label: 'Zimbabwe', href: '/markets/zw/' },
  ],
  developers: [
    { label: 'Documentation', href: '/developers/docs/' },
    { label: 'API Reference', href: '/developers/api-reference/' },
    { label: 'SDKs', href: '/developers/sdks/' },
    { label: 'Quickstarts', href: '/developers/quickstarts/' },
    { label: 'MCP Server', href: '/developers/mcp/' },
    { label: 'Agent Skills', href: '/developers/agent-skills/' },
    { label: 'Changelog', href: '/developers/changelog/' },
    { label: 'Status', href: '/developers/status/' },
  ],
  resources: [
    { label: 'Blog', href: '/resources/blog/' },
    { label: 'Case Studies', href: '/resources/case-studies/' },
    { label: 'Benchmarks', href: '/resources/benchmarks/' },
    { label: 'Webinars', href: '/resources/webinars/' },
  ],
  company: [
    { label: 'About', href: '/company/about/' },
    { label: 'Careers', href: '/company/careers/' },
    { label: 'Security', href: '/company/security/' },
    { label: 'Legal', href: '/company/legal/' },
    { label: 'Privacy', href: '/company/legal/privacy/' },
    { label: 'Terms', href: '/company/legal/terms/' },
  ],
};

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
              Infrastructure for global voice connectivity. Retail VoIP routes, CC traffic, SIP trunking, and phone numbers — with published rates, 1s/1s billing, and no minimum commit.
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
        </Grid>

        <Grid cols={4} gap="lg" className="mb-12 lg:mb-16">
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
            <h3 className="font-semibold text-fg mb-4">Markets</h3>
            <Stack gap="sm">
              {footerLinks.markets.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-fg-secondary hover:text-fg transition-colors">
                  {link.label}
                </a>
              ))}
            </Stack>
          </div>

          <div>
            <h3 className="font-semibold text-fg mb-4">Resources</h3>
            <Stack gap="sm">
              {footerLinks.resources.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-fg-secondary hover:text-fg transition-colors">
                  {link.label}
                </a>
              ))}
            </Stack>
          </div>

          <div>
            <h3 className="font-semibold text-fg mb-4">Company</h3>
            <Stack gap="sm">
              {footerLinks.company.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-fg-secondary hover:text-fg transition-colors">
                  {link.label}
                </a>
              ))}
            </Stack>
          </div>
        </Grid>

        <div className="pt-8 border-t border-border">
          <Inline justify="between" align="center" wrap gap="md">
            <p className="text-sm text-fg-muted">
              © {new Date().getFullYear()} SkyTel Services. All rights reserved.
            </p>
            <Inline gap="lg">
              <a href="/company/legal/privacy/" className="text-sm text-fg-muted hover:text-fg transition-colors">Privacy Policy</a>
              <a href="/company/legal/terms/" className="text-sm text-fg-muted hover:text-fg transition-colors">Terms of Service</a>
              <a href="/company/legal/cookies/" className="text-sm text-fg-muted hover:text-fg transition-colors">Cookie Policy</a>
              <a href="/company/legal/acceptable-use/" className="text-sm text-fg-muted hover:text-fg transition-colors">Acceptable Use</a>
            </Inline>
          </Inline>
        </div>
      </Container>
    </footer>
  );
}