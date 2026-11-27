import React, { useState } from 'react';
import { 
  X, Check, Sparkles, MapPin, Briefcase, GraduationCap, 
  User, ShieldCheck, ChevronRight, Layers, Sliders, ArrowRight, FileText
} from 'lucide-react';
import { TargetPortal, PORTAL_CONFIGS, STRATEGY_PRESETS, StrategyPreset, AutoApplyPersona } from './types';
import { AtsCoreTemplateConfig } from '../../data/atsCoreTemplates';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyConfigDrawerProps {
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
  onSaveAndStart: () => void;
}

export default function AutoApplyConfigDrawer({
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
  onSaveAndStart,
}: AutoApplyConfigDrawerProps) {
  const [activeStep, setActiveStep] = useState<'job' | 'resume' | 'profile'>('job');
  const [newTitle, setNewTitle] = useState('');
  const [newLoc, setNewLoc] = useState('');

  if (!isOpen) return null;

  const handleAddTitle = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTitle.trim()) {
      e.preventDefault();
      onAddJobTitle(newTitle.trim());
      setNewTitle('');
    }
  };

  const handleAddLoc = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newLoc.trim()) {
      e.preventDefault();
      onAddLocation(newLoc.trim());
      setNewLoc('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/50 backdrop-blur-xs flex justify-end animate-fade-in text-left">
      <div 
        className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-slide-in overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
          <div>
            <h2 className="text-base font-black text-slate-900 font-display">
              Automation Preferences
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Simple 3-step setup. We remember your settings for every run.
            </p>
          </div>

          <WaterButton
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-200/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* 3 Step Indicator Tabs */}
        <div className="grid grid-cols-3 border-b border-slate-100 text-xs font-bold bg-white">
          <WaterButton
            onClick={() => setActiveStep('job')}
            className={`py-3 px-2 text-center border-b-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeStep === 'job' 
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/20 font-black' 
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-[10px] flex items-center justify-center font-bold">1</span>
            <span>Target Roles</span>
          </WaterButton>

          <WaterButton
            onClick={() => setActiveStep('resume')}
            className={`py-3 px-2 text-center border-b-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeStep === 'resume' 
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/20 font-black' 
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-[10px] flex items-center justify-center font-bold">2</span>
            <span>Resume</span>
          </WaterButton>

          <WaterButton
            onClick={() => setActiveStep('profile')}
            className={`py-3 px-2 text-center border-b-2 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeStep === 'profile' 
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/20 font-black' 
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-[10px] flex items-center justify-center font-bold">3</span>
            <span>Candidate Info</span>
          </WaterButton>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6 flex-1 text-xs">
          
          {/* STEP 1: JOB TARGETS & PORTAL */}
          {activeStep === 'job' && (
            <div className="space-y-5 animate-fade-in">
              {/* Target Portal */}
              <div className="space-y-2">
                <label className="block font-black text-slate-800">Job Portal</label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['LinkedIn', 'Indeed', 'ZipRecruiter', 'Glassdoor', 'Naukri'] as TargetPortal[]).map((p) => {
                    const cfg = PORTAL_CONFIGS[p];
                    const isSelected = targetPortal === p;
                    return (
                      <WaterButton
                        key={p}
                        type="button"
                        onClick={() => onSelectPortal(p)}
                        className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/60 shadow-xs ring-2 ring-indigo-600/20 font-black'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="w-7 h-7 rounded-lg bg-white p-1 flex items-center justify-center">
                          <img 
                            src={cfg.logo} 
                            alt={cfg.name} 
                            className="w-full h-full object-contain"
                            onError={(e) => { (e.target as HTMLImageElement).src = cfg.fallbackLogo; }}
                          />
                        </div>
                        <span className="text-xs text-slate-900">{cfg.name}</span>
                      </WaterButton>
                    );
                  })}
                </div>
              </div>

              {/* Target Job Titles */}
              <div className="space-y-2">
                <label className="block font-black text-slate-800">Target Roles</label>
                <div className="min-h-[46px] p-2 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-1.5 focus-within:bg-white focus-within:border-indigo-600">
                  {targetJobTitles.map(t => (
                    <span key={t} className="px-2.5 py-1 bg-white border border-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs">
                      <span>{t}</span>
                      <WaterButton 
                        type="button" 
                        onClick={() => onRemoveJobTitle(t)} 
                        className="text-slate-400 hover:text-rose-500 font-bold"
                      >
                        ✕
                      </WaterButton>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onKeyDown={handleAddTitle}
                    placeholder="Type role and hit Enter..."
                    className="flex-1 min-w-[120px] bg-transparent border-none text-xs font-semibold focus:outline-none px-1 text-slate-800 placeholder-slate-400"
                  />
                </div>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  <span className="text-[10px] text-slate-400 font-bold">Quick add:</span>
                  {['Software Engineer', 'Frontend Developer', 'Full Stack Developer', 'Data Scientist'].map(s => (
                    !targetJobTitles.includes(s) && (
                      <WaterButton
                        key={s}
                        type="button"
                        onClick={() => onAddJobTitle(s)}
                        className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer"
                      >
                        + {s}
                      </WaterButton>
                    )
                  ))}
                </div>
              </div>

              {/* Locations */}
              <div className="space-y-2">
                <label className="block font-black text-slate-800 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  Target Locations
                </label>
                <div className="min-h-[46px] p-2 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-1.5 focus-within:bg-white focus-within:border-indigo-600">
                  {targetLocations.map(l => (
                    <span key={l} className="px-2.5 py-1 bg-white border border-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs">
                      <span>{l}</span>
                      <WaterButton 
                        type="button" 
                        onClick={() => onRemoveLocation(l)} 
                        className="text-slate-400 hover:text-rose-500 font-bold"
                      >
                        ✕
                      </WaterButton>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={newLoc}
                    onChange={(e) => setNewLoc(e.target.value)}
                    onKeyDown={handleAddLoc}
                    placeholder="Type city or remote and hit Enter..."
                    className="flex-1 min-w-[120px] bg-transparent border-none text-xs font-semibold focus:outline-none px-1 text-slate-800 placeholder-slate-400"
                  />
                </div>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  <span className="text-[10px] text-slate-400 font-bold">Quick add:</span>
                  {['Bengaluru', 'Remote', 'Hyderabad', 'Pune'].map(s => (
                    !targetLocations.includes(s) && (
                      <WaterButton
                        key={s}
                        type="button"
                        onClick={() => onAddLocation(s)}
                        className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer"
                      >
                        + {s}
                      </WaterButton>
                    )
                  ))}
                </div>
              </div>

              {/* Limits and Filters */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Applications per Run</label>
                  <select
                    value={totalLimit}
                    onChange={(e) => onChangeTotalLimit(parseInt(e.target.value, 10))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  >
                    <option value={10}>10 jobs</option>
                    <option value={30}>30 jobs (Recommended)</option>
                    <option value={50}>50 jobs</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Easy Apply Only</label>
                  <div className="flex items-center gap-2 pt-2">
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
                    <span className="text-[11px] font-bold text-slate-600">
                      {easyApplyOnly ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: RESUME SELECTION */}
          {activeStep === 'resume' && (
            <div className="space-y-5 animate-fade-in">
              <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-150 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase text-indigo-700 tracking-wider">
                    Auto-Apply ATS Resume Template
                  </span>
                  <span className="text-[9px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Core 6 ATS Pack
                  </span>
                </div>

                <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="w-12 h-14 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                    <img 
                      src={activeTemplate.thumbnail} 
                      alt={activeTemplate.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-black text-slate-900 text-sm leading-tight">
                      {activeTemplate.name}
                    </p>
                    <p className="text-[11px] font-bold text-indigo-600 mt-0.5">
                      {activeTemplate.tagline}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Dynamically aligns keywords with each job posting
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Master resume protected</span>
                  </span>
                  <WaterButton
                    type="button"
                    onClick={onOpenTemplateModal}
                    className="px-3 py-1.5 bg-white hover:bg-slate-50 text-indigo-600 border border-indigo-200 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Change ATS Style
                  </WaterButton>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-black text-slate-800">
                  Target Resume Filename on Portal
                </label>
                <input
                  type="text"
                  value={persona.targetResumeName}
                  onChange={(e) => onUpdatePersona({ targetResumeName: e.target.value, resumeFilename: e.target.value })}
                  placeholder="e.g. Candidate_Resume.pdf"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                />
                <p className="text-[10px] text-slate-400">
                  The extension automatically selects this file when applying on LinkedIn or Indeed.
                </p>
              </div>
            </div>
          )}

          {/* STEP 3: CANDIDATE INFO (ZERO-FRICTION ARCHETYPES) */}
          {activeStep === 'profile' && (
            <div className="space-y-5 animate-fade-in">
              <div className="space-y-2">
                <label className="block font-black text-slate-800">
                  Select Career Stage (Auto-configures answers)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'student_intern' as const, emoji: '🎓', label: 'Student / Intern' },
                    { id: 'fresher' as const, emoji: '🚀', label: 'Fresher (0–1 yr)' },
                    { id: 'experienced' as const, emoji: '💼', label: 'Experienced' }
                  ].map(a => {
                    const isSelected = persona.candidateType === a.id;
                    return (
                      <WaterButton
                        key={a.id}
                        type="button"
                        onClick={() => {
                          if (a.id === 'student_intern') {
                            onUpdatePersona({
                              candidateType: 'student_intern',
                              experienceYears: '0',
                              currentCtc: '0',
                              desiredSalary: '25000',
                              noticePeriod: '0',
                              isCurrentlyEnrolled: 'Yes',
                              internshipAvailability: 'Yes'
                            });
                          } else if (a.id === 'fresher') {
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
                        <span className="text-xl">{a.emoji}</span>
                        <span className="text-xs text-slate-900 leading-tight">{a.label}</span>
                      </WaterButton>
                    );
                  })}
                </div>
              </div>

              {/* Simple Name and Contact Inputs */}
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
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between gap-3">
          <WaterButton
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors"
          >
            Close
          </WaterButton>

          <div className="flex items-center gap-2">
            {activeStep !== 'profile' ? (
              <WaterButton
                onClick={() => {
                  if (activeStep === 'job') setActiveStep('resume');
                  else if (activeStep === 'resume') setActiveStep('profile');
                }}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white font-black text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Next Step</span>
                <ChevronRight className="w-4 h-4" />
              </WaterButton>
            ) : (
              <WaterButton
                onClick={() => {
                  onClose();
                  onSaveAndStart();
                }}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/20 active:scale-95 transition-all cursor-pointer"
              >
                <span>Save & Start</span>
                <ArrowRight className="w-4 h-4" />
              </WaterButton>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
