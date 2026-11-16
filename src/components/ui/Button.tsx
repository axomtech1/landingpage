import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-label font-medium transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary/50 active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100';

  const variants = {
    primary: 'bg-secondary-container text-on-secondary-container font-semibold hover:opacity-90 shadow-[0_0_20px_rgba(75,142,255,0.25)] hover:shadow-[0_0_30px_rgba(75,142,255,0.4)]',
    secondary: 'bg-primary-container hover:bg-surface-variant text-on-surface border border-outline-variant/40 hover:border-secondary-container/60 shadow-sm',
    outline: 'bg-transparent border border-outline-variant/60 text-on-surface hover:bg-surface-variant hover:border-secondary/40',
    ghost: 'bg-transparent text-on-surface-variant hover:text-white hover:bg-surface-variant/40',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-xs gap-1.5',
    md: 'px-6 py-2.5 text-sm gap-2',
    lg: 'px-8 py-3.5 text-base gap-2.5',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
};
