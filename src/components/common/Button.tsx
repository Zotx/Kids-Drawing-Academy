import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-sky-brand text-white hover:bg-sky-deep border border-transparent shadow-sm',
  secondary: 'bg-surface text-ink hover:bg-paper-warm border border-line-strong',
  accent: 'bg-marigold-bright text-ink hover:bg-[#eab308] border border-transparent shadow-sm',
  danger: 'bg-coral text-white hover:bg-[#be123c] border border-transparent',
  ghost: 'bg-transparent text-ink-muted hover:text-ink hover:bg-paper-warm border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-3.5 text-sm rounded-xl gap-1.5',
  md: 'min-h-[44px] px-5 text-sm sm:text-[15px] rounded-xl gap-2',
  lg: 'min-h-[52px] px-7 text-base rounded-2xl gap-2.5',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center font-semibold whitespace-nowrap transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
