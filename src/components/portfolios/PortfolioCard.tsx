import React, { useState, useRef, useEffect } from 'react';
import {
  Eye,
  Heart,
  Lock,
  Download,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { PortfolioTemplate } from '../../data/portfoliosData';
import { WaterButton } from '../ui/WaterButton';

interface PortfolioCardProps {
  portfolio: PortfolioTemplate;
  theme?: 'dark' | 'light';
  isSignedIn?: boolean;
  onOpenModal: (portfolio: PortfolioTemplate, initialTab?: 'preview' | 'prompt') => void;
  onCustomize?: (portfolio: PortfolioTemplate) => void;
  onDownloadCode?: (portfolio: PortfolioTemplate) => Promise<void> | void;
  onAuthRequired?: (message?: string) => void;
}

export function PortfolioCard({
  portfolio,
  theme = 'dark',
  isSignedIn = false,
  onDownloadCode,
  onAuthRequired,
}: PortfolioCardProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [likesCount, setLikesCount] = useState<number>(() => {
    return Math.max(1, (portfolio.reviewsCount % 12) + 1);
  });
  const [isLiked, setIsLiked] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isDark = theme === 'dark';
  const priceInr = typeof portfolio.priceInr === 'number' ? portfolio.priceInr : 199;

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
      onAuthRequired?.('Sign in or create your free account to save and like templates.');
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

  const previewUrl = portfolio.previewUrl || `/portfolios/${portfolio.slug}/index.html`;

  const handleOpenPreviewNewTab = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    window.open(previewUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!onDownloadCode || isDownloading) return;
    setIsDownloading(true);
    try {
      await onDownloadCode(portfolio);
    } finally {
      setIsDownloading(false);
    }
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
      {/* Top Header Bar */}
      <div
        className={`flex items-start justify-between px-4 py-3 border-b transition-colors ${
          isDark ? 'bg-[#141826]/90 border-slate-800/70' : 'bg-slate-50/90 border-slate-200/80'
        }`}
      >
        <div className="min-w-0 pr-2">
          <div className="flex items-center gap-2">
            <h4 className={`text-[13px] font-bold tracking-tight leading-snug truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Portfolio
            </h4>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                priceInr > 0
                  ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                  : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              {priceInr > 0 ? `₹${priceInr}` : 'Free'}
            </span>
          </div>
          <p className={`text-[11px] font-medium truncate mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            {portfolio.name}
          </p>
        </div>

        <WaterButton
          type="button"
          onClick={handleLike}
          className={`flex items-center gap-1 text-[11px] transition-colors shrink-0 pt-0.5 cursor-pointer ${
            isDark ? 'text-slate-400 hover:text-rose-400' : 'text-slate-400 hover:text-rose-500'
          }`}
          title={isLiked ? 'Unlike template' : 'Like template'}
        >
          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
          <span className="tabular-nums font-semibold">{likesCount}</span>
        </WaterButton>
      </div>

      {/* Media Area */}
      <div className={`relative aspect-[16/10] w-full overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-slate-100'}`}>
        <img
          src={portfolio.thumbnail}
          alt={portfolio.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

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

        {/* Hover Action Overlay: Preview (New Tab) + Download Source Code + Coming Soon badge */}
        <div className="absolute inset-0 z-20 bg-slate-950/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2.5 p-4 backdrop-blur-[2px]">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <WaterButton
              type="button"
              onClick={handleOpenPreviewNewTab}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              <Eye className="w-3.5 h-3.5 text-slate-700" />
              <span>Preview ↗</span>
            </WaterButton>

            <WaterButton
              type="button"
              onClick={handleDownloadClick}
              disabled={isDownloading}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : priceInr > 0 ? (
                <Lock className="w-3.5 h-3.5 text-amber-300" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isDownloading ? 'Preparing...' : priceInr > 0 ? `Get Code • ₹${priceInr}` : 'Download Code'}</span>
            </WaterButton>
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold text-slate-200">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>AI Customize &amp; Prompts — Coming Soon</span>
          </span>
        </div>
      </div>
    </div>
  );
}
