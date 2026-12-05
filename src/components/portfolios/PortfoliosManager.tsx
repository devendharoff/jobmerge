import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  ChevronDown, 
  Layers
} from 'lucide-react';
import { 
  PORTFOLIO_TEMPLATES, 
  PORTFOLIO_ROLE_CATEGORIES, 
  PortfolioTemplate 
} from '../../data/portfoliosData';
import { fetchPortfolioTemplates } from '../../services/portfolioService';
import { PortfolioCard } from './PortfolioCard';
import { PortfolioPromptModal } from './PortfolioPromptModal';
import { PortfolioCustomizerModal } from './PortfolioCustomizerModal';
import { PlatformMarquee } from './PlatformMarquee';
import { WaterButton } from '../ui/WaterButton';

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
  const [customizingPortfolio, setCustomizingPortfolio] = useState<PortfolioTemplate | null>(null);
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
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 relative z-10">
        {/* Supported AI Agent Platforms Marquee */}
        <PlatformMarquee isDark={isDark} />

        {/* Hero Section — Clean Editorial Split Layout */}
        <div className={`rounded-3xl border p-6 sm:p-8 transition-colors ${
          isDark
            ? 'bg-[#111522] border-slate-800/90'
            : 'bg-white border-[#E0DDD7] shadow-xs'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Title & Value Proposition */}
            <div className="lg:col-span-7 space-y-3">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold text-xs transition-colors ${
                isDark 
                  ? 'bg-[#F9E2E1]0/15 text-[#ffb399] border border-[#FF5400]/25' 
                  : 'bg-[#F9E2E1] text-[#FF5400] border border-[#E4DCFC]'
              }`}>
                <Layers className="w-3.5 h-3.5" />
                <span>22 Handcrafted Templates</span>
              </span>

              <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-display leading-[1.15] ${
                isDark ? 'text-white' : 'text-[#111827]'
              }`}>
                Vibe Code Better Portfolios
              </h1>

              <p className={`text-xs sm:text-sm max-w-xl leading-relaxed ${
                isDark ? 'text-slate-400' : 'text-[#64748B]'
              }`}>
                Explore live interactive portfolio websites, copy their production-ready AI prompts, and ship your own site in minutes.
              </p>
            </div>

            {/* Right: Clean 3-Step Workflow Strip */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 sm:gap-3">
              {[
                { step: '01', title: 'Preview', desc: 'Test live designs' },
                { step: '02', title: 'Copy Prompt', desc: 'One-click AI spec' },
                { step: '03', title: 'Ship Fast', desc: 'Paste & deploy' },
              ].map((item) => (
                <div
                  key={item.step}
                  className={`rounded-2xl border p-3 sm:p-3.5 space-y-1 transition-colors ${
                    isDark
                      ? 'bg-slate-900/70 border-slate-800'
                      : 'bg-[#EBEAE6] border-[#E0DDD7]'
                  }`}
                >
                  <span className={`block text-[10px] font-bold tracking-wider uppercase ${
                    isDark ? 'text-[#FF5400]' : 'text-[#FF5400]'
                  }`}>
                    {item.step}
                  </span>
                  <p className={`text-xs sm:text-sm font-bold leading-tight ${
                    isDark ? 'text-white' : 'text-[#111827]'
                  }`}>
                    {item.title}
                  </p>
                  <p className={`text-[11px] leading-snug ${
                    isDark ? 'text-slate-400' : 'text-[#64748B]'
                  }`}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
          {/* Left Pill Group: Featured | Newest | Free */}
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
              className={`w-full pl-9 pr-3 py-2 text-xs rounded-xl border transition-colors focus:outline-none focus:ring-2 ${
                isDark 
                  ? 'bg-[#131722] border-slate-800 text-white placeholder-slate-500 focus:border-slate-500 focus:ring-slate-500/20' 
                  : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 shadow-xs focus:border-slate-900 focus:ring-slate-900/10'
              }`}
            />
          </div>

          {/* Right Category Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter templates by category"
              className={`appearance-none border text-xs font-bold px-4 py-2 pr-9 rounded-xl cursor-pointer focus:outline-none focus:ring-2 transition-all ${
                isDark 
                  ? 'bg-[#131722] hover:bg-slate-800 border-slate-800 text-white focus:border-slate-500 focus:ring-slate-500/20' 
                  : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-800 shadow-xs focus:border-slate-900 focus:ring-slate-900/10'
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
                onCustomize={(p) => setCustomizingPortfolio(p)}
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
            <WaterButton
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setFilterMode('featured');
              }}
              className={`px-4 py-2 font-bold text-xs rounded-xl cursor-pointer transition-colors ${
                isDark
                  ? 'bg-white hover:bg-slate-200 text-slate-950'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              Reset Filters
            </WaterButton>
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
          onEditTemplate={(p) => {
            setActiveModalPortfolio(null);
            setCustomizingPortfolio(p);
          }}
          onAuthRequired={onAuthRequired}
        />
      )}

      {/* Resume-to-Portfolio AI & Click-to-Swap Media Studio */}
      {customizingPortfolio && (
        <PortfolioCustomizerModal
          portfolio={customizingPortfolio}
          theme={theme}
          isSignedIn={isSignedIn}
          onClose={() => setCustomizingPortfolio(null)}
          onAuthRequired={onAuthRequired}
        />
      )}
    </div>
  );
}
export default PortfoliosManager;
