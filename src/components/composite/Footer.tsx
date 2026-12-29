import { Container, Inline } from '../layout';
import { siteFacts } from '../../data/site-facts';
import { footerNav } from '../../data/nav';

function FooterColumn({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-semibold text-fg mb-4">{title}</h3>
      <div className="flex flex-col gap-1.5">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="block text-sm leading-5 text-fg-secondary hover:text-fg transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border" role="contentinfo">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div>
            <a href="/" className="flex items-center gap-2 mb-5" aria-label="Skytel Digicom Home">
              <span className="skytel-logo-badge">
                <img src="/images/skytel-logo.png" alt="Skytel Digicom" className="skytel-logo" width="256" height="88" />
              </span>
            </a>
            <p className="text-sm text-fg-secondary mb-5">
              Global voice and messaging infrastructure: retail VoIP routes, CC traffic, SIP trunking, numbers and WhatsApp APIs with published rates and no minimum commitment.
            </p>
            <p className="text-sm text-fg-secondary mb-1">
              Email: <a href={`mailto:${siteFacts.contact.salesEmail}`} className="underline hover:text-fg">{siteFacts.contact.salesEmail}</a>
            </p>
            <p className="text-sm text-fg-secondary mb-1">
              US / International: <a href="tel:+13212000018" className="underline hover:text-fg">+1-321-200-0018</a>
            </p>
            <p className="text-sm text-fg-secondary mb-3">
              Singapore HQ: <a href="tel:+6531630472" className="underline hover:text-fg">+65-316-30472</a>
            </p>
            <p className="text-sm text-fg-secondary">
              {siteFacts.contact.legalEntity}<br />
              {siteFacts.contact.address}
            </p>
          </div>
          <FooterColumn title="Products" links={footerNav.products} />
          <FooterColumn title="Solutions" links={footerNav.solutions} />
          <FooterColumn title="Developers" links={footerNav.developers} />
          <FooterColumn title="Resources" links={footerNav.resources} />
          <FooterColumn title="Legal & Company" links={footerNav.company} />
        </div>

        <div className="pt-8 border-t border-border">
          <Inline justify="between" align="center" wrap gap="md">
            <p className="text-sm text-fg-muted">
              © 2013–2026 Skytel Digicom Pte. Ltd. All rights reserved.
            </p>
            <Inline gap="lg">
              <a href={siteFacts.cta.primaryHref} className="text-sm text-fg-muted hover:text-fg transition-colors">{siteFacts.cta.primaryLabel}</a>
              <a href={siteFacts.cta.secondaryHref} className="text-sm text-fg-muted hover:text-fg transition-colors">{siteFacts.cta.secondaryLabel}</a>
              <a href="#" className="text-sm text-fg-muted hover:text-fg transition-colors" aria-label="Back to top">Back to top ↑</a>
            </Inline>
          </Inline>
        </div>
      </Container>
    </footer>
  );
}
