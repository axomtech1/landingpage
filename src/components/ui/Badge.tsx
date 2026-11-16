import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'tertiary' | 'secondary' | 'neutral';
  pulse?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'secondary',
  pulse = false,
  className,
  icon,
}) => {
  const variantStyles = {
    secondary: 'bg-secondary-container/15 text-secondary border-secondary-container/30',
    tertiary: 'bg-tertiary/15 text-tertiary border-tertiary/30',
    primary: 'bg-primary-container text-primary border-outline-variant/40',
    neutral: 'bg-surface-container-high text-on-surface-variant border-outline-variant/30',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-label font-medium shadow-sm',
        variantStyles[variant],
        className
      )}
    >
      {pulse && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            variant === 'tertiary' ? 'bg-tertiary pulse-green' : 'bg-secondary'
          )}
        />
      )}
      {icon}
      <span>{children}</span>
    </div>
  );
};
