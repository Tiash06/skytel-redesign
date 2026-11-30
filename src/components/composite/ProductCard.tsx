import { Card, CardContent } from '/src/components/ui';
import { Badge } from '/src/components/ui';
import { type ReactNode } from 'react';

export interface ProductCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  price: string;
  href: string;
  features?: string[];
  badge?: string;
  className?: string;
}

export function ProductCard({ icon, title, description, price, href, features, badge, className }: ProductCardProps) {
  return (
    <Card variant="bordered" className={cn('h-full transition-all hover:shadow-lg', className)}>
      <CardContent className="flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-primary/10 rounded-xl text-primary">
            {icon}
          </div>
          {badge && <Badge variant="outline" className="self-start">{badge}</Badge>}
        </div>
        <h3 className="text-xl font-semibold text-fg mb-2">{title}</h3>
        <p className="text-fg-secondary mb-4 flex-1">{description}</p>
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-2xl font-bold text-fg">{price}</span>
          <span className="text-sm text-fg-muted">/min</span>
        </div>
        {features && features.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {features.map((feature) => (
              <Badge key={feature} variant="outline" className="text-xs">{feature}</Badge>
            ))}
          </div>
        )}
        <a
          href={href}
          className="btn btn-primary btn-md btn-full mt-auto"
        >
          Explore →
        </a>
      </CardContent>
    </Card>
  );
}

import { cn } from '/src/lib/utils';