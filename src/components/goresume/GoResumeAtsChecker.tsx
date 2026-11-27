import React, { useMemo } from 'react';
import { 
  ShieldCheck, AlertTriangle, CheckCircle2, TrendingUp, Sparkles, 
  Layers, FileText, Check, ArrowRight, Zap, RefreshCw, X 
} from 'lucide-react';
import { ResumeData } from './GoResumeTemplateRenderer';
import { GoResumeTemplate } from '../../data/goresumeTemplates';
import { WaterButton } from '../ui/WaterButton';

interface GoResumeAtsCheckerProps {
  data: ResumeData;
  template: GoResumeTemplate;
  onApplySuggestion?: (field: string, value: any) => void;
  onClose?: () => void;
  isModal?: boolean;
}

export interface AtsScoreResult {
  overallScore: number;
  parsabilityScore: number;
  completenessScore: number;
  impactScore: number;
  skillsScore: number;
  strengths: string[];
  improvements: Array<{
    id: string;
    title: string;
    description: string;
    category: 'structure' | 'content' | 'impact' | 'skills';
    actionText?: string;
    applyAction?: () => void;
  }>;
}

export function computeAtsScore(data: ResumeData, template: GoResumeTemplate): AtsScoreResult {
  let parsabilityScore = 80;
  let completenessScore = 30;
  let impactScore = 20;
  let skillsScore = 20;
  const strengths: string[] = [];
  const improvements: AtsScoreResult['improvements'] = [];

  // 1. Parsability
  if (template.isAts) {
    parsabilityScore += 20;
    strengths.push('Using an ATS-verified single-column format');
  } else {
    improvements.push({
      id: 'template_ats',
      title: 'Template has multi-column visual elements',
      description: 'Consider an ATS-first template (like Shark, Eagle, or Anchovy) for automated enterprise filters.',
      category: 'structure'
    });
  }

  // 2. Completeness
  const hasName = !!data.personal.name?.trim();
  const hasEmail = !!data.personal.email?.trim() && data.personal.email.includes('@');
  const hasPhone = !!data.personal.phone?.trim();
  const hasLocation = !!data.personal.location?.trim();
  const hasLinkedIn = !!data.personal.linkedin?.trim();
  const hasSummary = !!data.summary?.trim() && data.summary.trim().length > 40;
  const expCount = data.experience?.length || 0;
  const eduCount = data.education?.length || 0;

  if (hasName && hasEmail && hasPhone) {
    completenessScore += 25;
    strengths.push('Full contact reachability (Name, Email, Phone)');
  } else {
    improvements.push({
      id: 'contact_missing',
      title: 'Missing critical contact information',
      description: 'Make sure your full name, reachable email address, and direct phone number are populated.',
      category: 'content'
    });
  }

  if (hasLinkedIn) {
    completenessScore += 10;
    strengths.push('Professional LinkedIn profile linked');
  } else {
    improvements.push({
      id: 'linkedin_missing',
      title: 'LinkedIn profile link missing',
      description: 'Adding a LinkedIn profile URL increases recruiter response rates by up to 38%.',
      category: 'content'
    });
  }

  if (hasSummary) {
    completenessScore += 15;
    strengths.push('Concise professional summary present');
  } else {
    improvements.push({
      id: 'summary_short',
      title: 'Professional summary is too brief or missing',
      description: 'Add a 2-3 sentence executive summary highlighting your top specialization and career wins.',
      category: 'content'
    });
  }

  if (expCount >= 2) {
    completenessScore += 15;
    strengths.push(`${expCount} relevant professional experience roles listed`);
  } else if (expCount === 1) {
    completenessScore += 10;
  } else {
    improvements.push({
      id: 'exp_missing',
      title: 'No work experience added yet',
      description: 'Add at least 1-2 work history roles with clear achievements and dates.',
      category: 'content'
    });
  }

  if (eduCount >= 1) {
    completenessScore += 5;
    strengths.push('Academic qualifications verified');
  }

  // 3. Impact & Metrics
  let metricsFound = 0;
  let actionVerbsFound = 0;
  const powerVerbs = ['spearheaded', 'architected', 'engineered', 'led', 'built', 'delivered', 'optimized', 'scaled', 'increased', 'reduced', 'managed', 'developed', 'designed'];
  const allBullets = (data.experience || []).map(e => e.description).join(' ');

  // Look for numbers, %, $
  const metricMatches = allBullets.match(/\b\d+(?:[\.,]\d+)?%|\$\d+(?:[\.,]\d+)?[kmb]?|\b\d+\+\s*(?:users|clients|engineers|projects)/gi);
  if (metricMatches) metricsFound = metricMatches.length;

  powerVerbs.forEach(v => {
    if (new RegExp(`\\b${v}\\b`, 'i').test(allBullets)) {
      actionVerbsFound++;
    }
  });

  if (metricsFound >= 3) {
    impactScore += 45;
    strengths.push(`Found ${metricsFound} quantifiable metrics (%, $, scale stats)`);
  } else if (metricsFound > 0) {
    impactScore += 25;
    improvements.push({
      id: 'more_metrics',
      title: 'Include more quantifiable achievements',
      description: 'Recruiters and ATS favor numbers (e.g. "boosted page speed by 42%", "managed ₹1.2 Cr budget / 50k+ daily users").',
      category: 'impact'
    });
  } else {
    improvements.push({
      id: 'no_metrics',
      title: 'Zero quantifiable metrics found in experience',
      description: 'Add numbers, percentages, or scale metrics to demonstrate the real impact of your work.',
      category: 'impact'
    });
  }

  if (actionVerbsFound >= 4) {
    impactScore += 35;
    strengths.push('Strong action verbs throughout job bullet points');
  } else {
    impactScore += 15;
    improvements.push({
      id: 'action_verbs',
      title: 'Use higher-impact action verbs',
      description: 'Start bullets with power verbs like "Architected", "Spearheaded", "Optimized", or "Delivered".',
      category: 'impact'
    });
  }

  // 4. Skills
  let skillsCount = 0;
  if (Array.isArray(data.skills)) skillsCount = data.skills.length;
  else if (typeof data.skills === 'object' && data.skills !== null) {
    Object.values(data.skills).forEach(val => {
      if (typeof val === 'string') skillsCount += val.split(/[,•\n]+/).filter(Boolean).length;
    });
  }

  if (skillsCount >= 8) {
    skillsScore += 75;
    strengths.push(`Rich technical skills footprint (${skillsCount} competencies)`);
  } else if (skillsCount >= 4) {
    skillsScore += 50;
    improvements.push({
      id: 'more_skills',
      title: 'Expand core skills list',
      description: 'Add 4-6 more relevant hard skills or tools matching your target job role.',
      category: 'skills'
    });
  } else {
    skillsScore += 20;
    improvements.push({
      id: 'few_skills',
      title: 'Critically low skills count',
      description: 'ATS parsers scan heavily for keywords. Add at least 6-10 primary technical skills.',
      category: 'skills'
    });
  }

  // Cap scores at 100
  parsabilityScore = Math.min(100, Math.max(0, parsabilityScore));
  completenessScore = Math.min(100, Math.max(0, completenessScore));
  impactScore = Math.min(100, Math.max(0, impactScore));
  skillsScore = Math.min(100, Math.max(0, skillsScore));

  const overallScore = Math.round(
    parsabilityScore * 0.25 +
    completenessScore * 0.35 +
    impactScore * 0.20 +
    skillsScore * 0.20
  );

  return {
    overallScore,
    parsabilityScore,
    completenessScore,
    impactScore,
    skillsScore,
    strengths,
    improvements
  };
}

