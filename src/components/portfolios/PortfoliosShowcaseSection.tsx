import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Terminal, 
  Layout
} from 'lucide-react';
import { PORTFOLIO_TEMPLATES, PortfolioTemplate } from '../../data/portfoliosData';
import { fetchPortfolioTemplates } from '../../services/portfolioService';
import { PortfolioCard } from './PortfolioCard';
import { PortfolioPromptModal } from './PortfolioPromptModal';
import { PlatformMarquee } from './PlatformMarquee';
import { WaterButton } from '../ui/WaterButton';

interface PortfoliosShowcaseSectionProps {
  onExploreAll: () => void;
  theme?: 'dark' | 'light';
  isSignedIn?: boolean;
  onAuthRequired?: (message?: string) => void;
}

export function PortfoliosShowcaseSection({ 
  onExploreAll, 
  theme = 'light',
  isSignedIn = false, 
  onAuthRequired 
}: PortfoliosShowcaseSectionProps) {
  const [portfolios, setPortfolios] = useState<PortfolioTemplate[]>(PORTFOLIO_TEMPLATES);
  const [filterMode, setFilterMode] = useState<'featured' | 'newest' | 'all'>('featured');
  const [activeModalPortfolio, setActiveModalPortfolio] = useState<PortfolioTemplate | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'preview' | 'prompt'>('preview');

  const isDark = theme === 'dark';

  useEffect(() => {
    let isMounted = true;
    fetchPortfolioTemplates().then((data) => {
      if (isMounted && data && data.length > 0) {
        setPortfolios(data);
      }
    });
    return () => { isMounted = false; };
  }, []);

  const handleOpenModal = (portfolio: PortfolioTemplate, tab: 'preview' | 'prompt' = 'preview') => {
    setActiveModalPortfolio(portfolio);
    setModalInitialTab(tab);
  };

  const displayedPortfolios = React.useMemo(() => {
    let list = [...portfolios];
    if (filterMode === 'newest') {
      list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (filterMode === 'featured') {
      list.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }
    return list.slice(0, 8);
  }, [portfolios, filterMode]);

  return (
    <section 
      id="portfolios-showcase" 
      className={`py-20 transition-colors duration-200 relative overflow-hidden ${
        isDark 
          ? 'bg-[#0a0d14] text-white border-y border-slate-800' 
          : 'bg-[#f8f9fa] text-slate-900 border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Supported AI Agent Platforms Marquee */}
        <PlatformMarquee isDark={isDark} />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              isDark 
                ? 'bg-slate-900 border border-slate-800 text-slate-300' 
                : 'bg-white border border-slate-200 text-slate-700'
            }`}>
              <Layout className="w-3.5 h-3.5" />
              <span>AI Portfolio Prompt Library</span>
            </div>
            
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight font-display leading-tight transition-colors ${
              isDark ? 'text-white' : 'text-slate-950'
            }`}>
              Curated Portfolio Templates <br />
              <span className={isDark ? 'text-slate-300' : 'text-slate-600'}>
                Ready to Vibe Code in Seconds
              </span>
            </h2>

            <p className={`text-sm font-medium leading-relaxed transition-colors ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}>
              Every design is strictly a portfolio template. Browse the interactive website preview, sign in to copy its production prompt, and build your own with Cursor, Bolt, or Antigravity.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <WaterButton
              type="button"
              onClick={onExploreAll}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-sm transition-all cursor-pointer active:scale-98 ${
                isDark 
                  ? 'bg-white hover:bg-slate-200 text-slate-950' 
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              <span>Explore All 22 Portfolios</span>
              <ArrowRight className="w-4 h-4" />
            </WaterButton>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-between gap-4">
          <div className={`flex items-center gap-1.5 p-1.5 rounded-2xl border transition-colors ${
            isDark 
              ? 'bg-[#131722] border-slate-800' 
              : 'bg-white border-gray-200/90 shadow-xs'
          }`}>
            <WaterButton
              type="button"
              onClick={() => setFilterMode('featured')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'featured'
                  ? isDark ? 'bg-white text-slate-950 shadow-sm' : 'bg-slate-900 text-white shadow-xs'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800/60' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80'
              }`}
            >
              Featured
            </WaterButton>
            <WaterButton
              type="button"
              onClick={() => setFilterMode('newest')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'newest'
                  ? isDark ? 'bg-white text-slate-950 shadow-sm' : 'bg-slate-900 text-white shadow-xs'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800/60' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80'
              }`}
            >
              Newest
            </WaterButton>
            <WaterButton
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'all'
                  ? isDark ? 'bg-white text-slate-950 shadow-sm' : 'bg-slate-900 text-white shadow-xs'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800/60' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/80'
              }`}
            >
              Free
            </WaterButton>
          </div>

          <WaterButton
            type="button"
            onClick={onExploreAll}
            className={`text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              isDark ? 'text-slate-200 hover:text-white' : 'text-slate-900 hover:text-slate-600'
            }`}
          >
            <span>Templates (22)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </WaterButton>
        </div>

        {/* Cards Grid: Every card shows "Portfolio" title */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayedPortfolios.map((portfolio, idx) => (
            <PortfolioCard
              key={portfolio.id || portfolio.slug || `portfolio-${idx}`}
              portfolio={portfolio}
              theme={theme}
              isSignedIn={isSignedIn}
              onOpenModal={handleOpenModal}
              onAuthRequired={onAuthRequired}
            />
          ))}
        </div>

        {/* Bottom Banner matching JobMerge Landing Page Design */}
        <div className={`rounded-3xl border p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 transition-all ${
          isDark 
            ? 'bg-[#121623] border-slate-800 shadow-xl' 
            : 'bg-white border-gray-200/80 shadow-md shadow-gray-200/30'
        }`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-colors ${
              isDark 
                ? 'bg-slate-800/80 border-slate-700 text-slate-200' 
                : 'bg-slate-100 border-slate-200 text-slate-800'
            }`}>
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h4 className={`text-base font-extrabold font-display ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Want to build your own portfolio website?
              </h4>
              <p className={`text-xs sm:text-sm font-medium ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                Browse all 22 portfolio templates with real interactive previews and copyable prompts.
              </p>
            </div>
          </div>

          <WaterButton
            type="button"
            onClick={onExploreAll}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer shrink-0 text-center shadow-xs active:scale-98 ${
              isDark 
                ? 'bg-white hover:bg-slate-200 text-slate-900' 
                : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
            }`}
          >
            Open Full Portfolio Hub
          </WaterButton>
        </div>
      </div>

      {/* Prompt / Code Modal */}
      {activeModalPortfolio && (
        <PortfolioPromptModal
          portfolio={activeModalPortfolio}
          initialTab={modalInitialTab}
          theme={theme}
          isSignedIn={isSignedIn}
          onClose={() => setActiveModalPortfolio(null)}
          onAuthRequired={onAuthRequired}
        />
      )}
    </section>
  );
}
