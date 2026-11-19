// @ts-nocheck
'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  href,
  children,
  className = '',
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium transition-all duration-300 text-sm md:text-base cursor-pointer';

  let variantClasses = '';
  let shadowStyle: React.CSSProperties = {};

  if (variant === 'primary') {
    variantClasses =
      'bg-[#051A24] text-white hover:bg-[#0D212C] active:scale-95 rounded-full px-7 py-3';
    shadowStyle = {
      boxShadow:
        '0 1px 2px 0 rgba(5,26,36,0.1), 0 4px 4px 0 rgba(5,26,36,0.09), 0 9px 6px 0 rgba(5,26,36,0.05), 0 17px 7px 0 rgba(5,26,36,0.01), 0 26px 7px 0 rgba(5,26,36,0), inset 0 2px 8px 0 rgba(255,255,255,0.5)',
    };
  } else if (variant === 'secondary') {
    variantClasses =
      'bg-white text-[#051A24] hover:bg-slate-50 active:scale-95 rounded-full px-7 py-3';
    shadowStyle = {
      boxShadow: '0 0 0 0.5px rgba(0,0,0,0.05), 0 4px 30px rgba(0,0,0,0.08)',
    };
  } else if (variant === 'tertiary') {
    variantClasses =
      'bg-white text-[#0D212C] hover:bg-slate-50 active:scale-95 rounded-full px-7 py-3';
    shadowStyle = {
      boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
    };
  }

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClasses} ${variantClasses} ${className}`}
        style={shadowStyle}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses} ${className}`}
      style={shadowStyle}
      {...props}
    >
      {children}
    </button>
  );
};
