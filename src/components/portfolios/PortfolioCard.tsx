import React, { useState, useRef, useEffect } from 'react';
import { 
  Copy, 
  Check, 
  Eye, 
  Heart,
  Lock,
  Sparkles
} from 'lucide-react';
import { PortfolioTemplate } from '../../data/portfoliosData';
import { WaterButton } from '../ui/WaterButton';

interface PortfolioCardProps {
  portfolio: PortfolioTemplate;
  theme?: 'dark' | 'light';
  isSignedIn?: boolean;
  onOpenModal: (portfolio: PortfolioTemplate, initialTab?: 'preview' | 'prompt') => void;
  onCustomize?: (portfolio: PortfolioTemplate) => void;
  onAuthRequired?: (message?: string) => void;
}

export function PortfolioCard({ 
  portfolio, 
  theme = 'dark',
  isSignedIn = false, 
  onOpenModal, 
  onCustomize,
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

  const handleCopyPrompt = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!isSignedIn) {
      onOpenModal(portfolio, 'prompt');
      return;
    }
    navigator.clipboard.writeText(portfolio.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2200);
  };

  const previewUrl = portfolio.previewUrl || `/portfolios/${portfolio.slug}/index.html`;

  const handleOpenPreviewNewTab = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    window.open(previewUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      onClick={handleOpenPreviewNewTab}
      onMouseEnter={handleMouseEnter}
      className={`group flex flex-col rounded-2xl transition-all duration-300 overflow-hidden cursor-pointer hover:-translate-y-1 select-none border ${
        isDark
          ? 'bg-[#121623] hover:bg-[#161b2b] border-slate-800/90 hover:border-slate-700 shadow-lg hover:shadow-2xl'
          : 'bg-white hover:bg-slate-50/50 border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-xl'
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

        <WaterButton
          type="button"
          onClick={handleLike}
          className={`flex items-center gap-1 text-[11px] transition-colors shrink-0 pt-0.5 cursor-pointer ${
            isDark ? 'text-slate-400 hover:text-rose-400' : 'text-slate-400 hover:text-rose-500'
          }`}
          title={isLiked ? "Unlike template" : "Like template"}
        >
          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
          <span className="tabular-nums font-semibold">{likesCount}</span>
        </WaterButton>
      </div>

      {/* Media Area: Pure Video/Thumbnail WITHOUT ANY BADGES */}
      <div className={`relative aspect-[16/10] w-full overflow-hidden ${
        isDark ? 'bg-slate-900' : 'bg-slate-100'
      }`}>
        {/* Underlying static thumbnail image (instant load & fallback) */}
        <img
          src={portfolio.thumbnail}
          alt={portfolio.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        {/* Video preview overlaid and looped continuously */}
        {portfolio.videoPreview && (
          <video
            ref={videoRef}
            src={portfolio.videoPreview}
            poster={portfolio.thumbnail}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 z-10"
          />
        )}

        {/* Hover Action Overlay: Preview (New Tab), Customize, & Prompt */}
        <div className="absolute inset-0 z-20 bg-slate-950/65 opacity-0 group-hover:opacity-100 transition-opacity flex flex-wrap items-center justify-center gap-2 p-4 backdrop-blur-[2px]">
          <WaterButton
            type="button"
            onClick={handleOpenPreviewNewTab}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-all cursor-pointer active:scale-95"
          >
            <Eye className="w-3.5 h-3.5 text-slate-700" />
            <span>Preview ↗</span>
          </WaterButton>

          {onCustomize && (
            <WaterButton
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onCustomize(portfolio);
              }}
              className="px-3.5 py-2 rounded-xl bg-[#FF5400] hover:bg-[#F9E2E1]0 text-white font-bold text-xs shadow-lg shadow-[#FF5400]/30 flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-all cursor-pointer active:scale-95"
            >
              {!isSignedIn && <Lock className="w-3 h-3 text-amber-300" />}
              <Sparkles className="w-3.5 h-3.5" />
              <span>Customize</span>
            </WaterButton>
          )}

          <WaterButton
            type="button"
            onClick={handleCopyPrompt}
            className={`px-4 py-2 rounded-xl font-bold text-xs shadow-lg flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-all cursor-pointer active:scale-95 ${
              copiedPrompt
                ? 'bg-emerald-600 text-white shadow-emerald-600/30'
                : 'bg-slate-900 hover:bg-slate-800 text-white border border-white/15'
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
          </WaterButton>
        </div>
      </div>
    </div>
  );
}
