'use client';

import React from 'react';

export interface WaterButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

/**
 * Reusable button wrapper preserving standard button props and smooth interaction feedback.
 */
export const WaterButton = React.forwardRef<HTMLButtonElement, WaterButtonProps>(
  ({ className = '', type = 'button', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={`relative overflow-hidden transition-all duration-200 ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

WaterButton.displayName = 'WaterButton';

export default WaterButton;
