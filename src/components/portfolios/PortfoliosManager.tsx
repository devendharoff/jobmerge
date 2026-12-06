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
import { loadRazorpay } from '../../utils/razorpay';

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

  const triggerBrowserDownload = (url: string, fileName: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDownloadCode = async (portfolio: PortfolioTemplate) => {
    if (!isSignedIn) {
      onAuthRequired?.('Sign in or create a free account to unlock and download portfolio source code.');
      return;
    }

    try {
      const res = await fetch(`/api/portfolios/download?slug=${encodeURIComponent(portfolio.slug)}`, {
        cache: 'no-store',
      });
      const json = await res.json();

      if (res.ok && json.success && json.downloadUrl) {
        triggerBrowserDownload(json.downloadUrl, json.fileName || `${portfolio.slug}.zip`);
        return;
      }

      if (res.status === 402 && json.requiresPayment) {
        const checkoutRes = await fetch('/api/portfolios/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug: portfolio.slug }),
        });
        const order = await checkoutRes.json();
        if (!checkoutRes.ok || !order.success) {
          alert(order.error || 'Could not start payment.');
          return;
        }

        const loaded = await loadRazorpay();
        if (!loaded || !(window as any).Razorpay) {
          alert('Failed to load Razorpay checkout. Please disable ad-blockers and try again.');
          return;
        }

        const rzp = new (window as any).Razorpay({
          key: order.keyId,
          amount: order.amount,
          currency: order.currency || 'INR',
          name: 'JobMerge Portfolios',
          description: `Source Code: ${portfolio.name}`,
          order_id: order.orderId,
          handler: async (response: any) => {
            const verifyRes = await fetch('/api/portfolios/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                slug: portfolio.slug,
                amountInr: order.priceInr,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyJson = await verifyRes.json();
            if (!verifyRes.ok || !verifyJson.success) {
              alert(verifyJson.error || 'Payment verification failed.');
              return;
            }
            const dlRes = await fetch(`/api/portfolios/download?slug=${encodeURIComponent(portfolio.slug)}`, {
              cache: 'no-store',
            });
            const dlJson = await dlRes.json();
            if (dlRes.ok && dlJson.success && dlJson.downloadUrl) {
              triggerBrowserDownload(dlJson.downloadUrl, dlJson.fileName || `${portfolio.slug}.zip`);
            } else {
              alert(dlJson.error || 'Payment succeeded! Contact support if download did not start.');
            }
          },
          theme: { color: '#4f46e5' },
        });
        rzp.open();
        return;
      }

      alert(json.error || 'Source code is not available yet.');
    } catch (err: any) {
      alert(err?.message || 'Network error while preparing download.');
    }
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
      isDark ? 'bg-[#0a0d14] text-slate-100' : 'bg-[#EBEAE6] text-black'
    }`}>
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 w-full space-y-6 relative z-10">
        {/* Flat Editorial Header (No nested box-in-box or marquee clutter) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-black/10">
          <div className="space-y-2 max-w-2xl">
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full font-bold text-[11px] uppercase tracking-[0.14em] ${
              isDark
                ? 'bg-slate-900 text-[#ffb399] border border-[#FF5400]/25'
                : 'bg-white text-black border border-black/10'
            }`}>
              <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
              <span>22 Handcrafted Templates</span>
            </span>

            <h1
              className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight leading-[0.98] ${
                isDark ? 'text-white' : 'text-black'
              }`}
              style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
            >
              VIBE CODE <span className="text-[#FF5400]">BETTER PORTFOLIOS</span>
            </h1>

            <p className={`text-xs sm:text-sm max-w-xl leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-[#5c5652]'
            }`}>
              Explore live interactive portfolio websites, copy their production-ready AI prompts, and ship your own site in minutes.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left Pill Group: Featured | Newest | Free */}
          <div className={`flex items-center gap-1.5 p-1.5 rounded-full border transition-colors ${
            isDark 
              ? 'bg-[#131722] border-slate-800' 
              : 'bg-white border-black/10'
          }`}>
            <WaterButton
              type="button"
              onClick={() => setFilterMode('featured')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'featured'
                  ? isDark ? 'bg-white text-black' : 'bg-[#FF5400] text-white'
                  : isDark ? 'text-slate-400 hover:text-white' : 'text-black/70 hover:text-black hover:bg-[#EBEAE6]'
              }`}
            >
              Featured
            </WaterButton>
            <WaterButton
              type="button"
              onClick={() => setFilterMode('newest')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'newest'
                  ? isDark ? 'bg-white text-black' : 'bg-[#FF5400] text-white'
                  : isDark ? 'text-slate-400 hover:text-white' : 'text-black/70 hover:text-black hover:bg-[#EBEAE6]'
              }`}
            >
              Newest
            </WaterButton>
            <WaterButton
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filterMode === 'all'
                  ? isDark ? 'bg-white text-black' : 'bg-[#FF5400] text-white'
                  : isDark ? 'text-slate-400 hover:text-white' : 'text-black/70 hover:text-black hover:bg-[#EBEAE6]'
              }`}
            >
              Free
            </WaterButton>
          </div>

          {/* Center Search Input */}
          <div className="relative w-full md:max-w-xs">
            <Search className={`w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isDark ? 'text-slate-500' : 'text-[#5c5652]'
            }`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search portfolios..."
              className={`w-full pl-9 pr-3 py-2 text-xs rounded-full border transition-colors focus:outline-none ${
                isDark 
                  ? 'bg-[#131722] border-slate-800 text-white placeholder-slate-500 focus:border-[#FF5400]' 
                  : 'bg-white border-black/10 text-black placeholder-[#5c5652] focus:border-[#FF5400]'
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
                onDownloadCode={handleDownloadCode}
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
