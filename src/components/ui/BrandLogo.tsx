import React, { useId } from 'react';

interface BrandMarkProps {
  className?: string;
}

interface BrandLogoProps {
  className?: string;
  showTagline?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'h-10 w-10' }) => {
  const gradientId = useId();
  const leafGradientId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="14" y1="52" x2="52" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#39D98A" />
          <stop offset="1" stopColor="#2F7BFF" />
        </linearGradient>
        <linearGradient id={leafGradientId} x1="24" y1="49" x2="38" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#79D74F" />
          <stop offset="1" stopColor="#2D9444" />
        </linearGradient>
      </defs>

      <rect x="6" y="6" width="52" height="52" rx="16" fill="rgba(16,20,21,0.94)" stroke="rgba(255,255,255,0.12)" />
      <path d="M32 14L16 50H24.6L28.7 41.3H35.4L39.4 50H48L32 14Z" fill={`url(#${gradientId})`} />
      <path d="M32 24.8L28.8 32.8H35.1L32 24.8Z" fill="#101415" />
      <path d="M25.7 35H38.2" stroke="#F5F7F8" strokeWidth="3.4" strokeLinecap="round" />
      <path
        d="M37.5 20.4C41.7 18.8 46 19.8 49.2 23C52.2 26.1 53.7 30.3 53.3 34.6C52.1 33.3 50.6 32.6 48.9 32.6C48.1 36.6 45.3 39.8 40.7 41.5"
        fill="none"
        stroke="#E0E3E5"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M31.4 49.2C29.9 43.7 30.8 39.3 34.1 35.9" stroke="#1F6F39" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M32.7 44.5C30 39.8 25 39.2 21.7 41.5C23.5 45.8 27.4 47.1 32.7 44.5Z" fill={`url(#${leafGradientId})`} />
      <path d="M33.3 42.8C36 38.5 40.8 38.4 43.7 40.8C41.7 44.8 37.8 45.7 33.3 42.8Z" fill={`url(#${leafGradientId})`} />
      <path d="M14 18H19" stroke="#D93636" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 21.5H17.5" stroke="#D93636" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', showTagline = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`.trim()}>
      <BrandMark className="h-10 w-10 flex-shrink-0" />
      <div className="flex min-w-0 flex-col justify-center">
        <span className="font-headline text-xl font-bold tracking-tight text-white leading-tight">
          <span className="text-white">Axom</span><span className="text-tertiary">Tech</span>
        </span>
        {showTagline ? (
          <span className="text-[10px] uppercase tracking-[0.22em] text-on-surface-variant font-label font-medium opacity-85">
            Rooted In Assam, Built Simply
          </span>
        ) : null}
      </div>
    </div>
  );
};