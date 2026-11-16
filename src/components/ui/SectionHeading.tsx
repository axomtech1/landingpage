import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from './Badge';

export interface SectionHeadingProps {
  badgeText?: string;
  badgeVariant?: 'primary' | 'secondary' | 'tertiary' | 'neutral';
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badgeText,
  badgeVariant = 'secondary',
  title,
  subtitle,
  centered = true,
  className,
}) => {
  return (
    <div
      className={cn(
        'mb-4 md:mb-5',
        centered ? 'text-center max-w-2xl mx-auto' : 'text-left',
        className
      )}
    >
      {badgeText && (
        <div className="mb-1.5">
          <Badge variant={badgeVariant} pulse>
            {badgeText}
          </Badge>
        </div>
      )}
      <h2 className="font-headline text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug mb-1">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};
