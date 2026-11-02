import React, { useState } from 'react';
import { 
  Plus, Search, FileText, Download, Trash2, Copy, Sparkles, 
  ShieldCheck, CheckCircle2, Clock, ArrowRight, LayoutGrid, 
  ExternalLink, LogOut, User, UploadCloud, Eye, Edit3, Award, Flame,
  Home, Briefcase, Settings, X, ChevronRight, Lock, MoreHorizontal,
  Calendar, Check, ChevronDown, Linkedin
} from 'lucide-react';
import { GORESUME_TEMPLATES_CATALOG, GoResumeTemplate } from '../../data/goresumeTemplates';
import GoResumeTemplateRenderer, { ResumeData } from './GoResumeTemplateRenderer';
import { computeAtsScore } from './GoResumeAtsChecker';

export interface SavedResume {
  id: string;
  title: string;
  templateId: string;
  color: string;
  fontFamily: 'dmsans' | 'inter' | 'poppins' | 'serif' | 'mono';
  updatedAt: string;
  isMaster?: boolean;
  targetJobId?: string;
  targetJobTitle?: string;
  targetCompany?: string;
  masterResumeId?: string;
  tailoredAt?: string;
  data: ResumeData;
}

interface GoResumeDashboardProps {
  resumes: SavedResume[];
  onOpenResume: (resumeId: string) => void;
  onCreateNew: (template?: GoResumeTemplate) => void;
  onDuplicateResume: (resumeId: string) => void;
  onDeleteResume: (resumeId: string) => void;
  onOpenTemplateGallery: () => void;
  onOpenAtsChecker: (resumeId: string) => void;
  onTriggerUpload?: () => void;
  onDownloadResume?: (resume: SavedResume) => void;
  currentUser?: { name: string; email: string };
}

