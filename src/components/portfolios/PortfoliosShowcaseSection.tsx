import React, { useState, useEffect } from 'react';
import { ArrowRight, Layout, Sparkles, Terminal } from 'lucide-react';
import { PlatformMarquee } from './PlatformMarquee';
import { WaterButton } from '../ui/WaterButton';
import { TiltedGridHero, TiltedGridImage } from '../ui/tilted-grid-hero';

interface PortfoliosShowcaseSectionProps {
  onExploreAll: () => void;
  theme?: 'dark' | 'light';
  isSignedIn?: boolean;
  onAuthRequired?: (message?: string) => void;
}

const FALLBACK_SHOWCASE_IMAGES: TiltedGridImage[] = [
  { src: '/portfolio-showcase/01-devendhar-animated.png', alt: 'Devendhar Animated Portfolio' },
  { src: '/portfolio-showcase/02-devendhar-cinematic.png', alt: 'Devendhar Cinematic Portfolio' },
  { src: '/portfolio-showcase/03-devendhar-minimal.jpg', alt: 'Devendhar Minimal Portfolio' },
  { src: '/portfolio-showcase/05-video-portfolio.png', alt: 'Video Portfolio' },
  { src: '/portfolio-showcase/dad-animated-preview.png', alt: 'Animated Developer Portfolio' },
  { src: '/portfolio-showcase/dg_live_clone_1440_v4.png', alt: 'Modern Interactive Portfolio' },
  { src: '/portfolio-showcase/mons-hero.png', alt: 'Creative Studio Portfolio' },
  { src: '/portfolio-showcase/porteix_clone_1440.png', alt: 'Porteix Portfolio' },
  { src: '/portfolio-showcase/portfolio-architect-areesh.png', alt: 'Architect Portfolio' },
  { src: '/portfolio-showcase/portfolio-eldominico.png', alt: 'Eldominico Portfolio' },
  { src: '/portfolio-showcase/portfolio-real-estate-anderson.png', alt: 'Real Estate Portfolio' },
  { src: '/portfolio-showcase/viper-clone-v2-top.png', alt: 'Viper Portfolio' },
];

export function PortfoliosShowcaseSection({
  onExploreAll,
  theme = 'light',
  isSignedIn = false,
  onAuthRequired,
}: PortfoliosShowcaseSectionProps) {
  const [showcaseImages, setShowcaseImages] = useState<TiltedGridImage[]>(FALLBACK_SHOWCASE_IMAGES);
  const isDark = theme === 'dark';

  const handlePortfolioClick = () => {
    if (!isSignedIn && onAuthRequired) {
      try {
        localStorage.setItem('jobmerge_post_signin_tab', 'Portfolios');
      } catch {}
      onAuthRequired('Sign in to customize portfolio templates and build yours in your dashboard.');
      return;
    }
    onExploreAll();
  };

  useEffect(() => {
    let isMounted = true;
    fetch('/api/portfolio-showcase-images', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (isMounted && json && Array.isArray(json.images) && json.images.length > 0) {
          setShowcaseImages(json.images);
        }
      })
      .catch(() => {
        // Keep fallback list if API is unavailable
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section
      id="portfolios-showcase"
      className={`py-20 transition-colors duration-200 relative overflow-hidden ${
        isDark
          ? 'bg-[#0a0d14] text-white border-y border-slate-800'
          : 'bg-[#EBEAE6] text-black border-b border-black/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Supported AI Agent Platforms Marquee */}
        <PlatformMarquee isDark={isDark} />

        {/* Curved 3D Portfolio Showcase Hero */}
        <div
          onClick={handlePortfolioClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handlePortfolioClick();
            }
          }}
          className="cursor-pointer"
        >
        <TiltedGridHero
          images={showcaseImages}
          speed={4}
          tileHeight={24}
          aspectRatio={16 / 9}
          gap={6}
          axis={49}
          curve={78}
          fade={12}
          className={`h-[480px] sm:h-[560px] lg:h-[620px] w-full rounded-3xl border ${
            isDark
              ? 'border-slate-800 bg-[#0d111a]'
              : 'border-black/10 bg-white shadow-sm'
          }`}
        >
          <div className="relative z-10 flex h-full flex-col items-center justify-between py-6 sm:py-10 px-4 sm:px-6 text-center">
            <div className="space-y-3 max-w-2xl">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] ${
                  isDark
                    ? 'bg-slate-900/90 border border-slate-700 text-[#FF5400]'
                    : 'bg-[#F9E2E1] border border-[#FF5400]/30 text-black'
                }`}
              >
                <Layout className="w-3.5 h-3.5 text-[#FF5400]" />
                <span>AI Portfolio Prompt Library</span>
              </div>
              <h2
                className={`text-3xl sm:text-5xl font-normal tracking-tight leading-[1.08] ${
                  isDark ? 'text-white' : 'text-black'
                }`}
                style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
              >
                Curated Portfolio Templates,{' '}
                <em className="italic text-[#FF5400]">Vibe-Coded in Seconds</em>
              </h2>
            </div>

            <div className="space-y-4 max-w-xl">
              <p
                className={`text-sm font-medium leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-[#5c5652]'
                }`}
              >
                Browse interactive website previews, copy production prompts, and launch your own developer or design portfolio with Cursor, Bolt, or Antigravity.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <WaterButton
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePortfolioClick();
                  }}
                  className="group inline-flex items-center gap-2.5 pl-6 pr-2.5 py-2.5 bg-black hover:bg-[#FF5400] text-white rounded-full font-bold text-xs sm:text-sm shadow-lg transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#FF5400] group-hover:text-white transition-colors" />
                  <span>Explore All 22 Portfolios</span>
                  <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </WaterButton>
              </div>
            </div>
          </div>
        </TiltedGridHero>
        </div>

        {/* Bottom Banner matching two26.studio editorial card */}
        <div
          className={`rounded-3xl border p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 transition-all ${
            isDark
              ? 'bg-[#121623] border-slate-800 shadow-xl'
              : 'bg-white border-black/10 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-colors ${
                isDark
                  ? 'bg-slate-800/80 border-slate-700 text-slate-200'
                  : 'bg-[#F9E2E1] border-[#FF5400]/25 text-[#FF5400]'
              }`}
            >
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h4
                className={`text-base font-extrabold font-display ${
                  isDark ? 'text-white' : 'text-black'
                }`}
              >
                Want to build your own portfolio website?
              </h4>
              <p
                className={`text-xs sm:text-sm font-medium ${
                  isDark ? 'text-slate-400' : 'text-[#5c5652]'
                }`}
              >
                Browse all 22 portfolio templates with real interactive previews and copyable prompts.
              </p>
            </div>
          </div>

          <WaterButton
            type="button"
            onClick={handlePortfolioClick}
            className={`w-full sm:w-auto px-6 py-3 rounded-full font-bold text-xs sm:text-sm transition-all cursor-pointer shrink-0 text-center shadow-xs active:scale-98 ${
              isDark
                ? 'bg-white hover:bg-slate-200 text-slate-900'
                : 'bg-black hover:bg-[#FF5400] text-white shadow-sm'
            }`}
          >
            Open Full Portfolio Hub
          </WaterButton>
        </div>
      </div>
    </section>
  );
}