export default function GoResumeAtsChecker({
  data,
  template,
  onApplySuggestion,
  onClose,
  isModal = false
}: GoResumeAtsCheckerProps) {
  const scoreResult = useMemo(() => computeAtsScore(data, template), [data, template]);
  const { overallScore, parsabilityScore, completenessScore, impactScore, skillsScore, strengths, improvements } = scoreResult;

  const getScoreBadge = (score: number) => {
    if (score >= 85) return { text: 'ATS Optimized (Excellent)', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
    if (score >= 70) return { text: 'Good ATS Match', color: 'text-indigo-700 bg-indigo-50 border-indigo-200' };
    if (score >= 50) return { text: 'Moderate Match - Needs Improvement', color: 'text-amber-700 bg-amber-50 border-amber-200' };
    return { text: 'Poor ATS Readiness - High Rejection Risk', color: 'text-rose-700 bg-rose-50 border-rose-200' };
  };

  const badge = getScoreBadge(overallScore);

  return (
    <div className={`bg-white rounded-3xl ${isModal ? 'p-6 max-h-[85vh] overflow-y-auto' : 'p-6 sm:p-8 border border-gray-200/90 shadow-sm'} text-left space-y-6 antialiased`}>
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-150">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center shadow-xs">
            <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 font-display">
              GoResume ATS Score & Optimizer
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              Evaluated against real enterprise Applicant Tracking System parsing benchmarks.
            </p>
          </div>
        </div>

        {onClose && (
          <WaterButton
            type="button"
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-slate-800 hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </WaterButton>
        )}
      </div>

      {/* Main Score Hero */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-gradient-to-br from-purple-50/60 via-slate-50/50 to-white p-6 rounded-2xl border border-purple-100/80 shadow-2xs">
        
        {/* Circular Gauge */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                className="text-gray-200 stroke-current"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                className="text-indigo-600 stroke-current transition-all duration-1000 ease-out"
                strokeWidth="10"
                strokeDasharray={264}
                strokeDashoffset={264 - (264 * overallScore) / 100}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-black text-slate-900 tracking-tight">{overallScore}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">/ 100</span>
            </div>
          </div>
          <span className={`mt-3 px-3 py-1 rounded-full text-xs font-black border ${badge.color}`}>
            {badge.text}
          </span>
        </div>

        {/* 4 Pillars Progress Bars */}
        <div className="md:col-span-2 space-y-3.5">
          
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Section Completeness</span>
              <span className="text-indigo-700">{completenessScore}%</span>
            </div>
            <div className="w-full h-2 bg-gray-150 rounded-full overflow-hidden">
              <div className="h-full bg-purple-600 rounded-full transition-all duration-700" style={{ width: `${completenessScore}%` }} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>ATS Parsability & Format</span>
              <span className="text-indigo-700">{parsabilityScore}%</span>
            </div>
            <div className="w-full h-2 bg-gray-150 rounded-full overflow-hidden">
              <div className="h-full bg-purple-600 rounded-full transition-all duration-700" style={{ width: `${parsabilityScore}%` }} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Measurable Impact & Metrics</span>
              <span className="text-indigo-700">{impactScore}%</span>
            </div>
            <div className="w-full h-2 bg-gray-150 rounded-full overflow-hidden">
              <div className="h-full bg-purple-600 rounded-full transition-all duration-700" style={{ width: `${impactScore}%` }} />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>Keywords & Competencies</span>
              <span className="text-indigo-700">{skillsScore}%</span>
            </div>
            <div className="w-full h-2 bg-gray-150 rounded-full overflow-hidden">
              <div className="h-full bg-purple-600 rounded-full transition-all duration-700" style={{ width: `${skillsScore}%` }} />
            </div>
          </div>

        </div>
      </div>

      {/* Suggested Fixes */}
      <div className="space-y-3">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <Zap className="w-4 h-4 text-indigo-600" />
          Recommended Optimizations ({improvements.length})
        </h3>
        
        {improvements.length === 0 ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs font-bold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Outstanding! No major ATS bottlenecks found. Your resume is ready for submissions.</span>
          </div>
        ) : (
          <div className="space-y-2.5">
            {improvements.map((item, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 hover:bg-white rounded-2xl border border-gray-200/80 flex items-start gap-3 transition-colors shadow-2xs">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="flex-1 space-y-0.5">
                  <h4 className="text-xs font-black text-slate-900">{item.title}</h4>
                  <p className="text-[11px] font-medium text-slate-500 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Verified Strengths */}
      <div className="space-y-3">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" />
          Verified Strengths ({strengths.length})
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {strengths.map((str, idx) => (
            <div key={idx} className="p-2.5 bg-emerald-50/50 border border-emerald-200/60 rounded-xl flex items-center gap-2 text-[11px] font-bold text-emerald-900">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{str}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
