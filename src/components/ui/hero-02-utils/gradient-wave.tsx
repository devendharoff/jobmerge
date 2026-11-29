import React from "react";
import { cn } from "@/lib/utils";

interface GradientWaveProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function GradientWave({ className, ...props }: GradientWaveProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden w-full h-full",
        className
      )}
      {...props}
    >
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="wave-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="wave-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#d946ef" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.25" />
          </linearGradient>
          <filter id="wave-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="50" />
          </filter>
        </defs>

        <g filter="url(#wave-blur)">
          <path
            d="M-100 320 C 250 120, 620 520, 980 220 C 1250 30, 1420 380, 1600 260 L 1600 950 L -100 950 Z"
            fill="url(#wave-grad-1)"
          />
          <path
            d="M-50 450 C 220 220, 680 620, 1080 300 C 1320 120, 1480 460, 1650 380 L 1650 950 L -50 950 Z"
            fill="url(#wave-grad-2)"
          />
        </g>
      </svg>
    </div>
  );
}
