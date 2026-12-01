import { createContext, useContext, useState, type ReactNode, type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface AccordionContextValue {
  allowMultiple: boolean;
  openItems: string[];
  onToggle: (itemId: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionContext() {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('Accordion components must be used within an Accordion provider');
  }
  return context;
}

export interface AccordionProps {
  items: Array<{
    id: string;
    trigger: ReactNode;
    content: ReactNode;
    disabled?: boolean;
  }>;
  allowMultiple?: boolean;
  defaultOpen?: string[];
  className?: string;
}

export function Accordion({ items, allowMultiple = false, defaultOpen = [], className }: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(defaultOpen);

  const onToggle = (itemId: string) => {
    setOpenItems((prev) => {
      if (prev.includes(itemId)) {
        return prev.filter((id) => id !== itemId);
      }
      return allowMultiple ? [...prev, itemId] : [itemId];
    });
  };

  return (
    <AccordionContext.Provider value={{ allowMultiple, openItems, onToggle }}>
      <div className={cn('space-y-3', className)}>
        {items.map((item) => (
          <AccordionItem key={item.id} item={item} />
        ))}
      </div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps {
  item: {
    id: string;
    trigger: ReactNode;
    content: ReactNode;
    disabled?: boolean;
  };
}

function AccordionItem({ item }: AccordionItemProps) {
  const { openItems, onToggle, allowMultiple } = useAccordionContext();
  const isOpen = openItems.includes(item.id);

  return (
    <div className="accordion-item">
      <AccordionTrigger itemId={item.id} disabled={item.disabled} isOpen={isOpen}>
        {item.trigger}
      </AccordionTrigger>
      <AccordionContent itemId={item.id} isOpen={isOpen}>
        {item.content}
      </AccordionContent>
    </div>
  );
}

export interface AccordionTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  itemId: string;
  disabled?: boolean;
  isOpen: boolean;
}

export const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, itemId, disabled, isOpen, children, ...props }, ref) => {
    const { onToggle } = useAccordionContext();

    return (
      <button
        ref={ref}
        type="button"
        className={cn('accordion-trigger', className)}
        aria-expanded={isOpen}
        aria-controls={`${itemId}-content`}
        id={`${itemId}-trigger`}
        disabled={disabled}
        onClick={() => !disabled && onToggle(itemId)}
        {...props}
      >
        <span className="flex-1">{children}</span>
        <svg className="accordion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    );
  }
);

AccordionTrigger.displayName = 'AccordionTrigger';

export interface AccordionContentProps extends HTMLAttributes<HTMLDivElement> {
  itemId: string;
  isOpen: boolean;
}

export const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, itemId, isOpen, children, ...props }, ref) => (
    <div
      ref={ref}
      id={`${itemId}-content`}
      role="region"
      aria-labelledby={`${itemId}-trigger`}
      className={cn('accordion-content', isOpen && 'data-[state=open]', className)}
      data-state={isOpen ? 'open' : 'closed'}
      {...props}
    >
      <div className="pt-4">{children}</div>
    </div>
  )
);

AccordionContent.displayName = 'AccordionContent';