import { type HTMLAttributes, type ReactNode, useState, useRef } from 'react';
import { cn } from '../../lib/utils';
import { Copy, Check } from 'lucide-react';

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLDivElement>, 'ref'> {
  language?: string;
  code: string;
  filename?: string;
  showLineNumbers?: boolean;
  highlightLines?: number[];
  tabs?: Array<{ id: string; label: string; code: string; language?: string }>;
  defaultTab?: string;
}

export function CodeBlock({
  className,
  language = 'bash',
  code,
  filename,
  showLineNumbers = false,
  highlightLines = [],
  tabs,
  defaultTab,
  ...props
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState(defaultTab || tabs?.[0]?.id || '');

  const currentCode = tabs ? tabs.find(t => t.id === activeTab)?.code || code : code;
  const currentLanguage = tabs ? tabs.find(t => t.id === activeTab)?.language || language : language;

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = currentCode.split('\n');

  return (
    <div className={cn('code-block', className)} {...props}>
      <div className="code-block-header">
        <div className="flex items-center gap-3">
          {filename && <span className="text-xs text-fg-muted font-mono">{filename}</span>}
          {tabs && tabs.length > 1 && (
            <div className="flex gap-1" role="tablist">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`${tab.id}-panel`}
                  id={`${tab.id}-trigger`}
                  className={cn(
                    'px-2 py-1 text-xs font-medium rounded-md transition-colors',
                    activeTab === tab.id
                      ? 'bg-primary/20 text-primary'
                      : 'text-fg-muted hover:text-fg'
                  )}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
          <span className="code-block-language">{currentLanguage}</span>
        </div>
        <button
          className="code-block-copy"
          onClick={copyToClipboard}
          aria-label={copied ? 'Copied!' : 'Copy to clipboard'}
        >
          {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
        </button>
      </div>
      <pre className="language-code">
        <code className={cn(`language-${currentLanguage}`)}>
          {showLineNumbers ? (
            <>
              <span className="line-numbers" aria-hidden="true">
                {lines.map((_, i) => (
                  <span key={i} className={cn(highlightLines.includes(i + 1) && 'highlight')}>
                    {i + 1}
                  </span>
                ))}
              </span>
              <span className="code-lines">
                {lines.map((line, i) => (
                  <span key={i} className={cn('line', highlightLines.includes(i + 1) && 'highlight')}>
                    {line}
                    {i < lines.length - 1 && '\n'}
                  </span>
                ))}
              </span>
            </>
          ) : (
            currentCode
          )}
        </code>
      </pre>
    </div>
  );
}

export interface CodeTabsProps {
  tabs: Array<{ id: string; label: string; code: string; language?: string }>;
  defaultTab?: string;
  className?: string;
}

export function CodeTabs({ tabs, defaultTab, className }: CodeTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id || '');

  return (
    <div className={cn(className)}>
      <div className="flex gap-1 mb-3" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={cn(
              'px-3 py-1.5 text-sm font-medium rounded-lg transition-colors',
              activeTab === tab.id
                ? 'bg-primary text-primary-fg'
                : 'text-fg-muted hover:text-fg hover:bg-muted'
            )}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <CodeBlock
        code={tabs.find(t => t.id === activeTab)?.code || ''}
        language={tabs.find(t => t.id === activeTab)?.language || 'bash'}
        showLineNumbers
      />
    </div>
  );
}