import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info';
  title?: string;
  description?: ReactNode;
  action?: ReactNode;
  onClose?: () => void;
}

export const Toast = forwardRef<HTMLDivElement, ToastProps>(
  ({ className, variant = 'default', title, description, action, onClose, children, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      aria-live="polite"
      className={cn('toast', `toast-${variant}`, className)}
      {...props}
    >
      <div className="flex-1 min-w-0">
        {title && <div className="toast-title">{title}</div>}
        {(description || children) && <div className="toast-description">{description || children}</div>}
      </div>
      {action && <div className="flex-shrink-0 ml-4">{action}</div>}
      {onClose && (
        <button
          type="button"
          className="toast-close"
          onClick={onClose}
          aria-label="Dismiss notification"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  )
);

Toast.displayName = 'Toast';

export interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  return (
    <div className="fixed bottom-6 right-6 z-toast flex flex-col gap-3 pointer-events-none" id="toast-container">
      {children}
    </div>
  );
}