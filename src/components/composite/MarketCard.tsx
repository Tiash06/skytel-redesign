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
        'p-4 rounded-lg bg-white text-slate-900 border border-slate-200 text-center hover:border-brand-500/50 transition-colors dark:bg-slate-900/90 dark:text-slate-100 dark:border-slate-800',
        className
      )}
      {...props}
    >
      {flag && <span className="mb-2 block"><Flag code={flag} /></span>}
      <span className="font-medium text-slate-900 dark:text-slate-100">{name}</span>
    </div>
  )
);

MarketCard.displayName = 'MarketCard';
