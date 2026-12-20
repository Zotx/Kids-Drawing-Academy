import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '', ...rest }: CardProps) {
  return (
    <div
      className={`bg-surface border border-line rounded-3xl transition-shadow duration-200 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
