import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  Code2, 
  Layout, 
  Star 
} from 'lucide-react';
import { PORTFOLIO_TEMPLATES, PortfolioTemplate } from '../../data/portfoliosData';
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
  theme = 'dark',
  isSignedIn = false, 
  onAuthRequired 
}: PortfoliosShowcaseSectionProps) {
  const [filterMode, setFilterMode] = useState<'featured' | 'newest' | 'all'>('featured');
  const [activeModalPortfolio, setActiveModalPortfolio] = useState<PortfolioTemplate | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'preview' | 'code' | 'prompt'>('preview');

  const handleOpenModal = (portfolio: PortfolioTemplate, tab: 'preview' | 'code' | 'prompt' = 'preview') => {
    setActiveModalPortfolio(portfolio);
    setModalInitialTab(tab);
  };

  const displayedPortfolios = React.useMemo(() => {
    let list = [...PORTFOLIO_TEMPLATES];
    if (filterMode === 'newest') {
      list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (filterMode === 'featured') {
      list.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }
    return list.slice(0, 8);
  }, [filterMode]);

  return (
    <section id="portfolios-showcase" className="py-20 bg-[#0a0d14] text-white border-y border-slate-800 relative overflow-hidden">
      {/* Background Radial Glow Matching Reference Image */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-b from-indigo-700/20 via-violet-900/15 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Tool Ecosystem Strip */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 text-xs font-bold text-slate-400 opacity-90 overflow-x-auto">
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <span>CURSOR</span>
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>bolt.new</span>
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-pink-500"></span>
            <span>Lovable</span>
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
            <span>v0.dev</span>
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-violet-500"></span>
            <span>Claude 3.7</span>
          </span>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>NEW SEGMENT • AI PORTFOLIO PROMPTS</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-display">
              Curated Portfolio Templates <br />
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Ready to Vibe Code in Seconds
              </span>
            </h2>

            <p className="text-sm text-slate-400 leading-relaxed">
              Every design is strictly a portfolio template. Browse the interactive website preview, sign in to copy its production prompt or view full component code, and build your own with Cursor or Bolt.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button
              type="button"
              onClick={onExploreAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer active:scale-98"
            >
              <span>Explore All 22 Portfolios</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Pills (Matching Reference Image) */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 bg-[#131722] p-1.5 rounded-full border border-slate-800">
            <button
              type="button"
              onClick={() => setFilterMode('featured')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'featured'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Featured
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('newest')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'newest'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Newest
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'all'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Free
            </button>
          </div>

          <button
            type="button"
            onClick={onExploreAll}
            className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
          >
            <span>Templates (22)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Cards Grid: Every card shows "Portfolio" title */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayedPortfolios.map((portfolio) => (
            <PortfolioCard
              key={portfolio.id}
              portfolio={portfolio}
              theme={theme}
              isSignedIn={isSignedIn}
              onOpenModal={handleOpenModal}
              onAuthRequired={onAuthRequired}
            />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="bg-[#121623] rounded-2xl border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-white font-display">
                Want to build your own portfolio website?
              </h4>
              <p className="text-xs sm:text-sm text-slate-400">
                Browse all 22 portfolio templates with real interactive previews, copyable prompts, and full component code.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onExploreAll}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-slate-200 text-slate-900 font-bold text-xs sm:text-sm transition-all cursor-pointer shrink-0 text-center"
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
