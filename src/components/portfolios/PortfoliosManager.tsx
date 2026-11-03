import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Sparkles, 
  ArrowLeft, 
  Bot, 
  Compass, 
  ChevronDown,
  Layers,
  Terminal,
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
  isSignedIn?: boolean;
  onAuthRequired?: (message?: string) => void;
}

export function PortfoliosManager({ 
  onNavigateHome, 
  isSignedIn = false, 
  onAuthRequired 
}: PortfoliosManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [filterMode, setFilterMode] = useState<'featured' | 'newest' | 'all'>('featured');
  const [activeModalPortfolio, setActiveModalPortfolio] = useState<PortfolioTemplate | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'preview' | 'code' | 'prompt'>('preview');

  const handleOpenModal = (portfolio: PortfolioTemplate, tab: 'preview' | 'code' | 'prompt' = 'preview') => {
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

    if (filterMode === 'newest') {
      result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (filterMode === 'featured') {
      result = [...result].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }

    return result;
  }, [searchQuery, selectedCategory, filterMode]);

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-y-auto bg-[#0a0d14] text-slate-100 relative">
      {/* Background Radial Glow Matching Reference Image */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px] bg-gradient-to-b from-indigo-700/25 via-violet-900/15 to-transparent blur-3xl pointer-events-none" />

      {/* Top Breadcrumb / Navigation Bar */}
      <div className="border-b border-slate-800/80 bg-[#0f1422]/80 backdrop-blur-md px-6 py-3.5 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onNavigateHome && (
              <button
                type="button"
                onClick={onNavigateHome}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white px-3 py-1.5 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
            )}
            <span className="text-slate-700">|</span>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Compass className="w-3.5 h-3.5 text-indigo-400" />
              <span>JobMerge Workspace</span>
              <span>/</span>
              <span className="text-white font-bold">Portfolios Library</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold text-[11px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>22 Handcrafted Templates</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 relative z-10">
        {/* Tool Ecosystem Strip (Matching Reference Image) */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 text-xs font-bold text-slate-400 py-1 opacity-90 overflow-x-auto">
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

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display">
            The Design Prompt Library to <br />
            <span className="bg-gradient-to-r from-indigo-400 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
              Vibe Code Better Portfolios
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            Browse real interactive designs → Sign in → Copy AI prompt & source code → Paste into Cursor or Bolt → Ship your portfolio fast.
          </p>
        </div>

        {/* Filter Bar (Matching Reference Image) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
          {/* Left Pill Group: Featured | Newest | Free */}
          <div className="flex items-center gap-1 bg-[#131722] p-1.5 rounded-full border border-slate-800 shadow-inner">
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

          {/* Center Search Input */}
          <div className="relative w-full md:max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search portfolios..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#131722] border border-slate-800 rounded-full text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Right Category Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter templates by category"
              className="appearance-none bg-[#131722] hover:bg-slate-800 border border-slate-800 text-xs font-bold text-white px-4 py-2 pr-9 rounded-full cursor-pointer focus:outline-none focus:border-indigo-500 transition-all"
            >
              <option value="All">All Templates (22)</option>
              {(PORTFOLIO_CATEGORIES as readonly string[]).filter(c => c !== 'All').map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Portfolios Cards Grid (Matching Reference Image) */}
        {filteredPortfolios.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredPortfolios.map((portfolio) => (
              <PortfolioCard
                key={portfolio.id}
                portfolio={portfolio}
                isSignedIn={isSignedIn}
                onOpenModal={handleOpenModal}
                onAuthRequired={onAuthRequired}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#121623] rounded-2xl border border-slate-800 p-12 text-center max-w-md mx-auto space-y-3">
            <h3 className="text-base font-bold text-white">No portfolios found</h3>
            <p className="text-xs text-slate-400">
              We couldn't find any portfolio matching your search. Try resetting your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setFilterMode('featured');
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Viewer / Preview Modal with Auth Protection */}
      {activeModalPortfolio && (
        <PortfolioPromptModal
          portfolio={activeModalPortfolio}
          initialTab={modalInitialTab}
          isSignedIn={isSignedIn}
          onClose={() => setActiveModalPortfolio(null)}
          onAuthRequired={onAuthRequired}
        />
      )}
    </div>
  );
}
export default PortfoliosManager;
