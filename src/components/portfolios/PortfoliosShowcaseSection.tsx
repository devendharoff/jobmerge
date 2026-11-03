import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Copy, 
  Check, 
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
}

export function PortfoliosShowcaseSection({ onExploreAll }: PortfoliosShowcaseSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeModalPortfolio, setActiveModalPortfolio] = useState<PortfolioTemplate | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'prompt' | 'code'>('prompt');

  const handleOpenModal = (portfolio: PortfolioTemplate, tab: 'prompt' | 'code' = 'prompt') => {
    setActiveModalPortfolio(portfolio);
    setModalInitialTab(tab);
  };

  const filterCategories = ['All', 'Design & Creative', 'Video & Motion', 'Tech & Creators', 'Writing & Editorial'];

  const displayedPortfolios = (
    selectedFilter === 'All'
      ? PORTFOLIO_TEMPLATES.slice(0, 8)
      : PORTFOLIO_TEMPLATES.filter((p) => p.category === selectedFilter).slice(0, 8)
  );

  return (
    <section id="portfolios-showcase" className="py-20 bg-slate-50 border-y border-slate-200/80 relative overflow-hidden">
      {/* Background radial gradient accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-500/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-extrabold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>NEW SEGMENT • AI PORTFOLIO PROMPT LIBRARY</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-display">
              Curated Portfolio Templates <br />
              <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                Ready for Your AI Agent
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Don't start from scratch. Pick any portfolio template, copy its pre-engineered prompt, 
              and paste it into Cursor, Bolt.new, Claude, or Antigravity to build a production portfolio in minutes.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button
              onClick={onExploreAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow-indigo-500/20 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Explore All 22 Portfolios</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedPortfolios.map((portfolio) => (
            <PortfolioCard
              key={portfolio.id}
              portfolio={portfolio}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-white rounded-2xl border border-indigo-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 shadow-2xs">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-900 font-display">
                Want to build your own custom portfolio?
              </h4>
              <p className="text-xs sm:text-sm text-slate-500">
                Browse all 22 templates with full layout specs, mobile responsiveness, and agent prompts.
              </p>
            </div>
          </div>

          <button
            onClick={onExploreAll}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer shrink-0 text-center"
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
          onClose={() => setActiveModalPortfolio(null)}
        />
      )}
    </section>
  );
}
