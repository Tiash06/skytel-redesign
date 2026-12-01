import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Card, CardContent } from '../ui';
import { Button } from '../ui';

export interface QuickstartCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  icon: ReactNode;
  steps: string[];
  githubUrl: string;
  docsUrl: string;
}

export const QuickstartCard = forwardRef<HTMLDivElement, QuickstartCardProps>(
  ({ className, title, description, icon, steps, githubUrl, docsUrl, ...props }, ref) => (
    <Card variant="bordered" className={cn('h-full flex flex-col', className)} {...props}>
      <CardContent className="p-6 flex flex-col h-full">
        <div className="w-12 h-12 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center mb-4">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4 flex-1">{description}</p>
        <ol className="space-y-2 mb-6 flex-1 text-sm">
          {steps.map((step, i) => (
            <li key={i} className="text-muted-foreground flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-600 text-xs flex items-center justify-center font-semibold flex-shrink-0">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <div className="flex gap-2">
          <Button variant="outline" asChild size="sm">
            <a href={githubUrl}>GitHub</a>
          </Button>
          <Button variant="ghost" asChild size="sm">
            <a href={docsUrl}>Docs</a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
);

QuickstartCard.displayName = 'QuickstartCard';
