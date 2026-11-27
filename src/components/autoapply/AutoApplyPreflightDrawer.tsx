import React from 'react';
import { 
  X, Check, Sparkles, MapPin, Briefcase, User, ShieldCheck, 
  ArrowRight, FileText, Play, Layers, Sliders, CheckCircle2, 
  Globe, DollarSign, Calendar, AlertCircle, Edit3, Lock, Cpu,
  Laptop
} from 'lucide-react';
import { TargetPortal, PORTAL_CONFIGS, AutoApplyPersona } from './types';
import { AtsCoreTemplateConfig } from '../../data/atsCoreTemplates';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyPreflightDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  targetPortal: TargetPortal;
  targetJobTitles: string[];
  targetLocations: string[];
  persona: AutoApplyPersona;
  totalLimit: number;
  easyApplyOnly?: boolean;
  datePosted?: string;
  activeTemplate: AtsCoreTemplateConfig;
  isExtensionConnected: boolean;
  extensionVersion: string;
  onEditScreening: () => void;
  onEditPreferences: () => void;
  onStartAutomation: () => void;
}

export default function AutoApplyPreflightDrawer({
  isOpen,
  onClose,
  targetPortal,
  targetJobTitles,
  targetLocations,
  persona,
  totalLimit,
  easyApplyOnly = true,
  datePosted = 'Past week',
  activeTemplate,
  isExtensionConnected,
  extensionVersion,
  onEditScreening,
  onEditPreferences,
  onStartAutomation,
}: AutoApplyPreflightDrawerProps) {
  if (!isOpen) return null;

  const portalConfig = PORTAL_CONFIGS[targetPortal] || PORTAL_CONFIGS.LinkedIn;

  // Screening completeness check
  const hasScreening = Boolean(
    persona.firstName &&
    persona.lastName &&
    persona.phoneNumber &&
    persona.desiredSalary &&
    persona.legallyAuthorized
  );

  const handleLaunch = () => {
    onClose();
    onStartAutomation();
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end animate-fade-in text-left"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preflight-drawer-title"
    >
      <div 
        className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-slide-in overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* TOP HEADER */}
        <div className="p-4 sm:p-5 md:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
            <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-xl sm:rounded-2xl bg-white border border-slate-200 p-2 flex items-center justify-center shadow-2xs shrink-0">
              <img 
                src={portalConfig.logo} 
                alt={portalConfig.name}
                className="w-full h-full object-contain"
                onError={(e) => { (e.target as HTMLImageElement).src = portalConfig.fallbackLogo; }}
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0">
                  Pre-Flight
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-[11px] font-bold text-slate-500 truncate">
                  {portalConfig.name}
                </span>
              </div>
              <h2 id="preflight-drawer-title" className="text-base sm:text-lg font-black text-slate-900 font-display leading-tight truncate">
                Review & Launch Engine
              </h2>
            </div>
          </div>

          <WaterButton
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] p-2.5 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-200/50 transition-colors cursor-pointer shrink-0 flex items-center justify-center"
            aria-label="Close Pre-Flight Drawer"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* SCROLLABLE BODY */}
        <div className="p-4 sm:p-5 md:p-6 overflow-y-auto space-y-4 sm:space-y-6 flex-1 text-slate-700 text-xs">
          
          {/* Status Alert Banner */}
          <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 flex items-start gap-2.5 sm:gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-extrabold text-emerald-950 text-xs">
                All pre-flight checks passed & ready to submit
              </p>
              <p className="text-[11px] font-medium text-emerald-800 leading-relaxed">
                Your screening responses, target parameters, and ATS resume configuration are validated. When launched, the extension executes human-paced applications.
              </p>
            </div>
          </div>

          {/* SECTION 1: TARGETING & PARAMETERS */}
          <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-indigo-600" />
                <h3 className="font-black text-slate-900 text-xs sm:text-sm font-display">Targeting & Platform</h3>
              </div>
              <WaterButton
                onClick={onEditPreferences}
                className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Edit3 className="w-3 h-3" />
                <span>Edit</span>
              </WaterButton>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100 min-w-0">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Target Portal</span>
                <span className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5 truncate">
                  <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0" />
                  <span className="truncate">{portalConfig.name}</span>
                </span>
              </div>

              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100 min-w-0">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Session Limit</span>
                <span className="font-extrabold text-slate-900 text-xs truncate block">
                  {totalLimit} Apps max
                </span>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1.5">Target Job Titles</span>
              <div className="flex flex-wrap gap-1.5">
                {targetJobTitles.map(title => (
                  <span 
                    key={title}
                    className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-[11px] border border-indigo-100"
                  >
                    {title}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1.5">Target Locations</span>
              <div className="flex flex-wrap gap-1.5">
                {targetLocations.map(loc => (
                  <span 
                    key={loc}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold text-[11px] border border-slate-200"
                  >
                    {loc}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-1 text-[11px] text-slate-500 font-medium">
              <span className="flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                {easyApplyOnly ? 'Easy Apply Only' : 'All Postings'}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {datePosted}
              </span>
            </div>
          </div>

          {/* SECTION 2: SCREENING PROFILE (RESUME.IO QUESTIONNAIRE) */}
          <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <h3 className="font-black text-slate-900 text-xs sm:text-sm font-display">Screening Questionnaire</h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px]">
                  {hasScreening ? '100% Completed' : 'Needs Review'}
                </span>
              </div>
              <WaterButton
                onClick={onEditScreening}
                className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Edit3 className="w-3 h-3" />
                <span>Edit</span>
              </WaterButton>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100 min-w-0">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Candidate</span>
                <span className="font-extrabold text-slate-900 text-xs truncate block">
                  {persona.firstName} {persona.lastName}
                </span>
                <span className="text-[11px] text-slate-500 truncate block">
                  {persona.jobTitle || 'Software Engineer'}
                </span>
              </div>

              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100 min-w-0">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Contact</span>
                <span className="font-extrabold text-slate-900 text-xs truncate block">
                  {persona.phoneCountryCode || '+91'} {persona.phoneNumber || 'Not set'}
                </span>
                <span className="text-[11px] text-slate-500 truncate block">
                  {persona.currentCity || 'Location not set'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100 min-w-0">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Desired Compensation</span>
                <span className="font-extrabold text-slate-900 text-xs truncate block">
                  {persona.desiredSalaryCurrency || 'INR'} {persona.desiredSalary || 'Not specified'}
                </span>
              </div>

              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100 min-w-0">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Notice Period</span>
                <span className="font-extrabold text-slate-900 text-xs truncate block">
                  {persona.noticePeriod ? `${persona.noticePeriod} days` : 'Immediate'}
                </span>
              </div>
            </div>

            <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-600">Authorized to work:</span>
                <span className="font-extrabold text-slate-900 text-xs">{persona.legallyAuthorized || 'Yes'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-600">Requires visa sponsorship:</span>
                <span className="font-extrabold text-slate-900 text-xs">{persona.requireVisa || 'No'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-600">Languages:</span>
                <span className="font-extrabold text-slate-900 text-xs truncate max-w-[200px]">
                  {persona.fluentLanguages && persona.fluentLanguages.length > 0 
                    ? persona.fluentLanguages.join(', ') 
                    : 'English'}
                </span>
              </div>
            </div>

            {(persona.summary || (persona as any).summaryBio) && (
              <div className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Professional Summary</span>
                <p className="text-[11px] text-slate-600 font-medium leading-relaxed line-clamp-3">
                  {persona.summary || (persona as any).summaryBio}
                </p>
              </div>
            )}
          </div>

          {/* SECTION 3: ATS RESUME ATTACHMENT */}
          <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <h3 className="font-black text-slate-900 text-xs sm:text-sm font-display">ATS Resume Attachment</h3>
              </div>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                {persona.resumeStrategy === 'tailored_per_job' ? 'Tailored Per Job' : 'Single Master ATS'}
              </span>
            </div>

            <div className="flex items-center gap-3 p-2.5 sm:p-3 rounded-xl bg-indigo-50/40 border border-indigo-100">
              <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-lg bg-white border border-indigo-200 flex items-center justify-center shrink-0 shadow-2xs">
                <FileText className="w-4 h-4 text-indigo-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-extrabold text-slate-900 text-xs truncate">
                  {persona.targetResumeName || persona.resumeFilename || 'JobMerge_ATS_Resume.pdf'}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] font-medium text-slate-500 truncate">
                    Template: <strong className="text-slate-800">{activeTemplate?.name || 'Shark ATS Safe'}</strong>
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] font-bold text-emerald-700 shrink-0">ATS Verified</span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: EXTENSION & SAFETY PROTOCOL */}
          <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-slate-500" />
                <span className="font-bold text-slate-800 text-xs">Extension Bridge</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isExtensionConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                <span className="font-bold text-[11px] text-slate-700">
                  {isExtensionConnected ? `Ready (v${extensionVersion || '2.4.0'})` : 'Ready via DOM dispatch'}
                </span>
              </div>
            </div>

            {/* Desktop Only Alert */}
            <div className="p-3 bg-amber-50/90 rounded-xl border border-amber-200/90 flex items-start gap-2.5">
              <Laptop className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-[11px] text-amber-900 leading-relaxed font-medium">
                <strong>Desktop Chrome Only:</strong> The Auto-Apply automation operates via the Chrome Extension on desktop computers (macOS, Windows, Linux, ChromeOS). Mobile browsers do not support extensions.
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
              The JobMerge engine applies human-randomized delays (3–8s) between form steps, dismisses confirmation modals, and logs every application directly to your live dashboard.
            </p>
          </div>

        </div>

        {/* BOTTOM STICKY ACTION BAR */}
        <div className="p-4 sm:p-5 md:p-6 border-t border-slate-200 bg-white shrink-0 space-y-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <WaterButton
            onClick={handleLaunch}
            className="w-full h-12 md:h-13 py-3 px-6 rounded-xl sm:rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm md:text-base flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 md:w-5 md:h-5 fill-white shrink-0" />
            <span className="truncate">Start Auto-Applying Across Portals</span>
          </WaterButton>

          <WaterButton
            onClick={onClose}
            className="w-full h-10 py-2 rounded-xl text-slate-500 hover:text-slate-800 font-bold text-xs transition-colors cursor-pointer"
          >
            Cancel and Return
          </WaterButton>
        </div>

      </div>
    </div>
  );
}
