import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, X, Check, ArrowRight, Sparkles, Users, Award, 
  CheckCircle2, ShieldCheck, Flame, SlidersHorizontal, Eye,
  Palette, ZoomIn, ArrowLeft
} from 'lucide-react';
import { GORESUME_TEMPLATES_CATALOG, GoResumeTemplate, findTemplate } from '../../data/goresumeTemplates';
import { WaterButton } from '../ui/WaterButton';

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
  const [selectedColorMap, setSelectedColorMap] = useState<Record<string, string>>({});
  const [stagedTemplateId, setStagedTemplateId] = useState<string>(selectedTemplateId);
  const [isSearchOpenMobile, setIsSearchOpenMobile] = useState<boolean>(false);

  // Sync staged selection when selectedTemplateId changes
  useEffect(() => {
    if (selectedTemplateId) {
      setStagedTemplateId(selectedTemplateId);
    }
  }, [selectedTemplateId, isOpen]);

  // Selected template object
  const currentSelected = useMemo(() => {
    return findTemplate(stagedTemplateId || selectedTemplateId);
  }, [stagedTemplateId, selectedTemplateId]);

  // Categories list matching GoResume mobile chips
  const categories = [
    'All',
    'Engineer',
    'Fresher',
    'Senior',
    'Executive',
    'Creative',
    'Corporate',
    'Academic',
    'Minimalist'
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
      if (activeCategory === 'Engineer') {
        return template.category.toLowerCase().includes('tech') || 
               template.category.toLowerCase().includes('engineer') || 
               template.name.toLowerCase().includes('tech') ||
               ['puffin', 'caddisfly', 'stonefly', 'mayfly', 'marlin', 'genet', 'shark'].includes(template.id.toLowerCase());
      }
      if (activeCategory === 'Fresher') {
        return ['stonefly', 'mayfly', 'chafer', 'anchovy', 'finch', 'hyrex'].includes(template.id.toLowerCase()) || 
               template.isAts;
      }
      if (activeCategory === 'Senior') {
        return ['harvard', 'oxford', 'auckland', 'stockholm', 'cambridge', 'dublin', 'wolf'].includes(template.id.toLowerCase()) || 
               template.category.toLowerCase().includes('executive');
      }
      if (activeCategory === 'Executive') return template.category.toLowerCase().includes('executive');
      if (activeCategory === 'Creative') return template.category.toLowerCase().includes('creative');
      if (activeCategory === 'Corporate') return template.category.toLowerCase().includes('corporate');
      if (activeCategory === 'Academic') return template.category.toLowerCase().includes('academic');
      if (activeCategory === 'Minimalist') return template.category.toLowerCase().includes('minimal');

      return template.category.toLowerCase() === activeCategory.toLowerCase();
    });
  }, [searchQuery, atsOnly, activeCategory]);

  const handleApply = (tpl: GoResumeTemplate) => {
    const chosenColor = selectedColorMap[tpl.id] || tpl.defaultColor || (tpl.colors && tpl.colors[0]);
    onSelectTemplate(tpl, chosenColor);
    onClose();
  };

  const handleConfirm = () => {
    handleApply(currentSelected);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex flex-col items-center justify-end md:justify-center p-0 md:p-6 transition-all duration-200 select-none w-full max-w-full">
      
      {/* Modal Container: Fullscreen on mobile, rounded card on desktop */}
      <div className="w-full h-full md:h-auto md:max-h-[92vh] md:max-w-7xl bg-white md:rounded-2xl shadow-2xl flex flex-col overflow-hidden border-0 md:border md:border-slate-200 animate-in fade-in duration-150 max-w-full">
        
        {/* ===================================================================== */}
        {/* TOP HEADER: Mobile (< md) vs Desktop (>= md) */}
        {/* ===================================================================== */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-gray-100 flex items-center justify-between bg-white shrink-0 z-10">
          
          {/* Mobile Back button and Title matching Image 3 */}
          <div className="flex items-center gap-3 w-full justify-between md:justify-start">
            <div className="flex items-center gap-2">
              <WaterButton 
                onClick={onClose}
                className="p-1.5 -ml-1 text-slate-800 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all flex items-center justify-center cursor-pointer"
                title="Back"
                aria-label="Back"
              >
                <ArrowLeft className="w-5 h-5 text-slate-800 stroke-[2.5]" />
              </WaterButton>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Choose a Template
              </h2>
            </div>

            {/* Mobile Search Toggle Icon */}
            <div className="flex items-center gap-1.5 md:hidden">
              <WaterButton 
                onClick={() => setIsSearchOpenMobile(!isSearchOpenMobile)}
                className={`p-2 rounded-full transition-all cursor-pointer ${
                  isSearchOpenMobile ? 'bg-indigo-50 text-[#4f46e5]' : 'text-slate-700 hover:bg-slate-100'
                }`}
                title="Search templates"
                aria-label="Search templates"
              >
                <Search className="w-5 h-5" />
              </WaterButton>
            </div>
          </div>

          {/* Desktop Search & Close */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                placeholder="Search templates (e.g. Auckland, Genet)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4f46e5] focus:border-transparent transition-all"
              />
              {searchQuery && (
                <WaterButton 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </WaterButton>
              )}
            </div>

            <WaterButton 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
              title="Close Gallery"
            >
              <X className="w-5 h-5" />
            </WaterButton>
          </div>
        </div>

        {/* Mobile Search Input Bar (when toggled) */}
        {isSearchOpenMobile && (
          <div className="px-4 py-2 bg-slate-50 border-b border-gray-100 md:hidden flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text"
                autoFocus
                placeholder="Search template name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
              />
              {searchQuery && (
                <WaterButton 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  <X className="w-3.5 h-3.5" />
                </WaterButton>
              )}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* FILTER CHIPS ROW + ATS ONLY TOGGLE (Matching Image 3) */}
        {/* ===================================================================== */}
        <div className="px-3.5 py-2 sm:px-6 bg-white border-b border-gray-100 flex items-center justify-between gap-2.5 w-full max-w-full shrink-0 overflow-hidden">
          
          {/* Scrollable Filter Chips */}
          <div className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <WaterButton
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                  }`}
                >
                  {cat}
                </WaterButton>
              );
            })}
          </div>

          {/* ATS only toggle chip pill with peach background (Matching Image 3) */}
          <div className="shrink-0 flex items-center">
            <WaterButton
              type="button"
              onClick={() => setAtsOnly(!atsOnly)}
              className={`flex items-center gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border shrink-0 ${
                atsOnly 
                  ? 'bg-[#FCE8DE] text-slate-900 border-[#F8CBB8] shadow-xs' 
                  : 'bg-[#FDF2EC] text-slate-800 border-transparent hover:border-[#F8CBB8]'
              }`}
            >
              <span className="whitespace-nowrap text-[11px] sm:text-xs">ATS only</span>
              {/* Toggle switch capsule */}
              <div 
                className={`w-7 h-4 sm:w-8 sm:h-4.5 rounded-full p-0.5 transition-colors duration-200 ease-in-out flex items-center ${
                  atsOnly ? 'bg-slate-800' : 'bg-slate-300'
                }`}
              >
                <div 
                  className={`bg-white w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full shadow-xs transform transition-transform duration-200 ease-in-out ${
                    atsOnly ? 'translate-x-3 sm:translate-x-3.5' : 'translate-x-0'
                  }`}
                />
              </div>
            </WaterButton>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* TEMPLATE GRID: 2 Columns on Mobile, 4 Columns on Desktop */}
        {/* ===================================================================== */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-3 sm:p-6 bg-slate-50/50 w-full max-w-full">
          {filteredTemplates.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-700">No templates found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for another keyword or turn off the ATS-only filter to see all templates.
              </p>
              <WaterButton
                onClick={() => { setSearchQuery(''); setAtsOnly(false); setActiveCategory('All'); }}
                className="px-4 py-2 bg-white border border-slate-200 text-xs font-bold text-[#4f46e5] rounded-xl hover:bg-slate-50 shadow-xs cursor-pointer"
              >
                Reset Filters
              </WaterButton>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-6 pb-24 md:pb-6 w-full max-w-full">
              {filteredTemplates.map((tpl) => {
                const isSelected = tpl.id === stagedTemplateId;
                const activeColor = selectedColorMap[tpl.id] || tpl.defaultColor || (tpl.colors && tpl.colors[0]);
                const userCount = tpl.count || 12450;
                const formattedCount = userCount.toLocaleString();

                return (
                  <div
                    key={tpl.id}
                    onClick={() => setStagedTemplateId(tpl.id)}
                    onDoubleClick={() => handleApply(tpl)}
                    className={`group bg-white rounded-xl sm:rounded-2xl border transition-all duration-150 overflow-hidden flex flex-col cursor-pointer p-2 w-full min-w-0 max-w-full ${
                      isSelected 
                        ? 'border-[#4f46e5] ring-2 ring-[#4f46e5]/25 shadow-md' 
                        : 'border-slate-200/90 hover:border-slate-300 shadow-2xs hover:shadow-xs'
                    }`}
                  >
                    {/* Miniature Preview Container */}
                    <div className="relative aspect-[1/1.32] bg-slate-50 rounded-xl overflow-hidden border border-slate-100/80 mb-2 flex flex-col justify-start">
                      
                      {/* Live Thumbnail / Fallback Representation */}
                      <img 
                        src={tpl.thumbnail} 
                        alt={tpl.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.classList.add('flex', 'flex-col', 'p-3', 'bg-white');
                            parent.innerHTML = `
                              <div class="w-full h-full border border-slate-200 rounded p-2 flex flex-col space-y-1.5 bg-slate-50/40">
                                <div class="h-2 w-1/2 bg-slate-800 rounded-xs mb-1"></div>
                                <div class="h-1 w-3/4 bg-slate-300 rounded-xs"></div>
                                <div class="h-1 w-full bg-slate-200 rounded-xs"></div>
                                <div class="my-1 border-t border-slate-200"></div>
                                <div class="h-1.5 w-1/3 bg-[#4f46e5] rounded-xs"></div>
                                <div class="h-1 w-full bg-slate-200 rounded-xs"></div>
                                <div class="h-1 w-5/6 bg-slate-200 rounded-xs"></div>
                                <div class="h-1 w-4/5 bg-slate-200 rounded-xs"></div>
                                <div class="mt-2 h-1.5 w-1/3 bg-slate-400 rounded-xs"></div>
                                <div class="h-1 w-full bg-slate-200 rounded-xs"></div>
                              </div>
                            `;
                          }
                        }}
                      />

                      {/* Photo indicator badge */}
                      {tpl.supportsPhoto && (
                        <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md shadow-xs pointer-events-none">
                          Photo
                        </div>
                      )}
                    </div>

                    {/* Card Info Details (Matching Image 3) */}
                    <div className="px-1 py-1 flex flex-col justify-between flex-1">
                      
                      {/* Name + Radio Circle Selector Row */}
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                          {tpl.name}
                        </h3>

                        {/* Circular Radio Indicator */}
                        <div 
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                            isSelected 
                              ? 'border-[#4f46e5] bg-[#4f46e5]' 
                              : 'border-slate-300 bg-white group-hover:border-slate-400'
                          }`}
                        >
                          {isSelected && (
                            <div className="w-2 h-2 rounded-full bg-white" />
                          )}
                        </div>
                      </div>

                      {/* User Count Row */}
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
                        <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">Chosen by {formattedCount} users</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ===================================================================== */}
        {/* STICKY BOTTOM BAR: 99 Templates & [ Confirm & Proceed ] (Image 3) */}
        {/* ===================================================================== */}
        <div className="w-full fixed bottom-0 inset-x-0 md:static bg-white border-t border-gray-200 px-4 py-3 sm:px-6 sm:py-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between shrink-0 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] md:shadow-none z-20">
          
          {/* Total Count */}
          <div className="flex items-center gap-2">
            <span className="text-sm sm:text-lg font-bold text-slate-900">
              {filteredTemplates.length} Templates
            </span>
          </div>

          {/* Confirm & Proceed Button */}
          <WaterButton
            onClick={handleConfirm}
            className="px-4 py-2.5 sm:px-6 sm:py-3 bg-[#4f46e5] hover:bg-[#4338ca] active:scale-95 text-white font-semibold text-xs sm:text-base rounded-xl shadow-md transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer"
          >
            <span>Confirm & Proceed</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </WaterButton>
        </div>

      </div>
    </div>
  );
}
