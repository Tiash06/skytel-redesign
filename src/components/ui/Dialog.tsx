import { forwardRef, type HTMLAttributes, type ReactNode, useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';
import { X } from 'lucide-react';

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Dialog({ open, onOpenChange, title, description, children, className }: DialogProps) {
  if (!open) return null;

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onOpenChange(false);
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onOpenChange]);

  return (
    <>
      <div className="dialog-overlay" onClick={() => onOpenChange(false)} aria-hidden="true" />
      <div className={cn('dialog-content', className)} role="dialog" aria-modal="true" aria-labelledby={title ? 'dialog-title' : undefined} aria-describedby={description ? 'dialog-description' : undefined}>
        {(title || description) && (
          <div className="dialog-header">
            {title && <h2 id="dialog-title" className="dialog-title">{title}</h2>}
            {description && <p id="dialog-description" className="dialog-description">{description}</p>}
          </div>
        )}
        <div className="dialog-body">{children}</div>
        <button
          className="dialog-close"
          onClick={() => onOpenChange(false)}
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>
      </div>
    </>
  );
}

export interface DialogTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function DialogTrigger({ children, ...props }: DialogTriggerProps) {
  return <button {...props}>{children}</button>;
}

export interface DialogContentProps extends HTMLAttributes<HTMLDivElement> {}

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('dialog-body', className)} {...props}>
      {children}
    </div>
  )
);

DialogContent.displayName = 'DialogContent';

export interface DialogHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export const DialogHeader = forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('dialog-header', className)} {...props}>
      {children}
    </div>
  )
);

DialogHeader.displayName = 'DialogHeader';

export interface DialogFooterProps extends HTMLAttributes<HTMLDivElement> {}

export const DialogFooter = forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('dialog-footer', className)} {...props}>
      {children}
    </div>
  )
);

DialogFooter.displayName = 'DialogFooter';

export interface DialogTitleProps extends HTMLAttributes<HTMLHeadingElement> {}

export const DialogTitle = forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, children, ...props }, ref) => (
    <h2 ref={ref} className={cn('dialog-title', className)} {...props}>
      {children}
    </h2>
  )
);

DialogTitle.displayName = 'DialogTitle';

export interface DialogDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

export const DialogDescription = forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
  ({ className, children, ...props }, ref) => (
    <p ref={ref} className={cn('dialog-description', className)} {...props}>
      {children}
    </p>
  )
);

DialogDescription.displayName = 'DialogDescription';

export interface DialogCloseProps extends HTMLAttributes<HTMLButtonElement> {}

export const DialogClose = forwardRef<HTMLButtonElement, DialogCloseProps>(
  ({ className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn('dialog-close', className)}
      {...props}
    >
      {children || <X size={18} />}
    </button>
  )
);

DialogClose.displayName = 'DialogClose';