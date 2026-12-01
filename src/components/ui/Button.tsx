import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'destructive' | 'ghost' | 'link' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  loading?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  asChild?: boolean;
  href?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      iconLeft,
      iconRight,
      disabled,
      href,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'btn';
    const variantStyles = `btn-${variant}`;
    const sizeStyles = `btn-${size}`;
    const widthStyles = fullWidth ? 'btn-full' : '';
    const loadingStyles = loading ? 'btn-loading' : '';

    const isLink = !!href;

    if (isLink) {
      const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a
          href={href}
          className={cn(baseStyles, variantStyles, sizeStyles, widthStyles, loadingStyles, className)}
          aria-disabled={disabled || loading}
          aria-busy={loading}
          tabIndex={disabled || loading ? -1 : undefined}
          onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
            if (disabled || loading) e.preventDefault();
          }}
          {...anchorProps}
        >
          {loading ? null : iconLeft}
          {children}
          {loading ? null : iconRight}
        </a>
      );
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles, sizeStyles, widthStyles, loadingStyles, className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading ? null : iconLeft}
        {children}
        {loading ? null : iconRight}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };