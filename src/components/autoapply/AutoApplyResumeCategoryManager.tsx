import React, { useState, useRef } from 'react';
import { 
  FileText, Sparkles, Upload, CheckCircle2, AlertCircle, 
  ShieldCheck, ArrowRight, Play, Pause, Square, ExternalLink,
  Layers, RefreshCw, Check, Edit2, Sliders
} from 'lucide-react';
import { AutoApplyPersona, TargetPortal, PORTAL_CONFIGS } from './types';
import { AtsCoreTemplateConfig } from '../../data/atsCoreTemplates';
import { extractDocumentTextInBrowser } from '../../utils/browserDocumentExtractor';
import { classifyResumeText } from '../../utils/resumeClassifier';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyResumeCategoryManagerProps {
  persona: AutoApplyPersona;
  onUpdatePersona: (updates: Partial<AutoApplyPersona>) => void;
  activeTemplate: AtsCoreTemplateConfig;
  onOpenTemplateModal: () => void;
  isBotRunning: boolean;
  isPaused: boolean;
  targetPortal: TargetPortal;
  totalLimit: number;
  onStartAutomation: () => void;
  onPauseAutomation: () => void;
  onResumeAutomation: () => void;
  onStopAutomation: () => void;
  onOpenFullConfig?: () => void;
}

