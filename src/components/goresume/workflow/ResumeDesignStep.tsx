import React, { useState, useMemo } from 'react';
import { 
  Palette, Type, LayoutGrid, ZoomIn, ZoomOut, Maximize2, 
  ArrowRight, ArrowLeft, Check, Search, Sparkles, ShieldCheck, 
  ChevronDown, Sliders, CheckCircle2
} from 'lucide-react';
import { ResumeData } from '../GoResumeTemplateRenderer';
import GoResumeTemplateRenderer from '../GoResumeTemplateRenderer';
import { GoResumeTemplate, GORESUME_TEMPLATES_CATALOG } from '../../../data/goresumeTemplates';

interface ResumeDesignStepProps {
  data: ResumeData;
  selectedTemplate: GoResumeTemplate;
  accentColor: string;
  fontFamily: 'inter' | 'grotesk' | 'serif' | 'mono';
  onSelectTemplate: (template: GoResumeTemplate) => void;
  onSelectColor: (color: string) => void;
  onSelectFont: (font: 'inter' | 'grotesk' | 'serif' | 'mono') => void;
  onProceedToExport: () => void;
  onBack: () => void;
}

export default function ResumeDesignStep({
  data,
  selectedTemplate,
  accentColor,
  fontFamily,
  onSelectTemplate,
  onSelectColor,
  onSelectFont,
  onProceedToExport,
  onBack
}: ResumeDesignStepProps) {
  const [zoomScale, setZoomScale] = useState<number>(0.85);
  const [templateSearch, setTemplateSearch] = useState('');
  const [templateCategory, setTemplateCategory] = useState<string>('All');

  // Filter templates for left panel quick picker
  const filteredTemplates = useMemo(() => {
    return GORESUME_TEMPLATES_CATALOG.filter(t => {
      if (templateCategory !== 'All' && t.category.toLowerCase() !== templateCategory.toLowerCase()) {
        return false;
      }
      if (templateSearch.trim()) {
        const q = templateSearch.toLowerCase();
        return t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      }
      return true;
    });
  }, [templateSearch, templateCategory]);

  // Color options: template swatches + presets
  const colorSwatches = useMemo(() => {
    const list = selectedTemplate.colors && selectedTemplate.colors.length > 0
      ? [...selectedTemplate.colors]
      : ['#00416A', '#4f46e5', '#1e293b', '#0f766e', '#854d0e', '#991b1b', '#000000'];
    if (!list.includes(accentColor)) {
      list.push(accentColor);
    }
    return list;
  }, [selectedTemplate, accentColor]);

  return (
    <div className="flex-1 w-full flex flex-col lg:flex-row h-full overflow-hidden text-slate-800 animate-fade-in">
      
      {/* ===================================================================== */}
      {/* LEFT COLUMN: DESIGN CONTROLS */}
      {/* ===================================================================== */}
      <div className="w-full lg:w-[450px] xl:w-[480px] bg-white border-r border-slate-200 flex flex-col shrink-0 h-full overflow-y-auto z-10 shadow-xs">
        
        {/* Controls Subheader */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between shrink-0">
          <div>
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-slate-800 mb-1 transition"
            >
              <ArrowLeft className="w-3 h-3" /> Back
            </button>
            <h2 className="text-base font-black text-slate-900 tracking-tight">Design & Formatting</h2>
          </div>

          <button
            onClick={onProceedToExport}
            className="px-4 py-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-black rounded-xl shadow-sm flex items-center gap-1.5 transition active:scale-98"
          >
            <span>Final Review & Export</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-5 space-y-6 flex-1">
          
          {/* Active Template Card */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Active Template</span>
                <h3 className="text-sm font-black text-slate-900">{selectedTemplate.name}</h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-[#4f46e5]">
                {selectedTemplate.isAts ? 'ATS Safe' : 'Visual'}
              </span>
            </div>
            <p className="text-xs text-slate-500 line-clamp-2">{selectedTemplate.description}</p>
          </div>

          {/* Quick Template Switcher (Browse 99 Templates) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5 text-[#4f46e5]" />
                <span>Switch Template ({GORESUME_TEMPLATES_CATALOG.length})</span>
              </label>
              <span className="text-[10px] text-slate-400">Zero data loss</span>
            </div>

            {/* Quick search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search 99 templates..."
                value={templateSearch}
                onChange={(e) => setTemplateSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
              />
            </div>

            {/* Horizontal Scroll / Compact Grid of Templates */}
            <div className="grid grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
              {filteredTemplates.map((tpl) => {
                const isCurrent = selectedTemplate.id === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    onClick={() => onSelectTemplate(tpl)}
                    className={`p-1.5 rounded-xl border text-left flex flex-col gap-1 transition-all group ${
                      isCurrent 
                        ? 'border-[#4f46e5] bg-indigo-50/50 ring-2 ring-[#4f46e5]/30' 
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="aspect-[3/4] w-full rounded-lg bg-slate-100 overflow-hidden border border-slate-100 relative">
                      <img 
                        src={tpl.thumbnail} 
                        alt="" 
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform" 
                      />
                      {isCurrent && (
                        <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#4f46e5] text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 stroke-3" />
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-slate-900 truncate block">
                      {tpl.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accent Color Palette */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#4f46e5]" />
              <span>Accent Color</span>
            </label>

            <div className="flex flex-wrap gap-2 items-center">
              {colorSwatches.map((color, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectColor(color)}
                  className={`w-7 h-7 rounded-xl border flex items-center justify-center transition-all ${
                    accentColor === color 
                      ? 'ring-2 ring-[#4f46e5] scale-110 shadow-xs' 
                      : 'hover:scale-105 border-slate-200'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                >
                  {accentColor === color && (
                    <Check className="w-3.5 h-3.5 text-white drop-shadow-xs" />
                  )}
                </button>
              ))}

              <div className="flex items-center gap-1 text-[11px] text-slate-500 pl-2">
                <span>Custom:</span>
                <input
                  type="color"
                  value={accentColor.startsWith('#') ? accentColor : '#00416A'}
                  onChange={(e) => onSelectColor(e.target.value)}
                  className="w-6 h-6 rounded-lg cursor-pointer border-none p-0"
                />
              </div>
            </div>
          </div>

          {/* Typography Selector */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-[#4f46e5]" />
              <span>Typography / Font Family</span>
            </label>

            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'inter', name: 'Inter Sans', desc: 'Modern & Clean' },
                { id: 'serif', name: 'Merriweather', desc: 'Classic & Formal' },
                { id: 'grotesk', name: 'Space Grotesk', desc: 'Tech & Sharp' },
                { id: 'mono', name: 'JetBrains Mono', desc: 'Technical Density' }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => onSelectFont(f.id as any)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    fontFamily === f.id
                      ? 'border-[#4f46e5] bg-indigo-50/50 ring-1 ring-[#4f46e5]'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <p className="text-xs font-bold text-slate-900">{f.name}</p>
                  <p className="text-[10px] text-slate-500">{f.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Page Layout Settings (A4 Standard) */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Paper Standard</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">
                A4 (210 × 297 mm)
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Zoom Scale</span>
              <span>{Math.round(zoomScale * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.2"
              step="0.05"
              value={zoomScale}
              onChange={(e) => setZoomScale(parseFloat(e.target.value))}
              className="w-full accent-[#4f46e5]"
            />
          </div>

        </div>
      </div>

      {/* ===================================================================== */}
      {/* RIGHT COLUMN: LIVE RESUME PREVIEW */}
      {/* ===================================================================== */}
      <div className="flex-1 bg-[#f1f3f9] overflow-auto flex flex-col items-center justify-start p-4 sm:p-8 relative">
        
        {/* Floating Zoom Control Bar */}
        <div className="sticky top-2 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200/80 shadow-sm flex items-center gap-2 mb-4">
          <button
            onClick={() => setZoomScale(prev => Math.max(0.5, prev - 0.05))}
            className="p-1 hover:bg-slate-100 rounded text-slate-600"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-bold text-slate-700 min-w-[3rem] text-center">
            {Math.round(zoomScale * 100)}%
          </span>
          <button
            onClick={() => setZoomScale(prev => Math.min(1.2, prev + 0.05))}
            className="p-1 hover:bg-slate-100 rounded text-slate-600"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoomScale(0.85)}
            className="p-1 hover:bg-slate-100 rounded text-slate-600 text-[10px] font-bold px-1.5"
            title="Reset Zoom"
          >
            Fit
          </button>
        </div>

        {/* Scaled A4 Document Container */}
        <div
          id="resume-document"
          style={{
            transform: `scale(${zoomScale})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
            width: '794px',
            minHeight: '1123px'
          }}
          className="bg-white shadow-2xl rounded-sm overflow-hidden mb-12 border border-slate-200"
        >
          <GoResumeTemplateRenderer
            template={selectedTemplate}
            data={data}
            color={accentColor}
            fontFamily={fontFamily}
          />
        </div>

      </div>

    </div>
  );
}
