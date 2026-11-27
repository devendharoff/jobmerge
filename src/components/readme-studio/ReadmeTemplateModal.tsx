import React, { useState, useMemo } from 'react';
import { Search, X, Sparkles, Code, Terminal, Briefcase, Compass, Check, Layers } from 'lucide-react';
import { ReadmeTemplate } from '../../types/readmeStudio';
import { README_TEMPLATES } from '../../data/readmeTemplates';
import { ReadmeTheme } from '../../types/readmeStudio';
import { WaterButton } from '../ui/WaterButton';

interface ReadmeTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTemplateId: string;
  onSelectTemplate: (template: ReadmeTemplate) => void;
  currentTheme: ReadmeTheme;
}

export function ReadmeTemplateModal({
  isOpen,
  onClose,
  selectedTemplateId,
  onSelectTemplate,
  currentTheme,
}: ReadmeTemplateModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Templates', count: README_TEMPLATES.length, icon: Layers },
    { id: 'creative', label: 'Creative & Holo', count: README_TEMPLATES.filter(t => t.category === 'creative').length, icon: Sparkles },
    { id: 'technical', label: 'Technical & Architecture', count: README_TEMPLATES.filter(t => t.category === 'technical').length, icon: Code },
    { id: 'recruiter', label: 'Recruiter-Ready', count: README_TEMPLATES.filter(t => t.category === 'recruiter').length, icon: Briefcase },
    { id: 'open-source', label: 'Open Source & OSS', count: README_TEMPLATES.filter(t => t.category === 'open-source').length, icon: Compass },
  ];

  const filteredTemplates = useMemo(() => {
    return README_TEMPLATES.filter(t => {
      const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
      const matchesSearch = 
        t.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-6xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-800 bg-[#0d1117] shadow-2xl overflow-hidden"
        style={{ borderColor: currentTheme.border }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800/80 bg-slate-900/60">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                <Sparkles className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white">GitHub README Template Catalog</h2>
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {README_TEMPLATES.length} Skins Available
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-1">
              Select a cohesive aesthetic skin for your GitHub profile. Every template is tailored to synchronize with your chosen color palette.
            </p>
          </div>
          <WaterButton 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="p-4 border-b border-slate-800/60 bg-[#0a0d14] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {categories.map(cat => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <WaterButton
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                    isSelected 
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    isSelected ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {cat.count}
                  </span>
                </WaterButton>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search templates (e.g. Holo, Arcade, Recruiter)..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-700/60 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
        </div>

        {/* Templates Grid */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 custom-scrollbar">
          {filteredTemplates.map(template => {
            const isSelected = template.id === selectedTemplateId;
            return (
              <div 
                key={template.id}
                onClick={() => {
                  onSelectTemplate(template);
                  onClose();
                }}
                className={`group relative flex flex-col justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-slate-800/90 border-indigo-500 shadow-xl shadow-indigo-500/10 ring-1 ring-indigo-500' 
                    : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/50'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-lg bg-slate-800 border border-slate-700/60 text-slate-300 group-hover:text-indigo-400 group-hover:border-indigo-500/40 transition-colors">
                        {template.category === 'creative' && <Sparkles className="w-4 h-4" />}
                        {template.category === 'technical' && <Code className="w-4 h-4" />}
                        {template.category === 'recruiter' && <Briefcase className="w-4 h-4" />}
                        {template.category === 'open-source' && <Compass className="w-4 h-4" />}
                        {template.category === 'reference' && <Terminal className="w-4 h-4" />}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                          {template.label}
                        </h3>
                        <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                          {template.category}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                        <Check className="w-3 h-3" /> Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {template.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>{template.sections.length} Sections</span>
                  </div>
                  <span className="text-indigo-400 font-medium group-hover:underline">
                    {isSelected ? 'Active Skin' : 'Apply Skin →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/60 flex items-center justify-between text-xs text-slate-400">
          <span>Showing {filteredTemplates.length} of {README_TEMPLATES.length} templates</span>
          <WaterButton 
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
          >
            Close
          </WaterButton>
        </div>
      </div>
    </div>
  );
}
