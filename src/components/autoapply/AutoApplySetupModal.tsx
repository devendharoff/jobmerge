import React, { useState } from 'react';
import { 
  X, Check, Sparkles, MapPin, Briefcase, GraduationCap, 
  User, ShieldCheck, ChevronRight, ChevronLeft, ArrowRight, 
  FileText, Play, Layers, Sliders, CheckCircle2, Upload, RefreshCw
} from 'lucide-react';
import { TargetPortal, PORTAL_CONFIGS, AutoApplyPersona } from './types';
import { AtsCoreTemplateConfig } from '../../data/atsCoreTemplates';
import { extractDocumentTextInBrowser } from '../../utils/browserDocumentExtractor';
import { classifyResumeText } from '../../utils/resumeClassifier';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplySetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetPortal: TargetPortal;
  onSelectPortal: (portal: TargetPortal) => void;
  targetJobTitles: string[];
  onAddJobTitle: (title: string) => void;
  onRemoveJobTitle: (title: string) => void;
  targetLocations: string[];
  onAddLocation: (loc: string) => void;
  onRemoveLocation: (loc: string) => void;
  datePosted: string;
  onChangeDatePosted: (d: string) => void;
  easyApplyOnly: boolean;
  onToggleEasyApply: () => void;
  totalLimit: number;
  onChangeTotalLimit: (n: number) => void;
  persona: AutoApplyPersona;
  onUpdatePersona: (updates: Partial<AutoApplyPersona>) => void;
  onOpenTemplateModal: () => void;
  activeTemplate: AtsCoreTemplateConfig;
  onCompleteAndStart: () => void;
}

