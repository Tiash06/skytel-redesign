import { useState, useEffect, type ReactNode } from 'react';
import { Container, Inline, Stack } from '/src/components/layout';
import { Button } from '/src/components/ui';
import { Separator } from '/src/components/ui';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { cn } from '/src/lib/utils';

interface NavChild {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

const navigation: NavItem[] = [
  {
    label: 'Products',
    href: '/products/',
    children: [
      { label: 'Voice API', href: '/products/voice-api/', description: 'Programmatic call control & media' },
      { label: 'CC Routes', href: '/products/cc-routes/', description: 'High-CPS termination for dialers' },
      { label: 'SIP Trunking', href: '/products/sip-trunking/', description: 'Elastic channels, Teams Direct Routing' },
      { label: 'Phone Numbers', href: '/products/phone-numbers/', description: 'DID + Toll-free in 15+ markets' },
      { label: 'Enterprise Voice', href: '/products/enterprise-voice/', description: 'Cloud PBX, 50+ features' },
    ],
  },
  {
    label: 'Pricing',
    href: '/pricing/',
    children: [
      { label: 'Voice API Rates', href: '/pricing/voice-api/' },
      { label: 'CC Routes Rates', href: '/pricing/cc-routes/' },
      { label: 'SIP Trunking', href: '/pricing/sip-trunking/' },
      { label: 'Phone Numbers', href: '/pricing/phone-numbers/' },
      { label: 'Calculator', href: '/pricing/calculator/' },
    ],
  },
  {
    label: 'Markets',
    href: '/markets/',
    children: [
      { label: 'India', href: '/markets/in/' },
      { label: 'United Kingdom', href: '/markets/gb/' },
      { label: 'Pakistan', href: '/markets/pk/' },
      { label: 'Philippines', href: '/markets/ph/' },
      { label: 'South Africa', href: '/markets/za/' },
      { label: 'Zimbabwe', href: '/markets/zw/' },
    ],
  },
  { label: 'Destinations', href: '/destinations/' },
  {
    label: 'Developers',
    href: '/developers/',
    children: [
      { label: 'Documentation', href: '/developers/docs/' },
      { label: 'API Reference', href: '/developers/api-reference/' },
      { label: 'SDKs', href: '/developers/sdks/' },
      { label: 'Quickstarts', href: '/developers/quickstarts/' },
      { label: 'MCP Server', href: '/developers/mcp/' },
      { label: 'Agent Skills', href: '/developers/agent-skills/' },
    ],
  },
  {
    label: 'Resources',
    href: '/resources/',
    children: [
      { label: 'Blog', href: '/resources/blog/' },
      { label: 'Case Studies', href: '/resources/case-studies/' },
      { label: 'Benchmarks', href: '/resources/benchmarks/' },
      { label: 'Webinars', href: '/resources/webinars/' },
    ],
  },
  {
    label: 'Company',
    href: '/company/',
    children: [
      { label: 'About', href: '/company/about/' },
      { label: 'Careers', href: '/company/careers/' },
      { label: 'Security', href: '/company/security/' },
      { label: 'Legal', href: '/company/legal/' },
    ],
  },
];

export function NavigationBar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-sticky bg-bg/80 backdrop-blur-md border-b border-border" role="banner">
      <Container>
        <Inline justify="between" align="center" gap="md" className="h-16">
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center gap-2" aria-label="SkyTel Services Home">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="text-primary">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" />
                <path d="M16 6v20M6 16h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="font-display font-bold text-xl text-fg">SkyTel</span>
            </a>

            <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
              {navigation.map((item) => (
                <NavItem key={item.href} item={item} />
              ))}
            </nav>
          </div>

          <Inline align="center" gap="md" className="hidden lg:flex">
            <ThemeToggle />
            <Button variant="ghost" size="sm" href="/contact/">Contact Sales</Button>
            <Button variant="primary" size="sm" href="/signup/">Get Started</Button>
            <Button variant="ghost" size="sm" href="/portal/login/" aria-label="Sign in to portal">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
            </Button>
          </Inline>

          <MobileMenuButton />
        </Inline>
      </Container>

      <MobileMenu />
    </header>
  );
}

function NavItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <a href={item.href} className="px-3 py-2 text-sm font-medium text-fg-secondary hover:text-fg transition-colors rounded-lg">
        {item.label}
      </a>
    );
  }

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-fg-secondary hover:text-fg transition-colors rounded-lg"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {item.label}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 w-72 bg-bg border border-border rounded-xl shadow-lg p-3 animate-fade-in z-dropdown">
          {item.children.map((child) => (
            <a
              key={child.href}
              href={child.href}
              className="block px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors"
            >
              <span className="font-medium text-fg">{child.label}</span>
              {child.description && <span className="block text-xs text-fg-muted mt-0.5">{child.description}</span>}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileMenuButton() {
  const [open, setOpen] = useState(false);

  return (
    <button
      className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
      onClick={() => setOpen(!open)}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
    >
      {open ? <X size={24} /> : <Menu size={24} />}
    </button>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);

  if (!open) return null;

  return (
    <div id="mobile-menu" className="lg:hidden fixed inset-0 z-modal bg-bg border-t border-border animate-slide-down" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <Container className="py-8">
        <Stack gap="lg">
          <nav role="navigation" aria-label="Mobile main navigation">
            <Stack gap="sm">
              {navigation.map((item) => (
                <MobileNavItem key={item.href} item={item} />
              ))}
            </Stack>
          </nav>

          <Separator />

          <Inline gap="md" wrap className="pt-4">
            <ThemeToggle />
            <Button variant="ghost" size="sm" className="w-full sm:w-auto" onClick={() => setOpen(false)} href="/contact/">Contact Sales</Button>
            <Button variant="primary" size="sm" className="w-full sm:w-auto" onClick={() => setOpen(false)} href="/signup/">Get Started</Button>
            <Button variant="ghost" size="sm" className="w-full sm:w-auto" onClick={() => setOpen(false)} href="/portal/login/">Sign In</Button>
          </Inline>
        </Stack>
      </Container>
    </div>
  );
}

function MobileNavItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <a href={item.href} onClick={() => setOpen(false)} className="block px-4 py-3 text-base font-medium text-fg hover:bg-muted rounded-lg transition-colors">
        {item.label}
      </a>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-3 text-base font-medium text-fg hover:bg-muted rounded-lg transition-colors"
        aria-expanded={open}
      >
        {item.label}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={cn('transition-transform', open && 'rotate-180')}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <Stack gap="sm" className="pl-4 mt-2 border-l-2 border-border/50">
          {item.children.map((child) => (
            <a key={child.href} href={child.href} onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-fg-secondary hover:text-fg rounded-lg transition-colors">
              {child.label}
              {child.description && <span className="block text-xs text-fg-muted">{child.description}</span>}
            </a>
          ))}
        </Stack>
      )}
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(saved === 'dark' || (!saved && prefersDark));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="p-2 rounded-lg hover:bg-muted transition-colors"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark}
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}