import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Sparkles, 
  Bot, 
  ChevronDown, 
  Layers, 
  Terminal, 
  Code2,
  RefreshCw
} from 'lucide-react';
import { 
  PORTFOLIO_TEMPLATES, 
  PORTFOLIO_ROLE_CATEGORIES, 
  PortfolioTemplate 
} from '../../data/portfoliosData';
import { fetchPortfolioTemplates } from '../../services/portfolioService';
import { PortfolioCard } from './PortfolioCard';
import { PortfolioPromptModal } from './PortfolioPromptModal';

interface PortfoliosManagerProps {
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  onNavigateHome?: () => void;
  isSignedIn?: boolean;
  onAuthRequired?: (message?: string) => void;
}

export function PortfoliosManager({ 
  theme = 'dark',
  onToggleTheme,
  onNavigateHome, 
  isSignedIn = false, 
  onAuthRequired 
}: PortfoliosManagerProps) {
  const [portfolios, setPortfolios] = useState<PortfolioTemplate[]>(PORTFOLIO_TEMPLATES);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [filterMode, setFilterMode] = useState<'featured' | 'newest' | 'all'>('featured');
  const [activeModalPortfolio, setActiveModalPortfolio] = useState<PortfolioTemplate | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'preview' | 'prompt'>('preview');

  const isDark = theme === 'dark';

  // Fetch dynamic templates from Admin-managed API
  const loadPortfolios = async () => {
    setIsLoading(true);
    try {
      const data = await fetchPortfolioTemplates();
      if (data && data.length > 0) {
        setPortfolios(data);
      }
    } catch (err) {
      console.warn('Could not refresh portfolios:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolios();
  }, []);

  const handleOpenModal = (portfolio: PortfolioTemplate, tab: 'preview' | 'prompt' = 'preview') => {
    setActiveModalPortfolio(portfolio);
    setModalInitialTab(tab);
  };

  // Filter and sort portfolios
  const filteredPortfolios = useMemo(() => {
    let result = portfolios.filter((portfolio) => {
      const matchesCategory = 
        selectedCategory === 'All' || portfolio.roleCategory === selectedCategory;
      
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
  }, [portfolios, searchQuery, selectedCategory, filterMode]);

  return (
    <div className={`flex-1 flex flex-col min-h-0 overflow-y-auto transition-colors duration-200 relative ${
      isDark ? 'bg-[#0a0d14] text-slate-100' : 'bg-[#f8f9fa] text-slate-900'
    }`}>
      {/* Background Radial Glow Matching Reference Image */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px] blur-3xl pointer-events-none transition-opacity duration-300 ${
        isDark 
          ? 'bg-gradient-to-b from-indigo-700/25 via-violet-900/15 to-transparent' 
          : 'bg-gradient-to-b from-indigo-100/70 via-purple-50/40 to-transparent'
      }`} />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 relative z-10">
        {/* Tool Ecosystem Strip (Matching JobMerge System) */}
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

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4 pt-2">
          {/* Badge */}
          <div className="inline-flex items-center justify-center">
            <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-bold text-xs transition-colors shadow-xs ${
              isDark 
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
            }`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>22 Handcrafted Templates</span>
            </span>
          </div>

          <h1 className={`text-3xl sm:text-5xl font-black tracking-tight font-display transition-colors ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            The Design Prompt Library to <br />
            <span className={`bg-clip-text text-transparent ${
              isDark 
                ? 'bg-gradient-to-r from-indigo-400 via-indigo-300 to-violet-400' 
                : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-700'
            }`}>
              Vibe Code Better Portfolios
            </span>
          </h1>

          <p className={`text-xs sm:text-sm max-w-xl mx-auto leading-relaxed transition-colors ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Browse real interactive designs → Sign in → Copy AI prompt → Paste into Cursor or Bolt → Ship your portfolio fast.
          </p>
        </div>

        {/* Filter Bar (Matching JobMerge Page Style) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
          {/* Left Pill Group: Featured | Newest | Free */}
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

          {/* Center Search Input */}
          <div className="relative w-full md:max-w-xs">
            <Search className={`w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isDark ? 'text-slate-500' : 'text-gray-400'
            }`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search portfolios..."
              className={`w-full pl-9 pr-3 py-2 text-xs rounded-xl border transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/10 ${
                isDark 
                  ? 'bg-[#131722] border-slate-800 text-white placeholder-slate-500 focus:border-indigo-500' 
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 shadow-xs focus:border-[#4f46e5]'
              }`}
            />
          </div>

          {/* Right Category Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter templates by category"
              className={`appearance-none border text-xs font-bold px-4 py-2 pr-9 rounded-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all ${
                isDark 
                  ? 'bg-[#131722] hover:bg-slate-800 border-slate-800 text-white focus:border-indigo-500' 
                  : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-800 shadow-xs focus:border-[#4f46e5]'
              }`}
            >
              <option value="All">All Categories ({portfolios.length})</option>
              {(PORTFOLIO_ROLE_CATEGORIES as readonly string[]).filter(c => c !== 'All').map(c => {
                const count = portfolios.filter(p => p.roleCategory === c).length;
                return (
                  <option key={c} value={c}>{c} ({count})</option>
                );
              })}
            </select>
            <ChevronDown className={`w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${
              isDark ? 'text-slate-400' : 'text-gray-400'
            }`} />
          </div>
        </div>

        {/* Portfolios Cards Grid (Matching Reference Image) */}
        {filteredPortfolios.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredPortfolios.map((portfolio, idx) => (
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
        ) : (
          <div className={`rounded-2xl border p-12 text-center max-w-md mx-auto space-y-3 ${
            isDark 
              ? 'bg-[#121623] border-slate-800 text-white' 
              : 'bg-white border-slate-200 text-slate-900 shadow-xs'
          }`}>
            <h3 className="text-base font-bold">No portfolios found</h3>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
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
          theme={theme}
          isSignedIn={isSignedIn}
          onClose={() => setActiveModalPortfolio(null)}
          onAuthRequired={onAuthRequired}
        />
      )}
    </div>
  );
}
export default PortfoliosManager;
