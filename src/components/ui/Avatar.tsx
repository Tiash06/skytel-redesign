import React, { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, fallback, size = 'md', shape = 'circle', ...props }, ref) => {
    const sizeStyles = {
      sm: 'avatar-sm',
      md: 'avatar-md',
      lg: 'avatar-lg',
      xl: 'avatar-xl',
    };

    const shapeStyles = {
      circle: 'rounded-full',
      square: 'rounded-lg',
    };

    return (
      <div
        ref={ref}
        className={cn('avatar', sizeStyles[size], shapeStyles[shape], className)}
        {...props}
      >
        {src ? (
          <img src={src} alt={alt || ''} className="avatar-img" />
        ) : (
          <div className="avatar-fallback">{fallback}</div>
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  max?: number;
  overlap?: number;
}

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, max = 5, overlap = -8, children, ...props }, ref) => {
    const avatars = React.Children.toArray(children).slice(0, max);

    return (
      <div ref={ref} className={cn('flex -space-x-2', className)} {...props}>
        {avatars.map((child, index) => (
          <div key={index} style={{ zIndex: max - index, marginLeft: index === 0 ? 0 : overlap }} className="relative">
            {child}
          </div>
        ))}
        {React.Children.count(children) > max && (
          <div
            className={cn('avatar avatar-md bg-primary text-primary-fg font-medium')}
            style={{ zIndex: 0, marginLeft: overlap }}
          >
            +{React.Children.count(children) - max}
          </div>
        )}
      </div>
    )
  }
);

AvatarGroup.displayName = 'AvatarGroup';