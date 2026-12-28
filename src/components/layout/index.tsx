import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'narrow' | 'wide';
  class?: string;
}

export function Container({ className, class: htmlClass, size = 'default', children, ...props }: ContainerProps) {
  const sizeStyles = {
    default: 'container',
    narrow: 'container container-narrow',
    wide: 'container container-wide',
  };

  return (
    <div className={cn(sizeStyles[size], className, htmlClass)} {...props}>
      {children}
    </div>
  );
}

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  class?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  as?: 'div' | 'section' | 'article' | 'header' | 'footer' | 'main' | 'aside' | 'nav';
}

export function Stack({ className, class: htmlClass, size = 'md', gap, as: Component = 'div', children, ...props }: StackProps) {
  const sizeStyles = {
    sm: 'stack-sm',
    md: 'stack',
    lg: 'stack-lg',
    xl: 'stack-xl',
  };

  const gapStyles = {
    sm: 'gap-3',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-12',
  };

  return (
    <Component className={cn('stack', sizeStyles[size], gap && gapStyles[gap], className, htmlClass)} style={{ '--stack-gap': gap ? `var(--space-${gap === 'sm' ? 3 : gap === 'md' ? 4 : gap === 'lg' ? 6 : 8})` : undefined } as React.CSSProperties} {...props}>
      {children}
    </Component>
  );
}

export interface InlineProps extends HTMLAttributes<HTMLDivElement> {
  class?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  align?: 'start' | 'center' | 'end' | 'stretch';
  wrap?: boolean;
  as?: 'div' | 'nav' | 'header' | 'footer';
}

export function Inline({ className, class: htmlClass, size = 'md', gap, justify = 'start', align = 'center', wrap = false, as: Component = 'div', children, ...props }: InlineProps) {
  const sizeStyles = {
    sm: 'inline-sm',
    md: 'inline',
    lg: 'inline-lg',
    xl: 'inline-xl',
  };

  const gapStyles = {
    sm: 'gap-3',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-12',
  };

  const justifyStyles = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
  };

  const alignStyles = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  return (
    <Component
      className={cn(
        'inline flex',
        sizeStyles[size],
        gap && gapStyles[gap],
        justifyStyles[justify],
        alignStyles[align],
        wrap && 'flex-wrap',
        className,
        htmlClass
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  class?: string;
  cols?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  responsive?: boolean;
}

export function Grid({ className, class: htmlClass, cols = 3, gap = 'md', responsive = true, children, ...props }: GridProps) {
  const gapStyles = {
    sm: 'gap-3',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-12',
  };

  const colStyles = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
  };
  const responsiveColStyles = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div
      className={cn(
        'grid',
        responsive ? responsiveColStyles[cols] : colStyles[cols],
        gapStyles[gap],
        className,
        htmlClass
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface ClusterProps extends HTMLAttributes<HTMLDivElement> {
  class?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  justify?: 'start' | 'center' | 'end' | 'between';
  align?: 'start' | 'center' | 'end' | 'stretch';
}

export function Cluster({ className, class: htmlClass, size = 'md', justify = 'start', align = 'center', children, ...props }: ClusterProps) {
  const sizeStyles = {
    sm: 'cluster-sm',
    md: 'cluster',
    lg: 'cluster-lg',
    xl: 'cluster-xl',
  };

  const justifyStyles = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
  };

  const alignStyles = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  return (
    <div
      className={cn(
        'cluster flex flex-wrap',
        sizeStyles[size],
        justifyStyles[justify],
        alignStyles[align],
        className,
        htmlClass
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface SidebarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  class?: string;
  sidebar: ReactNode;
  main: ReactNode;
  sidebarWidth?: string;
}

export function Sidebar({ className, class: htmlClass, sidebar, main, sidebarWidth = '280px', ...props }: SidebarProps) {
  return (
    <div
      className={cn('sidebar', className, htmlClass)}
      style={{ gridTemplateColumns: `${sidebarWidth} 1fr` } as React.CSSProperties}
      {...props}
    >
      <aside>{sidebar}</aside>
      <main>{main}</main>
    </div>
  );
}

export interface CoverProps extends HTMLAttributes<HTMLDivElement> { class?: string; }

export function Cover({ className, class: htmlClass, children, ...props }: CoverProps) {
  return (
    <div className={cn('cover', className, htmlClass)} {...props}>
      {children}
    </div>
  );
}

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  class?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function Section({ className, class: htmlClass, size = 'md', children, ...props }: SectionProps) {
  const sizeStyles = {
    sm: 'section-sm',
    md: 'section',
    lg: 'section-lg',
    xl: 'section-xl',
  };

  return (
    <section className={cn(sizeStyles[size], className, htmlClass)} {...props}>
      {children}
    </section>
  );
}