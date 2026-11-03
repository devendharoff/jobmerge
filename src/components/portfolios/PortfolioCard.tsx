import React, { useState, useRef, useEffect } from 'react';
import { 
  Copy, 
  Check, 
  Sparkles, 
  Code2, 
  Play, 
  Star, 
  ArrowUpRight 
} from 'lucide-react';
import { PortfolioTemplate } from '../../data/portfoliosData';

interface PortfolioCardProps {
  portfolio: PortfolioTemplate;
  onOpenModal: (portfolio: PortfolioTemplate, initialTab?: 'prompt' | 'code') => void;
}

export function PortfolioCard({ portfolio, onOpenModal }: PortfolioCardProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Ensure video always plays continuously and in a loop
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Fallback if browser requires user interaction first
        });
      }
    }
  }, []);

  const handleMouseEnter = () => {
    if (videoRef.current && videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleCopyPrompt = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(portfolio.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2200);
  };

  const handleCopyCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(portfolio.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  return (
    <div
      onClick={() => onOpenModal(portfolio, 'prompt')}
      onMouseEnter={handleMouseEnter}
      className="group flex flex-col bg-white rounded-2xl border border-slate-200/80 hover:border-indigo-400 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer hover:-translate-y-1"
    >
      {/* Video Container - Always Playing in Loop */}
      <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
        {portfolio.videoPreview ? (
          <video
            ref={videoRef}
            src={portfolio.videoPreview}
            poster={portfolio.thumbnail}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <img
            src={portfolio.thumbnail}
            alt={portfolio.name}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Live Loop Badge */}
        {portfolio.videoPreview && (
          <div className="absolute bottom-2.5 right-2.5 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-bold text-white border border-white/10 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Live Loop</span>
            </span>
          </div>
        )}

        {/* Category Pill Top Left */}
        <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[11px] font-extrabold text-slate-800 border border-slate-200/80 shadow-2xs">
            {portfolio.category}
          </span>
          {portfolio.isPremium && (
            <span className="px-2 py-0.5 rounded-lg bg-indigo-600/90 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-white shadow-2xs">
              Premium
            </span>
          )}
        </div>

        {/* Quick Actions Hover Overlay */}
        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal(portfolio, 'code');
            }}
            className="px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all cursor-pointer"
          >
            <Code2 className="w-4 h-4 text-indigo-600" />
            <span>View Code</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal(portfolio, 'prompt');
            }}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>View Prompt</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
          <span className="font-semibold text-slate-400 truncate">By {portfolio.author}</span>
          <div className="flex items-center gap-1 text-amber-500 font-bold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{portfolio.rating}</span>
            <span className="text-slate-400 font-normal">({portfolio.reviewsCount})</span>
          </div>
        </div>

        <h3 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 font-display">
          {portfolio.name}
        </h3>

        <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 leading-relaxed flex-1">
          {portfolio.description}
        </p>

        {/* Card Footer: Both "View Code" & "Copy Prompt" Options */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal(portfolio, 'code');
            }}
            className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-200/80"
          >
            <Code2 className="w-3.5 h-3.5 text-slate-500" />
            <span>View Code</span>
          </button>

          <button
            onClick={handleCopyPrompt}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs ${
              copiedPrompt
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-indigo-500/20'
            }`}
          >
            {copiedPrompt ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Prompt Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Prompt</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
