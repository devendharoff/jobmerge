import React, { useState } from 'react';
import { 
  Plus, Search, FileText, Download, Trash2, Copy, Sparkles, 
  ShieldCheck, CheckCircle2, Clock, ArrowRight, LayoutGrid, 
  ExternalLink, LogOut, User, UploadCloud, Eye, Edit3, Award, Flame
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
  currentUser?: { name: string; email: string };
  onSignOut?: () => void;
  onOpenAuth?: () => void;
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
  currentUser,
  onSignOut,
  onOpenAuth
}: GoResumeDashboardProps) {
  const [activeTab, setActiveTab] = useState<'resumes' | 'templates' | 'cover-letters' | 'ats'>('resumes');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadModalResume, setDownloadModalResume] = useState<SavedResume | null>(null);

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
    <div className="min-h-screen w-full bg-[#f8fafc] text-slate-800 font-sans flex flex-col select-none">
      
      {/* ===================================================================== */}
      {/* TOP DASHBOARD NAVBAR */}
      {/* ===================================================================== */}
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between z-30 shrink-0 shadow-xs">
        
        {/* Brand */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('resumes')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#635ba9] to-[#8b5cf6] flex items-center justify-center text-white shadow-md shadow-purple-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-base font-black tracking-tight text-slate-900">
                Go<span className="text-[#635ba9]">Resume</span>
              </span>
              <span className="ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-purple-100 text-[#635ba9]">
                PRO
              </span>
            </div>
          </div>

          {/* Navigation Tabs (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('resumes')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'resumes'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Your Resumes ({resumes.length})
            </button>
            <button
              onClick={() => onOpenTemplateGallery()}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-1.5"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#635ba9]" />
              Templates (99)
            </button>
            <button
              onClick={() => {
                if (resumes.length > 0) onOpenAtsChecker(resumes[0].id);
                else onOpenTemplateGallery();
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900 transition-all flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              ATS Checker
            </button>
            <button
              onClick={() => setActiveTab('cover-letters')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'cover-letters'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Cover Letters
            </button>
          </nav>
        </div>

        {/* Right User Controls */}
        <div className="flex items-center gap-3">
          
          {onTriggerUpload && (
            <button
              onClick={onTriggerUpload}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 shadow-2xs transition-all cursor-pointer"
              title="Import an existing PDF or Word resume"
            >
              <UploadCloud className="w-4 h-4 text-indigo-600" />
              <span>Import Resume</span>
            </button>
          )}

          <button
            onClick={() => onOpenTemplateGallery()}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#635ba9] hover:bg-[#524a91] text-white text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Create New Resume</span>
            <span className="sm:hidden">Create</span>
          </button>

          {currentUser ? (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-purple-100 border border-purple-200 text-[#635ba9] font-black text-xs flex items-center justify-center">
                {currentUser.name ? currentUser.name.slice(0, 2).toUpperCase() : 'ME'}
              </div>
              <div className="hidden xl:block text-left">
                <p className="text-xs font-bold text-slate-800 leading-tight">{currentUser.name}</p>
                <p className="text-[10px] text-slate-400">{currentUser.email}</p>
              </div>
              {onSignOut && (
                <button
                  onClick={onSignOut}
                  className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : (
            onOpenAuth && (
              <button
                onClick={onOpenAuth}
                className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
              >
                Sign In
              </button>
            )
          )}

        </div>

      </header>

      {/* ===================================================================== */}
      {/* MOBILE TAB BAR */}
      {/* ===================================================================== */}
      <div className="md:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center justify-around shrink-0">
        <button
          onClick={() => setActiveTab('resumes')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
            activeTab === 'resumes' ? 'bg-[#635ba9] text-white' : 'text-slate-600'
          }`}
        >
          Resumes ({resumes.length})
        </button>
        <button
          onClick={() => onOpenTemplateGallery()}
          className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600"
        >
          Templates (99)
        </button>
        <button
          onClick={() => {
            if (resumes.length > 0) onOpenAtsChecker(resumes[0].id);
            else onOpenTemplateGallery();
          }}
          className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600"
        >
          ATS Audit
        </button>
      </div>

      {/* ===================================================================== */}
      {/* MAIN BODY AREA */}
      {/* ===================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-6 overflow-y-auto">
        
        {/* VIEW 1: RESUMES LIST */}
        {activeTab === 'resumes' && (
          <div className="space-y-6">
            
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Your Resumes</h1>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Manage, customize, and export your professional job application resumes
                </p>
              </div>

              {/* Search & New button */}
              <div className="flex items-center gap-3">
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search resumes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#635ba9] transition-all shadow-2xs"
                  />
                </div>

                <button
                  onClick={() => onOpenTemplateGallery()}
                  className="px-3 py-2 bg-[#635ba9] hover:bg-[#524a91] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create New</span>
                </button>
              </div>
            </div>

            {/* Resume Cards Grid */}
            {filteredResumes.length === 0 ? (
              <div className="p-12 sm:p-16 text-center space-y-4 bg-white rounded-2xl border border-dashed border-slate-300">
                <div className="w-14 h-14 rounded-2xl bg-purple-50 text-[#635ba9] flex items-center justify-center mx-auto shadow-xs">
                  <FileText className="w-7 h-7" />
                </div>
                <div className="space-y-1 max-w-sm mx-auto">
                  <h3 className="text-base font-black text-slate-900">No Resumes Found</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Custom-built, amazing resumes. Empower your job search in just a few clicks!
                  </p>
                </div>
                <button
                  onClick={() => onOpenTemplateGallery()}
                  className="px-5 py-2.5 bg-[#635ba9] hover:bg-[#524a91] text-white text-xs font-bold rounded-xl shadow-md transition-all inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Your First Resume</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Create New Card */}
                <div 
                  onClick={() => onOpenTemplateGallery()}
                  className="group min-h-[220px] bg-white rounded-2xl border-2 border-dashed border-purple-200 hover:border-[#635ba9] hover:bg-purple-50/30 p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200 shadow-2xs"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-100 text-[#635ba9] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Plus className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#635ba9]">Create From Scratch</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">Pick from 99+ ATS templates</p>
                  </div>
                </div>

                {/* Import Existing Resume Card */}
                {onTriggerUpload && (
                  <div 
                    onClick={onTriggerUpload}
                    className="group min-h-[220px] bg-white rounded-2xl border-2 border-dashed border-indigo-200 hover:border-indigo-600 hover:bg-indigo-50/30 p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200 shadow-2xs"
                  >
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <UploadCloud className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600">Import Existing Resume</h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">Auto-extract PDF, Word or Text</p>
                    </div>
                  </div>
                )}

                {/* Existing Resume Cards */}
                {filteredResumes.map((resume) => {
                  const tpl = GORESUME_TEMPLATES_CATALOG.find(t => t.id === resume.templateId) || GORESUME_TEMPLATES_CATALOG[0];
                  const atsScore = computeAtsScore(resume.data, tpl);

                  return (
                    <div
                      key={resume.id}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-purple-300 hover:shadow-xl transition-all duration-200 flex flex-col overflow-hidden group"
                    >
                      {/* Top Preview Area (Scaled live thumbnail) */}
                      <div 
                        onClick={() => onOpenResume(resume.id)}
                        className="relative h-44 bg-slate-100 border-b border-slate-100 overflow-hidden cursor-pointer flex items-start justify-center pt-2"
                      >
                        {/* Live miniature renderer at 0.18 scale */}
                        <div 
                          className="origin-top pointer-events-none shadow-md rounded-xs bg-white"
                          style={{
                            width: '794px',
                            minHeight: '1123px',
                            transform: 'scale(0.18)',
                          }}
                        >
                          <GoResumeTemplateRenderer
                            template={tpl}
                            data={resume.data}
                            color={resume.color}
                            fontFamily={resume.fontFamily}
                          />
                        </div>

                        {/* Badges on preview */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                          {resume.isMaster ? (
                            <span className="px-2 py-0.5 rounded-md bg-[#635ba9] text-white text-[10px] font-bold flex items-center gap-1 shadow-xs">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Live Profile
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md bg-slate-800/80 text-white text-[10px] font-bold shadow-xs">
                              {tpl.name}
                            </span>
                          )}

                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold flex items-center gap-1 shadow-xs ${
                            atsScore.overallScore >= 80 
                              ? 'bg-emerald-500 text-white' 
                              : 'bg-amber-500 text-white'
                          }`}>
                            <ShieldCheck className="w-3 h-3" /> {atsScore.overallScore}% ATS
                          </span>
                        </div>

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-[#635ba9]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenResume(resume.id);
                            }}
                            className="px-4 py-2 bg-white text-[#635ba9] rounded-xl text-xs font-bold shadow-md hover:bg-slate-50 transition-all flex items-center gap-1.5"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit Resume</span>
                          </button>
                        </div>
                      </div>

                      {/* Card Content Footer */}
                      <div className="p-4 flex flex-col justify-between flex-1 gap-3">
                        <div>
                          <div className="flex items-center justify-between">
                            <h3 
                              onClick={() => onOpenResume(resume.id)}
                              className="text-sm font-bold text-slate-900 group-hover:text-[#635ba9] transition-colors cursor-pointer truncate"
                              title={resume.title}
                            >
                              {resume.title}
                            </h3>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>Updated {resume.updatedAt}</span>
                          </p>
                        </div>

                        {/* Card Action Buttons */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => onDuplicateResume(resume.id)}
                              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all"
                              title="Duplicate"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => onDeleteResume(resume.id)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => onOpenResume(resume.id)}
                              className="px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-[#635ba9] font-bold text-xs rounded-xl transition-all flex items-center gap-1"
                            >
                              <span>Edit</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                      </div>

                    </div>
                  );
                })}

              </div>
            )}

          </div>
        )}

        {/* VIEW 2: COVER LETTERS (Coming Soon banner) */}
        {activeTab === 'cover-letters' && (
          <div className="p-12 text-center space-y-4 bg-white rounded-2xl border border-slate-200 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-[#635ba9] flex items-center justify-center mx-auto">
              <FileText className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-900">Cover Letter Builder</h3>
              <p className="text-xs text-slate-500 font-medium">
                Auto-generate targeted cover letters matched to your resume and specific job descriptions.
              </p>
            </div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-[#635ba9]">
              Coming Soon
            </span>
          </div>
        )}

      </main>

    </div>
  );
}
