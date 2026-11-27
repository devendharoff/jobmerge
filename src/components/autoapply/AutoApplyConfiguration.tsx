import React, { useState } from 'react';
import { 
  TargetPortal, PORTAL_CONFIGS, STRATEGY_PRESETS, 
  StrategyPreset, AutoApplyPersona 
} from './types';
import { 
  Check, Plus, X, MapPin, Briefcase, Sparkles, User, GraduationCap, 
  ShieldCheck, ShieldAlert, ChevronDown, ChevronUp, ArrowRight, Settings, 
  FileText, ExternalLink, HelpCircle, Layers, Sliders, AlertCircle
} from 'lucide-react';
import { ATS_CORE_SIX_TEMPLATES, AtsCoreTemplateConfig } from '../../data/atsCoreTemplates';
import { WaterButton } from '../ui/WaterButton';

interface AutoApplyConfigurationProps {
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
  switchLimit: number;
  onChangeSwitchLimit: (n: number) => void;
  persona: AutoApplyPersona;
  onUpdatePersona: (updates: Partial<AutoApplyPersona>) => void;
  onOpenTemplateModal: () => void;
  activeTemplate: AtsCoreTemplateConfig;
  selectedPresetId: string;
  onApplyPreset: (preset: StrategyPreset) => void;
  onSaveCustomPreset: (name: string) => void;
  onStartAutomation: () => void;
  validationErrors: string[];
}