export default function AutoApplySetupModal({
  isOpen,
  onClose,
  targetPortal,
  onSelectPortal,
  targetJobTitles,
  onAddJobTitle,
  onRemoveJobTitle,
  targetLocations,
  onAddLocation,
  onRemoveLocation,
  datePosted,
  onChangeDatePosted,
  easyApplyOnly,
  onToggleEasyApply,
  totalLimit,
  onChangeTotalLimit,
  persona,
  onUpdatePersona,
  onOpenTemplateModal,
  activeTemplate,
  onCompleteAndStart,
}: AutoApplySetupModalProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [newTitle, setNewTitle] = useState('');
  const [newLoc, setNewLoc] = useState('');
  const [isExtractingModalFile, setIsExtractingModalFile] = useState(false);
  const [modalExtractNotice, setModalExtractNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleModalFileUpload = async (file: File) => {
    if (!file) return;
    setIsExtractingModalFile(true);
    setModalExtractNotice(null);
    try {
      const text = await extractDocumentTextInBrowser(file);
      const classified = classifyResumeText(text);
      const nameParts = (classified?.personal?.name || '').trim().split(/\s+/);
      onUpdatePersona({
        firstName: nameParts[0] || persona.firstName,
        lastName: nameParts.slice(1).join(' ') || persona.lastName,
        phoneNumber: classified?.personal?.phone || persona.phoneNumber,
        currentCity: classified?.personal?.location || persona.currentCity,
        targetResumeName: file.name,
        resumeFilename: file.name
      });
      setModalExtractNotice(`✓ Extracted from "${file.name}" locally (0 tokens)`);
      setTimeout(() => setModalExtractNotice(null), 5000);
    } catch (_) {
      onUpdatePersona({ targetResumeName: file.name, resumeFilename: file.name });
    } finally {
      setIsExtractingModalFile(false);
    }
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTitle.trim()) {
      e.preventDefault();
      onAddJobTitle(newTitle.trim());
      setNewTitle('');
    }
  };

  const handleLocKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newLoc.trim()) {
      e.preventDefault();
      onAddLocation(newLoc.trim());
      setNewLoc('');
    }
  };

  const handleFinalStart = () => {
    onClose();
    onCompleteAndStart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 animate-fade-in text-left">
      <div 
        className="w-full max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] sm:max-h-[90vh] animate-slide-in relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-slate-50 via-indigo-50/20 to-purple-50/20 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
            <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-xl sm:rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20 shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-slate-900 font-display tracking-tight truncate">
                Setup Your Auto Apply
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                Step {currentStep} of 3 • Takes less than 30 seconds
              </p>
            </div>
          </div>

          <WaterButton
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] p-2.5 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-200/50 transition-colors cursor-pointer shrink-0 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* Horizontal Visual Stepper */}
        <div className="grid grid-cols-3 border-b border-slate-100 bg-slate-50/60 text-[11px] sm:text-xs shrink-0 select-none">
          <WaterButton
            onClick={() => setCurrentStep(1)}
            className={`py-2.5 sm:py-3 px-1.5 sm:px-3 text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 border-b-2 -mb-px ${
              currentStep === 1
                ? 'border-indigo-600 text-indigo-600 bg-white font-black'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full text-[9px] sm:text-[10px] flex items-center justify-center font-bold shrink-0 ${
              currentStep === 1 ? 'bg-indigo-600 text-white' : currentStep > 1 ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              {currentStep > 1 ? '✓' : '1'}
            </span>
            <span className="truncate">Roles</span>
          </WaterButton>

          <WaterButton
            onClick={() => setCurrentStep(2)}
            className={`py-2.5 sm:py-3 px-1.5 sm:px-3 text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 border-b-2 -mb-px ${
              currentStep === 2
                ? 'border-indigo-600 text-indigo-600 bg-white font-black'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full text-[9px] sm:text-[10px] flex items-center justify-center font-bold shrink-0 ${
              currentStep === 2 ? 'bg-indigo-600 text-white' : currentStep > 2 ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              {currentStep > 2 ? '✓' : '2'}
            </span>
            <span className="truncate">Resume</span>
          </WaterButton>

          <WaterButton
            onClick={() => setCurrentStep(3)}
            className={`py-2.5 sm:py-3 px-1.5 sm:px-3 text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 border-b-2 -mb-px ${
              currentStep === 3
                ? 'border-indigo-600 text-indigo-600 bg-white font-black'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full text-[9px] sm:text-[10px] flex items-center justify-center font-bold shrink-0 ${
              currentStep === 3 ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
            }`}>
              3
            </span>
            <span className="truncate">Candidate</span>
          </WaterButton>
        </div>

        {/* Modal Body with Step Transitions */}
        <div className="p-6 md:p-8 space-y-6 flex-1 overflow-y-auto text-xs">
          
          {/* STEP 1: ROLES & PLATFORM */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              {/* Job Portal Cards */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-slate-900">
                  Select Job Portal
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {(['LinkedIn', 'Indeed', 'ZipRecruiter', 'Glassdoor', 'Naukri'] as TargetPortal[]).map((portalKey) => {
                    const cfg = PORTAL_CONFIGS[portalKey];
                    const isSelected = targetPortal === portalKey;
                    return (
                      <WaterButton
                        key={portalKey}
                        type="button"
                        onClick={() => onSelectPortal(portalKey)}
                        className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between space-y-2 relative ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/20 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-2 right-2 w-3.5 h-3.5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[8px] font-black">
                            ✓
                          </div>
                        )}
                        <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shadow-2xs">
                          <img 
                            src={cfg.logo} 
                            alt={cfg.name} 
                            className="w-full h-full object-contain"
                            onError={(e) => { (e.target as HTMLImageElement).src = cfg.fallbackLogo; }}
                          />
                        </div>
                        <div>
                          <p className="font-extrabold text-xs text-slate-900 leading-tight">{cfg.name}</p>
                          <p className="text-[9px] font-bold text-slate-400 mt-0.5">{cfg.badge}</p>
                        </div>
                      </WaterButton>
                    );
                  })}
                </div>
              </div>

              {/* Target Job Titles */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block font-black text-slate-900">Target Roles</label>
                  <span className="text-[11px] font-bold text-slate-400">{targetJobTitles.length} added</span>
                </div>
                <div className="min-h-[48px] p-2 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-1.5 focus-within:bg-white focus-within:border-indigo-600 transition-colors">
                  {targetJobTitles.map(t => (
                    <span key={t} className="px-2.5 py-1 bg-white border border-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs">
                      <span>{t}</span>
                      <WaterButton 
                        type="button" 
                        onClick={() => onRemoveJobTitle(t)} 
                        className="text-slate-400 hover:text-rose-500 font-bold transition-colors cursor-pointer"
                      >
                        ✕
                      </WaterButton>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onKeyDown={handleTitleKeyDown}
                    placeholder={targetJobTitles.length === 0 ? "Type role & hit Enter..." : "Add another role..."}
                    className="flex-1 min-w-[140px] bg-transparent border-none text-base sm:text-xs font-semibold focus:outline-none px-1 text-slate-800 placeholder-slate-400"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[10px] text-slate-400 font-bold">Suggestions:</span>
                  {['Software Engineer', 'Frontend Developer', 'Full Stack Developer', 'Data Scientist'].map(s => (
                    !targetJobTitles.includes(s) && (
                      <WaterButton
                        key={s}
                        type="button"
                        onClick={() => onAddJobTitle(s)}
                        className="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 text-[10px] font-bold transition-colors cursor-pointer"
                      >
                        + {s}
                      </WaterButton>
                    )
                  ))}
                </div>
              </div>

              {/* Target Location */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block font-black text-slate-900 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    Target Locations
                  </label>
                  <span className="text-[11px] font-bold text-slate-400">{targetLocations.length} added</span>
                </div>
                <div className="min-h-[48px] p-2 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-1.5 focus-within:bg-white focus-within:border-indigo-600 transition-colors">
                  {targetLocations.map(l => (
                    <span key={l} className="px-2.5 py-1 bg-white border border-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs">
                      <span>{l}</span>
                      <WaterButton 
                        type="button" 
                        onClick={() => onRemoveLocation(l)} 
                        className="text-slate-400 hover:text-rose-500 font-bold transition-colors cursor-pointer"
                      >
                        ✕
                      </WaterButton>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={newLoc}
                    onChange={(e) => setNewLoc(e.target.value)}
                    onKeyDown={handleLocKeyDown}
                    placeholder="Type city or remote and hit Enter..."
                    className="flex-1 min-w-[140px] bg-transparent border-none text-base sm:text-xs font-semibold focus:outline-none px-1 text-slate-800 placeholder-slate-400"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[10px] text-slate-400 font-bold">Suggestions:</span>
                  {['Bengaluru', 'Remote', 'Hyderabad', 'Pune', 'India'].map(s => (
                    !targetLocations.includes(s) && (
                      <WaterButton
                        key={s}
                        type="button"
                        onClick={() => onAddLocation(s)}
                        className="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 text-[10px] font-bold transition-colors cursor-pointer"
                      >
                        + {s}
                      </WaterButton>
                    )
                  ))}
                </div>
              </div>

              {/* Quota & Easy Apply Switch */}
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">Applications Limit</label>
                  <select
                    value={totalLimit}
                    onChange={(e) => onChangeTotalLimit(parseInt(e.target.value, 10))}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                  >
                    <option value={10}>10 jobs</option>
                    <option value={30}>30 jobs (Recommended)</option>
                    <option value={50}>50 jobs</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">Easy Apply Filter</label>
                  <div className="flex items-center gap-2.5 pt-1.5">
                    <WaterButton
                      type="button"
                      onClick={onToggleEasyApply}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                        easyApplyOnly ? 'bg-indigo-600' : 'bg-slate-200'
                      }`}
                    >
                      <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        easyApplyOnly ? 'translate-x-5' : 'translate-x-0'
                      }`} />
                    </WaterButton>
                    <span className="text-xs font-bold text-slate-700">
                      {easyApplyOnly ? 'Easy Apply only' : 'All types'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: RESUME STRATEGY & SELECTION */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              {/* Category Selector Cards */}
              <div className="space-y-3">
                <label className="block text-xs font-black uppercase text-slate-700 tracking-wider">
                  Select Application Resume Strategy
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Category 1 Card */}
                  <div 
                    onClick={() => onUpdatePersona({ resumeStrategy: 'single_master' })}
                    className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                      persona.resumeStrategy === 'single_master'
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-2 ring-indigo-600/10'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        Category 1
                      </span>
                      {persona.resumeStrategy === 'single_master' && (
                        <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
                      <h4 className="font-black text-slate-900 text-sm">Single Master Resume</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Applies at high speed using your existing uploaded master resume across all portals without changing content.
                    </p>
                  </div>

                  {/* Category 2 Card */}
                  <div 
                    onClick={() => onUpdatePersona({ resumeStrategy: 'tailored_per_job' })}
                    className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                      persona.resumeStrategy === 'tailored_per_job'
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-2 ring-indigo-600/10'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 flex items-center gap-1 font-bold">
                        <Sparkles className="w-3 h-3 text-indigo-600" /> Category 2 (AI Powered)
                      </span>
                      {persona.resumeStrategy === 'tailored_per_job' && (
                        <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
                      <h4 className="font-black text-slate-900 text-sm">Tailored Resume Per Job</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      For each job, scrapes JD, extracts ATS keywords, generates a custom-matched resume, attaches it, and shows live corner HUD animation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-150 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-indigo-700 tracking-wider">
                    {persona.resumeStrategy === 'tailored_per_job' ? 'Base ATS Template For Tailoring' : 'Selected ATS Template Style'}
                  </span>
                  <span className="text-[9px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Core 6 ATS Pack
                  </span>
                </div>

                <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
                  <div className="w-14 h-16 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                    <img 
                      src={activeTemplate.thumbnail} 
                      alt={activeTemplate.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-black text-slate-900 text-sm leading-tight">
                      {activeTemplate.name} ({activeTemplate.badge})
                    </p>
                    <p className="text-xs font-bold text-indigo-600 mt-0.5">
                      {activeTemplate.tagline}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {persona.resumeStrategy === 'tailored_per_job' 
                        ? 'JobMerge will inject extracted keywords directly into this Harvard/Stanford format per listing.'
                        : 'Harvard/Stanford single-column ATS structure.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Your master resume profile is preserved</span>
                  </span>
                  <WaterButton
                    type="button"
                    onClick={onOpenTemplateModal}
                    className="px-3.5 py-2 bg-white hover:bg-slate-50 text-indigo-600 border border-indigo-200 rounded-xl text-xs font-black cursor-pointer shadow-2xs"
                  >
                    Change ATS Style
                  </WaterButton>
                </div>
              </div>

              {/* Target Resume Matching on LinkedIn/Indeed & File Upload */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block font-black text-slate-900 text-xs">
                    {persona.resumeStrategy === 'tailored_per_job'
                      ? 'Base Resume for Tailoring / Fallback'
                      : 'Master Resume for All Jobs'}
                  </label>
                  <label className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer flex items-center gap-1">
                    <Upload className="w-3 h-3" />
                    <span>{isExtractingModalFile ? 'Extracting...' : 'Upload New File'}</span>
                    <input
                      type="file"
                      accept=".pdf,.docx,.txt"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleModalFileUpload(e.target.files[0]);
                        }
                      }}
                    />
                  </label>
                </div>

                <input
                  type="text"
                  value={persona.targetResumeName}
                  onChange={(e) => onUpdatePersona({ targetResumeName: e.target.value, resumeFilename: e.target.value })}
                  placeholder="e.g. Candidate_Resume.pdf"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-600 text-base sm:text-xs"
                />

                {modalExtractNotice && (
                  <p className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{modalExtractNotice}</span>
                  </p>
                )}

                <p className="text-[11px] text-slate-400">
                  {persona.resumeStrategy === 'tailored_per_job'
                    ? 'JobMerge extracts duties and skills from this file to tailor against each job description.'
                    : 'The extension will match and select this resume automatically on Easy Apply forms.'}
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: CANDIDATE INFO & REVIEW */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              {/* Career Stage Archetype Selector */}
              <div className="space-y-2">
                <label className="block font-black text-slate-900">
                  Select Career Stage (Pre-fills answers automatically)
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'student_intern' as const, emoji: '🎓', label: 'Student / Intern', sub: 'In college' },
                    { id: 'fresher' as const, emoji: '🚀', label: 'Fresher', sub: '0–1 yr exp' },
                    { id: 'experienced' as const, emoji: '💼', label: 'Experienced', sub: '1+ yrs exp' }
                  ].map(arch => {
                    const isSelected = persona.candidateType === arch.id;
                    return (
                      <WaterButton
                        key={arch.id}
                        type="button"
                        onClick={() => {
                          if (arch.id === 'student_intern') {
                            onUpdatePersona({
                              candidateType: 'student_intern',
                              experienceYears: '0',
                              currentCtc: '0',
                              desiredSalary: '25000',
                              noticePeriod: '0',
                              isCurrentlyEnrolled: 'Yes',
                              internshipAvailability: 'Yes'
                            });
                          } else if (arch.id === 'fresher') {
                            onUpdatePersona({
                              candidateType: 'fresher',
                              experienceYears: '0',
                              currentCtc: '0',
                              desiredSalary: '600000',
                              noticePeriod: '0',
                              isCurrentlyEnrolled: 'No',
                              internshipAvailability: 'Yes'
                            });
                          } else {
                            onUpdatePersona({
                              candidateType: 'experienced',
                              experienceYears: '3',
                              currentCtc: '1000000',
                              desiredSalary: '1400000',
                              noticePeriod: '30'
                            });
                          }
                        }}
                        className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/60 shadow-xs ring-2 ring-indigo-600/20 font-black'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-xl">{arch.emoji}</span>
                        <span className="text-xs text-slate-900 leading-tight">{arch.label}</span>
                        <span className="text-[10px] text-slate-400 font-medium">{arch.sub}</span>
                      </WaterButton>
                    );
                  })}
                </div>
              </div>

              {/* Simple Contact Details */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">First Name</label>
                  <input
                    type="text"
                    value={persona.firstName}
                    onChange={(e) => onUpdatePersona({ firstName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    value={persona.lastName}
                    onChange={(e) => onUpdatePersona({ lastName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={persona.phoneNumber}
                    onChange={(e) => onUpdatePersona({ phoneNumber: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Current City</label>
                  <input
                    type="text"
                    value={persona.currentCity}
                    onChange={(e) => onUpdatePersona({ currentCity: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>
              </div>

              {/* Ready Summary Pill */}
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-[11px] text-emerald-900">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-extrabold">Ready to start applying to {totalLimit} jobs on {targetPortal}</span>
                </div>
                <span className="font-bold text-emerald-700">100% Zero-Hallucination</span>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3 shrink-0 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {currentStep > 1 ? (
            <WaterButton
              onClick={() => setCurrentStep((s) => Math.max(1, s - 1) as any)}
              className="h-11 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </WaterButton>
          ) : (
            <WaterButton
              onClick={onClose}
              className="h-11 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors"
            >
              Cancel
            </WaterButton>
          )}

          <div className="flex items-center gap-2">
            {currentStep < 3 ? (
              <WaterButton
                onClick={() => setCurrentStep((s) => Math.min(3, s + 1) as any)}
                className="h-11 px-5 sm:px-6 rounded-xl bg-slate-900 hover:bg-black text-white font-black text-xs flex items-center gap-2 transition-colors cursor-pointer shadow-xs"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </WaterButton>
            ) : (
              <WaterButton
                onClick={handleFinalStart}
                className="h-11 px-5 sm:px-7 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-indigo-600/30 active:scale-95 transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white shrink-0" />
                <span className="truncate">Confirm & Launch</span>
              </WaterButton>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