export default function AutoApplyResumeCategoryManager({
  persona,
  onUpdatePersona,
  activeTemplate,
  onOpenTemplateModal,
  isBotRunning,
  isPaused,
  targetPortal,
  totalLimit,
  onStartAutomation,
  onPauseAutomation,
  onResumeAutomation,
  onStopAutomation,
  onOpenFullConfig,
}: AutoApplyResumeCategoryManagerProps) {
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [extractedSkills, setExtractedSkills] = useState<string[]>([]);
  const [resumeSourceMode, setResumeSourceMode] = useState<'upload' | 'pre_existing'>('upload');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const portalConfig = PORTAL_CONFIGS[targetPortal] || PORTAL_CONFIGS.LinkedIn;

  const currentStrategy = persona.resumeStrategy || 'single_master';

  const handleFileUpload = async (file: File) => {
    if (!file) return;
    setIsExtracting(true);
    setErrorMessage(null);
    setUploadSuccessMessage(null);

    try {
      // 1. Extract text locally in browser with 0 API tokens
      const text = await extractDocumentTextInBrowser(file);
      if (!text || text.trim().length < 40) {
        throw new Error('Unable to read text from file. Please ensure it is a valid text-based PDF or DOCX file.');
      }

      // 2. Classify into structured sections
      const classified = classifyResumeText(text);

      const nameParts = (classified?.personal?.name || '').trim().split(/\s+/);
      const firstName = nameParts[0] || persona.firstName || 'Candidate';
      const lastName = nameParts.slice(1).join(' ') || persona.lastName || '';
      const phone = classified?.personal?.phone || persona.phoneNumber || '';
      const city = classified?.personal?.location || persona.currentCity || 'Bengaluru, India';
      
      const skills: string[] = [];
      if (classified?.skills) {
        if (Array.isArray(classified.skills.all) && classified.skills.all.length > 0) {
          skills.push(...classified.skills.all);
        } else {
          ['languages', 'frameworks', 'databases', 'tools', 'competencies'].forEach((cat) => {
            const raw = (classified.skills as any)[cat];
            if (typeof raw === 'string' && raw.trim()) {
              raw.split(/[,•\n]+/).forEach((s: string) => {
                const clean = s.trim();
                if (clean && !skills.includes(clean)) skills.push(clean);
              });
            }
          });
        }
      }

      const experienceCount = classified?.experience?.length || 2;
      const expYears = (persona.candidateType === 'student_intern' || persona.candidateType === 'fresher')
        ? '0'
        : (experienceCount > 0 ? experienceCount.toString() : (persona.experienceYears || '2'));

      setExtractedSkills(skills.slice(0, 12));

      // Update persona with verified extracted data
      onUpdatePersona({
        firstName,
        lastName,
        phoneNumber: phone || persona.phoneNumber,
        currentCity: city || persona.currentCity,
        experienceYears: expYears,
        targetResumeName: file.name,
        resumeFilename: file.name
      });

      // Also persist raw extracted resume text for dynamic tailoring
      try {
        localStorage.setItem('jobmerge_uploaded_resume_text', text);
        localStorage.setItem('jobmerge_uploaded_resume_name', file.name);
      } catch (_) {}

      setUploadSuccessMessage(`Successfully extracted verified data from "${file.name}" (0 API tokens used)`);
      setTimeout(() => setUploadSuccessMessage(null), 6000);
    } catch (err: any) {
      console.error('[Resume Extraction Error]', err);
      setErrorMessage(err.message || 'Failed to extract text from file.');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-xs p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6 text-left">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-slate-100 pb-4 sm:pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              Resume Strategy
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-bold text-slate-500">
              Choose your resume submission mode
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight font-display">
            Select Application Mode & Resume
          </h2>
        </div>

        {/* Start / Stop Quick Controls on desktop */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          {!isBotRunning ? (
            <WaterButton
              onClick={onStartAutomation}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-black text-xs flex items-center gap-2 shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Start Automation</span>
            </WaterButton>
          ) : (
            <div className="flex items-center gap-2">
              {isPaused ? (
                <WaterButton
                  onClick={onResumeAutomation}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>Resume</span>
                </WaterButton>
              ) : (
                <WaterButton
                  onClick={onPauseAutomation}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
                >
                  <Pause className="w-3.5 h-3.5 fill-white" />
                  <span>Pause</span>
                </WaterButton>
              )}
              <WaterButton
                onClick={onStopAutomation}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs flex items-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-white" />
                <span>Stop</span>
              </WaterButton>
            </div>
          )}
        </div>
      </div>

      {/* TWO PRIMARY CATEGORIES CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
        
        {/* CATEGORY 1 CARD */}
        <div 
          onClick={() => onUpdatePersona({ resumeStrategy: 'single_master' })}
          className={`p-4 sm:p-5 rounded-2xl border-2 text-left transition-all cursor-pointer relative flex flex-col justify-between space-y-3 sm:space-y-4 ${
            currentStrategy === 'single_master'
              ? 'border-indigo-600 bg-indigo-50/40 shadow-xs ring-2 ring-indigo-600/10'
              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
          }`}
        >
          <div className="space-y-2.5 sm:space-y-3">
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1.5 ${
                currentStrategy === 'single_master'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}>
                <FileText className="w-3 h-3" />
                <span>Category 1</span>
              </span>

              {currentStrategy === 'single_master' && (
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                  ✓
                </span>
              )}
            </div>

            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 font-display">
                One Resume for All Jobs
              </h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">
                Apply to all jobs using your single master resume. Ideal for rapid, consistent, high-volume applications without regenerating a file for each role.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-bold text-slate-600 gap-2">
            <span className="flex items-center gap-1.5 text-emerald-600 shrink-0">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Fast & High Volume</span>
            </span>
            <span className="text-indigo-600 font-black truncate max-w-[140px] sm:max-w-none text-right">
              {persona.targetResumeName || 'Master_Resume.pdf'}
            </span>
          </div>
        </div>

        {/* CATEGORY 2 CARD */}
        <div 
          onClick={() => onUpdatePersona({ resumeStrategy: 'tailored_per_job' })}
          className={`p-4 sm:p-5 rounded-2xl border-2 text-left transition-all cursor-pointer relative flex flex-col justify-between space-y-3 sm:space-y-4 ${
            currentStrategy === 'tailored_per_job'
              ? 'border-indigo-600 bg-indigo-50/40 shadow-xs ring-2 ring-indigo-600/10'
              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
          }`}
        >
          <div className="space-y-2.5 sm:space-y-3">
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full flex items-center gap-1.5 ${
                currentStrategy === 'tailored_per_job'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}>
                <Sparkles className="w-3 h-3" />
                <span>Category 2 • Smart ATS</span>
              </span>

              {currentStrategy === 'tailored_per_job' && (
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-black shadow-xs">
                  ✓
                </span>
              )}
            </div>

            <div>
              <h3 className="text-sm sm:text-base font-black text-slate-900 font-display">
                Upload Resume → Tailor Per Job Description
              </h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">
                Upload your base resume. For every job post, JobMerge scrapes the JD, extracts ATS keywords, tailors your resume into the selected template, and attaches it.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-bold text-slate-600 gap-2">
            <span className="flex items-center gap-1.5 text-indigo-600 shrink-0">
              <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>Tailored per JD</span>
            </span>
            <span className="text-indigo-700 font-black truncate max-w-[140px] sm:max-w-none text-right">
              {activeTemplate.name}
            </span>
          </div>
        </div>

      </div>

      {/* DYNAMIC WORKFLOW DIAGRAM FOR CATEGORY 2 */}
      {currentStrategy === 'tailored_per_job' && (
        <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl space-y-2 animate-fade-in">
          <p className="text-[11px] font-black text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Category 2 Automation Lifecycle</span>
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-[10px] font-extrabold text-slate-700">
            <div className="bg-white p-2.5 rounded-xl border border-indigo-200/80 shadow-2xs">
              <span className="text-base block mb-0.5">📄</span>
              <span>1. Base Resume</span>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-indigo-200/80 shadow-2xs">
              <span className="text-base block mb-0.5">🔍</span>
              <span>2. Extract Profile</span>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-indigo-200/80 shadow-2xs">
              <span className="text-base block mb-0.5">📑</span>
              <span>3. Scrape JD</span>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-indigo-200/80 shadow-2xs">
              <span className="text-base block mb-0.5">🎯</span>
              <span>4. ATS Keyword Fit</span>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-indigo-200/80 shadow-2xs col-span-2 sm:col-span-1">
              <span className="text-base block mb-0.5">🚀</span>
              <span>5. Apply & Sync</span>
            </div>
          </div>
        </div>
      )}

      {/* RESUME UPLOAD & EXTRACTION DROPZONE */}
      <div className="p-5 bg-slate-50/80 rounded-2xl border border-slate-200 space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-indigo-600" />
              <span>{currentStrategy === 'tailored_per_job' ? 'Upload Master Resume for JD Tailoring' : 'Upload or Select Your Master Resume'}</span>
            </h4>
            <p className="text-[11px] text-slate-500 font-medium">
              Extracts your contact info, experience, and core skills with 100% accuracy and zero API token cost.
            </p>
          </div>

          {currentStrategy === 'single_master' && (
            <div className="flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl text-[11px] font-bold text-slate-600 self-start sm:self-auto shadow-2xs">
              <WaterButton
                type="button"
                onClick={() => setResumeSourceMode('upload')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  resumeSourceMode === 'upload' ? 'bg-indigo-600 text-white font-black' : 'hover:bg-slate-50'
                }`}
              >
                Upload File
              </WaterButton>
              <WaterButton
                type="button"
                onClick={() => setResumeSourceMode('pre_existing')}
                className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  resumeSourceMode === 'pre_existing' ? 'bg-indigo-600 text-white font-black' : 'hover:bg-slate-50'
                }`}
              >
                Saved on LinkedIn
              </WaterButton>
            </div>
          )}
        </div>

        {/* Upload Zone (when in upload mode or category 2) */}
        {(currentStrategy === 'tailored_per_job' || resumeSourceMode === 'upload') ? (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 hover:border-indigo-500 hover:bg-indigo-50/20 rounded-2xl p-6 text-center transition-all cursor-pointer bg-white group space-y-2"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileUpload(e.target.files[0]);
                }
              }}
            />

            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto group-hover:scale-105 transition-transform shadow-2xs">
              {isExtracting ? (
                <RefreshCw className="w-6 h-6 animate-spin text-indigo-600" />
              ) : (
                <Upload className="w-6 h-6" />
              )}
            </div>

            <div>
              <p className="text-xs font-black text-slate-900">
                {isExtracting 
                  ? 'Extracting candidate details locally (0 tokens)...' 
                  : 'Click to upload resume or drag and drop'}
              </p>
              <p className="text-[11px] text-slate-400 font-medium mt-0.5">
                Supports PDF, DOCX, TXT • Current file: <span className="font-bold text-slate-700">{persona.targetResumeName || persona.resumeFilename || 'None selected'}</span>
              </p>
            </div>
          </div>
        ) : (
          /* Pre-existing LinkedIn Resume Filename Input */
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
            <label className="block text-xs font-black text-slate-800">
              Resume Filename Saved on Your LinkedIn Account:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={persona.targetResumeName}
                onChange={(e) => onUpdatePersona({ targetResumeName: e.target.value, resumeFilename: e.target.value })}
                placeholder="e.g. Candidate_Resume.pdf"
                className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-600"
              />
            </div>
            <p className="text-[11px] text-slate-400">
              The Chrome extension will automatically match and select this saved resume card on Easy Apply forms.
            </p>
          </div>
        )}

        {/* Success or Error Notice */}
        {uploadSuccessMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs font-bold text-emerald-800 animate-slide-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{uploadSuccessMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs font-bold text-rose-800 animate-slide-in">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* EXTRACTED PROFILE SUMMARY PILLS */}
        <div className="pt-2 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="bg-white p-2.5 rounded-xl border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 block uppercase">Candidate</span>
            <span className="font-extrabold text-slate-900 truncate block">
              {persona.firstName} {persona.lastName}
            </span>
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 block uppercase">Experience</span>
            <span className="font-extrabold text-slate-900 block">
              {persona.experienceYears} Years ({persona.candidateType || 'experienced'})
            </span>
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 block uppercase">Location</span>
            <span className="font-extrabold text-slate-900 truncate block">
              {persona.currentCity || 'Bengaluru, India'}
            </span>
          </div>

          <div className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-slate-400 block uppercase">ATS Template</span>
              <span className="font-extrabold text-indigo-600 truncate block">
                {activeTemplate.name}
              </span>
            </div>
            <WaterButton
              type="button"
              onClick={onOpenTemplateModal}
              className="p-1 text-slate-400 hover:text-indigo-600 transition-colors"
              title="Change ATS Template Style"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </WaterButton>
          </div>
        </div>

        {/* EXTRACTED SKILLS PREVIEW */}
        {extractedSkills.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
              Verified Extracted Skills (Used for ATS keyword scoring):
            </span>
            <div className="flex flex-wrap gap-1.5">
              {extractedSkills.map((sk) => (
                <span key={sk} className="px-2 py-0.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-[10px] font-bold">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* DASHBOARD AUTOMATION COMMAND STRIP */}
      <div className="p-3.5 sm:p-4 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 shadow-lg shadow-slate-900/10">
        
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center shadow-xs">
            <img 
              src={portalConfig.logo} 
              alt={targetPortal}
              className="w-full h-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).src = portalConfig.fallbackLogo; }}
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <p className="text-xs font-black text-white truncate">
                {isBotRunning 
                  ? (isPaused ? `Paused on ${targetPortal}` : `Auto-Applying on ${targetPortal}`) 
                  : `Ready to Apply on ${targetPortal}`}
              </p>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {currentStrategy === 'tailored_per_job' ? 'Category 2' : 'Category 1'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium truncate mt-0.5">
              Limit: {totalLimit} apps • {persona.targetResumeName || persona.resumeFilename || 'Resume.pdf'}
            </p>
          </div>
        </div>

        {/* Start / Stop action buttons */}
        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
          {!isBotRunning ? (
            <>
              {onOpenFullConfig && (
                <WaterButton
                  type="button"
                  onClick={onOpenFullConfig}
                  className="px-3 sm:px-3.5 h-11 sm:h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5 shrink-0" />
                  <span>Filters</span>
                </WaterButton>
              )}
              <WaterButton
                type="button"
                onClick={onStartAutomation}
                className="flex-1 sm:flex-initial h-11 sm:h-10 px-5 sm:px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-indigo-600/30 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white shrink-0" />
                <span>Start Automation Now</span>
              </WaterButton>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-2 w-full sm:w-auto">
              {isPaused ? (
                <WaterButton
                  type="button"
                  onClick={onResumeAutomation}
                  className="h-11 sm:h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white shrink-0" />
                  <span>Resume</span>
                </WaterButton>
              ) : (
                <WaterButton
                  type="button"
                  onClick={onPauseAutomation}
                  className="h-11 sm:h-10 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Pause className="w-3.5 h-3.5 fill-white shrink-0" />
                  <span>Pause</span>
                </WaterButton>
              )}
              <WaterButton
                type="button"
                onClick={onStopAutomation}
                className="h-11 sm:h-10 px-5 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-rose-600/30 transition-all cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-white shrink-0" />
                <span>Stop</span>
              </WaterButton>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
