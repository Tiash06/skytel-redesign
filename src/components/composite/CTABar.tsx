import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '../ui';
import { cn } from '../../lib/utils';

export interface CTABarProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  primaryCTALabel?: string;
  primaryCTAHref?: string;
  secondaryCTALabel?: string;
  secondaryCTAHref?: string;
}

export const CTABar = forwardRef<HTMLDivElement, CTABarProps>(
  ({ className, title, description, primaryCTALabel, primaryCTAHref, secondaryCTALabel, secondaryCTAHref, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl bg-brand-900 p-8 md:p-12 text-center',
        className,
        'text-brand-200'
      )}
      {...props}
    >
      <h2 className={cn('display-sm text-white mb-3')}>{title}</h2>
      <p className={cn('lead lead-text-brand-200 mb-8 max-w-2xl mx-auto')}>{description}</p>
      <div className={cn('flex flex-col sm:flex-row gap-4 justify-center')}>
        {primaryCTALabel && primaryCTAHref && (
          <Button size="lg" href={primaryCTAHref}>{primaryCTALabel}</Button>
        )}
        {secondaryCTALabel && secondaryCTAHref && (
          <Button size="lg" variant="secondary" href={secondaryCTAHref}>{secondaryCTALabel}</Button>
        )}
      </div>
    </div>
  )
);

CTABar.displayName = 'CTABar';
