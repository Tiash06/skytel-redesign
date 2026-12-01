import { createContext, useContext, useState, type ReactNode, type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

interface TabsContextValue {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within a Tabs provider');
  }
  return context;
}

export interface TabsProps {
  defaultIndex?: number;
  tabs: Array<{ id: string; label: string; panel: ReactNode; disabled?: boolean }>;
  onChange?: (tabId: string) => void;
  className?: string;
}

export function Tabs({ defaultIndex = 0, tabs, onChange, className }: TabsProps) {
  const [activeTab, setActiveTab] = useState(tabs[defaultIndex]?.id || '');

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  return (
    <TabsContext.Provider value={{ activeTab, onTabChange: handleTabChange }}>
      <div className={cn(className)}>
        <div className="tabs-list" role="tablist" aria-label="Tabs">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.id} tabId={tab.id} disabled={tab.disabled}>
              {tab.label}
            </TabsTrigger>
          ))}
        </div>
        <div className="tabs-panels">
          {tabs.map((tab) => (
            <TabsPanel key={tab.id} tabId={tab.id}>
              {tab.panel}
            </TabsPanel>
          ))}
        </div>
      </div>
    </TabsContext.Provider>
  );
}

export interface TabsTriggerProps extends HTMLAttributes<HTMLButtonElement> {
  tabId: string;
  disabled?: boolean;
}

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, tabId, disabled, children, ...props }, ref) => {
    const { activeTab, onTabChange } = useTabsContext();
    const isActive = activeTab === tabId;

    return (
      <button
        ref={ref}
        role="tab"
        aria-selected={isActive}
        aria-controls={`${tabId}-panel`}
        id={`${tabId}-trigger`}
        tabIndex={isActive ? 0 : -1}
        disabled={disabled}
        className={cn('tabs-trigger', isActive && 'data-[state=active]', disabled && 'disabled', className)}
        onClick={() => !disabled && onTabChange(tabId)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

TabsTrigger.displayName = 'TabsTrigger';

export interface TabsPanelProps extends HTMLAttributes<HTMLDivElement> {
  tabId: string;
}

export const TabsPanel = forwardRef<HTMLDivElement, TabsPanelProps>(
  ({ className, tabId, children, ...props }, ref) => {
    const { activeTab } = useTabsContext();
    const isActive = activeTab === tabId;

    if (!isActive) return null;

    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${tabId}-panel`}
        aria-labelledby={`${tabId}-trigger`}
        className={cn('tabs-content', className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

TabsPanel.displayName = 'TabsPanel';