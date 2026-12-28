import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Button } from '../ui';
import { ArrowRight } from 'lucide-react';
import { Container, Inline } from '../layout';

export interface HeroProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  primaryCTALabel?: string;
  primaryCTAHref?: string;
  secondaryCTALabel?: string;
  secondaryCTAHref?: string;
  children?: ReactNode;
}

export const Hero = forwardRef<HTMLDivElement, HeroProps>(
  (
    {
      className,
      title,
      description,
      primaryCTALabel,
      primaryCTAHref,
      secondaryCTALabel,
      secondaryCTAHref,
      children,
      ...props
    },
    ref
  ) => (
    <section ref={ref} className={cn('section-xl deep-navy-hero', className)} {...props}>
      <Container className="text-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className={cn('display-lg text-fg mb-6')}>{title}</h1>
        <p className={cn('lead text-fg-muted mb-10 max-w-3xl mx-auto')}>{description}</p>
        {children}
        {(primaryCTALabel && primaryCTAHref) || (secondaryCTALabel && secondaryCTAHref) ? (
          <Inline justify="center" gap="md" wrap className="mt-4">
            {primaryCTALabel && primaryCTAHref && (
              <Button size="lg" variant="primary" href={primaryCTAHref}>
                {primaryCTALabel}
                <ArrowRight size={18} className="ml-2" />
              </Button>
            )}
            {secondaryCTALabel && secondaryCTAHref && (
              <Button size="lg" variant="secondary" href={secondaryCTAHref}>
                {secondaryCTALabel}
              </Button>
            )}
          </Inline>
        ) : null}
      </Container>
    </section>
  )
);

Hero.displayName = 'Hero';
