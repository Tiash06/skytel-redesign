import { forwardRef, type HTMLAttributes, type ComponentType } from 'react';
import { cn } from '../../lib/utils';
import { Card, CardContent } from '../ui';
import { Button } from '../ui';
import { Badge } from '../ui';

export interface QuickstartCardProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  language: string;
  time: string;
  href: string;
}

export const QuickstartCard = forwardRef<HTMLDivElement, QuickstartCardProps>(
  ({ className, icon: Icon, title, description, language, time, href, ...props }, ref) => (
    <Card variant="bordered" className={cn('h-full flex flex-col', className)} {...props}>
      <CardContent className="p-6 flex flex-col h-full">
        <div className="w-12 h-12 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center mb-4">
          {Icon && <Icon size={24} />}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4 flex-1">{description}</p>
        <div className="flex gap-2 mb-4">
          <Badge variant="outline" className="text-xs">{language}</Badge>
          <Badge variant="outline" className="text-xs">{time}</Badge>
        </div>
        <Button variant="ghost" size="sm" href={href}>
          View Guide →
        </Button>
      </CardContent>
    </Card>
  )
);

QuickstartCard.displayName = 'QuickstartCard';
