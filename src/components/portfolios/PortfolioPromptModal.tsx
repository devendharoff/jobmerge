import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Sparkles, 
  ExternalLink, 
  Code2, 
  Layers, 
  Terminal, 
  Bot, 
  Play, 
  Share2,
  FileCode,
  Laptop
} from 'lucide-react';
import { PortfolioTemplate } from '../../data/portfoliosData';

interface PortfolioPromptModalProps {
  portfolio: PortfolioTemplate | null;
  initialTab?: 'prompt' | 'code';
  onClose: () => void;
}

export function PortfolioPromptModal({ portfolio, initialTab = 'prompt', onClose }: PortfolioPromptModalProps) {
  const [activeMainTab, setActiveMainTab] = useState<'prompt' | 'code'>(initialTab);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedAgentTab, setSelectedAgentTab] = useState<'universal' | 'cursor' | 'bolt' | 'claude'>('universal');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    setActiveMainTab(initialTab);
  }, [initialTab]);

  // Ensure video always plays continuously in an infinite loop
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.play().catch(() => {});
    }
  }, [portfolio]);

  if (!portfolio) return null;

  const getAgentPrompt = () => {
    switch (selectedAgentTab) {
      case 'cursor':
        return `// Cursor / Windsurf Agent Rules:
// Target Template: ${portfolio.name}
// Role: ${portfolio.author} (${portfolio.category})

${portfolio.prompt}

// Specific Cursor Instructions:
// - Scaffold in Next.js 16 (App Router) + Tailwind CSS v4
// - Use Lucide React icons
// - Ensure full mobile and desktop responsiveness`;
      case 'bolt':
        return `Build this complete portfolio in Bolt.new / Lovable:

${portfolio.prompt}

// Vibe Coding Directives:
// 1. Maintain the dark sleek aesthetics and high-contrast typography
// 2. Add smooth scrolling and active nav states
// 3. Connect the inquiry form with state feedback`;
      case 'claude':
        return `You are an elite frontend design engineer. Implement the full portfolio application for "${portfolio.name}":

${portfolio.prompt}`;
      case 'universal':
      default:
        return portfolio.prompt;
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(getAgentPrompt());
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2200);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(portfolio.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-slate-900/65 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200/90 overflow-hidden text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-2xs shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                  {portfolio.category}
                </span>
                {portfolio.isPremium && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                    Premium
                  </span>
                )}
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight font-display truncate mt-0.5">
                {portfolio.name}
              </h2>
            </div>
          </div>

          {/* Action Buttons: Both View Code & Copy Prompt */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveMainTab('code')}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer border ${
                activeMainTab === 'code'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5 text-indigo-500" />
              <span>View Code</span>
            </button>

            <button
              onClick={handleCopyPrompt}
              className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
                copiedPrompt
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-indigo-500/20'
              }`}
            >
              {copiedPrompt ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Prompt Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Prompt</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer ml-1"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Always Playing Video Showcase */}
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-200 shadow-inner group">
            {portfolio.videoPreview ? (
              <video
                ref={videoRef}
                src={portfolio.videoPreview}
                poster={portfolio.thumbnail}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <img
                src={portfolio.thumbnail}
                alt={portfolio.name}
                className="w-full h-full object-cover object-top"
              />
            )}

            <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-semibold text-white border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Always Playing in Loop • {portfolio.author}</span>
            </div>
          </div>

          {/* Tab Selector: [Prompt & AI Instructions] vs [Source Code (TSX)] */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveMainTab('prompt')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  activeMainTab === 'prompt'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                <Terminal className="w-4 h-4" />
                <span>AI Agent Prompt (Exact Jiro Format)</span>
              </button>

              <button
                onClick={() => setActiveMainTab('code')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  activeMainTab === 'code'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                <FileCode className="w-4 h-4" />
                <span>View Code (React / TSX)</span>
              </button>
            </div>

            {activeMainTab === 'prompt' && (
              <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
                <button
                  onClick={() => setSelectedAgentTab('universal')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedAgentTab === 'universal' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'hover:text-slate-900'
                  }`}
                >
                  Universal
                </button>
                <button
                  onClick={() => setSelectedAgentTab('cursor')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedAgentTab === 'cursor' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'hover:text-slate-900'
                  }`}
                >
                  Cursor
                </button>
                <button
                  onClick={() => setSelectedAgentTab('bolt')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedAgentTab === 'bolt' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'hover:text-slate-900'
                  }`}
                >
                  Bolt / Lovable
                </button>
                <button
                  onClick={() => setSelectedAgentTab('claude')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    selectedAgentTab === 'claude' ? 'bg-white text-indigo-600 shadow-2xs font-bold' : 'hover:text-slate-900'
                  }`}
                >
                  Claude
                </button>
              </div>
            )}
          </div>

          {/* TAB 1: AI Prompt Display */}
          {activeMainTab === 'prompt' && (
            <div className="space-y-3">
              <div className="relative rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-4 font-mono text-xs overflow-x-auto max-h-96 shadow-inner leading-relaxed select-all">
                <button
                  onClick={handleCopyPrompt}
                  className="absolute top-3 right-3 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-sans font-bold flex items-center gap-1.5 shadow-md transition-colors cursor-pointer z-10"
                >
                  {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPrompt ? 'Copied Prompt!' : 'Copy Full Prompt'}</span>
                </button>
                <pre className="whitespace-pre-wrap">{getAgentPrompt()}</pre>
              </div>
            </div>
          )}

          {/* TAB 2: Source Code Display */}
          {activeMainTab === 'code' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500 bg-slate-100 px-3 py-2 rounded-xl">
                <span className="font-mono text-slate-700 font-bold">
                  /components/templates/{portfolio.slug}/PortfolioHero.tsx
                </span>
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1 bg-white hover:bg-slate-50 text-indigo-600 border border-slate-200 rounded-lg font-bold flex items-center gap-1 shadow-2xs cursor-pointer"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Code Copied!' : 'Copy Code'}</span>
                </button>
              </div>

              <div className="relative rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-4 font-mono text-xs overflow-x-auto max-h-96 shadow-inner leading-relaxed select-all">
                <pre className="whitespace-pre-wrap">{portfolio.code}</pre>
              </div>
            </div>
          )}

          {/* Usage Instructions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs mb-1">
                <span className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-[11px]">1</span>
                <span>Copy Prompt or Code</span>
              </div>
              <p className="text-xs text-slate-500">
                Click "Copy Prompt" for AI agents, or "View Code" to grab the raw React component.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs mb-1">
                <span className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-[11px]">2</span>
                <span>Paste into Agent or App</span>
              </div>
              <p className="text-xs text-slate-500">
                Paste into Cursor, Bolt.new, Claude, or your project's component directory.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white shadow-2xs">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs mb-1">
                <span className="w-5 h-5 rounded-full bg-indigo-50 flex items-center justify-center text-[11px]">3</span>
                <span>Launch & Customize</span>
              </div>
              <p className="text-xs text-slate-500">
                Enjoy immediate, production-ready live preview with full responsive support.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Bottom Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-indigo-500" />
            <span>Pre-engineered for Cursor, Bolt.new, Lovable, Claude, v0, Antigravity</span>
          </div>
          <button
            onClick={activeMainTab === 'code' ? handleCopyCode : handleCopyPrompt}
            className="text-indigo-600 font-bold hover:underline cursor-pointer flex items-center gap-1"
          >
            {activeMainTab === 'code' 
              ? (copiedCode ? 'Code copied to clipboard' : 'Click to copy component code')
              : (copiedPrompt ? 'Prompt copied to clipboard' : 'Click to copy full prompt')}
          </button>
        </div>
      </div>
    </div>
  );
}
