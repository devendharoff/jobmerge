import React, { useState } from 'react';
import {
  skillLogos,
  iconsByCategory,
  iconifySvgUrl,
  type SkillCategory,
  type SkillLogo,
} from '@/data/skillsLogos';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Web development',
  'App development',
  'Video editing',
  'AI tools',
];

interface SkillsGridProps {
  defaultCategory?: 'All' | SkillCategory;
  limit?: number;
  showFilter?: boolean;
  className?: string;
}

export default function SkillsGrid({
  defaultCategory = 'All',
  limit,
  showFilter = true,
  className = '',
}: SkillsGridProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>(defaultCategory);

  const items: SkillLogo[] =
    activeCategory === 'All' ? skillLogos : iconsByCategory(activeCategory);
  const visibleItems = limit ? items.slice(0, limit) : items;

  return (
    <div className={`space-y-4 ${className}`}>
      {showFilter && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div
        aria-label={`${activeCategory} skills`}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
      >
        {visibleItems.map((skill) => (
          <a
            key={skill.name}
            href={skill.homepage}
            target="_blank"
            rel="noreferrer"
            title={skill.portfolioUse}
            className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs transition-all group"
          >
            <img
              src={iconifySvgUrl(skill.icon)}
              alt=""
              aria-hidden="true"
              width={24}
              height={24}
              loading="lazy"
              className="w-6 h-6 shrink-0 object-contain"
            />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">
                {skill.name}
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {skill.category}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
