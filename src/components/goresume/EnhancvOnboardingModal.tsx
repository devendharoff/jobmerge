import React, { useState } from 'react';
import { 
  Sparkles, CheckCircle2, ArrowRight, ArrowLeft, X, Briefcase, 
  GraduationCap, Award, UploadCloud, FileText, ChevronRight,
  TrendingUp, Zap, LayoutGrid
} from 'lucide-react';
import { WaterButton } from '../ui/WaterButton';

export interface OnboardingContext {
  experienceLevel: string;
  targetRole: string;
  targetCompany: string;
  goal: string;
}

interface EnhancvOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartManualBuilder: (context: OnboardingContext) => void;
  onTriggerUpload: (context: OnboardingContext) => void;
  onStartLinkedInImport?: (context: OnboardingContext) => void;
  initialName?: string;
  initialRole?: string;
}

const EXPERIENCE_LEVELS = [
  {
    id: 'student',
    title: 'Student / Intern',
    subtitle: 'Looking for internships, co-ops, or first industry roles',
    years: '0 yrs',
    icon: GraduationCap,
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
  },
  {
    id: 'entry',
    title: 'Entry-Level Professional',
    subtitle: 'Starting career foundations with 0 to 2 years experience',
    years: '0–2 yrs',
    icon: Briefcase,
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200'
  },
  {
    id: 'mid',
    title: 'Mid-Level Contributor',
    subtitle: 'Leading features, shipping production code, and deliverables',
    years: '3–5 yrs',
    icon: Zap,
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200'
  },
  {
    id: 'senior',
    title: 'Senior Professional / Lead',
    subtitle: 'Deep domain expertise, system architecture, or mentoring',
    years: '6–10 yrs',
    icon: Award,
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
  },
  {
    id: 'executive',
    title: 'Executive / Director',
    subtitle: 'VP, Director, or Principal driving organizational strategy',
    years: '10+ yrs',
    icon: TrendingUp,
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-200'
  }
];

const POPULAR_ROLES = [
  'Full Stack Engineer',
  'Frontend Developer',
  'Backend Engineer',
  'Product Manager',
  'Data Scientist',
  'DevOps / Cloud Engineer',
  'UI/UX Designer',
  'Engineering Manager'
];

const CAREER_GOALS = [
  {
    id: 'new_job',
    title: 'Landing a higher-paying job',
    description: 'Targeting top tier tech firms, startups, or multinational companies',
    icon: '🎯'
  },
  {
    id: 'career_pivot',
    title: 'Transitioning to a new field',
    description: 'Pivoting domains (e.g. non-tech to software engineering)',
    icon: '🔄'
  },
  {
    id: 'first_resume',
    title: 'Building my first professional resume',
    description: 'ATS-certified structure guaranteed to parse in modern recruiters systems',
    icon: '📄'
  },
  {
    id: 'promotion',
    title: 'Targeting leadership / promotion',
    description: 'Showcasing high-impact ROI and business leadership',
    icon: '📈'
  }
];

