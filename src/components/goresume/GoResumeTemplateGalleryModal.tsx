import React, { useState, useMemo } from 'react';
import { 
  Search, X, Check, ArrowRight, Sparkles, Users, Award, 
  CheckCircle2, ShieldCheck, Flame, SlidersHorizontal, Eye,
  Palette, ZoomIn
} from 'lucide-react';
import { GORESUME_TEMPLATES_CATALOG, GoResumeTemplate } from '../../data/goresumeTemplates';

interface GoResumeTemplateGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTemplateId: string;
  onSelectTemplate: (template: GoResumeTemplate, selectedColor?: string) => void;
}

export default function GoResumeTemplateGalleryModal({
  isOpen,
  onClose,
  selectedTemplateId,
  onSelectTemplate,
}: GoResumeTemplateGalleryModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [atsOnly, setAtsOnly] = useState<boolean>(false);
  const [hoveredTemplate, setHoveredTemplate] = useState<GoResumeTemplate | null>(null);
  const [selectedColorMap, setSelectedColorMap] = useState<Record<string, string>>({});

  // Selected template object
  const currentSelected = useMemo(() => {
    return GORESUME_TEMPLATES_CATALOG.find(t => t.id === selectedTemplateId) || GORESUME_TEMPLATES_CATALOG[0];
  }, [selectedTemplateId]);

  // Categories list matching GoResume
  const categories = [
    'All',
    'Popular',
    'ATS Friendly',
    'Executive',
    'Corporate',
    'Technical',
    'Creative',
    'Minimalist',
    'Academic'
  ];

  // Filter logic
  const filteredTemplates = useMemo(() => {
    return GORESUME_TEMPLATES_CATALOG.filter(template => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = template.name.toLowerCase().includes(q);
        const matchesDesc = template.description.toLowerCase().includes(q);
        const matchesCategory = template.category.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCategory) return false;
      }

      // 2. ATS-only toggle
      if (atsOnly && !template.isAts) {
        return false;
      }

      // 3. Category Filter
      if (activeCategory === 'All') return true;
      if (activeCategory === 'Popular') return template.isPopular;
      if (activeCategory === 'ATS Friendly') return template.isAts;
      return template.category.toLowerCase() === activeCategory.toLowerCase();
    });
  }, [searchQuery, atsOnly, activeCategory]);

  const handleApply = (tpl: GoResumeTemplate) => {
    const chosenColor = selectedColorMap[tpl.id] || tpl.defaultColor || (tpl.colors && tpl.colors[0]);
    onSelectTemplate(tpl, chosenColor);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-start p-2 sm:p-4 md:p-6 transition-all duration-200 select-none">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#635ba9] flex items-center justify-center font-black shadow-xs">
              <Sparkles className="w-5 h-5 text-[#635ba9]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">Choose a Resume Template</h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-[#635ba9]">
                  {GORESUME_TEMPLATES_CATALOG.length} Templates
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Pick from battle-tested ATS-safe and executive layouts used by 700,000+ candidates
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all"
            title="Close Gallery"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between shrink-0">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Search templates (e.g. Auckland, Harvard, Shark)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#635ba9] focus:border-transparent transition-all shadow-xs"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* ATS Toggle Switch */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <ShieldCheck className={`w-4 h-4 ${atsOnly ? 'text-emerald-600' : 'text-slate-400'}`} />
                ATS-Friendly Only
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={atsOnly}
                onClick={() => setAtsOnly(!atsOnly)}
                className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out ${
                  atsOnly ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                    atsOnly ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </label>
          </div>
        </div>

        {/* Category Pills */}
        <div className="px-6 py-2.5 bg-white border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#635ba9] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Template Grid Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/60">
          {filteredTemplates.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-700">No templates found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for another keyword or turn off the ATS-only filter to see more templates.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setAtsOnly(false); setActiveCategory('All'); }}
                className="px-4 py-2 bg-white border border-slate-200 text-xs font-bold text-[#635ba9] rounded-xl hover:bg-slate-50 shadow-xs"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredTemplates.map((tpl) => {
                const isCurrent = tpl.id === selectedTemplateId;
                const activeColor = selectedColorMap[tpl.id] || tpl.defaultColor || (tpl.colors && tpl.colors[0]);

                return (
                  <div
                    key={tpl.id}
                    className={`group bg-white rounded-xl border transition-all duration-200 overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1 ${
                      isCurrent 
                        ? 'border-[#635ba9] ring-2 ring-[#635ba9]/30 shadow-md' 
                        : 'border-slate-200 hover:border-purple-300'
                    }`}
                  >
                    {/* Thumbnail Container */}
                    <div 
                      onClick={() => handleApply(tpl)}
                      className="relative aspect-[1/1.3] bg-slate-100 overflow-hidden border-b border-slate-100 cursor-pointer"
                    >
                      <img 
                        src={tpl.thumbnail} 
                        alt={tpl.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.classList.add('flex', 'items-center', 'justify-center', 'bg-slate-100', 'p-4');
                            parent.innerHTML = `
                              <div class="text-center space-y-2">
                                <div class="w-10 h-10 rounded-xl bg-purple-100 text-[#635ba9] font-black flex items-center justify-center mx-auto text-sm">
                                  ${tpl.name.slice(0, 2).toUpperCase()}
                                </div>
                                <p class="text-xs font-bold text-slate-800">${tpl.name}</p>
                                <span class="text-[10px] text-slate-500 uppercase font-semibold">${tpl.layout}</span>
                              </div>
                            `;
                          }
                        }}
                      />

                      {/* Top Badges */}
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                        {tpl.isAts ? (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-600/90 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm backdrop-blur-xs">
                            <ShieldCheck className="w-3 h-3" /> ATS 100%
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-md bg-slate-800/80 text-white text-[10px] font-bold shadow-sm backdrop-blur-xs">
                            Visual
                          </span>
                        )}

                        {tpl.count > 0 && (
                          <span className="px-2 py-0.5 rounded-md bg-white/90 text-slate-700 text-[10px] font-bold shadow-sm backdrop-blur-xs flex items-center gap-1">
                            <Users className="w-3 h-3 text-[#635ba9]" />
                            {tpl.count >= 1000 ? `${Math.round(tpl.count / 1000)}k` : tpl.count}
                          </span>
                        )}
                      </div>

                      {/* Hover Action Overlay */}
                      <div className="absolute inset-0 bg-[#635ba9]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-4 text-white text-center">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApply(tpl);
                          }}
                          className="px-4 py-2 bg-white text-[#635ba9] font-bold text-xs rounded-xl shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all"
                        >
                          {isCurrent ? 'Current Template' : 'Use This Template'}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <p className="text-[11px] font-medium text-white/90 mt-2 line-clamp-2 px-2">
                          {tpl.description}
                        </p>
                      </div>

                      {/* Current Checkmark Badge */}
                      {isCurrent && (
                        <div className="absolute bottom-2.5 right-2.5 bg-[#635ba9] text-white p-1 rounded-full shadow-md">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    {/* Card Footer Info */}
                    <div className="p-3.5 flex flex-col justify-between flex-1 bg-white">
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 
                            onClick={() => handleApply(tpl)}
                            className="text-sm font-bold text-slate-900 group-hover:text-[#635ba9] transition-colors cursor-pointer"
                          >
                            {tpl.name}
                          </h3>
                          <span className="text-[10px] font-semibold text-slate-400 capitalize">
                            {tpl.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                          {tpl.description}
                        </p>
                      </div>

                      {/* Color Palette preview dots */}
                      {tpl.colors && tpl.colors.length > 0 && (
                        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100">
                          <div className="flex items-center gap-1.5">
                            {tpl.colors.slice(0, 5).map((c, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedColorMap(prev => ({ ...prev, [tpl.id]: c }));
                                }}
                                className={`w-3.5 h-3.5 rounded-full border shadow-2xs transition-transform ${
                                  activeColor === c ? 'ring-2 ring-[#635ba9] scale-125' : 'hover:scale-110 border-slate-200'
                                }`}
                                style={{ backgroundColor: c }}
                                title={c}
                              />
                            ))}
                            {tpl.colors.length > 5 && (
                              <span className="text-[9px] text-slate-400 font-bold">
                                +{tpl.colors.length - 5}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleApply(tpl)}
                            className="text-[11px] font-bold text-[#635ba9] hover:underline"
                          >
                            Apply →
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-medium">Currently Selected:</span>
            <div className="flex items-center gap-2 px-3 py-1 bg-purple-50 text-[#635ba9] rounded-lg font-bold text-xs">
              <span>{currentSelected.name}</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-white rounded text-slate-600 font-semibold">
                {currentSelected.isAts ? 'ATS 100%' : 'Visual'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button
              onClick={() => handleApply(currentSelected)}
              className="px-5 py-2 text-xs font-bold bg-[#635ba9] hover:bg-[#524a91] text-white rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
            >
              Continue to Studio
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
