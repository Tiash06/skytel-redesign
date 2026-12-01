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
        'group p-6 rounded-xl bg-white border border-border/50 hover:border-brand-500/50 transition-colors',
        className
      )}
      {...props}
    >
      <div className={cn('w-12 h-12 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors')}>
        {Icon && <Icon size={24} />}
      </div>
      <h3 className={cn('text-lg font-semibold text-foreground mb-2')}>{title}</h3>
      <p className={cn('text-muted-foreground text-base leading-relaxed')}>{description}</p>
      {children}
    </div>
  )
);

FeatureCard.displayName = 'FeatureCard';
