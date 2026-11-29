import React, { useState, useMemo } from 'react';
import { 
  Plus, Search, FileText, Download, Trash2, Copy, Sparkles, 
  ShieldCheck, CheckCircle2, Clock, ArrowRight, LayoutGrid, 
  ExternalLink, LogOut, User, UploadCloud, Eye, Edit3, Award, Flame,
  Home, Briefcase, Settings, X, ChevronRight, Lock, MoreHorizontal,
  Calendar, Check, ChevronDown, Linkedin, Radio, Sliders, Printer
} from 'lucide-react';
import { GORESUME_TEMPLATES_CATALOG, GoResumeTemplate, findTemplate } from '../../data/goresumeTemplates';
import GoResumeTemplateRenderer, { ResumeData } from './GoResumeTemplateRenderer';
import { computeAtsScore } from './GoResumeAtsChecker';
import EnhancvOnboardingModal, { OnboardingContext } from './EnhancvOnboardingModal';
import LinkedInImportModal from './LinkedInImportModal';
import { WaterButton } from '../ui/WaterButton';

export interface SavedResume {
  id: string;
  title: string;
  templateId: string;
  color: string;
  fontFamily: 'dmsans' | 'inter' | 'poppins' | 'serif' | 'mono';
  updatedAt: string;
  isMaster?: boolean;
  category?: 'manual' | 'ai';
  targetJobId?: string;
  targetJobTitle?: string;
  targetCompany?: string;
  masterResumeId?: string;
  tailoredAt?: string;
  data: ResumeData;
}

export function getResumeCategory(r: SavedResume): 'manual' | 'ai' {
  if (r.category) return r.category;
  if (r.targetJobId || r.tailoredAt || (r.title && r.title.toLowerCase().includes('tailor'))) {
    return 'ai';
  }
  return 'manual';
}

interface GoResumeDashboardProps {
  resumes: SavedResume[];
  onOpenResume: (resumeId: string) => void;
  onCreateNew: (template?: GoResumeTemplate) => void;
  onDuplicateResume: (resumeId: string) => void;
  onDeleteResume: (resumeId: string) => void;
  onOpenTemplateGallery: () => void;
  onOpenAtsChecker: (resumeId: string) => void;
  onOpenTailor?: (resumeId: string) => void;
  onOpenDesign?: (resumeId: string) => void;
  onOpenCoverLetter?: (resumeId?: string) => void;
  onTriggerUpload?: (context?: OnboardingContext) => void;
  onDownloadResume?: (resume: SavedResume) => void;
  currentUser?: { name: string; email: string };
  onProcessFile?: (file: File) => void;
}

