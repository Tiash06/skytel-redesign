import { forwardRef, type HTMLAttributes, type ComponentType } from 'react';
import { cn } from '../../lib/utils';

export interface FeatureCardProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
}

export const FeatureCard = forwardRef<HTMLDivElement, FeatureCardProps>(
  ({ className, icon: Icon, title, description, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'group p-6 rounded-xl bg-white text-slate-900 border border-slate-200 hover:border-brand-500/50 transition-colors dark:bg-slate-900/90 dark:text-slate-100 dark:border-slate-800',
        className
      )}
      {...props}
    >
      <div className={cn('w-12 h-12 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors')}>
        {Icon && <Icon size={24} />}
      </div>
      <h3 className={cn('text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2')}>{title}</h3>
      <p className={cn('text-slate-700 dark:text-slate-300 text-base leading-relaxed')}>{description}</p>
      {children}
    </div>
  )
);

FeatureCard.displayName = 'FeatureCard';
