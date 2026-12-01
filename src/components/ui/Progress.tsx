import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, max = 100, indeterminate = false, size = 'md', showLabel = false, ...props }, ref) => {
    const percentage = indeterminate ? undefined : Math.min(100, Math.max(0, (value / max) * 100));

    const sizeStyles = {
      sm: 'h-1',
      md: 'h-1.5',
      lg: 'h-3',
    };

    return (
      <div ref={ref} className={cn('progress', sizeStyles[size], className)} role="progressbar" aria-valuenow={indeterminate ? undefined : percentage} aria-valuemin={0} aria-valuemax={100} {...props}>
        <div
          className={cn('progress-bar', indeterminate && 'progress-indeterminate')}
          style={{ width: percentage !== undefined ? `${percentage}%` : undefined } as React.CSSProperties}
        />
      </div>
    );
  }
);

Progress.displayName = 'Progress';