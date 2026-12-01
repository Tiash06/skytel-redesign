import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '../ui';
import { cn } from '../../lib/utils';

export interface CTABarProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
}

export const CTABar = forwardRef<HTMLDivElement, CTABarProps>(
  ({ className, title, description, primaryCTA, secondaryCTA, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl bg-brand-900 p-8 md:p-12 text-center',
        className
      )}
      {...props}
    >
      <h2 className={cn('display-sm text-white mb-3')}>{title}</h2>
      <p className={cn('lead text-brand-200 mb-8 max-w-2xl mx-auto')}>{description}</p>
      <div className={cn('flex flex-col sm:flex-row gap-4 justify-center')}>
        <Button size="lg" href={primaryCTA.href}>
          {primaryCTA.label}
        </Button>
        {secondaryCTA && (
          <Button size="lg" variant="outline" href={secondaryCTA.href}>
            {secondaryCTA.label}
          </Button>
        )}
      </div>
    </div>
  )
);

CTABar.displayName = 'CTABar';
