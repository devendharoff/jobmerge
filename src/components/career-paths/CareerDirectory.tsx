import React, { useState, useMemo } from 'react';
import { Career } from '../../types/careerPaths';
import { CAREER_ROADMAPS } from '../../data/careerRoadmaps';
import { getCareerIcon } from './CareerIcons';
import { 
  Search, ArrowRight, Layers, Sparkles, Filter, 
  X, Compass, BookOpen, CheckCircle2
} from 'lucide-react';

interface CareerDirectoryProps {
  onSelectCareer: (careerId: string) => void;
  onNavigateHome?: () => void;
}

export function CareerDirectory({ onSelectCareer, onNavigateHome }: CareerDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'AI & Data', 'Development', 'Cloud & DevOps', 'Security & Systems', 'Hardware & Embedded', 'Design & Product'];

  const filteredCareers = useMemo(() => {
    return CAREER_ROADMAPS.filter(career => {
      const matchesSearch = 
        career.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        career.description.toLowerCase().includes(searchQuery.toLowerCase().trim());
      const matchesCategory = selectedCategory === 'All' || career.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-y-auto bg-[#f8f9fa] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full space-y-8">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/70 text-[#4f46e5] text-xs font-black uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Structured Learning Mind Maps</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight font-display">
            Find your career path
          </h1>
          <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
            Explore the skills and topics you need to learn, step by step.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search careers by title or domain..."
              className="w-full pl-11 pr-10 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 shadow-xs transition-all"
              id="search-careers-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 rounded-lg cursor-pointer"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none justify-start sm:justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#4f46e5] text-white shadow-sm shadow-indigo-500/20'
                    : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {cat} {cat === 'All' ? `(${CAREER_ROADMAPS.length})` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Career Cards Grid */}
        {filteredCareers.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200/80 p-8 max-w-md mx-auto space-y-4 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-black text-gray-900 font-display">No careers match your search</h2>
              <p className="text-xs text-gray-500 mt-1">Try adjusting your keywords or clearing the category filter.</p>
            </div>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredCareers.map((career) => {
              const CareerIcon = getCareerIcon(career.icon);
              const stagesCount = career.roadmap.children?.length || 0;

              return (
                <div
                  key={career.id}
                  onClick={() => onSelectCareer(career.id)}
                  className="group bg-white rounded-2xl border border-gray-200/90 hover:border-indigo-400 p-5 flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 cursor-pointer relative"
                  id={`career-card-${career.id}`}
                >
                  <div className="space-y-3.5">
                    {/* Top Icon & Tag */}
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100/80 text-[#4f46e5] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#4f46e5] group-hover:text-white transition-all duration-200 shadow-xs">
                        <CareerIcon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-gray-100 text-gray-600 border border-gray-200/60">
                        {career.category}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h2 className="text-base font-black text-gray-900 group-hover:text-[#4f46e5] transition-colors font-display leading-snug">
                        {career.title}
                      </h2>
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                        {career.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-gray-400 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{stagesCount} Learning Stages</span>
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCareer(career.id);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-black text-[#4f46e5] group-hover:translate-x-1 transition-transform cursor-pointer"
                    >
                      <span>View roadmap</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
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
