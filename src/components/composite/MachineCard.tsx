import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Card, CardContent } from '../ui';
import { Button } from '../ui';

export interface MachineCardProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  icon: ReactNode;
  endpoint: string;
  docsUrl: string;
}

export const MachineCard = forwardRef<HTMLDivElement, MachineCardProps>(
  ({ className, title, description, icon, endpoint, docsUrl, ...props }, ref) => (
    <Card variant="bordered" className={cn('h-full flex flex-col', className)} {...props}>
      <CardContent className="p-6 flex flex-col h-full">
        <div className="w-12 h-12 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center mb-4">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4 flex-1">{description}</p>
        <div className="mb-4 p-3 bg-bg-secondary rounded font-mono text-xs text-brand-600 break-all">
          {endpoint}
        </div>
        <Button variant="ghost" asChild size="sm">
          <a href={docsUrl}>View Docs →</a>
        </Button>
      </CardContent>
    </Card>
  )
);

MachineCard.displayName = 'MachineCard';