export default function GoResumeDashboard({
  resumes,
  onOpenResume,
  onCreateNew,
  onDuplicateResume,
  onDeleteResume,
  onOpenTemplateGallery,
  onOpenAtsChecker,
  onOpenTailor,
  onOpenDesign,
  onOpenCoverLetter,
  onTriggerUpload,
  onDownloadResume,
  currentUser,
  onProcessFile
}: GoResumeDashboardProps) {
  const [activeTab, setActiveTab] = useState<'resumes' | 'templates' | 'cover-letters' | 'ats'>('resumes');
  const [dashboardSubTab, setDashboardSubTab] = useState<'resumes' | 'aistudio'>('resumes');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'manual' | 'ai'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isBuildChoiceModalOpen, setIsBuildChoiceModalOpen] = useState(false);
  const [isOnboardingModalOpen, setIsOnboardingModalOpen] = useState(false);
  const [isLinkedInImportModalOpen, setIsLinkedInImportModalOpen] = useState(false);
  const [activeMoreMenuResumeId, setActiveMoreMenuResumeId] = useState<string | null>(null);

  const manualCount = resumes.filter(r => getResumeCategory(r) === 'manual').length;
  const aiCount = resumes.filter(r => getResumeCategory(r) === 'ai').length;

  const averageAtsScore = useMemo(() => {
    if (resumes.length === 0) return 85;
    const total = resumes.reduce((acc, r) => {
      const tpl = findTemplate(r.templateId);
      return acc + computeAtsScore(r.data, tpl).overallScore;
    }, 0);
    return Math.round(total / resumes.length);
  }, [resumes]);

  // Filtered resumes list
  const filteredResumes = resumes.filter(r => {
    const cat = getResumeCategory(r);
    if (selectedCategory !== 'all' && cat !== selectedCategory) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      r.title.toLowerCase().includes(q) ||
      (r.data.personal.name && r.data.personal.name.toLowerCase().includes(q)) ||
      (r.data.personal.title && r.data.personal.title.toLowerCase().includes(q))
    );
  });

  return (
    <div className="flex-1 w-full max-w-full overflow-x-hidden bg-[#f8f9fa] text-slate-800 font-sans flex flex-col select-none">
      
      {/* ===================================================================== */}
      {/* SECONDARY TOOLBAR / TAB BAR (100% Mobile Optimized, Zero Horizontal Overflow) */}
      {/* ===================================================================== */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 w-full max-w-full">
        
        {/* Navigation Tabs - Clean horizontal scroll on mobile, grouped on desktop */}
        <div className="w-full sm:w-auto overflow-x-auto no-scrollbar py-0.5">
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl w-max">
            <WaterButton
              onClick={() => {
                setActiveTab('resumes');
                setDashboardSubTab('resumes');
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'resumes' && dashboardSubTab === 'resumes'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              My Resumes ({resumes.length})
            </WaterButton>

            <WaterButton
              onClick={() => {
                if (onOpenCoverLetter) onOpenCoverLetter(resumes[0]?.id);
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span>Cover Letters</span>
            </WaterButton>

            <WaterButton
              onClick={() => {
                if (resumes.length > 0) onOpenAtsChecker(resumes[0].id);
                else onOpenTemplateGallery();
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>ATS Checker</span>
            </WaterButton>

            <WaterButton
              onClick={() => onOpenTemplateGallery()}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#4f46e5]" />
              <span>Templates (99)</span>
            </WaterButton>

            <WaterButton
              onClick={() => setDashboardSubTab('aistudio')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                dashboardSubTab === 'aistudio'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#4f46e5]" />
              <span>AI Studio</span>
            </WaterButton>
          </div>
        </div>

        {/* Action Controls: Search + New Resume */}
        <div className="flex items-center gap-2.5 w-full sm:w-auto sm:ml-auto">
          {/* Search Bar */}
          <div className="relative flex-1 sm:w-56 md:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search resumes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-8 pr-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4f46e5] focus:border-transparent transition-all shadow-2xs"
            />
          </div>

          {/* + Create New Resume Button */}
          <WaterButton
            onClick={() => setIsBuildChoiceModalOpen(true)}
            className="h-10 px-4 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Resume</span>
          </WaterButton>
        </div>

      </div>

      {/* ===================================================================== */}
      {/* MAIN BODY AREA */}
      {/* ===================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-6 overflow-y-auto overflow-x-hidden">
        
        {dashboardSubTab === 'resumes' && (
          <div className="space-y-6">

            {/* Enhancv Career Readiness & Health Status Banner */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                  <Sparkles className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base sm:text-lg font-black text-slate-900 font-display">
                      Career Hub & Resume Quality
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      ATS Quality: {averageAtsScore}%
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                      {resumes.length} {resumes.length === 1 ? 'Resume' : 'Resumes'} Active
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                    Enhancv Architecture: Maintain one verified Master Resume and build job-tailored variants.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap shrink-0">
                <WaterButton
                  onClick={() => setIsBuildChoiceModalOpen(true)}
                  className="px-3.5 py-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Resume</span>
                </WaterButton>
                <WaterButton
                  onClick={() => {
                    if (resumes.length > 0 && onOpenTailor) onOpenTailor(resumes[0].id);
                    else setIsOnboardingModalOpen(true);
                  }}
                  className="px-3 py-2 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/60 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Tailor to Job</span>
                </WaterButton>
                <WaterButton
                  onClick={() => {
                    if (resumes.length > 0) onOpenAtsChecker(resumes[0].id);
                    else onOpenTemplateGallery();
                  }}
                  className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>ATS Audit</span>
                </WaterButton>
                <WaterButton
                  onClick={() => {
                    if (onOpenCoverLetter) onOpenCoverLetter(resumes[0]?.id);
                  }}
                  className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-600" />
                  <span>Cover Letter</span>
                </WaterButton>
              </div>
            </div>

            {/* TWO PRIMARY RESUME CATEGORY CARDS (Manual vs AI) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Category 1 Card: Manual Resume */}
              <div 
                onClick={() => {
                  if (selectedCategory === 'manual') setSelectedCategory('all');
                  else setSelectedCategory('manual');
                }}
                className={`p-4 sm:p-5 rounded-2xl border-2 text-left transition-all cursor-pointer relative flex flex-col justify-between space-y-3 ${
                  selectedCategory === 'manual'
                    ? 'border-indigo-600 bg-indigo-50/40 shadow-xs ring-2 ring-indigo-600/10'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1.5 ${
                      selectedCategory === 'manual'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      <FileText className="w-3 h-3" />
                      <span>Category 1 • Manual Resume</span>
                    </span>

                    {selectedCategory === 'manual' && (
                      <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                        ✓
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900 font-display">
                      One Master Resume for All Jobs
                    </h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">
                      Handcrafted, fully user-controlled master resume. Pick from 99 ATS templates, fine-tune typography, and maintain 100% authentic human-verified details.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-bold text-slate-600 gap-2">
                  <WaterButton
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenTemplateGallery();
                    }}
                    className="text-indigo-600 hover:text-indigo-800 font-black flex items-center gap-1"
                  >
                    <span>Build Manually</span>
                    <ArrowRight className="w-3 h-3" />
                  </WaterButton>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-extrabold text-[10px]">
                    {manualCount} {manualCount === 1 ? 'Resume' : 'Resumes'}
                  </span>
                </div>
              </div>

              {/* Category 2 Card: AI Resume Builder */}
              <div 
                onClick={() => {
                  if (selectedCategory === 'ai') setSelectedCategory('all');
                  else setSelectedCategory('ai');
                }}
                className={`p-4 sm:p-5 rounded-2xl border-2 text-left transition-all cursor-pointer relative flex flex-col justify-between space-y-3 ${
                  selectedCategory === 'ai'
                    ? 'border-indigo-600 bg-indigo-50/40 shadow-xs ring-2 ring-indigo-600/10'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1.5 ${
                      selectedCategory === 'ai'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-indigo-100 text-indigo-700'
                    }`}>
                      <Sparkles className="w-3 h-3" />
                      <span>Category 2 • Job-Tailored AI Resume</span>
                    </span>

                    {selectedCategory === 'ai' && (
                      <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                        ✓
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm sm:text-base font-black text-slate-900 font-display">
                      Tailor to Target Job
                    </h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">
                      Paste any Job Description to analyze qualification gaps, extract keywords, and generate Google X-Y-Z bullet points while preserving your master resume.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-bold text-slate-600 gap-2">
                  <WaterButton
                    onClick={(e) => {
                      e.stopPropagation();
                      if (resumes.length > 0 && onOpenTailor) {
                        onOpenTailor(resumes[0].id);
                      } else if (resumes.length > 0) {
                        onOpenResume(resumes[0].id);
                      } else {
                        setIsOnboardingModalOpen(true);
                      }
                    }}
                    className="text-indigo-600 hover:text-indigo-800 font-black flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Tailor to Job</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </WaterButton>
                  <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 font-extrabold text-[10px]">
                    {aiCount} {aiCount === 1 ? 'Resume' : 'Resumes'}
                  </span>
                </div>
              </div>

            </div>
            
            {/* Header Title & Category Filter Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                  Your Resumes
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Manage, duplicate, and download your manual and AI-tailored career resumes.
                </p>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl w-max">
                <WaterButton
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All ({resumes.length})
                </WaterButton>
                <WaterButton
                  type="button"
                  onClick={() => setSelectedCategory('manual')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    selectedCategory === 'manual'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-3 h-3 text-slate-500" />
                  <span>Category 1: Manual ({manualCount})</span>
                </WaterButton>
                <WaterButton
                  type="button"
                  onClick={() => setSelectedCategory('ai')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    selectedCategory === 'ai'
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-indigo-700'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-indigo-600" />
                  <span>Category 2: AI ({aiCount})</span>
                </WaterButton>
              </div>
            </div>

            {/* Resumes Grid / List */}
            {filteredResumes.length === 0 ? (
              <div className="p-10 sm:p-14 text-center space-y-4 bg-white rounded-2xl border border-dashed border-slate-300">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#4f46e5] flex items-center justify-center mx-auto shadow-xs">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="space-y-1 max-w-sm mx-auto">
                  <h3 className="text-base font-bold text-slate-900">No Resumes Found</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {selectedCategory === 'manual'
                      ? 'No manual resumes found. Click below to start handcrafted resume creation.'
                      : selectedCategory === 'ai'
                      ? 'No AI-tailored resumes found. Paste a job description to generate an ATS optimization plan.'
                      : 'Create tailored resumes matched to any job in just a few clicks, or upload an existing file.'}
                  </p>
                </div>
                <WaterButton
                  onClick={() => {
                    if (selectedCategory === 'ai' && resumes.length > 0 && onOpenTailor) {
                      onOpenTailor(resumes[0].id);
                    } else {
                      setIsBuildChoiceModalOpen(true);
                    }
                  }}
                  className="px-5 py-2.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{selectedCategory === 'ai' ? 'Create AI Resume' : 'Create Your First Resume'}</span>
                </WaterButton>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full max-w-full">
                {filteredResumes.map((resume) => {
                  const tpl = findTemplate(resume.templateId);
                  const atsScore = computeAtsScore(resume.data, tpl);
                  const isMoreOpen = activeMoreMenuResumeId === resume.id;
                  const isAiResume = getResumeCategory(resume) === 'ai';

                  return (
                    <div
                      key={resume.id}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-2xs hover:shadow-xs p-4 sm:p-5 transition-all flex flex-col justify-between relative group w-full max-w-full overflow-hidden"
                    >
                      {/* Top Row: Mini Preview + Header Details */}
                      <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                        {/* Live Miniature A4 preview card */}
                        <div 
                          onClick={() => onOpenResume(resume.id)}
                          className="w-18 h-24 sm:w-20 sm:h-28 rounded-lg border border-slate-200 overflow-hidden bg-white shrink-0 cursor-pointer shadow-2xs relative group-hover:border-indigo-400 transition-colors"
                        >
                          <div 
                            className="pointer-events-none bg-white absolute top-0 left-0"
                            style={{
                              width: '794px',
                              minHeight: '1123px',
                              transform: 'scale(0.088)',
                              transformOrigin: 'top left'
                            }}
                          >
                            <GoResumeTemplateRenderer
                              template={tpl}
                              data={resume.data}
                              color={resume.color}
                              fontFamily={resume.fontFamily}
                            />
                          </div>
                        </div>

                        {/* Right Info */}
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="flex items-center justify-between gap-1">
                            <p className="text-[10px] font-medium text-slate-400">
                              Updated {resume.updatedAt}
                            </p>
                            {isAiResume ? (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-0.5">
                                <Sparkles className="w-2.5 h-2.5" /> AI
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-extrabold bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-0.5">
                                <FileText className="w-2.5 h-2.5" /> Manual
                              </span>
                            )}
                          </div>

                          <h3 
                            onClick={() => onOpenResume(resume.id)}
                            className="text-sm font-bold text-slate-900 hover:text-[#4f46e5] transition-colors cursor-pointer truncate"
                            title={resume.title}
                          >
                            {resume.title}
                          </h3>

                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                              {atsScore.overallScore}% ATS
                            </span>
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 truncate max-w-[100px]">
                              {tpl.name}
                            </span>
                          </div>

                          {resume.data.personal.title && (
                            <p className="text-xs text-slate-500 truncate">
                              {resume.data.personal.title}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Bottom Category Action Bar - Direct Redirection to Specific Feature Categories */}
                      <div className="flex items-center gap-1.5 pt-3.5 mt-3.5 border-t border-slate-100 flex-wrap sm:flex-nowrap">
                        {/* 1. Edit (Content Tab) */}
                        <WaterButton
                          onClick={() => onOpenResume(resume.id)}
                          className="flex-1 min-w-[65px] px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
                          title="Edit Content & Details"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </WaterButton>

                        {/* 2. Tailor to Job (AI Tab) */}
                        <WaterButton
                          onClick={() => {
                            if (onOpenTailor) onOpenTailor(resume.id);
                            else onOpenResume(resume.id);
                          }}
                          className="px-2.5 py-1.5 bg-indigo-50/70 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl border border-indigo-200/70 transition-all flex items-center justify-center gap-1 cursor-pointer"
                          title="Tailor to Job Description with AI"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                          <span className="hidden sm:inline">Tailor</span>
                        </WaterButton>

                        {/* 3. Design & Styling Tab */}
                        <WaterButton
                          onClick={() => {
                            if (onOpenDesign) onOpenDesign(resume.id);
                            else onOpenResume(resume.id);
                          }}
                          className="px-2.5 py-1.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-all flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
                          title="Customize Fonts, Colors & Spacing"
                        >
                          <Sliders className="w-3.5 h-3.5 text-slate-500" />
                          <span className="hidden md:inline">Design</span>
                        </WaterButton>

                        {/* 4. ATS Review Tab */}
                        <WaterButton
                          onClick={() => onOpenAtsChecker(resume.id)}
                          className="px-2.5 py-1.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-all flex items-center justify-center gap-1 shadow-2xs cursor-pointer"
                          title="Run ATS Audit"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="hidden lg:inline">ATS</span>
                        </WaterButton>

                        {/* 5. Download Button */}
                        <WaterButton
                          onClick={() => {
                            if (onDownloadResume) {
                              onDownloadResume(resume);
                            } else {
                              onOpenResume(resume.id);
                            }
                          }}
                          className="p-1.5 bg-white hover:bg-slate-50 text-slate-700 rounded-xl border border-slate-200 transition-all flex items-center justify-center shadow-2xs cursor-pointer"
                          title="Download Resume PDF"
                        >
                          <Download className="w-3.5 h-3.5 text-slate-600" />
                        </WaterButton>

                        {/* 6. More Options Dropdown */}
                        <div className="relative">
                          <WaterButton
                            onClick={() => setActiveMoreMenuResumeId(isMoreOpen ? null : resume.id)}
                            className="p-1.5 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 transition-all flex items-center justify-center shadow-2xs cursor-pointer"
                            title="More options"
                          >
                            <MoreHorizontal className="w-3.5 h-3.5 text-slate-500" />
                          </WaterButton>

                          {/* Dropdown Menu */}
                          {isMoreOpen && (
                            <div className="absolute right-0 bottom-full mb-1.5 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-40 animate-in fade-in zoom-in-95 duration-100">
                              <WaterButton
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  onOpenResume(resume.id);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#4f46e5] flex items-center gap-2"
                              >
                                <Edit3 className="w-3.5 h-3.5" /> Edit Resume
                              </WaterButton>
                              <WaterButton
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  if (onOpenTailor) onOpenTailor(resume.id);
                                  else onOpenResume(resume.id);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-indigo-700 hover:bg-indigo-50 flex items-center gap-2"
                              >
                                <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Tailor for Job
                              </WaterButton>
                              <WaterButton
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  if (onOpenDesign) onOpenDesign(resume.id);
                                  else onOpenResume(resume.id);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-indigo-50 flex items-center gap-2"
                              >
                                <Sliders className="w-3.5 h-3.5 text-slate-500" /> Design & Typography
                              </WaterButton>
                              <WaterButton
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  if (onOpenCoverLetter) onOpenCoverLetter(resume.id);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-indigo-50 flex items-center gap-2"
                              >
                                <FileText className="w-3.5 h-3.5 text-slate-500" /> Generate Cover Letter
                              </WaterButton>
                              <WaterButton
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  onDuplicateResume(resume.id);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#4f46e5] flex items-center gap-2"
                              >
                                <Copy className="w-3.5 h-3.5" /> Duplicate
                              </WaterButton>
                              <WaterButton
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  onOpenAtsChecker(resume.id);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2"
                              >
                                <ShieldCheck className="w-3.5 h-3.5" /> Check ATS Score
                              </WaterButton>
                              <div className="h-px bg-slate-100 my-1" />
                              <WaterButton
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  if (confirm('Delete this resume?')) {
                                    onDeleteResume(resume.id);
                                  }
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Delete
                              </WaterButton>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </div>
        )}

        {/* AI STUDIO TAB */}
        {dashboardSubTab === 'aistudio' && (
          <div className="p-8 sm:p-10 text-center space-y-5 bg-white rounded-3xl border border-slate-200 max-w-xl mx-auto shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-[#4f46e5] flex items-center justify-center mx-auto shadow-xs border border-indigo-100">
              <Sparkles className="w-7 h-7 animate-pulse text-[#4f46e5]" />
            </div>
            <div className="space-y-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                Enhancv Benchmark Intelligence
              </span>
              <h3 className="text-lg font-black text-slate-900 font-display">Job-Targeted AI Tailoring Studio</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-md mx-auto">
                Tailor your resume to target job descriptions, extract keyword requirements, write Google X-Y-Z bullet points, and maximize recruiter ATS scores.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <WaterButton
                onClick={() => setIsOnboardingModalOpen(true)}
                className="px-4 py-3 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-black rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Guided Setup Wizard</span>
              </WaterButton>

              <WaterButton
                onClick={() => {
                  if (resumes.length > 0 && onOpenTailor) {
                    onOpenTailor(resumes[0].id);
                  } else if (resumes.length > 0) {
                    onOpenResume(resumes[0].id);
                  } else {
                    setIsOnboardingModalOpen(true);
                  }
                }}
                className="px-4 py-3 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
                <span>Open Tailoring Workspace</span>
              </WaterButton>
            </div>
          </div>
        )}

      </main>

      {/* ===================================================================== */}
      {/* "HOW WOULD YOU LIKE TO BUILD YOUR RESUME?" MODAL */}
      {/* ===================================================================== */}
      {isBuildChoiceModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-150">
            
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  How would you like to build your resume?
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Choose your preferred workflow to create an ATS-certified resume.
                </p>
              </div>
              <WaterButton
                onClick={() => setIsBuildChoiceModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </WaterButton>
            </div>

            {/* 4 Clickable Option Cards */}
            <div className="space-y-3 pt-1">
              
              {/* Option 1: Create with Guided Setup */}
              <div
                onClick={() => {
                  setIsBuildChoiceModalOpen(false);
                  setIsOnboardingModalOpen(true);
                }}
                className="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 hover:bg-indigo-50/80 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-[#4f46e5] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-[#4f46e5] block">
                      Create with Guided Setup
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Step-by-step role, career stage, and goal customization
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </div>

              {/* Option 2: Import from LinkedIn */}
              <div
                onClick={() => {
                  setIsBuildChoiceModalOpen(false);
                  setIsLinkedInImportModalOpen(true);
                }}
                className="p-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0077b5] text-white flex items-center justify-center font-black text-sm shrink-0">
                    in
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-[#0077b5] block">
                      Import from LinkedIn
                    </span>
                    <span className="text-[11px] text-slate-500">
                      1-click import from your LinkedIn Profile PDF export
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </div>

              {/* Option 3: Upload an existing resume */}
              <div
                onClick={() => {
                  setIsBuildChoiceModalOpen(false);
                  if (onTriggerUpload) onTriggerUpload();
                }}
                className="p-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-[#4f46e5] block">
                      Upload an existing resume
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Supports PDF, DOCX, and TXT with zero-token extraction
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </div>

              {/* Option 4: Start with a new resume */}
              <div
                onClick={() => {
                  setIsBuildChoiceModalOpen(false);
                  onOpenTemplateGallery();
                }}
                className="p-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-[#4f46e5] block">
                      Start from a Template
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Pick from 99 ATS-optimized and modern designs
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Enhancv Benchmark Onboarding Setup Modal */}
      <EnhancvOnboardingModal
        isOpen={isOnboardingModalOpen}
        onClose={() => setIsOnboardingModalOpen(false)}
        initialName={currentUser?.name}
        onStartManualBuilder={() => {
          setIsOnboardingModalOpen(false);
          onOpenTemplateGallery();
        }}
        onTriggerUpload={(ctx) => {
          setIsOnboardingModalOpen(false);
          onTriggerUpload?.(ctx);
        }}
        onStartLinkedInImport={() => {
          setIsOnboardingModalOpen(false);
          setIsLinkedInImportModalOpen(true);
        }}
      />

      {/* LinkedIn PDF 1-Click Import Modal */}
      <LinkedInImportModal
        isOpen={isLinkedInImportModalOpen}
        onClose={() => setIsLinkedInImportModalOpen(false)}
        onProcessFile={(file) => {
          setIsLinkedInImportModalOpen(false);
          if (onProcessFile) onProcessFile(file);
        }}
      />

    </div>
  );
}
