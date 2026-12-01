import { forwardRef, type HTMLAttributes, type ComponentType } from 'react';
import { cn } from '../../lib/utils';
import { Card, CardContent } from '../ui';
import { Button } from '../ui';
import { Badge } from '../ui';

export interface MachineCardProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  status: string;
  href: string;
}

export const MachineCard = forwardRef<HTMLDivElement, MachineCardProps>(
  ({ className, icon: Icon, title, description, status, href, ...props }, ref) => (
    <Card variant="bordered" className={cn('h-full flex flex-col', className)} {...props}>
      <CardContent className="p-6 flex flex-col h-full">
        <div className="w-12 h-12 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center mb-4">
          {Icon && <Icon size={24} />}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4 flex-1">{description}</p>
        <Badge variant="outline" className="w-fit mb-4">{status}</Badge>
        <Button variant="ghost" size="sm" href={href}>
          View Docs →
        </Button>
      </CardContent>
    </Card>
  )
);

MachineCard.displayName = 'MachineCard';