export default function AutoApplyConfiguration({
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
  switchLimit,
  onChangeSwitchLimit,
  persona,
  onUpdatePersona,
  onOpenTemplateModal,
  activeTemplate,
  selectedPresetId,
  onApplyPreset,
  onSaveCustomPreset,
  onStartAutomation,
  validationErrors,
}: AutoApplyConfigurationProps) {
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [customPresetName, setCustomPresetName] = useState('');
  const [showPresetModal, setShowPresetModal] = useState(false);
  const [activeSection, setActiveSection] = useState<'criteria' | 'platform' | 'persona' | 'resume'>('criteria');
  const [showAdvancedPersona, setShowAdvancedPersona] = useState(false);

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTitle.trim()) {
      e.preventDefault();
      onAddJobTitle(newTitle.trim());
      setNewTitle('');
    }
  };

  const handleLocationKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newLocation.trim()) {
      e.preventDefault();
      onAddLocation(newLocation.trim());
      setNewLocation('');
    }
  };

  return (
    <div className="space-y-6 text-left animate-fade-in max-w-6xl mx-auto">
      
      {/* STRATEGY PRESETS QUICK BAR */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-lg bg-indigo-50 text-indigo-600">
              <Sparkles className="w-4 h-4" />
            </span>
            <h2 className="text-sm font-black text-slate-900 tracking-tight font-display">
              Strategy Presets
            </h2>
            <span className="text-[11px] font-bold text-slate-400">
              Load tested job targeting formulas in 1 click
            </span>
          </div>

          <WaterButton
            onClick={() => setShowPresetModal(true)}
            className="text-xs font-black text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Save Current as Preset</span>
          </WaterButton>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {STRATEGY_PRESETS.map((preset) => {
            const isSelected = selectedPresetId === preset.id;
            return (
              <WaterButton
                key={preset.id}
                onClick={() => onApplyPreset(preset)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer relative flex flex-col justify-between space-y-2 ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/50 shadow-xs ring-2 ring-indigo-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-black text-slate-900 leading-snug truncate">
                      {preset.name}
                    </p>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[9px] shrink-0">
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 font-medium line-clamp-2 mt-1">
                    {preset.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {preset.tags.slice(0, 2).map((tag, idx) => (
                    <span key={idx} className="px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[9px] font-bold">
                      {tag}
                    </span>
                  ))}
                </div>
              </WaterButton>
            );
          })}
        </div>
      </div>

      {/* 4 GUIDED WORKFLOW GROUPS */}
      <div className="space-y-4">
        
        {/* GROUP 1: Target Roles & Locations */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-600 font-black text-xs flex items-center justify-center border border-indigo-100">
                1
              </span>
              <div>
                <h3 className="text-sm font-black text-slate-900 tracking-tight font-display">
                  Job Roles & Geographic Targets
                </h3>
                <p className="text-[11px] font-medium text-slate-400">
                  Specify the job titles and locations to query on portals.
                </p>
              </div>
            </div>
            <span className="text-[11px] font-bold text-slate-400">
              {targetJobTitles.length} titles • {targetLocations.length} locations
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
            {/* Target Job Titles Tag Manager */}
            <div className="space-y-2">
              <label className="block font-black text-slate-700">Target Job Titles</label>
              <div className="min-h-[50px] p-2 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-1.5 focus-within:bg-white focus-within:border-indigo-600 transition-all">
                {targetJobTitles.map((title) => (
                  <span 
                    key={title} 
                    className="px-2.5 py-1 bg-white border border-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs group"
                  >
                    <span>{title}</span>
                    <WaterButton
                      type="button"
                      onClick={() => onRemoveJobTitle(title)}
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
                  placeholder={targetJobTitles.length === 0 ? "Type role and press Enter..." : "Add more titles..."}
                  className="flex-1 min-w-[120px] bg-transparent border-none text-xs font-semibold focus:outline-none px-1 text-slate-800 placeholder-slate-400"
                />
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] font-bold text-slate-400">Popular:</span>
                {['Software Engineer', 'Full Stack Developer', 'Frontend Engineer', 'Backend Developer', 'React Developer'].map((sug) => (
                  !targetJobTitles.includes(sug) && (
                    <WaterButton
                      key={sug}
                      type="button"
                      onClick={() => onAddJobTitle(sug)}
                      className="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 text-[10px] font-bold transition-colors cursor-pointer"
                    >
                      + {sug}
                    </WaterButton>
                  )
                ))}
              </div>
            </div>

            {/* Target Locations Tag Manager */}
            <div className="space-y-2">
              <label className="block font-black text-slate-700 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                Target Locations
              </label>
              <div className="min-h-[50px] p-2 bg-slate-50 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-1.5 focus-within:bg-white focus-within:border-indigo-600 transition-all">
                {targetLocations.map((loc) => (
                  <span 
                    key={loc} 
                    className="px-2.5 py-1 bg-white border border-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-2xs group"
                  >
                    <span>{loc}</span>
                    <WaterButton
                      type="button"
                      onClick={() => onRemoveLocation(loc)}
                      className="text-slate-400 hover:text-rose-500 font-bold transition-colors cursor-pointer"
                    >
                      ✕
                    </WaterButton>
                  </span>
                ))}
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  onKeyDown={handleLocationKeyDown}
                  placeholder="Type city or remote and press Enter..."
                  className="flex-1 min-w-[120px] bg-transparent border-none text-xs font-semibold focus:outline-none px-1 text-slate-800 placeholder-slate-400"
                />
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] font-bold text-slate-400">Popular:</span>
                {['Bengaluru', 'Remote', 'Hyderabad', 'Pune', 'India', 'United States'].map((sug) => (
                  !targetLocations.includes(sug) && (
                    <WaterButton
                      key={sug}
                      type="button"
                      onClick={() => onAddLocation(sug)}
                      className="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 text-[10px] font-bold transition-colors cursor-pointer"
                    >
                      + {sug}
                    </WaterButton>
                  )
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* GROUP 2: Platforms, Filters & Safeguards */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-600 font-black text-xs flex items-center justify-center border border-indigo-100">
                2
              </span>
              <div>
                <h3 className="text-sm font-black text-slate-900 tracking-tight font-display">
                  Platform & Automation Safeguards
                </h3>
                <p className="text-[11px] font-medium text-slate-400">
                  Select portal, application quotas, and safety limits.
                </p>
              </div>
            </div>
          </div>

          {/* Platforms Grid */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-700">Target Job Portal</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
              {(['LinkedIn', 'Indeed', 'ZipRecruiter', 'Glassdoor', 'Naukri'] as TargetPortal[]).map((portalKey) => {
                const config = PORTAL_CONFIGS[portalKey];
                const isSelected = targetPortal === portalKey;
                return (
                  <WaterButton
                    key={portalKey}
                    type="button"
                    onClick={() => onSelectPortal(portalKey)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer relative flex flex-col justify-between space-y-3 ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-xs ring-2 ring-indigo-600/20'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shadow-2xs">
                        <img 
                          src={config.logo} 
                          alt={config.name}
                          className="w-full h-full object-contain"
                          onError={(e) => { (e.target as HTMLImageElement).src = config.fallbackLogo; }}
                        />
                      </div>
                      {isSelected && (
                        <div className="w-4 h-4 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[9px] font-black">
                          ✓
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="font-extrabold text-xs text-slate-900">{config.name}</p>
                      <p className="text-[10px] font-bold text-slate-400">{config.badge}</p>
                    </div>
                  </WaterButton>
                );
              })}
            </div>
          </div>

          {/* Filters and Limits Row */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs pt-2">
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Date Posted</label>
              <select
                value={datePosted}
                onChange={(e) => onChangeDatePosted(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-600"
              >
                <option value="Past week">Past week</option>
                <option value="Past 24 hours">Past 24 hours</option>
                <option value="Past month">Past month</option>
                <option value="Any time">Any time</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Total Application Limit</label>
              <select
                value={totalLimit}
                onChange={(e) => onChangeTotalLimit(parseInt(e.target.value, 10))}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-600"
              >
                <option value={10}>10 jobs</option>
                <option value={30}>30 jobs (Recommended)</option>
                <option value={50}>50 jobs</option>
                <option value={100}>100 jobs</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Batch Switch Limit</label>
              <select
                value={switchLimit}
                onChange={(e) => onChangeSwitchLimit(parseInt(e.target.value, 10))}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800 focus:outline-none focus:border-indigo-600"
              >
                <option value={15}>15 per batch</option>
                <option value={30}>30 per batch</option>
                <option value={50}>50 per batch</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Easy Apply Filter</label>
              <div className="flex items-center gap-2 pt-2">
                <WaterButton
                  type="button"
                  onClick={onToggleEasyApply}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    easyApplyOnly ? 'bg-indigo-600' : 'bg-slate-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      easyApplyOnly ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </WaterButton>
                <span className="text-[11px] font-bold text-slate-600">
                  {easyApplyOnly ? 'Easy Apply only' : 'All job types'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* GROUP 3: Candidate Stage & Screening Answers */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-600 font-black text-xs flex items-center justify-center border border-indigo-100">
                3
              </span>
              <div>
                <h3 className="text-sm font-black text-slate-900 tracking-tight font-display">
                  Applicant Career Stage & Screening Answers
                </h3>
                <p className="text-[11px] font-medium text-slate-400">
                  The extension uses these verified answers to automatically complete recruiter screening forms.
                </p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-black text-[10px] border border-indigo-200">
              Zero Hallucinations
            </span>
          </div>

          {/* Archetype Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                id: 'student_intern' as const,
                emoji: '🎓',
                title: 'Student / Intern',
                desc: 'Enrolled in college, seeking 3–6 month internships'
              },
              {
                id: 'fresher' as const,
                emoji: '🚀',
                title: 'Fresher',
                desc: '0–1 years experience, seeking entry-level jobs'
              },
              {
                id: 'experienced' as const,
                emoji: '💼',
                title: 'Experienced Professional',
                desc: '1+ years experience in the software/tech industry'
              }
            ].map((arch) => {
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
                        noticePeriod: '30',
                        isCurrentlyEnrolled: 'No',
                        internshipAvailability: 'Yes'
                      });
                    }
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/20 shadow-xs'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xl">{arch.emoji}</span>
                  <div>
                    <p className="text-xs font-black text-slate-900">{arch.title}</p>
                    <p className="text-[10px] text-slate-500 font-medium leading-snug mt-0.5">{arch.desc}</p>
                  </div>
                </WaterButton>
              );
            })}
          </div>

          {/* Student/Fresher Specific Fields */}
          {(persona.candidateType === 'student_intern' || persona.candidateType === 'fresher') && (
            <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Graduation Year</label>
                <select
                  value={persona.graduationYear}
                  onChange={(e) => onUpdatePersona({ graduationYear: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-bold"
                >
                  <option value="2024">2024 (Graduated)</option>
                  <option value="2025">2025 (Final Year)</option>
                  <option value="2026">2026 (Pre-Final Year)</option>
                  <option value="2027">2027</option>
                  <option value="2028">2028</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Currently Enrolled in College?</label>
                <select
                  value={persona.isCurrentlyEnrolled}
                  onChange={(e) => onUpdatePersona({ isCurrentlyEnrolled: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-bold"
                >
                  <option value="Yes">Yes (Enrolled Student)</option>
                  <option value="No">No (Graduated / Not Enrolled)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Internship Availability</label>
                <select
                  value={persona.internshipAvailability}
                  onChange={(e) => onUpdatePersona({ internshipAvailability: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-bold"
                >
                  <option value="Yes">Yes (Available immediately)</option>
                  <option value="No">No (Full-time only)</option>
                </select>
              </div>
            </div>
          )}

          {/* Essential Contact & Compensation Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">First Name</label>
              <input
                type="text"
                value={persona.firstName}
                onChange={(e) => onUpdatePersona({ firstName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Last Name</label>
              <input
                type="text"
                value={persona.lastName}
                onChange={(e) => onUpdatePersona({ lastName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
              <input
                type="text"
                value={persona.phoneNumber}
                onChange={(e) => onUpdatePersona({ phoneNumber: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Current City</label>
              <input
                type="text"
                value={persona.currentCity}
                onChange={(e) => onUpdatePersona({ currentCity: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {persona.candidateType === 'student_intern' ? 'Stipend Expectation (₹/mo)' : 'Desired CTC (₹/yr)'}
              </label>
              <input
                type="text"
                value={persona.desiredSalary}
                onChange={(e) => onUpdatePersona({ desiredSalary: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Notice Period</label>
              <select
                value={persona.noticePeriod}
                onChange={(e) => onUpdatePersona({ noticePeriod: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
              >
                <option value="0">Immediate / 0 Days</option>
                <option value="15">15 Days</option>
                <option value="30">30 Days</option>
                <option value="60">60 Days</option>
                <option value="90">90 Days</option>
              </select>
            </div>
          </div>

          {/* Collapsible Advanced Persona Settings */}
          <div>
            <WaterButton
              type="button"
              onClick={() => setShowAdvancedPersona(!showAdvancedPersona)}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>{showAdvancedPersona ? 'Hide Advanced Work Authorization & URLs' : 'Show Advanced Work Authorization & Links'}</span>
              {showAdvancedPersona ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </WaterButton>

            {showAdvancedPersona && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-3 mt-3 border-t border-slate-100">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Legally Authorized to Work?</label>
                  <select
                    value={persona.legallyAuthorized}
                    onChange={(e) => onUpdatePersona({ legallyAuthorized: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  >
                    <option value="Yes">Yes (Legally authorized)</option>
                    <option value="No">No</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Require Visa Sponsorship?</label>
                  <select
                    value={persona.requireVisa}
                    onChange={(e) => onUpdatePersona({ requireVisa: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  >
                    <option value="No">No (Does not require sponsorship)</option>
                    <option value="Yes">Yes (Requires sponsorship)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Portfolio / GitHub URL</label>
                  <input
                    type="text"
                    value={persona.websiteUrl}
                    onChange={(e) => onUpdatePersona({ websiteUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">LinkedIn Profile URL</label>
                  <input
                    type="text"
                    value={persona.linkedinUrl}
                    onChange={(e) => onUpdatePersona({ linkedinUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* GROUP 4: Resume Selection & Submission Safeguards */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-600 font-black text-xs flex items-center justify-center border border-indigo-100">
                4
              </span>
              <div>
                <h3 className="text-sm font-black text-slate-900 tracking-tight font-display">
                  ATS Resume & Pop-up Handling
                </h3>
                <p className="text-[11px] font-medium text-slate-400">
                  Select your ATS resume template and automation behavior.
                </p>
              </div>
            </div>
          </div>

          {/* Category Selection Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div 
              onClick={() => onUpdatePersona({ resumeStrategy: 'single_master' })}
              className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                persona.resumeStrategy !== 'tailored_per_job'
                  ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/10 shadow-xs'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full">
                  Category 1: Master Resume
                </span>
                {persona.resumeStrategy !== 'tailored_per_job' && <span className="text-indigo-600 font-bold text-xs">✓ Selected</span>}
              </div>
              <h4 className="font-black text-slate-900 text-xs">One Resume for All Jobs</h4>
              <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                Applies to all selected roles using your verified master resume. High speed & direct.
              </p>
            </div>

            <div 
              onClick={() => onUpdatePersona({ resumeStrategy: 'tailored_per_job' })}
              className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                persona.resumeStrategy === 'tailored_per_job'
                  ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/10 shadow-xs'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                  <Sparkles className="w-3 h-3 text-indigo-600" /> Category 2: Smart ATS
                </span>
                {persona.resumeStrategy === 'tailored_per_job' && <span className="text-indigo-600 font-bold text-xs">✓ Selected</span>}
              </div>
              <h4 className="font-black text-slate-900 text-xs">Tailor Resume Per Job Description</h4>
              <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                Scrapes JD, extracts ATS keywords, tailors your template, and attaches a custom PDF per job.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* ATS Resume Preview Card */}
            <div className="p-4 bg-slate-50/80 border border-slate-200 rounded-2xl flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                    Auto-Apply ATS Template
                  </span>
                  <span className="text-[9px] font-black uppercase text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Core 6 ATS Pack
                  </span>
                </div>

                <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="w-10 h-12 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                    <img 
                      src={activeTemplate.thumbnail} 
                      alt={activeTemplate.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-900 leading-tight">
                      {activeTemplate.name} ({activeTemplate.badge})
                    </p>
                    <p className="text-[10px] font-bold text-indigo-600 mt-0.5">
                      {activeTemplate.tagline}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Single-column layout • Dynamically tailored per JD
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>100% Master Resume Safe</span>
                </span>
                <WaterButton
                  type="button"
                  onClick={onOpenTemplateModal}
                  className="px-3 py-1.5 bg-white hover:bg-slate-100 text-indigo-600 border border-indigo-200 rounded-xl text-[11px] font-black cursor-pointer shadow-2xs"
                >
                  Change Style (6 Core)
                </WaterButton>
              </div>
            </div>

            {/* Target Resume Matching & Dismiss Rules */}
            <div className="p-4 bg-slate-50/80 border border-slate-200 rounded-2xl flex flex-col justify-between space-y-3">
              <div className="space-y-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    LinkedIn Resume Filename on Account
                  </label>
                  <input
                    type="text"
                    value={persona.targetResumeName}
                    onChange={(e) => onUpdatePersona({ targetResumeName: e.target.value, resumeFilename: e.target.value })}
                    placeholder="e.g. Candidate_Resume.pdf"
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-bold text-slate-900"
                  />
                  <p className="text-[10px] text-slate-400 mt-1">
                    The extension auto-selects this exact file on Easy Apply.
                  </p>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    When LinkedIn asks "Save application?"
                  </label>
                  <select
                    value={persona.popupDismissAction}
                    onChange={(e) => onUpdatePersona({ popupDismissAction: e.target.value as any })}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-bold"
                  >
                    <option value="discard">Discard & Continue (Recommended - Prevents Stuck Dialogs)</option>
                    <option value="save">Save to LinkedIn Drafts</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* VALIDATION ERRORS BANNER */}
      {validationErrors.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-black text-rose-900">
            <AlertCircle className="w-4 h-4 text-rose-600" />
            <span>Please complete required configuration fields:</span>
          </div>
          <ul className="list-disc pl-5 font-medium space-y-0.5">
            {validationErrors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* STICKY BOTTOM ACTION SUMMARY */}
      <div className="bg-slate-900 text-white p-5 rounded-3xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-xs font-black text-slate-200 flex items-center gap-2">
            <span>Ready to apply to {totalLimit} jobs on {targetPortal}</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
              Verified
            </span>
          </p>
          <p className="text-[11px] text-slate-400">
            Targeting: {targetJobTitles.slice(0, 2).join(', ')} in {targetLocations.slice(0, 2).join(', ')}
          </p>
        </div>

        <WaterButton
          onClick={onStartAutomation}
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <span>Start Automation Now</span>
          <ArrowRight className="w-4 h-4" />
        </WaterButton>
      </div>

      {/* SAVE CUSTOM PRESET MODAL */}
      {showPresetModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 border border-slate-200 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900">Save Custom Preset</h3>
              <WaterButton onClick={() => setShowPresetModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </WaterButton>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Preset Title</label>
              <input
                type="text"
                value={customPresetName}
                onChange={(e) => setCustomPresetName(e.target.value)}
                placeholder="e.g. Senior Frontend (India Remote)"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <WaterButton
                onClick={() => setShowPresetModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </WaterButton>
              <WaterButton
                onClick={() => {
                  if (customPresetName.trim()) {
                    onSaveCustomPreset(customPresetName.trim());
                    setShowPresetModal(false);
                    setCustomPresetName('');
                  }
                }}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black"
              >
                Save
              </WaterButton>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
