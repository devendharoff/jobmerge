import React, { useState, useRef, useEffect } from 'react';
import { 
  Copy, 
  Check, 
  Code2, 
  Eye, 
  Heart,
  Lock
} from 'lucide-react';
import { PortfolioTemplate } from '../../data/portfoliosData';

interface PortfolioCardProps {
  portfolio: PortfolioTemplate;
  theme?: 'dark' | 'light';
  isSignedIn?: boolean;
  onOpenModal: (portfolio: PortfolioTemplate, initialTab?: 'preview' | 'code' | 'prompt') => void;
  onAuthRequired?: (message?: string) => void;
}

export function PortfolioCard({ 
  portfolio, 
  theme = 'dark',
  isSignedIn = false, 
  onOpenModal, 
  onAuthRequired 
}: PortfolioCardProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [likesCount, setLikesCount] = useState<number>(() => {
    return Math.max(1, (portfolio.reviewsCount % 12) + 1);
  });
  const [isLiked, setIsLiked] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isDark = theme === 'dark';

  // Video always plays continuously in an infinite loop
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.play().catch(() => {});
    }
  }, []);

  const handleMouseEnter = () => {
    if (videoRef.current && videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isSignedIn) {
      if (onAuthRequired) {
        onAuthRequired("Sign in or create your free account to save and like templates.");
      }
      return;
    }
    if (isLiked) {
      setLikesCount((prev) => prev - 1);
      setIsLiked(false);
    } else {
      setLikesCount((prev) => prev + 1);
      setIsLiked(true);
    }
  };

  const handleViewCode = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isSignedIn) {
      if (onAuthRequired) {
        onAuthRequired("Please sign in to view and inspect component source code.");
      }
      return;
    }
    onOpenModal(portfolio, 'code');
  };

  const handleCopyPrompt = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isSignedIn) {
      if (onAuthRequired) {
        onAuthRequired("Please sign in to copy AI agent prompts.");
      }
      return;
    }
    navigator.clipboard.writeText(portfolio.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2200);
  };

  return (
    <div
      onClick={() => onOpenModal(portfolio, 'preview')}
      onMouseEnter={handleMouseEnter}
      className={`group flex flex-col rounded-2xl transition-all duration-300 overflow-hidden cursor-pointer hover:-translate-y-1 select-none border ${
        isDark
          ? 'bg-[#121623] hover:bg-[#161b2b] border-slate-800/90 hover:border-indigo-500/60 shadow-lg hover:shadow-2xl hover:shadow-indigo-500/10'
          : 'bg-white hover:bg-slate-50/50 border-slate-200/90 hover:border-indigo-400 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5'
      }`}
    >
      {/* Top Header Bar: Category Title + Template Name + Like Button */}
      <div className={`flex items-start justify-between px-4 py-3 border-b transition-colors ${
        isDark
          ? 'bg-[#141826]/90 border-slate-800/70'
          : 'bg-slate-50/90 border-slate-200/80'
      }`}>
        <div className="min-w-0 pr-2">
          <h4 className={`text-[13px] font-bold tracking-tight leading-snug truncate ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Portfolio
          </h4>
          <p className={`text-[11px] font-medium truncate mt-0.5 ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {portfolio.name}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLike}
          className={`flex items-center gap-1 text-[11px] transition-colors shrink-0 pt-0.5 cursor-pointer ${
            isDark ? 'text-slate-400 hover:text-rose-400' : 'text-slate-400 hover:text-rose-500'
          }`}
          title={isLiked ? "Unlike template" : "Like template"}
        >
          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
          <span className="tabular-nums font-semibold">{likesCount}</span>
        </button>
      </div>

      {/* Media Area: Pure Video/Thumbnail WITHOUT ANY BADGES */}
      <div className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden">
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

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-slate-950/65 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-3 backdrop-blur-[2px]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenModal(portfolio, 'preview');
            }}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-all cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-indigo-600" />
            <span>Preview</span>
          </button>

          <button
            type="button"
            onClick={handleViewCode}
            className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-900 text-white font-bold text-xs shadow-lg flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-all cursor-pointer border border-slate-700"
          >
            {!isSignedIn && <Lock className="w-3 h-3 text-amber-400" />}
            <Code2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>Code</span>
          </button>

          <button
            type="button"
            onClick={handleCopyPrompt}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs shadow-lg flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-all cursor-pointer ${
              copiedPrompt
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            {copiedPrompt ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                {!isSignedIn && <Lock className="w-3 h-3 text-amber-300" />}
                <Copy className="w-3.5 h-3.5" />
                <span>Prompt</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
