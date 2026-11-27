import React, { useState, useMemo } from 'react';
import { Career } from '../../types/careerPaths';
import { CAREER_ROADMAPS } from '../../data/careerRoadmaps';
import { getCareerIcon } from './CareerIcons';
import { Search, ArrowRight, X } from 'lucide-react';
import { WaterButton } from '../ui/WaterButton';

interface CareerDirectoryProps {
  selectedCareerId?: string | null;
  onSelectCareer: (careerId: string) => void;
  className?: string;
}

export function CareerDirectory({ selectedCareerId, onSelectCareer, className = '' }: CareerDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCareers = useMemo(() => {
    if (!searchQuery.trim()) return CAREER_ROADMAPS;
    const q = searchQuery.toLowerCase().trim();
    return CAREER_ROADMAPS.filter(career => 
      career.title.toLowerCase().includes(q) ||
      career.description.toLowerCase().includes(q) ||
      career.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className={`flex flex-col h-full bg-white border-r border-gray-200/80 overflow-hidden select-none ${className}`}>
      {/* Header matching reference image */}
      <div className="p-4 sm:p-5 border-b border-gray-100 space-y-3 shrink-0">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight font-display text-left">
            Find your career path
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-1 text-left">
            Explore the skills and topics you need to learn, step by step.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search careers..."
            className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-gray-200 rounded-xl text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10 transition-all"
            id="search-careers-sidebar"
          />
          {searchQuery && (
            <WaterButton
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 rounded-md cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </WaterButton>
          )}
        </div>
      </div>

      {/* 2-Column Grid of 20 Career Cards (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 scrollbar-thin">
        {filteredCareers.length === 0 ? (
          <div className="text-center py-12 px-4 space-y-2">
            <p className="text-xs font-bold text-slate-700">No careers found</p>
            <p className="text-[11px] text-slate-400">Try searching with a different term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredCareers.map((career) => {
              const CareerIcon = getCareerIcon(career.icon);
              const isSelected = selectedCareerId === career.id;

              return (
                <div
                  key={career.id}
                  onClick={() => onSelectCareer(career.id)}
                  className={`group relative p-3 rounded-xl border transition-all duration-150 cursor-pointer text-left flex flex-col justify-between ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/30 ring-2 ring-indigo-600/10 shadow-2xs'
                      : 'border-gray-200/90 bg-white hover:border-indigo-300 hover:shadow-2xs'
                  }`}
                  id={`career-card-${career.id}`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected 
                          ? 'bg-indigo-600 text-white' 
                          : 'bg-indigo-50 text-[#4f46e5] group-hover:bg-indigo-600 group-hover:text-white'
                      }`}>
                        <CareerIcon className="w-4 h-4" />
                      </div>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${
                        isSelected 
                          ? 'text-indigo-600 translate-x-0.5' 
                          : 'text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-0.5'
                      }`} />
                    </div>

                    <div>
                      <h3 className={`text-xs font-black leading-snug font-display line-clamp-1 ${
                        isSelected ? 'text-indigo-900' : 'text-slate-900 group-hover:text-indigo-600'
                      }`}>
                        {career.title}
                      </h3>
                      <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-tight font-medium">
                        {career.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default CareerDirectory;
