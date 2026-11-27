'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ChevronDown, 
  ChevronsDownUp, 
  ChevronsUpDown, 
  CheckCircle2, 
  Star, 
  Sparkles, 
  Layers,
  BookOpen,
  Milestone
} from 'lucide-react';
import { Career, RoadmapNode } from '../../types/careerPaths';
import { getCareerIcon, getStageIcon } from './CareerIcons';
import { WaterButton } from '../ui/WaterButton';

interface CareerRoadmapViewProps {
  career: Career;
  onBack?: () => void;
  showBackButton?: boolean;
}

export function CareerRoadmapView({ career, onBack, showBackButton = true }: CareerRoadmapViewProps) {
  const stages = useMemo(() => {
    return career.roadmap.children || [];
  }, [career]);

  // Keep track of which stages are expanded. Default: all stages expanded
  const [expandedStages, setExpandedStages] = useState<Set<string>>(() => {
    return new Set(stages.map(s => s.id));
  });

  // Keep all expanded when career changes
  React.useEffect(() => {
    setExpandedStages(new Set(stages.map(s => s.id)));
  }, [career.id, stages]);

  const allExpanded = stages.length > 0 && stages.every(s => expandedStages.has(s.id));

  const toggleStage = useCallback((stageId: string) => {
    setExpandedStages(prev => {
      const next = new Set(prev);
      if (next.has(stageId)) {
        next.delete(stageId);
      } else {
        next.add(stageId);
      }
      return next;
    });
  }, []);

  const toggleAllStages = useCallback(() => {
    if (allExpanded) {
      setExpandedStages(new Set());
    } else {
      setExpandedStages(new Set(stages.map(s => s.id)));
    }
  }, [allExpanded, stages]);

  // Compute total topics and specializations across all stages
  const stats = useMemo(() => {
    let coreTopicsCount = 0;
    let specializationsCount = 0;

    stages.forEach(stage => {
      (stage.children || []).forEach(child => {
        if (child.type === 'specialization') {
          specializationsCount++;
        } else {
          coreTopicsCount++;
        }
      });
    });

    return {
      stagesCount: stages.length,
      coreTopicsCount,
      specializationsCount,
      totalCount: coreTopicsCount + specializationsCount
    };
  }, [stages]);

  const CareerIcon = getCareerIcon(career.icon);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f8f9fa] relative overflow-hidden">
      {/* Top Header Section */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b border-gray-200/80 px-4 sm:px-6 py-3.5 shadow-2xs shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          {showBackButton && onBack && (
            <WaterButton
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 mb-1.5 transition-colors cursor-pointer group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to all careers</span>
            </WaterButton>
          )}

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 shadow-2xs">
              <CareerIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0 text-left">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black text-slate-900 truncate font-display">
                  {career.title}
                </h1>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase tracking-wide">
                  {career.category}
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate max-w-xl font-medium">
                {career.description}
              </p>
            </div>
          </div>
        </div>

        {/* Header Actions: Expand/Collapse All and Stage Counts */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <div className="hidden lg:flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            <span>{stats.stagesCount} Stages</span>
            <span className="text-slate-300">•</span>
            <span>{stats.coreTopicsCount} Core Topics</span>
            {stats.specializationsCount > 0 && (
              <>
                <span className="text-slate-300">•</span>
                <span className="text-emerald-700 font-semibold">{stats.specializationsCount} Specializations</span>
              </>
            )}
          </div>

          <WaterButton
            type="button"
            onClick={toggleAllStages}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 active:scale-95 border border-gray-200 rounded-xl shadow-2xs transition-all cursor-pointer"
            title={allExpanded ? 'Collapse all stages' : 'Expand all stages'}
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp className="w-3.5 h-3.5 text-slate-500" />
                <span>Collapse All</span>
              </>
            ) : (
              <>
                <ChevronsUpDown className="w-3.5 h-3.5 text-indigo-600" />
                <span>Expand All</span>
              </>
            )}
          </WaterButton>
        </div>
      </header>

      {/* Main Roadmap Tree - Normal Browser Scrolling */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 scroll-smooth">
        <div className="max-w-3xl mx-auto w-full flex flex-col items-center">
          
          {/* 1. CAREER ROOT NODE (At Top) */}
          <div className="w-full max-w-xl bg-[#0d2149] text-white rounded-2xl p-6 sm:p-7 shadow-lg border border-slate-700/60 text-center relative overflow-hidden group">
            {/* Subtle background glow */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-13 h-13 rounded-2xl bg-indigo-600/30 border border-indigo-400/30 text-indigo-300 flex items-center justify-center mb-3 shadow-inner">
                <CareerIcon className="w-6 h-6" />
              </div>

              <span className="text-[10px] uppercase font-black tracking-widest text-indigo-300 bg-indigo-950/80 border border-indigo-700/50 px-3 py-0.5 rounded-full mb-2">
                {career.category} Career Path
              </span>

              <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight">
                {career.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto mt-2 leading-relaxed">
                {career.roadmap.description || career.description}
              </p>

              {/* Stats badges */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4 pt-4 border-t border-slate-700/60 text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-300 font-medium">
                  {stats.stagesCount} Sequential Stages
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-300 font-medium">
                  {stats.coreTopicsCount} Core Topics
                </span>
                {stats.specializationsCount > 0 && (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-800/60 text-emerald-300 font-medium">
                    {stats.specializationsCount} Specializations
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Root-to-First-Stage Vertical Connector */}
          <div className="w-0.5 h-10 bg-indigo-300 relative flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-white shadow-xs" />
          </div>

          {/* 2. SEQUENTIAL LEARNING STAGES */}
          <div className="w-full flex flex-col items-center">
            {stages.map((stage, index) => {
              const isExpanded = expandedStages.has(stage.id);
              const isLastStage = index === stages.length - 1;
              const StageIcon = getStageIcon(stage.stageNumber, stage.type === 'specialization');

              // Partition child nodes into core topics vs specializations
              const allChildren = stage.children || [];
              const coreTopics = allChildren.filter(c => c.type !== 'specialization');
              const specializations = allChildren.filter(c => c.type === 'specialization');

              return (
                <div key={stage.id} className="w-full flex flex-col items-center">
                  
                  {/* STAGE HEADER CARD */}
                  <div className="w-full">
                    <WaterButton
                      type="button"
                      onClick={() => toggleStage(stage.id)}
                      aria-expanded={isExpanded}
                      className={`w-full text-left bg-white rounded-2xl border transition-all duration-200 p-4 sm:p-5 shadow-2xs hover:shadow-md group cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 ${
                        isExpanded 
                          ? 'border-indigo-300 ring-2 ring-indigo-500/10' 
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 sm:gap-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          {/* Stage Number / Icon Badge */}
                          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 font-mono font-bold text-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-2xs">
                            {stage.stageNumber ? `0${stage.stageNumber}`.slice(-2) : index + 1}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                                Stage {stage.stageNumber || index + 1}
                              </span>
                              {specializations.length > 0 && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  <Star className="w-2.5 h-2.5 fill-emerald-600" />
                                  Specializations included
                                </span>
                              )}
                            </div>

                            <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors mt-0.5">
                              {stage.label}
                            </h3>

                            {stage.description && (
                              <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                                {stage.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Right side: Topic counters & Rotating Chevron */}
                        <div className="flex items-center gap-3 shrink-0 self-center">
                          <div className="hidden sm:flex flex-col items-end text-right">
                            <span className="text-xs font-bold text-slate-700">
                              {coreTopics.length} {coreTopics.length === 1 ? 'Topic' : 'Topics'}
                            </span>
                            {specializations.length > 0 && (
                              <span className="text-[11px] font-semibold text-emerald-600">
                                +{specializations.length} Tracks
                              </span>
                            )}
                          </div>

                          <div 
                            className={`w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-500 transition-transform duration-300 ease-in-out group-hover:text-indigo-600 group-hover:bg-indigo-50 ${
                              isExpanded ? 'rotate-180 text-indigo-600 bg-indigo-50 border-indigo-200' : ''
                            }`}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </WaterButton>
                  </div>

                  {/* EXPANDABLE CHILD TOPICS & SPECIALIZATIONS */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key={`content-${stage.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="w-full overflow-hidden flex flex-col items-center"
                      >
                        {/* Connecting trunk down to topics */}
                        <div className="w-0.5 h-6 bg-indigo-200 relative">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 absolute bottom-0 left-1/2 -translate-x-1/2" />
                        </div>

                        {/* Child Container */}
                        <div className="w-full bg-slate-100/70 border border-slate-200/90 rounded-2xl p-4 sm:p-5 flex flex-col gap-5 shadow-inner">
                          
                          {/* Section 1: Key Core Topics */}
                          {coreTopics.length > 0 && (
                            <div>
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                  <div className="w-2 h-2 rounded-full bg-indigo-600" />
                                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                    Key Topics to Master ({coreTopics.length})
                                  </h4>
                                </div>
                                <span className="text-[11px] text-slate-400 font-medium">Sequential Foundations</span>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                {coreTopics.map((topic, topicIdx) => (
                                  <div
                                    key={topic.id}
                                    className="bg-white rounded-xl border border-slate-200/90 hover:border-indigo-300 p-3 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between group/topic"
                                  >
                                    <div>
                                      <div className="flex items-start gap-2">
                                        <div className="w-5 h-5 rounded-md bg-indigo-50 border border-indigo-100 text-indigo-700 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                          {topicIdx + 1}
                                        </div>
                                        <div className="min-w-0">
                                          <div className="text-xs sm:text-sm font-bold text-slate-800 leading-snug group-hover/topic:text-indigo-600 transition-colors">
                                            {topic.label}
                                          </div>
                                          {topic.description && (
                                            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                                              {topic.description}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    </div>

                                    {/* Nested subtopics (e.g. Choose a Development Path: Android/iOS/Cross-platform) */}
                                    {topic.children && topic.children.length > 0 && (
                                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap gap-1">
                                        {topic.children.map(subtopic => (
                                          <span
                                            key={subtopic.id}
                                            className="inline-flex items-center text-[10px] font-semibold bg-slate-50 text-slate-700 border border-slate-200 rounded-md px-2 py-0.5"
                                          >
                                            {subtopic.label}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Section 2: Optional Specializations (Distinct Emerald/Mint Styling) */}
                          {specializations.length > 0 && (
                            <div className="mt-1 pt-4 border-t border-emerald-200/60">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                  <div className="w-6 h-6 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-700 flex items-center justify-center">
                                    <Sparkles className="w-3.5 h-3.5" />
                                  </div>
                                  <div>
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                                      Optional Specialization Pathways ({specializations.length})
                                    </h4>
                                    <p className="text-[11px] text-emerald-700 font-medium">
                                      Advanced tracks to differentiate your profile based on industry interest
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {specializations.map(spec => (
                                  <div
                                    key={spec.id}
                                    className="bg-emerald-50/70 hover:bg-emerald-50 border border-emerald-200/90 rounded-xl p-3.5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between group/spec"
                                  >
                                    <div>
                                      <div className="flex items-center justify-between gap-2 mb-1.5">
                                        <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                                          <Star className="w-2.5 h-2.5 fill-emerald-600" />
                                          Specialization
                                        </span>
                                      </div>

                                      <h5 className="text-xs sm:text-sm font-bold text-emerald-950 group-hover/spec:text-emerald-800 transition-colors">
                                        {spec.label}
                                      </h5>

                                      {spec.description && (
                                        <p className="text-[11px] text-emerald-800/90 mt-1 leading-relaxed font-normal">
                                          {spec.description}
                                        </p>
                                      )}
                                    </div>

                                    {spec.children && spec.children.length > 0 && (
                                      <div className="mt-2.5 pt-2 border-t border-emerald-200/60 flex flex-wrap gap-1">
                                        {spec.children.map(subspec => (
                                          <span
                                            key={subspec.id}
                                            className="text-[10px] font-semibold bg-white/80 text-emerald-800 border border-emerald-200 rounded-md px-2 py-0.5"
                                          >
                                            {subspec.label}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Inter-Stage Vertical Connector Line */}
                  {!isLastStage && (
                    <div className="w-0.5 h-8 bg-indigo-200 relative flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-indigo-300" />
                    </div>
                  )}

                </div>
              );
            })}
          </div>

          {/* 3. FINAL CAREER READINESS MILESTONE (At Bottom) */}
          <div className="w-0.5 h-10 bg-emerald-300 relative flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white shadow-xs" />
          </div>

          <div className="w-full max-w-md bg-white rounded-2xl border border-emerald-200 p-5 shadow-xs text-center flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mb-2 shadow-sm ring-4 ring-emerald-50">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h3 className="text-sm sm:text-base font-bold text-slate-900 font-display">
              Career Milestone: {career.title}
            </h3>

            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Complete these sequential stages to acquire the hands-on engineering capabilities required for professional roles.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}

export default CareerRoadmapView;
