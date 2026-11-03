import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Sparkles, 
  Filter, 
  ArrowLeft, 
  Layers, 
  SlidersHorizontal, 
  Bot, 
  CheckCircle2, 
  Flame, 
  Compass, 
  Code2 
} from 'lucide-react';
import { 
  PORTFOLIO_TEMPLATES, 
  PORTFOLIO_CATEGORIES, 
  PortfolioTemplate 
} from '../../data/portfoliosData';
import { PortfolioCard } from './PortfolioCard';
import { PortfolioPromptModal } from './PortfolioPromptModal';

interface PortfoliosManagerProps {
  onNavigateHome?: () => void;
}

export function PortfoliosManager({ onNavigateHome }: PortfoliosManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'rating' | 'newest'>('featured');
  const [activeModalPortfolio, setActiveModalPortfolio] = useState<PortfolioTemplate | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'prompt' | 'code'>('prompt');

  const handleOpenModal = (portfolio: PortfolioTemplate, tab: 'prompt' | 'code' = 'prompt') => {
    setActiveModalPortfolio(portfolio);
    setModalInitialTab(tab);
  };

  // Filter and sort portfolios
  const filteredPortfolios = useMemo(() => {
    let result = PORTFOLIO_TEMPLATES.filter((portfolio) => {
      const matchesCategory = 
        selectedCategory === 'All' || portfolio.category === selectedCategory;
      
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch = 
        !query ||
        portfolio.name.toLowerCase().includes(query) ||
        portfolio.author.toLowerCase().includes(query) ||
        portfolio.description.toLowerCase().includes(query) ||
        portfolio.tags.some(t => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'rating') {
      result = [...result].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    } else if (sortBy === 'newest') {
      result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-y-auto bg-[#f8f9fa] text-slate-900 bg-grid-pattern">
      {/* Top Breadcrumb / Return Bar */}
      <div className="border-b border-slate-200/80 bg-white/70 backdrop-blur-md px-6 py-3.5 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onNavigateHome && (
              <button
                onClick={onNavigateHome}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 px-3 py-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
            )}
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Compass className="w-3.5 h-3.5 text-indigo-600" />
              <span>JobMerge Workspace</span>
              <span>/</span>
              <span className="text-slate-900 font-bold">Portfolio Prompt Library</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              22 Agent-Ready Templates
            </span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-extrabold shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>AI Design Prompt Library for Vibe Coders</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
            Recreate & Vibe-Code <br />
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-600 bg-clip-text text-transparent">
              World-Class Portfolios
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Select any industry-grade portfolio template below, copy its production-ready prompt, 
            and paste it directly into your AI agent (Cursor, Bolt.new, Claude, Antigravity) to build 
            a complete, responsive portfolio in seconds.
          </p>

          {/* Quick Flow Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-600 font-medium">
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px]">1</span>
              Browse Designs
            </span>
            <span className="text-slate-300">→</span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px]">2</span>
              Copy Prompt
            </span>
            <span className="text-slate-300">→</span>
            <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px]">3</span>
              Paste in Agent
            </span>
            <span className="text-slate-300">→</span>
            <span className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-xl border border-indigo-200 font-bold shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              Instant Live Site
            </span>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by role, name (e.g. Writer, Video, Jake, Alex)..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-sans transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Sort:</span>
              <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
                <button
                  onClick={() => setSortBy('featured')}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    sortBy === 'featured' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'hover:text-slate-900'
                  }`}
                >
                  Featured
                </button>
                <button
                  onClick={() => setSortBy('rating')}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    sortBy === 'rating' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'hover:text-slate-900'
                  }`}
                >
                  Highest Rated
                </button>
                <button
                  onClick={() => setSortBy('newest')}
                  className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    sortBy === 'newest' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'hover:text-slate-900'
                  }`}
                >
                  Newest
                </button>
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none pt-1 border-t border-slate-100">
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const count = cat === 'All' 
                ? PORTFOLIO_TEMPLATES.length 
                : PORTFOLIO_TEMPLATES.filter(p => p.category === cat).length;
              
              const isSelected = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200/70 hover:border-slate-300'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolios Grid */}
        {filteredPortfolios.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPortfolios.map((portfolio) => (
              <PortfolioCard
                key={portfolio.id}
                portfolio={portfolio}
                onOpenModal={handleOpenModal}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">No portfolios found</h3>
            <p className="text-xs text-slate-500">
              We couldn't find any portfolio template matching "{searchQuery}". Try selecting another category or resetting filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Detail / Prompt / Code Modal */}
      {activeModalPortfolio && (
        <PortfolioPromptModal
          portfolio={activeModalPortfolio}
          initialTab={modalInitialTab}
          onClose={() => setActiveModalPortfolio(null)}
        />
      )}
    </div>
  );
}
export default PortfoliosManager;
