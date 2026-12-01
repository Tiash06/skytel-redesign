import { forwardRef, type HTMLAttributes, type ReactNode, useState, useRef, useEffect } from 'react';
import { cn } from '../../lib/utils';

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  delay?: number;
  className?: string;
}

export function Tooltip({ content, children, side = 'top', align = 'center', delay = 200, className }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const show = () => {
    timeoutRef.current = setTimeout(() => setVisible(true), delay);
  };

  const hide = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const positionStyles = {
    '--side': side,
    '--align': align,
  } as React.CSSProperties;

  if (!visible) {
    return (
      <span
        ref={triggerRef}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        tabIndex={0}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      ref={triggerRef}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      tabIndex={0}
    >
      {children}
      <div
        ref={tooltipRef}
        className={cn('tooltip', className)}
        style={positionStyles}
        role="tooltip"
        aria-hidden="true"
      >
        {content}
      </div>
    </span>
  );
}

export interface TooltipTriggerProps extends HTMLAttributes<HTMLSpanElement> {}

export const TooltipTrigger = forwardRef<HTMLSpanElement, TooltipTriggerProps>(
  ({ className, children, ...props }, ref) => (
    <span ref={ref} className={cn(className)} {...props}>
      {children}
    </span>
  )
);

TooltipTrigger.displayName = 'TooltipTrigger';

export interface TooltipContentProps extends HTMLAttributes<HTMLDivElement> {}

export const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('tooltip', className)} {...props}>
      {children}
    </div>
  )
);

TooltipContent.displayName = 'TooltipContent';