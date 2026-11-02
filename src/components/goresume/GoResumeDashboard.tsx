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
  const [mobileBottomTab, setMobileBottomTab] = useState<'home' | 'resume' | 'templates' | 'jobs' | 'settings'>('resume');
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

  const userName = currentUser?.name || 'Devender';
  const userInitials = userName ? userName.slice(0, 2).toUpperCase() : 'DG';

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] text-slate-800 font-sans flex flex-col select-none pb-20 md:pb-0">
      
      {/* ===================================================================== */}
      {/* TOP NAVBAR (Exact match to GoResume Mobile & Desktop) */}
      {/* ===================================================================== */}
      <header className="sticky top-0 bg-white border-b border-slate-200 px-4 sm:px-8 py-2.5 flex items-center justify-between z-30 shrink-0 shadow-xs">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => {
              setActiveTab('resumes');
              setMobileBottomTab('resume');
            }}
          >
            {/* GoResume Logo Icon */}
            <div className="w-8 h-8 rounded-lg bg-[#635ba9] flex items-center justify-center text-white shadow-xs">
              <div className="w-4 h-5 border-2 border-white rounded-xs flex flex-col justify-between p-0.5">
                <span className="w-full h-0.5 bg-white rounded-full" />
                <span className="w-2/3 h-0.5 bg-white rounded-full" />
              </div>
            </div>
            <span className="text-base font-black tracking-tight text-slate-900 hidden sm:inline">
              Go<span className="text-[#635ba9]">Resume</span>
            </span>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl ml-4">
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

        {/* Right Controls: Profile Avatar */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          
          {/* User Profile Avatar with Golden Ring (Matching Image 1 & Image 5) */}
          <div 
            className="w-9 h-9 rounded-full bg-slate-100 border-2 border-amber-400 text-slate-800 font-bold text-xs flex items-center justify-center shadow-2xs"
            title={currentUser?.email || 'User Account'}
          >
            <User className="w-4 h-4 text-slate-600" />
          </div>

        </div>

      </header>

      {/* ===================================================================== */}
      {/* SUB-HEADER TABS (Resumes vs AI Studio NEW - Matching Image 1 & 5) */}
      {/* ===================================================================== */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center gap-6 shrink-0">
        <button
          onClick={() => setDashboardSubTab('resumes')}
          className={`py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 ${
            dashboardSubTab === 'resumes'
              ? 'border-[#635ba9] text-[#635ba9]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>Resumes</span>
        </button>

        <button
          onClick={() => setDashboardSubTab('aistudio')}
          className={`py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-1.5 ${
            dashboardSubTab === 'aistudio'
              ? 'border-[#635ba9] text-[#635ba9]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#635ba9]" />
          <span>AI Studio</span>
          <span className="px-1.5 py-0.2 rounded-full text-[9px] font-black uppercase bg-[#635ba9] text-white">
            NEW
          </span>
        </button>
      </div>

      {/* ===================================================================== */}
      {/* MAIN BODY AREA */}
      {/* ===================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-5 overflow-y-auto">
        
        {dashboardSubTab === 'resumes' && (
          <div className="space-y-5">
            
            {/* Section Header: "Your Resumes" + [ + Create New ] (Image 1 & 5) */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Your Resumes
                </h2>
              </div>

              {/* + Create New Purple Button */}
              <button
                onClick={() => setIsBuildChoiceModalOpen(true)}
                className="px-4 py-2 bg-[#635ba9] hover:bg-[#524a91] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Create New</span>
              </button>
            </div>

            {/* Desktop Search Bar */}
            <div className="hidden sm:block relative w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search resumes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#635ba9] transition-all shadow-2xs"
              />
            </div>

            {/* Resumes List */}
            {filteredResumes.length === 0 ? (
              <div className="p-8 sm:p-14 text-center space-y-4 bg-white rounded-2xl border border-dashed border-slate-300">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#635ba9] flex items-center justify-center mx-auto shadow-xs">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="space-y-1 max-w-sm mx-auto">
                  <h3 className="text-base font-black text-slate-900">No Resumes Found</h3>
                  <p className="text-xs text-slate-500 font-medium">
                    Create tailored resumes matched to any job in just a few clicks.
                  </p>
                </div>
                <button
                  onClick={() => setIsBuildChoiceModalOpen(true)}
                  className="px-5 py-2.5 bg-[#635ba9] hover:bg-[#524a91] text-white text-xs font-bold rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Your First Resume</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                
                {filteredResumes.map((resume) => {
                  const tpl = GORESUME_TEMPLATES_CATALOG.find(t => t.id === resume.templateId) || GORESUME_TEMPLATES_CATALOG[0];
                  const atsScore = computeAtsScore(resume.data, tpl);
                  const isMoreOpen = activeMoreMenuResumeId === resume.id;

                  return (
                    <div
                      key={resume.id}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-purple-300 shadow-xs p-4 sm:p-5 transition-all flex flex-col sm:flex-row gap-4 items-stretch relative"
                    >
                      {/* Left: Mini A4 live preview card (Matching Image 1 & 5) */}
                      <div 
                        onClick={() => onOpenResume(resume.id)}
                        className="w-24 h-32 rounded-lg border-2 border-slate-300 overflow-hidden bg-white shrink-0 cursor-pointer shadow-2xs relative flex items-start justify-center pt-1"
                      >
                        <div 
                          className="origin-top pointer-events-none bg-white"
                          style={{
                            width: '794px',
                            minHeight: '1123px',
                            transform: 'scale(0.11)',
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

                      {/* Right Details Container */}
                      <div className="flex-1 flex flex-col justify-between min-w-0 space-y-3">
                        
                        <div className="space-y-1.5">
                          <p className="text-[10.5px] font-medium text-slate-400">
                            Last updated: {resume.updatedAt}
                          </p>

                          {/* Title with edit pencil button */}
                          <div className="flex items-center gap-2">
                            <h3 
                              onClick={() => onOpenResume(resume.id)}
                              className="text-sm sm:text-base font-black text-slate-900 hover:text-[#635ba9] transition-colors cursor-pointer truncate max-w-[200px] sm:max-w-md"
                              title={resume.title}
                            >
                              {resume.title}
                            </h3>
                            <button
                              onClick={() => onOpenResume(resume.id)}
                              className="w-7 h-7 rounded-lg bg-purple-50 text-[#635ba9] flex items-center justify-center hover:bg-purple-100 transition-colors shrink-0"
                              title="Edit Resume"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Completion Percentage Badge */}
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-emerald-600 text-white shadow-2xs">
                              {atsScore.overallScore}%
                            </span>
                            <span className="text-[11px] font-semibold text-slate-600">
                              complete
                            </span>
                          </div>
                        </div>

                        {/* Actions Row: [ Download ] and [ ••• More ] */}
                        <div className="flex items-center gap-3 pt-1">
                          
                          {/* Primary Purple Download Button */}
                          <button
                            onClick={() => {
                              if (onDownloadResume) {
                                onDownloadResume(resume);
                              } else {
                                onOpenResume(resume.id);
                              }
                            }}
                            className="flex-1 sm:flex-initial sm:min-w-[140px] px-4 py-2 bg-[#635ba9] hover:bg-[#524a91] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </button>

                          {/* More Options Dropdown Button */}
                          <div className="relative">
                            <button
                              onClick={() => setActiveMoreMenuResumeId(isMoreOpen ? null : resume.id)}
                              className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 transition-all flex items-center gap-1 shadow-2xs cursor-pointer"
                            >
                              <MoreHorizontal className="w-4 h-4 text-slate-500" />
                              <span>More</span>
                            </button>

                            {/* Dropdown Menu */}
                            {isMoreOpen && (
                              <div className="absolute left-0 sm:left-auto sm:right-0 bottom-full mb-1.5 w-44 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-40 animate-in fade-in zoom-in-95 duration-100">
                                <button
                                  onClick={() => {
                                    setActiveMoreMenuResumeId(null);
                                    onOpenResume(resume.id);
                                  }}
                                  className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-purple-50 hover:text-[#635ba9] flex items-center gap-2"
                                >
                                  <Edit3 className="w-3.5 h-3.5" /> Edit Resume
                                </button>
                                <button
                                  onClick={() => {
                                    setActiveMoreMenuResumeId(null);
                                    onDuplicateResume(resume.id);
                                  }}
                                  className="w-full px-3 py-1.5 text-left text-xs font-bold text-slate-700 hover:bg-purple-50 hover:text-[#635ba9] flex items-center gap-2"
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
                    </div>
                  );
                })}

              </div>
            )}

            {/* =============================================================== */}
            {/* PROMO / COMMUNITY CARDS (Exact match to Image 1) */}
            {/* =============================================================== */}
            <div className="space-y-4 pt-2">
              
              {/* Lavender Card: "Resume not getting shortlisted?" */}
              <div className="bg-[#ede9fe]/50 border border-purple-200/80 rounded-2xl p-5 space-y-4 shadow-xs">
                {/* Illustration Banner */}
                <div className="h-32 rounded-xl bg-gradient-to-r from-purple-200/50 to-indigo-200/50 flex items-center justify-center p-3 relative overflow-hidden">
                  <div className="flex items-center gap-3">
                    <div className="w-20 h-28 bg-white rounded-lg shadow-sm border border-purple-100 p-2 flex flex-col justify-between rotate-[-4deg]">
                      <div className="w-8 h-8 rounded-full bg-purple-100 mx-auto" />
                      <div className="space-y-1">
                        <div className="w-full h-1 bg-purple-200 rounded" />
                        <div className="w-3/4 h-1 bg-purple-100 rounded" />
                      </div>
                    </div>
                    <div className="w-24 h-30 bg-white rounded-lg shadow-md border-2 border-[#635ba9] p-2.5 flex flex-col justify-between z-10">
                      <div className="flex items-center justify-between">
                        <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-[10px] font-bold">✓</div>
                        <span className="text-[8px] font-bold text-[#635ba9]">ATS 95%</span>
                      </div>
                      <div className="space-y-1">
                        <div className="w-full h-1.5 bg-[#635ba9] rounded" />
                        <div className="w-5/6 h-1 bg-purple-200 rounded" />
                        <div className="w-4/6 h-1 bg-purple-200 rounded" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-base font-black text-slate-900">
                    Resume not getting shortlisted?
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">
                    Transform your resume with our Experts
                  </p>
                </div>

                <button
                  onClick={() => alert('Appointment Booking: Our career coaches review resumes every weekday!')}
                  className="w-full py-2.5 bg-[#635ba9] hover:bg-[#524a91] text-white text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer active:scale-98"
                >
                  Schedule an Appointment
                </button>

                {/* Carousel Dots */}
                <div className="flex items-center justify-center gap-1.5 pt-1">
                  <span className="w-4 h-1.5 bg-[#635ba9] rounded-full" />
                  <span className="w-1.5 h-1.5 bg-purple-300 rounded-full" />
                </div>
              </div>

              {/* Light Green Card: "Join our Community >" */}
              <div 
                onClick={() => alert('Community Discord & Telegram link coming soon!')}
                className="bg-[#dcfce7]/60 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:bg-[#dcfce7]/80 transition-all shadow-xs"
              >
                <div className="space-y-0.5">
                  <h4 className="text-sm font-black text-emerald-800 flex items-center gap-1">
                    <span>Join our Community</span>
                    <ChevronRight className="w-4 h-4 text-emerald-700" />
                  </h4>
                  <p className="text-[11px] text-slate-600 font-medium">
                    Get exclusive tips, job opportunities & career advice
                  </p>
                </div>
                <div className="flex -space-x-2 shrink-0">
                  <div className="w-7 h-7 rounded-full bg-amber-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">👩</div>
                  <div className="w-7 h-7 rounded-full bg-blue-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">👨</div>
                  <div className="w-7 h-7 rounded-full bg-emerald-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">🧑</div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* AI STUDIO TAB */}
        {dashboardSubTab === 'aistudio' && (
          <div className="p-8 text-center space-y-4 bg-white rounded-2xl border border-slate-200 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-[#635ba9] flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-900">GoResume AI Studio</h3>
              <p className="text-xs text-slate-500 font-medium">
                Autonomous agent tailored to write high-impact bullet points and optimize recruiter keywords.
              </p>
            </div>
            <button
              onClick={() => {
                if (resumes.length > 0) onOpenResume(resumes[0].id);
                else setIsBuildChoiceModalOpen(true);
              }}
              className="px-5 py-2 bg-[#635ba9] text-white text-xs font-bold rounded-xl shadow-xs"
            >
              Open in Studio
            </button>
          </div>
        )}

      </main>

      {/* ===================================================================== */}
      {/* MOBILE BOTTOM NAVIGATION BAR (Exact 5-item bar matching Image 1 & 5) */}
      {/* ===================================================================== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around z-40 shadow-lg">
        
        {/* Tab 1: Home */}
        <button
          onClick={() => {
            setMobileBottomTab('home');
            setDashboardSubTab('resumes');
          }}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            mobileBottomTab === 'home' ? 'text-[#635ba9]' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold">Home</span>
        </button>

        {/* Tab 2: Resume (Active with top purple indicator) */}
        <button
          onClick={() => {
            setMobileBottomTab('resume');
            setDashboardSubTab('resumes');
          }}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl relative transition-all ${
            mobileBottomTab === 'resume' ? 'text-[#635ba9]' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {mobileBottomTab === 'resume' && (
            <span className="absolute -top-1.5 w-6 h-1 bg-[#635ba9] rounded-full" />
          )}
          <FileText className="w-5 h-5" />
          <span className="text-[10px] font-bold">Resume</span>
        </button>

        {/* Tab 3: Templates */}
        <button
          onClick={() => {
            setMobileBottomTab('templates');
            onOpenTemplateGallery();
          }}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            mobileBottomTab === 'templates' ? 'text-[#635ba9]' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[10px] font-bold">Templates</span>
        </button>

        {/* Tab 4: Jobs */}
        <button
          onClick={() => {
            setMobileBottomTab('jobs');
            alert('Jobs Portal: 5,000+ verified tech and remote jobs live on JobMerge!');
          }}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            mobileBottomTab === 'jobs' ? 'text-[#635ba9]' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Briefcase className="w-5 h-5" />
          <span className="text-[10px] font-bold">Jobs</span>
        </button>

        {/* Tab 5: Settings */}
        <button
          onClick={() => {
            setMobileBottomTab('settings');
          }}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
            mobileBottomTab === 'settings' ? 'text-[#635ba9]' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="text-[10px] font-bold">Settings</span>
        </button>

      </nav>

      {/* ===================================================================== */}
      {/* "HOW WOULD YOU LIKE TO BUILD YOUR RESUME?" BOTTOM SHEET (Image 4) */}
      {/* ===================================================================== */}
      {isBuildChoiceModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-150">
          
          <div className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 animate-in slide-in-from-bottom duration-200">
            
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                  How would you like to build your resume?
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Upload an existing one or start fresh — we'll make it easy either way!
                </p>
              </div>
              <button
                onClick={() => setIsBuildChoiceModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 4 Clickable Options Cards (Image 4) */}
            <div className="space-y-3 pt-1">
              
              {/* Option 1: Create with AI Assistance */}
              <div
                onClick={() => {
                  setIsBuildChoiceModalOpen(false);
                  onOpenTemplateGallery();
                }}
                className="p-4 rounded-2xl border border-purple-200 bg-purple-50/40 hover:bg-purple-50 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-purple-100 text-[#635ba9] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-slate-900 group-hover:text-[#635ba9]">
                    Create with AI Assistance
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Lock className="w-4 h-4 text-purple-600" />
                  <ChevronRight className="w-4 h-4" />
                </div>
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
                  <div className="w-11 h-11 rounded-xl bg-[#0077b5] text-white flex items-center justify-center font-black text-base shrink-0">
                    in
                  </div>
                  <span className="text-sm font-bold text-slate-900 group-hover:text-[#0077b5]">
                    Import from LinkedIn
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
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
                  <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-slate-900 group-hover:text-[#635ba9]">
                    Upload an existing resume
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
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
                  <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-slate-900 group-hover:text-[#635ba9]">
                    Start with a new resume
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
