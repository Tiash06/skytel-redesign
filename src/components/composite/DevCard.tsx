import { Check } from 'lucide-react';
import { forwardRef, type HTMLAttributes, type ComponentType } from 'react';
import { cn } from '../../lib/utils';
import { Card, CardContent } from '../ui';

export interface DevCardProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  href: string;
  features: string[];
}

export const DevCard = forwardRef<HTMLDivElement, DevCardProps>(
  ({ className, icon: Icon, title, description, href, features, ...props }, ref) => (
    <Card variant="bordered" className={cn('h-full flex flex-col', className)} {...props}>
      <CardContent className="p-6 flex flex-col h-full">
        <div className="w-12 h-12 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center mb-4">
          {Icon && <Icon size={24} />}
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4 flex-1">{description}</p>
        <ul className="space-y-2 mb-6 flex-1">
          {features.map((feature, i) => (
            <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
              <Check size={16} />
              {feature}
            </li>
          ))}
        </ul>
        <a href={href} className="text-brand-600 hover:text-brand-700 font-medium text-sm">
          Read Docs →
        </a>
      </CardContent>
    </Card>
  )
);

DevCard.displayName = 'DevCard';