export default function EnhancvOnboardingModal({
  isOpen,
  onClose,
  onStartManualBuilder,
  onTriggerUpload,
  onStartLinkedInImport,
  initialName = '',
  initialRole = 'Software Engineer'
}: EnhancvOnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [selectedExpLevel, setSelectedExpLevel] = useState<string>('mid');
  const [targetRole, setTargetRole] = useState<string>(initialRole || 'Full Stack Engineer');
  const [targetCompany, setTargetCompany] = useState<string>('');
  const [selectedGoal, setSelectedGoal] = useState<string>('new_job');

  if (!isOpen) return null;

  const currentContext: OnboardingContext = {
    experienceLevel: EXPERIENCE_LEVELS.find(l => l.id === selectedExpLevel)?.title || 'Mid-Level Contributor',
    targetRole: targetRole.trim() || 'Software Engineer',
    targetCompany: targetCompany.trim(),
    goal: CAREER_GOALS.find(g => g.id === selectedGoal)?.title || 'Landing a higher-paying job'
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 max-h-[92vh]">
        
        {/* Header & Stepper */}
        <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-[#4f46e5] flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4 text-[#4f46e5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                  Step {currentStep} of 3
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  Enhancv Guided Setup
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 mt-0.5 font-display">
                {currentStep === 1 && "What is your current experience level?"}
                {currentStep === 2 && "What role and career goal are you targeting?"}
                {currentStep === 3 && "How would you like to build your resume?"}
              </h2>
            </div>
          </div>

          <WaterButton
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        </div>

        {/* Stepper Progress Bar */}
        <div className="w-full bg-slate-100 h-1">
          <div 
            className="bg-[#4f46e5] h-full transition-all duration-300"
            style={{ width: `${(currentStep / 3) * 100}%` }}
          />
        </div>

        {/* Step Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">

          {/* STEP 1: Experience Level */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 font-medium">
                Selecting your career stage tunes the layout density, section ordering, and ATS keyword priority.
              </p>

              <div className="space-y-2.5">
                {EXPERIENCE_LEVELS.map((level) => {
                  const Icon = level.icon;
                  const isSelected = selectedExpLevel === level.id;
                  return (
                    <div
                      key={level.id}
                      onClick={() => setSelectedExpLevel(level.id)}
                      className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/40 shadow-xs ring-2 ring-indigo-600/10'
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-slate-900 block">
                              {level.title}
                            </span>
                            <span className={`text-[10px] font-black px-2 py-0.2 rounded-full border ${level.badgeColor}`}>
                              {level.years}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-500 block mt-0.5">
                            {level.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected 
                          ? 'border-indigo-600 bg-indigo-600 text-white' 
                          : 'border-slate-300 bg-white'
                      }`}>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Target Role & Career Goal */}
          {currentStep === 2 && (
            <div className="space-y-6">
              
              {/* Target Job Title Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                  Target Job Title
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Senior Full Stack Engineer, Product Lead"
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4f46e5] focus:bg-white transition-all shadow-2xs"
                />

                {/* Popular Role Quick Chips */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase py-1">Quick pick:</span>
                  {POPULAR_ROLES.map((r) => (
                    <WaterButton
                      key={r}
                      type="button"
                      onClick={() => setTargetRole(r)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        targetRole === r
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {r}
                    </WaterButton>
                  ))}
                </div>
              </div>

              {/* Optional Target Employer */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Target Employer or Industry <span className="text-slate-400 font-normal lowercase">(optional)</span>
                  </label>
                  <span className="text-[10px] text-slate-400 font-semibold">Tuning keywords</span>
                </div>
                <input
                  type="text"
                  value={targetCompany}
                  onChange={(e) => setTargetCompany(e.target.value)}
                  placeholder="e.g. Google, Microsoft, Fintech, Healthcare SaaS"
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4f46e5] focus:bg-white transition-all shadow-2xs"
                />
              </div>

              {/* Career Goal */}
              <div className="space-y-2.5 pt-1">
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                  What is your primary goal right now?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CAREER_GOALS.map((goal) => {
                    const isSelected = selectedGoal === goal.id;
                    return (
                      <div
                        key={goal.id}
                        onClick={() => setSelectedGoal(goal.id)}
                        className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer text-left flex flex-col justify-between ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/40 shadow-xs ring-2 ring-indigo-600/10'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <span className="text-xl mb-1">{goal.icon}</span>
                          {isSelected && (
                            <span className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-black">
                              ✓
                            </span>
                          )}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-900 block">
                            {goal.title}
                          </span>
                          <span className="text-[10px] text-slate-500 leading-tight block mt-0.5">
                            {goal.description}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* STEP 3: Choose Workflow Method */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-indigo-50/80 border border-indigo-100 flex items-center justify-between text-xs text-indigo-900">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#4f46e5] shrink-0" />
                  <span>
                    Ready to build for <strong>{currentContext.targetRole}</strong> ({currentContext.experienceLevel})
                  </span>
                </div>
                <WaterButton
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="text-[11px] font-bold text-indigo-600 hover:underline"
                >
                  Edit
                </WaterButton>
              </div>

              <div className="space-y-3 pt-1">
                
                {/* Method 1: Start with Verified 99 Templates (Recommended) */}
                <div
                  onClick={() => onStartManualBuilder(currentContext)}
                  className="p-4 sm:p-5 rounded-2xl border-2 border-indigo-600 bg-gradient-to-r from-indigo-50/70 to-white hover:from-indigo-100/70 transition-all cursor-pointer shadow-xs group flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                      <LayoutGrid className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          Start from a Verified Template (Recommended)
                        </span>
                        <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                          99 ATS Templates
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium leading-relaxed mt-1">
                        Handcraft your resume on the live canvas with pre-configured sections for {currentContext.targetRole}. Includes inline AI bullet rewrites and color/font controls.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-indigo-600 shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Method 2: Upload Existing Resume */}
                <div
                  onClick={() => onTriggerUpload(currentContext)}
                  className="p-4 sm:p-5 rounded-2xl border-2 border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/70 transition-all cursor-pointer shadow-2xs group flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <UploadCloud className="w-6 h-6 text-slate-600" />
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-900 group-hover:text-slate-700">
                          Upload Existing Resume
                        </span>
                        <span className="text-[9px] font-extrabold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                          PDF, DOCX, TXT
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">
                        Upload your previous resume. Our local parser extracts your jobs, education, and skills in seconds with zero data loss.
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Method 3: 1-Click LinkedIn Profile Import */}
                <div
                  onClick={() => {
                    if (onStartLinkedInImport) onStartLinkedInImport(currentContext);
                    else onTriggerUpload(currentContext);
                  }}
                  className="p-4 sm:p-5 rounded-2xl border-2 border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/70 transition-all cursor-pointer shadow-2xs group flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#0077b5] text-white flex items-center justify-center shrink-0 font-black text-lg group-hover:scale-105 transition-transform">
                      in
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-900 group-hover:text-[#0077b5]">
                          Import from LinkedIn Profile PDF
                        </span>
                        <span className="text-[9px] font-extrabold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
                          1-Click PDF
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">
                        Export your LinkedIn profile to PDF in 2 clicks and import your full public experience, education, and recommendations cleanly.
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Footer Navigation */}
        <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0">
          {currentStep > 1 ? (
            <WaterButton
              type="button"
              onClick={() => setCurrentStep((prev) => (prev - 1) as any)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </WaterButton>
          ) : (
            <WaterButton
              type="button"
              onClick={onClose}
              className="text-xs font-bold text-slate-400 hover:text-slate-600"
            >
              Skip setup
            </WaterButton>
          )}

          {currentStep < 3 ? (
            <WaterButton
              type="button"
              onClick={() => setCurrentStep((prev) => (prev + 1) as any)}
              className="px-5 py-2.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </WaterButton>
          ) : (
            <WaterButton
              type="button"
              onClick={() => onStartManualBuilder(currentContext)}
              className="px-5 py-2.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Start in Studio</span>
            </WaterButton>
          )}
        </div>

      </div>
    </div>
  );
}
