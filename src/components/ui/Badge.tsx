import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'destructive' | 'success' | 'warning' | 'info' | 'primary';
  size?: 'sm' | 'md' | 'lg';
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const variantStyles = {
      default: 'badge badge-default',
      outline: 'badge badge-outline',
      destructive: 'badge badge-destructive',
      success: 'badge badge-success',
      warning: 'badge badge-warning',
      info: 'badge badge-info',
      primary: 'badge badge-primary',
    };

    const sizeStyles = {
      sm: 'px-2 py-0.5 text-[0.625rem]',
      md: 'px-2 py-1 text-xs',
      lg: 'px-3 py-1.5 text-sm',
    };

    return (
      <span
        ref={ref}
        className={cn('badge', variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';