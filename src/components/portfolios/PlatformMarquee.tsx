"use client";

import React from "react";
import { SiCursor, SiStackblitz, SiVercel, SiClaude } from "react-icons/si";

interface PlatformItem {
  name: string;
  renderIcon: (isDark: boolean) => React.ReactNode;
}

const PLATFORMS: PlatformItem[] = [
  {
    name: "Cursor",
    renderIcon: (isDark) => (
      <SiCursor
        className={`w-3.5 h-3.5 ${isDark ? "text-white" : "text-black"}`}
        aria-hidden="true"
      />
    ),
  },
  {
    name: "bolt.new",
    renderIcon: () => (
      <SiStackblitz
        className="w-3.5 h-3.5 text-[#1389FD]"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Lovable",
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lovable-heart-grad" x1="2" y1="4" x2="22" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF5E3A" />
            <stop offset="50%" stopColor="#FF2A85" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="url(#lovable-heart-grad)"
        />
      </svg>
    ),
  },
  {
    name: "v0.dev",
    renderIcon: (isDark) => (
      <SiVercel
        className={`w-3 h-3 ${isDark ? "text-white" : "text-black"}`}
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Claude 3.7",
    renderIcon: () => (
      <SiClaude
        className="w-3.5 h-3.5 text-[#D97757]"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Antigravity",
    renderIcon: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-3.5 h-3.5"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="antigravity-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="35%" stopColor="#34A853" />
            <stop offset="70%" stopColor="#FBBC05" />
            <stop offset="100%" stopColor="#EA4335" />
          </linearGradient>
        </defs>
        <path
          d="M12 2.5L3.5 20.5h3.6l1.9-4.3h6l1.9 4.3h3.6L12 2.5zm-1.7 10.6L12 9.1l1.7 4h-3.4z"
          fill="url(#antigravity-grad)"
        />
      </svg>
    ),
  },
];

interface PlatformMarqueeProps {
  isDark?: boolean;
}

/**
 * Clean, single-row continuous horizontal marquee showcasing supported AI coding platforms
 * with their authentic brand icons and colors. Pauses smoothly on hover.
 */
export function PlatformMarquee({ isDark = false }: PlatformMarqueeProps) {
  const pillClasses = isDark
    ? "bg-slate-900/75 border-slate-800/90 text-slate-200 hover:border-slate-700 hover:text-white"
    : "bg-white/95 border-[#E8E8F3] text-[#1E293B] hover:border-slate-300 hover:text-[#0F172A] shadow-2xs";

  return (
    <div
      className="relative w-full max-w-4xl mx-auto overflow-hidden py-1.5 group"
      aria-label="Supported AI agent platforms"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div className="animate-platform-marquee flex flex-nowrap w-max items-center group-hover:[animation-play-state:paused]">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            className="flex flex-nowrap shrink-0 items-center gap-3 pr-3"
            aria-hidden={dupIndex === 1}
          >
            {PLATFORMS.map((platform) => (
              <span
                key={`${dupIndex}-${platform.name}`}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold tracking-tight whitespace-nowrap select-none transition-colors ${pillClasses}`}
              >
                <span className="inline-flex items-center justify-center shrink-0">
                  {platform.renderIcon(isDark)}
                </span>
                <span>{platform.name}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