export default function GoResumeDashboard({
  resumes,
  onOpenResume,
  onCreateNew,
  onDuplicateResume,
  onDeleteResume,
  onOpenTemplateGallery,
  onOpenAtsChecker,
  onTriggerUpload,
  onDownloadResume,
  currentUser
}: GoResumeDashboardProps) {
  const [activeTab, setActiveTab] = useState<'resumes' | 'templates' | 'cover-letters' | 'ats'>('resumes');
  const [dashboardSubTab, setDashboardSubTab] = useState<'resumes' | 'aistudio'>('resumes');
  const [searchQuery, setSearchQuery] = useState('');
  const [isBuildChoiceModalOpen, setIsBuildChoiceModalOpen] = useState(false);
  const [activeMoreMenuResumeId, setActiveMoreMenuResumeId] = useState<string | null>(null);

  // Filtered resumes list
  const filteredResumes = resumes.filter(r => {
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
            <button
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
            </button>

            <button
              onClick={() => onOpenTemplateGallery()}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#4f46e5]" />
              <span>Templates (99)</span>
            </button>

            <button
              onClick={() => {
                if (resumes.length > 0) onOpenAtsChecker(resumes[0].id);
                else onOpenTemplateGallery();
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>ATS Checker</span>
            </button>

            <button
              onClick={() => setDashboardSubTab('aistudio')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                dashboardSubTab === 'aistudio'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#4f46e5]" />
              <span>AI Studio</span>
            </button>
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
          <button
            onClick={() => setIsBuildChoiceModalOpen(true)}
            className="h-10 px-4 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Resume</span>
          </button>
        </div>

      </div>

      {/* ===================================================================== */}
      {/* MAIN BODY AREA */}
      {/* ===================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-6 overflow-y-auto overflow-x-hidden">
        
        {dashboardSubTab === 'resumes' && (
          <div className="space-y-6">
            
            {/* Header Title & Summary */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                  Your Resumes
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Manage, duplicate, and download your ATS-tailored career resumes.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">
                  {filteredResumes.length} {filteredResumes.length === 1 ? 'resume' : 'resumes'} saved
                </span>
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
                    Create tailored resumes matched to any job in just a few clicks, or upload an existing file.
                  </p>
                </div>
                <button
                  onClick={() => setIsBuildChoiceModalOpen(true)}
                  className="px-5 py-2.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Your First Resume</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full max-w-full">
                {filteredResumes.map((resume) => {
                  const tpl = GORESUME_TEMPLATES_CATALOG.find(t => t.id === resume.templateId) || GORESUME_TEMPLATES_CATALOG[0];
                  const atsScore = computeAtsScore(resume.data, tpl);
                  const isMoreOpen = activeMoreMenuResumeId === resume.id;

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
                          <p className="text-[10px] font-medium text-slate-400">
                            Updated {resume.updatedAt}
                          </p>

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

                      {/* Bottom Actions Row */}
                      <div className="flex items-center gap-2 pt-4 mt-4 border-t border-slate-100">
                        {/* Edit Button */}
                        <button
                          onClick={() => onOpenResume(resume.id)}
                          className="flex-1 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        {/* Download Button */}
                        <button
                          onClick={() => {
                            if (onDownloadResume) {
                              onDownloadResume(resume);
                            } else {
                              onOpenResume(resume.id);
                            }
                          }}
                          className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-all flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                          title="Download Resume"
                        >
                          <Download className="w-3.5 h-3.5 text-slate-500" />
                          <span className="hidden sm:inline">Download</span>
                        </button>

                        {/* More Options Dropdown */}
                        <div className="relative">
                          <button
                            onClick={() => setActiveMoreMenuResumeId(isMoreOpen ? null : resume.id)}
                            className="p-2 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 transition-all flex items-center justify-center shadow-2xs cursor-pointer"
                            title="More options"
                          >
                            <MoreHorizontal className="w-4 h-4 text-slate-500" />
                          </button>

                          {/* Dropdown Menu */}
                          {isMoreOpen && (
                            <div className="absolute right-0 bottom-full mb-1.5 w-44 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-40 animate-in fade-in zoom-in-95 duration-100">
                              <button
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  onOpenResume(resume.id);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#4f46e5] flex items-center gap-2"
                              >
                                <Edit3 className="w-3.5 h-3.5" /> Edit Resume
                              </button>
                              <button
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  onDuplicateResume(resume.id);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#4f46e5] flex items-center gap-2"
                              >
                                <Copy className="w-3.5 h-3.5" /> Duplicate
                              </button>
                              <button
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  onOpenAtsChecker(resume.id);
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2"
                              >
                                <ShieldCheck className="w-3.5 h-3.5" /> Check ATS Score
                              </button>
                              <div className="h-px bg-slate-100 my-1" />
                              <button
                                onClick={() => {
                                  setActiveMoreMenuResumeId(null);
                                  if (confirm('Delete this resume?')) {
                                    onDeleteResume(resume.id);
                                  }
                                }}
                                className="w-full px-3 py-1.5 text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                              >
                                <Trash2 className="w-3.5 h-3.5" /> Delete
                              </button>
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
          <div className="p-10 text-center space-y-4 bg-white rounded-2xl border border-slate-200 max-w-lg mx-auto shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#4f46e5] flex items-center justify-center mx-auto shadow-xs">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">JobMerge AI Studio</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Autonomous agent tailored to write high-impact Google X-Y-Z bullet points, extract ATS keywords, and optimize recruiter score metrics.
              </p>
            </div>
            <button
              onClick={() => {
                if (resumes.length > 0) onOpenResume(resumes[0].id);
                else setIsBuildChoiceModalOpen(true);
              }}
              className="px-5 py-2.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              Open in Studio
            </button>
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
                  Upload an existing resume or start fresh with a verified ATS template.
                </p>
              </div>
              <button
                onClick={() => setIsBuildChoiceModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 4 Clickable Option Cards */}
            <div className="space-y-3 pt-1">
              
              {/* Option 1: Create with AI Assistance */}
              <div
                onClick={() => {
                  setIsBuildChoiceModalOpen(false);
                  onOpenTemplateGallery();
                }}
                className="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/40 hover:bg-indigo-50/80 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-[#4f46e5] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-[#4f46e5] block">
                      Create with AI Assistance
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Step-by-step guidance tailored to target roles
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </div>

              {/* Option 2: Import from LinkedIn */}
              <div
                onClick={() => {
                  setIsBuildChoiceModalOpen(false);
                  const profileUrl = prompt('Enter your LinkedIn profile URL (e.g. linkedin.com/in/username):');
                  if (profileUrl) {
                    onOpenTemplateGallery();
                  }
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
                      Import experience and skills from your public profile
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

    </div>
  );
}
