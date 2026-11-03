import React, { useState, useEffect } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Sparkles, 
  Code2, 
  Eye,
  Monitor, 
  Tablet, 
  Smartphone,
  Terminal, 
  RotateCcw,
  Lock,
  LogIn,
  Share2
} from 'lucide-react';
import { PortfolioTemplate } from '../../data/portfoliosData';

interface PortfolioPromptModalProps {
  portfolio: PortfolioTemplate | null;
  initialTab?: 'preview' | 'code' | 'prompt';
  theme?: 'dark' | 'light';
  isSignedIn?: boolean;
  onClose: () => void;
  onAuthRequired?: (message?: string) => void;
}

export function PortfolioPromptModal({ 
  portfolio, 
  initialTab = 'preview', 
  theme = 'dark',
  isSignedIn = false,
  onClose,
  onAuthRequired 
}: PortfolioPromptModalProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'prompt'>(initialTab);
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(0);

  const isDark = theme === 'dark';

  // Sync initialTab when modal opens
  useEffect(() => {
    setActiveTab(initialTab);
    setIframeLoading(true);
  }, [initialTab, portfolio]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!portfolio) return null;

  const handleCopyPrompt = () => {
    if (!isSignedIn) {
      if (onAuthRequired) {
        onAuthRequired("Sign in or create your free account to copy AI agent prompts.");
      }
      return;
    }
    navigator.clipboard.writeText(portfolio.prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2200);
  };

  const handleCopyCode = () => {
    if (!isSignedIn) {
      if (onAuthRequired) {
        onAuthRequired("Sign in or create your free account to copy component code.");
      }
      return;
    }
    navigator.clipboard.writeText(portfolio.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  const handleCopyUrl = () => {
    if (!isSignedIn) {
      if (onAuthRequired) {
        onAuthRequired("Sign in or create your free account to copy template URLs.");
      }
      return;
    }
    const url = typeof window !== 'undefined' 
      ? `${window.location.origin}/?tab=Portfolios&template=${portfolio.slug}`
      : `https://jobmerge.com/?tab=Portfolios&template=${portfolio.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleTabChange = (tab: 'preview' | 'code' | 'prompt') => {
    if ((tab === 'code' || tab === 'prompt') && !isSignedIn) {
      if (onAuthRequired) {
        onAuthRequired(`Sign in or create your free account to access ${tab === 'code' ? 'component source code' : 'AI prompts'}.`);
      }
      return;
    }
    setActiveTab(tab);
  };

  const getViewportContainerClass = () => {
    switch (viewport) {
      case 'mobile':
        return 'w-[390px] h-[844px] max-h-[82vh] rounded-[42px] border-[10px] border-slate-900 shadow-2xl my-auto overflow-hidden bg-black ring-1 ring-slate-800';
      case 'tablet':
        return 'w-[768px] h-[1024px] max-h-[84vh] rounded-2xl border-[6px] border-slate-900 shadow-2xl my-auto overflow-hidden bg-black ring-1 ring-slate-800';
      case 'desktop':
      default:
        return 'w-full h-full';
    }
  };

  const previewUrl = `https://jiro.build/preview/template/portfolio/${portfolio.slug}`;

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-2 md:p-5 backdrop-blur-md animate-fade-in ${
        isDark ? 'bg-slate-950/85' : 'bg-slate-900/60'
      }`}
      onClick={onClose}
    >
      <div 
        className={`relative w-full max-w-[98vw] h-full max-h-[98vh] flex flex-col rounded-none sm:rounded-2xl shadow-2xl border overflow-hidden transition-colors ${
          isDark 
            ? 'bg-[#0a0d14] border-slate-800 text-slate-100' 
            : 'bg-white border-slate-200 text-slate-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navbar */}
        <div className={`flex items-center justify-between px-4 sm:px-6 py-3 border-b shrink-0 transition-colors ${
          isDark 
            ? 'border-slate-800 bg-[#0f1422]' 
            : 'border-slate-200 bg-slate-50/90'
        }`}>
          {/* Left: Template info */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-sm shrink-0">
              {portfolio.author.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className={`text-[11px] font-bold ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>
                  Portfolio
                </span>
                <span className={isDark ? 'text-slate-600' : 'text-slate-300'}>•</span>
                <span className={`text-xs truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  By {portfolio.author}
                </span>
              </div>
              <h2 className={`text-sm sm:text-base font-extrabold tracking-tight truncate ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                {portfolio.name}
              </h2>
            </div>
          </div>

          {/* Center: View Switcher (Preview, Code, Prompt) + Device Viewports */}
          <div className="hidden md:flex items-center gap-3">
            {/* View Mode Tabs */}
            <div className={`flex items-center gap-1 p-1 rounded-xl border text-xs font-semibold ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              <button
                type="button"
                onClick={() => handleTabChange('preview')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'preview' 
                    ? 'bg-indigo-600 text-white font-bold shadow-2xs' 
                    : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Website Preview</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange('code')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'code' 
                    ? 'bg-indigo-600 text-white font-bold shadow-2xs' 
                    : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {!isSignedIn && <Lock className="w-3 h-3 text-amber-400" />}
                <Code2 className="w-3.5 h-3.5" />
                <span>View Code</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange('prompt')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'prompt' 
                    ? 'bg-indigo-600 text-white font-bold shadow-2xs' 
                    : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {!isSignedIn && <Lock className="w-3 h-3 text-amber-400" />}
                <Terminal className="w-3.5 h-3.5" />
                <span>AI Prompt</span>
              </button>
            </div>

            {/* Viewport Switcher (Active in preview mode) */}
            {activeTab === 'preview' && (
              <div className={`flex items-center gap-1 p-1 rounded-xl border text-xs ${
                isDark ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
              }`}>
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  title="Desktop View (Full Width)"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewport === 'desktop' 
                      ? (isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-2xs') 
                      : isDark ? 'hover:text-white' : 'hover:text-slate-900'
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('tablet')}
                  title="Tablet View (768px)"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewport === 'tablet' 
                      ? (isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-2xs') 
                      : isDark ? 'hover:text-white' : 'hover:text-slate-900'
                  }`}
                >
                  <Tablet className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  title="Mobile View (390px)"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    viewport === 'mobile' 
                      ? (isDark ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-2xs') 
                      : isDark ? 'hover:text-white' : 'hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIframeLoading(true);
                    setIframeKey((k) => k + 1);
                  }}
                  title="Reload Preview"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ml-1 border-l pl-2 ${
                    isDark ? 'border-slate-800 hover:text-white' : 'border-slate-200 hover:text-slate-900'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Share / Copy URL button */}
            <button
              type="button"
              onClick={handleCopyUrl}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                isDark 
                  ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-white' 
                  : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
              }`}
              title="Copy Template URL"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  {!isSignedIn && <Lock className="w-3 h-3 text-amber-500" />}
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Copy URL</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyPrompt}
              className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95 ${
                copiedPrompt
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-indigo-500/20'
              }`}
            >
              {copiedPrompt ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Prompt Copied!</span>
                </>
              ) : (
                <>
                  {!isSignedIn && <Lock className="w-3 h-3 text-amber-300" />}
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Copy Prompt</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className={`p-1.5 rounded-xl transition-colors cursor-pointer ${
                isDark 
                  ? 'text-slate-400 hover:text-white hover:bg-slate-800' 
                  : 'text-slate-400 hover:text-slate-900 hover:bg-slate-100'
              }`}
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Viewport Body */}
        <div className={`flex-1 overflow-hidden flex flex-col items-center justify-center relative ${
          isDark ? 'bg-slate-950' : 'bg-slate-100/70'
        }`}>
          {/* TAB 1: Exact Live Website Preview */}
          {activeTab === 'preview' && (
            <div className="w-full h-full flex items-center justify-center overflow-auto p-0 sm:p-2">
              <div className={`relative transition-all duration-300 ${getViewportContainerClass()}`}>
                {iframeLoading && (
                  <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 z-10 ${
                    isDark ? 'bg-[#0a0d14]' : 'bg-white'
                  }`}>
                    <div className="w-10 h-10 border-3 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
                    <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Loading interactive preview for {portfolio.name}...
                    </span>
                  </div>
                )}
                <iframe
                  key={iframeKey}
                  src={previewUrl}
                  title={portfolio.name}
                  onLoad={() => setIframeLoading(false)}
                  className="w-full h-full border-0 block bg-white"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Source Code View */}
          {activeTab === 'code' && (
            <div className="w-full h-full max-w-6xl p-4 sm:p-6 overflow-y-auto space-y-4">
              {!isSignedIn ? (
                <div className="my-auto py-20 flex flex-col items-center justify-center text-center space-y-4 max-w-md mx-auto">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Lock className="w-7 h-7" />
                  </div>
                  <h3 className={`text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Sign In to View Source Code
                  </h3>
                  <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Create your free JobMerge account or sign in to inspect full React/TSX component code and copy ready-to-run files.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (onAuthRequired) {
                        onAuthRequired("Sign in to unlock full template source code.");
                      }
                    }}
                    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 cursor-pointer transition-all"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Sign In to Unlock Code</span>
                  </button>
                </div>
              ) : (
                <>
                  <div className={`flex items-center justify-between text-xs px-4 py-2.5 rounded-xl sticky top-0 z-10 backdrop-blur-md border ${
                    isDark 
                      ? 'text-slate-400 bg-slate-900/90 border-slate-800' 
                      : 'text-slate-600 bg-white/90 border-slate-200 shadow-2xs'
                  }`}>
                    <span className="font-mono text-indigo-500 font-bold truncate">
                      /components/templates/{portfolio.slug}/PortfolioHero.tsx
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer shrink-0"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Code Copied!' : 'Copy Code'}</span>
                    </button>
                  </div>

                  <div className="relative rounded-2xl border border-slate-800 bg-[#0a0d14] text-slate-100 p-5 font-mono text-xs overflow-x-auto shadow-2xl leading-relaxed select-all">
                    <pre className="whitespace-pre-wrap">{portfolio.code}</pre>
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 3: Full AI Agent Prompt */}
          {activeTab === 'prompt' && (
            <div className="w-full h-full max-w-6xl p-4 sm:p-6 overflow-y-auto space-y-4">
              {!isSignedIn ? (
                <div className="my-auto py-20 flex flex-col items-center justify-center text-center space-y-4 max-w-md mx-auto">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Lock className="w-7 h-7" />
                  </div>
                  <h3 className={`text-xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Sign In to Copy AI Prompts
                  </h3>
                  <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Create your free JobMerge account or sign in to copy production-ready prompts for Cursor, Bolt.new, Claude, and Lovable.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (onAuthRequired) {
                        onAuthRequired("Sign in to unlock AI portfolio prompts.");
                      }
                    }}
                    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 cursor-pointer transition-all"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Sign In to Unlock Prompt</span>
                  </button>
                </div>
              ) : (
                <>
                  <div className={`flex items-center justify-between text-xs px-4 py-2.5 rounded-xl sticky top-0 z-10 backdrop-blur-md border ${
                    isDark 
                      ? 'text-slate-400 bg-slate-900/90 border-slate-800' 
                      : 'text-slate-600 bg-white/90 border-slate-200 shadow-2xs'
                  }`}>
                    <div className="flex items-center gap-2 truncate">
                      <Terminal className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span className={`font-bold truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        AI Agent Prompt (Ready for Cursor, Bolt.new, Claude, Antigravity)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer shrink-0"
                    >
                      {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedPrompt ? 'Prompt Copied!' : 'Copy Full Prompt'}</span>
                    </button>
                  </div>

                  <div className="relative rounded-2xl border border-slate-800 bg-[#0a0d14] text-slate-100 p-5 font-mono text-xs overflow-x-auto shadow-2xl leading-relaxed select-all">
                    <pre className="whitespace-pre-wrap">{portfolio.prompt}</pre>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Modal Bottom Bar */}
        <div className={`px-6 py-2.5 border-t flex items-center justify-between text-xs shrink-0 transition-colors ${
          isDark 
            ? 'border-slate-800 bg-[#0f1422] text-slate-400' 
            : 'border-slate-200 bg-slate-50 text-slate-500'
        }`}>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Live interactive template preview • Scroll and interact directly with components</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleTabChange('code')}
              className={`hover:underline transition-colors cursor-pointer font-bold flex items-center gap-1 ${
                isDark ? 'text-indigo-400' : 'text-indigo-600'
              }`}
            >
              {!isSignedIn && <Lock className="w-3 h-3 text-amber-400" />}
              <span>View Code</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className={`hover:underline transition-colors cursor-pointer font-bold flex items-center gap-1 ${
                isDark ? 'text-indigo-400' : 'text-indigo-600'
              }`}
            >
              {!isSignedIn && <Lock className="w-3 h-3 text-amber-400" />}
              <span>Copy Prompt for Agent</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
