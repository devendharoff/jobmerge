import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  Code2, 
  Layout, 
  Star 
} from 'lucide-react';
import { PORTFOLIO_TEMPLATES, PortfolioTemplate } from '../../data/portfoliosData';
import { fetchPortfolioTemplates } from '../../services/portfolioService';
import { PortfolioCard } from './PortfolioCard';
import { PortfolioPromptModal } from './PortfolioPromptModal';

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
      {/* Background Radial Glow */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] blur-3xl pointer-events-none transition-opacity duration-300 ${
        isDark 
          ? 'bg-gradient-to-b from-indigo-700/20 via-violet-900/15 to-transparent' 
          : 'bg-gradient-to-b from-indigo-100/70 via-purple-50/40 to-transparent'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Tool Ecosystem Strip (Matching Landing Page Token System) */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 text-xs font-bold overflow-x-auto py-1">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border shadow-2xs transition-colors ${
            isDark 
              ? 'bg-slate-900/80 border-slate-800 text-slate-300' 
              : 'bg-white border-gray-200/80 text-gray-700'
          }`}>
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <span>CURSOR</span>
          </span>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border shadow-2xs transition-colors ${
            isDark 
              ? 'bg-slate-900/80 border-slate-800 text-slate-300' 
              : 'bg-white border-gray-200/80 text-gray-700'
          }`}>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>bolt.new</span>
          </span>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border shadow-2xs transition-colors ${
            isDark 
              ? 'bg-slate-900/80 border-slate-800 text-slate-300' 
              : 'bg-white border-gray-200/80 text-gray-700'
          }`}>
            <span className="w-2 h-2 rounded-full bg-pink-500"></span>
            <span>Lovable</span>
          </span>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border shadow-2xs transition-colors ${
            isDark 
              ? 'bg-slate-900/80 border-slate-800 text-slate-300' 
              : 'bg-white border-gray-200/80 text-gray-700'
          }`}>
            <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
            <span>v0.dev</span>
          </span>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border shadow-2xs transition-colors ${
            isDark 
              ? 'bg-slate-900/80 border-slate-800 text-slate-300' 
              : 'bg-white border-gray-200/80 text-gray-700'
          }`}>
            <span className="w-2 h-2 rounded-full bg-violet-500"></span>
            <span>Claude 3.7</span>
          </span>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-colors ${
              isDark 
                ? 'bg-indigo-500/10 border border-indigo-500/25 text-indigo-400' 
                : 'bg-indigo-50 border border-indigo-200 text-[#4f46e5]'
            }`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Portfolio Prompt Library</span>
            </div>
            
            <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight font-display leading-tight transition-colors ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Curated Portfolio Templates <br />
              <span className={isDark ? 'bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent' : 'text-[#4f46e5]'}>
                Ready to Vibe Code in Seconds
              </span>
            </h2>

            <p className={`text-sm font-semibold leading-relaxed transition-colors ${
              isDark ? 'text-slate-400' : 'text-gray-500'
            }`}>
              Every design is strictly a portfolio template. Browse the interactive website preview, sign in to copy its production prompt, and build your own with Cursor or Bolt.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button
              type="button"
              onClick={onExploreAll}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer active:scale-98 ${
                isDark 
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white' 
                  : 'bg-[#3f37c9] hover:bg-[#4f46e5] text-white hover:shadow-indigo-500/20'
              }`}
            >
              <span>Explore All 22 Portfolios</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-between gap-4">
          <div className={`flex items-center gap-1.5 p-1.5 rounded-2xl border transition-colors ${
            isDark 
              ? 'bg-[#131722] border-slate-800' 
              : 'bg-white border-gray-200/90 shadow-xs'
          }`}>
            <button
              type="button"
              onClick={() => setFilterMode('featured')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'featured'
                  ? isDark ? 'bg-slate-800 text-white shadow-sm' : 'bg-[#3f37c9] text-white shadow-xs'
                  : isDark ? 'text-slate-400 hover:text-white' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Featured
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('newest')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'newest'
                  ? isDark ? 'bg-slate-800 text-white shadow-sm' : 'bg-[#3f37c9] text-white shadow-xs'
                  : isDark ? 'text-slate-400 hover:text-white' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Newest
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'all'
                  ? isDark ? 'bg-slate-800 text-white shadow-sm' : 'bg-[#3f37c9] text-white shadow-xs'
                  : isDark ? 'text-slate-400 hover:text-white' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Free
            </button>
          </div>

          <button
            type="button"
            onClick={onExploreAll}
            className={`text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              isDark ? 'text-indigo-400 hover:text-indigo-300' : 'text-[#4f46e5] hover:text-[#3f37c9]'
            }`}
          >
            <span>Templates (22)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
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
                ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' 
                : 'bg-indigo-50 border-indigo-100 text-[#4f46e5]'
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

          <button
            type="button"
            onClick={onExploreAll}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer shrink-0 text-center shadow-xs active:scale-98 ${
              isDark 
                ? 'bg-white hover:bg-slate-200 text-slate-900' 
                : 'bg-[#3f37c9] hover:bg-[#4f46e5] text-white shadow-md hover:shadow-indigo-500/20'
            }`}
          >
            Open Full Portfolio Hub
          </button>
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
