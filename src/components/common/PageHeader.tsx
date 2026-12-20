import type { ReactNode } from 'react';

interface PageHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export function PageHeader({ kicker, title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
      <div className="space-y-2 max-w-2xl">
        {kicker && (
          <p className="text-sm font-semibold text-sky-deep tracking-wide">{kicker}</p>
        )}
        <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-tight text-ink">
          {title}
        </h1>
        {subtitle && (
          <p className="text-base sm:text-lg text-ink-muted leading-relaxed">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
