import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';
import { Flag } from '../ui/Flag';

export interface MarketCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  flag?: string;
}

export const MarketCard = forwardRef<HTMLDivElement, MarketCardProps>(
  ({ className, name, flag, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'p-4 rounded-lg bg-white surface-light border border-border/50 text-center hover:border-brand-500/50 transition-colors',
        className
      )}
      {...props}
    >
      {flag && <span className="mb-2 block"><Flag code={flag} /></span>}
      <span className="font-medium text-fg">{name}</span>
    </div>
  )
);

MarketCard.displayName = 'MarketCard';
