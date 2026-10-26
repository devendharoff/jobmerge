import React, { useState, useMemo } from 'react';
import { 
  Search, Check, Sparkles, ShieldCheck, Flame, SlidersHorizontal, 
  ArrowRight, ArrowLeft, Eye, X, CheckCircle2, LayoutGrid
} from 'lucide-react';
import { GORESUME_TEMPLATES_CATALOG, GoResumeTemplate } from '../../../data/goresumeTemplates';
import GoResumeTemplateRenderer, { ResumeData } from '../GoResumeTemplateRenderer';

interface TemplateSelectionStepProps {
  selectedTemplate: GoResumeTemplate;
  onSelectTemplate: (template: GoResumeTemplate) => void;
  onConfirmAndProceed: () => void;
  onBack: () => void;
  previewData?: ResumeData;
  sourceContext?: 'scratch' | 'upload' | 'design';
}

export default function TemplateSelectionStep({
  selectedTemplate,
  onSelectTemplate,
  onConfirmAndProceed,
  onBack,
  previewData,
  sourceContext = 'scratch'
}: TemplateSelectionStepProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [atsOnly, setAtsOnly] = useState<boolean>(false);
  const [previewModalTemplate, setPreviewModalTemplate] = useState<GoResumeTemplate | null>(null);

  // Categories list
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

  // Filter templates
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

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col animate-fade-in text-slate-800">
      
      {/* Top Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-2 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Select Your Resume Template
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-[#635ba9]">
              {GORESUME_TEMPLATES_CATALOG.length} Templates
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Choose from 99 ATS-safe and executive layouts. You can change your template at any time without losing entered details.
          </p>
        </div>

        {/* Selected template action card */}
        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs shrink-0">
          <div className="w-10 h-13 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
            <img 
              src={selectedTemplate.thumbnail} 
              alt={selectedTemplate.name} 
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black text-slate-900">{selectedTemplate.name}</span>
              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-purple-50 text-[#635ba9]">
                {selectedTemplate.isAts ? 'ATS' : 'Visual'}
              </span>
            </div>
            <span className="text-[11px] text-slate-500 block truncate max-w-[120px]">
              {selectedTemplate.category}
            </span>
          </div>
          <button
            onClick={onConfirmAndProceed}
            className="py-2 px-4 rounded-xl bg-[#635ba9] hover:bg-[#524a91] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition active:scale-98"
          >
            <span>Use Template</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, layout, or role (e.g., Harvard, Modern, Minimalist)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#635ba9] transition-all"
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

          {/* ATS Toggle */}
          <button
            onClick={() => setAtsOnly(!atsOnly)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
              atsOnly 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-xs' 
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <ShieldCheck className={`w-4 h-4 ${atsOnly ? 'text-emerald-600' : 'text-slate-400'}`} />
            <span>ATS Guaranteed Only</span>
            {atsOnly && <Check className="w-3.5 h-3.5 text-emerald-600" />}
          </button>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const count = cat === 'All' 
              ? GORESUME_TEMPLATES_CATALOG.length 
              : cat === 'Popular'
                ? GORESUME_TEMPLATES_CATALOG.filter(t => t.isPopular).length
                : cat === 'ATS Friendly'
                  ? GORESUME_TEMPLATES_CATALOG.filter(t => t.isAts).length
                  : GORESUME_TEMPLATES_CATALOG.filter(t => t.category.toLowerCase() === cat.toLowerCase()).length;

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  activeCategory === cat
                    ? 'bg-[#635ba9] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of 99 Templates */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5 pb-8">
        {filteredTemplates.map((template) => {
          const isSelected = selectedTemplate.id === template.id;

          return (
            <div
              key={template.id}
              onClick={() => onSelectTemplate(template)}
              className={`group bg-white rounded-2xl border-2 transition-all duration-150 flex flex-col overflow-hidden cursor-pointer relative hover:shadow-lg ${
                isSelected
                  ? 'border-[#635ba9] ring-2 ring-[#635ba9]/30 shadow-md scale-102'
                  : 'border-slate-200 hover:border-purple-300'
              }`}
            >
              {/* Selected Badge */}
              {isSelected && (
                <div className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-[#635ba9] text-white flex items-center justify-center shadow-md">
                  <Check className="w-3.5 h-3.5 stroke-3" />
                </div>
              )}

              {/* Badges on Thumbnail */}
              <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
                {template.isAts ? (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-emerald-500/95 text-white shadow-xs backdrop-blur-xs">
                    ATS Safe
                  </span>
                ) : (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-slate-900/80 text-white shadow-xs backdrop-blur-xs">
                    Visual
                  </span>
                )}
                {template.isPopular && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-amber-500/95 text-white shadow-xs flex items-center gap-0.5">
                    <Flame className="w-2.5 h-2.5" /> Popular
                  </span>
                )}
              </div>

              {/* Template Image Thumbnail */}
              <div className="relative aspect-[3/4.2] w-full bg-slate-100 overflow-hidden">
                <img
                  src={template.thumbnail}
                  alt={template.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Hover overlay with Preview Button */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewModalTemplate(template);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-white/95 text-slate-800 text-xs font-bold hover:bg-white flex items-center gap-1 shadow-md"
                  >
                    <Eye className="w-3.5 h-3.5" /> Preview
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTemplate(template);
                      onConfirmAndProceed();
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-[#635ba9] text-white text-xs font-bold hover:bg-[#524a91] flex items-center gap-1 shadow-md"
                  >
                    Use
                  </button>
                </div>
              </div>

              {/* Template Info Card */}
              <div className="p-3 bg-white flex flex-col justify-between flex-1">
                <div>
                  <h4 className="font-black text-xs sm:text-sm text-slate-900 truncate">
                    {template.name}
                  </h4>
                  <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                    {template.category} • {template.layout.replace('-', ' ')}
                  </p>
                </div>

                {/* Colors dots */}
                <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    {(template.colors || [template.defaultColor]).slice(0, 4).map((c, i) => (
                      <span 
                        key={i} 
                        style={{ backgroundColor: c }} 
                        className="w-2.5 h-2.5 rounded-full border border-slate-200" 
                      />
                    ))}
                  </div>
                  <span className="text-[9px] text-slate-400 font-semibold">
                    {template.count > 0 ? `${Math.round(template.count / 1000)}k uses` : 'New'}
                  </span>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <LayoutGrid className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="font-bold text-slate-700">No matching templates found</h3>
          <p className="text-xs text-slate-400 mt-1">Try clearing your search query or choosing "All" categories.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
              setAtsOnly(false);
            }}
            className="mt-4 px-4 py-2 rounded-xl text-xs font-bold bg-[#635ba9] text-white"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Floating Bottom Bar */}
      <div className="sticky bottom-4 w-full bg-slate-900/90 backdrop-blur-md text-white rounded-2xl p-4 shadow-xl flex items-center justify-between border border-slate-800 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-10 rounded bg-slate-800 overflow-hidden shrink-0 border border-slate-700">
            <img src={selectedTemplate.thumbnail} alt="" className="w-full h-full object-cover object-top" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Current Selection</p>
            <p className="text-sm font-bold text-white flex items-center gap-2">
              <span>{selectedTemplate.name}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-600/60 text-purple-200 font-normal">
                {selectedTemplate.category}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition"
          >
            Back
          </button>
          <button
            onClick={onConfirmAndProceed}
            className="px-5 py-2.5 rounded-xl bg-[#635ba9] hover:bg-[#524a91] text-xs font-black text-white flex items-center gap-2 shadow-md transition active:scale-98"
          >
            <span>Confirm & Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Preview Modal */}
      {previewModalTemplate && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base text-slate-900">{previewModalTemplate.name}</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-[#635ba9]">
                  {previewModalTemplate.category}
                </span>
              </div>
              <button
                onClick={() => setPreviewModalTemplate(null)}
                className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6 bg-slate-100 flex items-center justify-center">
              {previewData ? (
                <div className="shadow-xl bg-white scale-80 origin-top">
                  <GoResumeTemplateRenderer 
                    template={previewModalTemplate} 
                    data={previewData} 
                  />
                </div>
              ) : (
                <img 
                  src={previewModalTemplate.thumbnail} 
                  alt={previewModalTemplate.name} 
                  className="max-h-[70vh] rounded-xl shadow-lg border border-slate-300"
                />
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between bg-white">
              <span className="text-xs text-slate-500">{previewModalTemplate.description}</span>
              <button
                onClick={() => {
                  onSelectTemplate(previewModalTemplate);
                  setPreviewModalTemplate(null);
                  onConfirmAndProceed();
                }}
                className="px-4 py-2 bg-[#635ba9] hover:bg-[#524a91] text-white text-xs font-bold rounded-xl shadow-sm"
              >
                Use This Template
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
