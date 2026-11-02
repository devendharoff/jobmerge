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
      <defs>
        <linearGradient id="jm-base-gradient" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>

        <linearGradient id="jm-stroke-gradient" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#c7d2fe" />
        </linearGradient>

        <linearGradient id="jm-accent-gradient" x1="14" y1="12" x2="30" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="60%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#e879f9" />
        </linearGradient>

        <filter id="jm-glow" x="0" y="0" width="40" height="40" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#1e1b4b" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Rounded squircle emblem */}
      <rect width="40" height="40" rx="10" fill="url(#jm-base-gradient)" />
      <rect x="0.5" y="0.5" width="39" height="39" rx="9.5" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />

      {/* Modern Interlocking Architecture: "J" hook merging into "M" peaks */}
      <g filter="url(#jm-glow)">
        {/* J-curve: left descent and round base */}
        <path
          d="M13 11V24.5C13 27.5376 15.4624 30 18.5 30C20.4079 30 22.0838 29.0279 23.0567 27.5458"
          stroke="url(#jm-stroke-gradient)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* M-chevron: dynamic central bridge and ascending peak */}
        <path
          d="M17 19.5L22.5 13L27.5 19L31 14.5"
          stroke="url(#jm-accent-gradient)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* M right vertical pillar */}
        <path
          d="M31 15V27"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeOpacity="0.95"
        />

        {/* Central convergence node */}
        <circle cx="22.5" cy="13" r="1.6" fill="#ffffff" />
      </g>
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
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 ml-0.5">
            Merge
          </span>
        </span>
      )}
    </div>
  );
}
