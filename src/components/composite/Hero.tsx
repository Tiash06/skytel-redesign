import { Container, Stack, Inline } from '/src/components/layout';
import { Button, Badge } from '/src/components/ui';
import { type ReactNode } from 'react';

export interface HeroProps {
  title: string;
  subtitle?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  badge?: string;
  metrics?: Array<{ value: string; label: string }>;
  trustLogos?: Array<{ name: string; logo?: ReactNode }>;
  illustration?: ReactNode;
  className?: string;
}

export function Hero({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  badge,
  metrics,
  trustLogos,
  illustration,
  className,
}: HeroProps) {
  return (
    <section className={`relative overflow-hidden py-16 lg:py-24 ${className}`} aria-labelledby="hero-title">
      <Container>
        <Stack gap="lg" className="max-w-4xl">
          {badge && (
            <Badge variant="outline" className="w-fit">{badge}</Badge>
          )}
          <h1 id="hero-title" className="display-lg font-display text-balance">
            {title}
          </h1>
          {subtitle && (
            <p className="lead text-pretty">{subtitle}</p>
          )}
          {(primaryCTA || secondaryCTA) && (
            <Inline gap="md" wrap>
              {primaryCTA && (
                <Button size="lg" variant="primary" href={primaryCTA.href}>
                  {primaryCTA.label}
                </Button>
              )}
              {secondaryCTA && (
                <Button size="lg" variant="secondary" href={secondaryCTA.href}>
                  {secondaryCTA.label}
                </Button>
              )}
            </Inline>
          )}
          {metrics && metrics.length > 0 && (
            <StatsBar metrics={metrics} />
          )}
          {trustLogos && trustLogos.length > 0 && (
            <div className="flex flex-wrap items-center gap-8 opacity-60 hover:opacity-100 transition-opacity" aria-label="Trusted by">
              {trustLogos.map((logo) => (
                <span key={logo.name} className="text-sm font-medium text-fg-muted">
                  {logo.logo || logo.name}
                </span>
              ))}
            </div>
          )}
        </Stack>
        {illustration && (
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block w-1/2 max-w-md">
            {illustration}
          </div>
        )}
      </Container>
    </section>
  );
}

export interface StatsBarProps {
  metrics: Array<{ value: string; label: string }>;
  className?: string;
}

export function StatsBar({ metrics, className }: StatsBarProps) {
  return (
    <Inline gap="xl" wrap className={cn('pt-4 border-t border-border/50', className)}>
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col items-start gap-1">
          <span className="display-sm font-display font-bold text-fg">{metric.value}</span>
          <span className="text-sm text-fg-muted">{metric.label}</span>
        </div>
      ))}
    </Inline>
  );
}

import { cn } from '/src/lib/utils';