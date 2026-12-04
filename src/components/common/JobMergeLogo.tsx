import React from 'react';

interface JobMergeLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  showWordmark?: boolean;
  wordmarkClassName?: string;
  variant?: 'light' | 'dark' | 'color';
}

export const JobMergeMark: React.FC<{ size?: number; className?: string }> = ({
  size = 32,
  className = ''
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
    >
      {/* Solid architectural container */}
      <rect width="40" height="40" rx="9" fill="#0F172A" />

      {/* Left J-hook: crisp geometric stroke */}
      <path
        d="M13 11V24C13 26.7614 15.2386 29 18 29C19.6569 29 21.1243 28.1941 22.0355 26.95"
        stroke="#FFFFFF"
        strokeWidth="3.25"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Right M-merge: interlocking precision peaks */}
      <path
        d="M19 21L23.5 13L28 21L31 15.5V29"
        stroke="#FFFFFF"
        strokeWidth="3.25"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Single restrained brand accent bar */}
      <rect x="11.5" y="10.5" width="3" height="3" fill="#4F46E5" />
    </svg>
  );
};

export default function JobMergeLogo({
  className = '',
  size = 'md',
  showWordmark = true,
  wordmarkClassName = '',
  variant = 'color'
}: JobMergeLogoProps) {
  const pixelSize = typeof size === 'number' 
    ? size 
    : size === 'xs' ? 22 
    : size === 'sm' ? 28 
    : size === 'md' ? 34 
    : size === 'lg' ? 42 
    : 52;

  const textSizes: Record<string, string> = {
    xs: 'text-base',
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  const textSizeClass = typeof size === 'string' ? textSizes[size] || 'text-xl' : 'text-xl';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <JobMergeMark size={pixelSize} />
      {showWordmark && (
        <span className={`font-black tracking-tight font-display flex items-baseline ${textSizeClass} ${wordmarkClassName}`}>
          <span className={variant === 'light' ? 'text-white' : 'text-slate-900'}>
            Job
          </span>
          <span className={variant === 'light' ? 'text-indigo-300' : 'text-indigo-600'}>
            Merge
          </span>
        </span>
      )}
    </div>
  );
}
