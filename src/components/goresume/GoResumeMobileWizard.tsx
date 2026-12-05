import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  User, Briefcase, GraduationCap, Code, FolderGit2, Award, FileText, 
  Check, ChevronRight, ChevronDown, ChevronUp, ArrowLeft, ArrowRight, 
  Camera, Upload, Trash2, Plus, Sparkles, Lock, Edit3, Eye, 
  Mail, Phone, MapPin, Globe, Linkedin, Github, ExternalLink, 
  RefreshCw, X, ShieldCheck, CheckCircle2, AlertCircle
} from 'lucide-react';
import { ResumeData } from './GoResumeTemplateRenderer';
import { GoResumeTemplate } from '../../data/goresumeTemplates';
import { WaterButton } from '../ui/WaterButton';

export interface GoResumeMobileWizardProps {
  data: ResumeData;
  onChange: (updated: ResumeData) => void;
  selectedTemplate: GoResumeTemplate;
  onOpenTemplateGallery: () => void;
  onOpenPreview: () => void;
  score?: number;
  onDownloadPdf?: () => void;
}

// 5-level skill proficiency matching GoResume chunk 3114
const SKILL_PROFICIENCY_LEVELS = [
  { label: 'Novice', dots: 1 },
  { label: 'Beginner', dots: 2 },
  { label: 'Skillful', dots: 3 },
  { label: 'Experienced', dots: 4 },
  { label: 'Expert', dots: 5 }
];

export default function GoResumeMobileWizard({
  data,
  onChange,
  selectedTemplate,
  onOpenTemplateGallery,
  onOpenPreview,
  score = 84,
  onDownloadPdf
}: GoResumeMobileWizardProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [newSkillInput, setNewSkillInput] = useState<string>('');
  const [newSkillLevel, setNewSkillLevel] = useState<string>('Skillful');
  const [newCertInput, setNewCertInput] = useState<string>('');
  const [expandedExpId, setExpandedExpId] = useState<string | null>(data.experience[0]?.id || null);
  const [expandedEduId, setExpandedEduId] = useState<string | null>(data.education[0]?.id || null);
  const [expandedProjId, setExpandedProjId] = useState<string | null>(data.projects[0]?.id || null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  // Grounded AI Enhancer State
  const [summaryVariants, setSummaryVariants] = useState<Array<{ id: string; title: string; text: string; highlights: string[] }>>([]);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
  const [enhancingExpId, setEnhancingExpId] = useState<string | null>(null);
  const [enhancedExpBullets, setEnhancedExpBullets] = useState<{ id: string; appliedText: string; original: string } | null>(null);
  const [structuringProjId, setStructuringProjId] = useState<string | null>(null);
  const [structuredProjectResult, setStructuredProjectResult] = useState<{ id: string; formattedDescription: string; original: string } | null>(null);

  // Stepper ref for auto-scrolling active pill into view
  const stepperRef = useRef<HTMLDivElement>(null);
  const stepButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // 1. Name split helpers
  const nameParts = (data.personal?.name || '').trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ');

  const handleNameUpdate = (first: string, last: string) => {
    const combined = `${first.trim()} ${last.trim()}`.trim();
    onChange({
      ...data,
      personal: {
        ...data.personal,
        name: combined
      }
    });
  };

  const updatePersonal = (field: keyof ResumeData['personal'], value: string) => {
    onChange({
      ...data,
      personal: {
        ...data.personal,
        [field]: value
      }
    });
  };

  // Initials for avatar fallback
  const initials = useMemo(() => {
    const f = firstName.slice(0, 1);
    const l = lastName ? lastName.slice(0, 1) : firstName.slice(1, 2);
    return (f + l).toUpperCase() || 'CV';
  }, [firstName, lastName]);

  // Skills helpers: supports array of strings or { languages, frameworks, etc. }
  const currentSkillsList: string[] = useMemo(() => {
    if (Array.isArray(data.skills)) return data.skills;
    if (typeof data.skills === 'object' && data.skills !== null) {
      const all: string[] = [];
      Object.values(data.skills).forEach(val => {
        if (typeof val === 'string' && val.trim()) {
          val.split(/[,•\n]+/).forEach(s => {
            const clean = s.trim();
            if (clean && !all.includes(clean)) all.push(clean);
          });
        }
      });
      return all;
    }
    return [];
  }, [data.skills]);

  const addSkill = (skill: string) => {
    const clean = skill.trim();
    if (clean && !currentSkillsList.includes(clean)) {
      onChange({
        ...data,
        skills: [...currentSkillsList, clean]
      });
    }
    setNewSkillInput('');
  };

  const removeSkill = (skillToRemove: string) => {
    onChange({
      ...data,
      skills: currentSkillsList.filter(s => s !== skillToRemove)
    });
  };

  // Curated skills pool matching modern tech hiring
  const suggestedSkills = useMemo(() => {
    const pool = [
      'React', 'TypeScript', 'JavaScript', 'Node.js', 'Next.js', 'Python', 
      'AWS', 'Docker', 'PostgreSQL', 'Tailwind CSS', 'GraphQL', 'REST APIs', 
      'Git', 'CI/CD', 'Agile / Scrum', 'System Architecture'
    ];
    return pool.filter(s => !currentSkillsList.includes(s));
  }, [currentSkillsList]);

  // Steps configuration with completion checkers
  const steps = useMemo(() => [
    { 
      id: 'personal', 
      title: 'Personal', 
      fullTitle: 'Personal Details',
      icon: User,
      bonus: '+12%',
      tip: 'Adding phone and verified email increases recruiter response rate by 64%.',
      isCompleted: Boolean(data.personal?.name?.trim() && (data.personal?.email?.trim() || data.personal?.phone?.trim()))
    },
    { 
      id: 'summary', 
      title: 'Summary', 
      fullTitle: 'Professional Summary',
      icon: FileText,
      bonus: '+15%',
      tip: 'A strong 2-4 sentence summary grabs hiring manager attention within 6 seconds.',
      isCompleted: Boolean(data.summary && data.summary.trim().length > 25)
    },
    { 
      id: 'experience', 
      title: 'Experience', 
      fullTitle: 'Work Experience',
      icon: Briefcase,
      bonus: '+25%',
      tip: 'Quantify achievements with % improvements, speed gains, and revenue impact.',
      isCompleted: Boolean(data.experience && data.experience.length > 0 && data.experience[0].role)
    },
    { 
      id: 'education', 
      title: 'Education', 
      fullTitle: 'Education',
      icon: GraduationCap,
      bonus: '+10%',
      tip: 'Degrees and academic credentials establish baseline domain authority.',
      isCompleted: Boolean(data.education && data.education.length > 0 && data.education[0].school)
    },
    { 
      id: 'skills', 
      title: 'Skills', 
      fullTitle: 'Technical & Core Skills',
      icon: Code,
      bonus: '+15%',
      tip: 'Include 8-15 core competencies to match automated ATS algorithm keywords.',
      isCompleted: currentSkillsList.length >= 3
    },
    { 
      id: 'projects', 
      title: 'Projects', 
      fullTitle: 'Standout Projects',
      icon: FolderGit2,
      bonus: '+10%',
      tip: 'Showcase deployed projects, architecture decisions, and open-source contributions.',
      isCompleted: Boolean(data.projects && data.projects.length > 0 && data.projects[0].title)
    },
    { 
      id: 'certifications', 
      title: 'Certifications', 
      fullTitle: 'Certifications & Honors',
      icon: Award,
      bonus: '+8%',
      tip: 'Industry certificates provide third-party validation of specialized capabilities.',
      isCompleted: Boolean(data.certifications && data.certifications.length > 0)
    }
  ], [data, currentSkillsList]);

  // Auto-scroll active stepper tab into center without bubbling scroll to ancestors
  useEffect(() => {
    const currentBtn = stepButtonRefs.current[activeStep];
    if (currentBtn && stepperRef.current) {
      const container = stepperRef.current;
      const btnLeft = currentBtn.offsetLeft;
      const btnWidth = currentBtn.offsetWidth;
      const containerWidth = container.offsetWidth;
      container.scrollTo({
        left: btnLeft - containerWidth / 2 + btnWidth / 2,
        behavior: 'smooth'
      });
    }
  }, [activeStep]);

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onOpenPreview();
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const supportsPhoto = Boolean(selectedTemplate.supportsPhoto);

  // Grounded AI Summary Generator (Zero Hallucination)
  const generateAiSummary = async () => {
    setIsGeneratingSummary(true);
    try {
      const resp = await fetch('/api/ai/enhance-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentSummary: data.summary,
          targetRole: data.personal?.title,
          experiences: data.experience,
          skills: data.skills,
          education: data.education
        })
      });
      if (resp.ok) {
        const json = await resp.json();
        if (Array.isArray(json.variants) && json.variants.length > 0) {
          setSummaryVariants(json.variants);
          setIsSummaryModalOpen(true);
          return;
        }
      }
    } catch (e) {
      console.warn('AI summary fetch failed, using grounded fallback:', e);
    } finally {
      setIsGeneratingSummary(false);
    }

    // Grounded Fallback
    const role = data.personal?.title?.trim() || 'Software Engineer';
    const fallbackVariants = [
      {
        id: 'impact',
        title: 'Impact & Results',
        text: `Results-driven ${role} with strong engineering background delivering robust technical solutions, optimizing system workflows, and maintaining dependable codebases.`,
        highlights: ['Results-driven delivery', 'Production reliability']
      },
      {
        id: 'technical',
        title: 'Technical Depth',
        text: `Hands-on ${role} experienced in designing scalable architectures, clean maintainable code, and modern engineering practices. Collaborative team player focused on problem solving.`,
        highlights: ['Scalable architecture', 'Clean code']
      },
      {
        id: 'executive',
        title: 'Modern & Concise',
        text: `Collaborative ${role} focused on building high-utility software products with clean architecture and agile execution to deliver measurable value and reliable user experiences.`,
        highlights: ['Agile delivery', 'User-centric execution']
      }
    ];
    setSummaryVariants(fallbackVariants);
    setIsSummaryModalOpen(true);
  };

  // Enhance Experience Bullet Points into Google X-Y-Z Action Verbs
  const handleEnhanceExperience = async (expId: string) => {
    const exp = data.experience.find(e => (e.id || '') === expId);
    if (!exp || !exp.description?.trim()) return;

    setEnhancingExpId(expId);
    try {
      const resp = await fetch('/api/ai/enhance-bullets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText: exp.description,
          role: exp.role,
          company: exp.company,
          context: 'experience'
        })
      });
      if (resp.ok) {
        const json = await resp.json();
        if (json.appliedText) {
          setEnhancedExpBullets({
            id: expId,
            appliedText: json.appliedText,
            original: exp.description
          });
          return;
        }
      }
    } catch (e) {
      console.warn('Bullet enhancement error:', e);
    } finally {
      setEnhancingExpId(null);
    }
  };

  // Structure Project Description into Problem / Implementation / Outcome
  const handleStructureProject = async (projId: string) => {
    const proj = data.projects.find(p => (p.id || '') === projId);
    if (!proj || !proj.description?.trim()) return;

    setStructuringProjId(projId);
    try {
      const resp = await fetch('/api/ai/structure-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: proj.title,
          technologies: proj.technologies,
          rawDescription: proj.description
        })
      });
      if (resp.ok) {
        const json = await resp.json();
        if (json.formattedDescription) {
          setStructuredProjectResult({
            id: projId,
            formattedDescription: json.formattedDescription,
            original: proj.description
          });
          return;
        }
      }
    } catch (e) {
      console.warn('Project structure error:', e);
    } finally {
      setStructuringProjId(null);
    }
  };

  // Experience Handlers
  const addExperienceItem = () => {
    const newId = `exp-${Date.now()}`;
    const newExp = {
      id: newId,
      company: '',
      role: '',
      dates: '',
      location: '',
      description: ''
    };
    onChange({
      ...data,
      experience: [newExp, ...data.experience]
    });
    setExpandedExpId(newId);
  };

  const updateExperienceItem = (id: string, field: string, value: string) => {
    const updated = data.experience.map(exp => {
      if ((exp.id || '') === id) {
        return { ...exp, [field]: value };
      }
      return exp;
    });
    onChange({ ...data, experience: updated });
  };

  const removeExperienceItem = (id: string) => {
    const updated = data.experience.filter(exp => (exp.id || '') !== id);
    onChange({ ...data, experience: updated });
    if (expandedExpId === id) {
      setExpandedExpId(updated[0]?.id || null);
    }
  };

  // Education Handlers
  const addEducationItem = () => {
    const newId = `edu-${Date.now()}`;
    const newEdu = {
      id: newId,
      school: '',
      degree: '',
      year: '',
      gpa: '',
      coursework: ''
    };
    onChange({
      ...data,
      education: [...data.education, newEdu]
    });
    setExpandedEduId(newId);
  };

  const updateEducationItem = (id: string, field: string, value: string) => {
    const updated = data.education.map(edu => {
      if ((edu.id || '') === id) {
        return { ...edu, [field]: value };
      }
      return edu;
    });
    onChange({ ...data, education: updated });
  };

  const removeEducationItem = (id: string) => {
    const updated = data.education.filter(edu => (edu.id || '') !== id);
    onChange({ ...data, education: updated });
    if (expandedEduId === id) {
      setExpandedEduId(updated[0]?.id || null);
    }
  };

  // Project Handlers
  const addProjectItem = () => {
    const newId = `proj-${Date.now()}`;
    const newProj = {
      id: newId,
      title: '',
      technologies: '',
      description: '',
      url: ''
    };
    onChange({
      ...data,
      projects: [...data.projects, newProj]
    });
    setExpandedProjId(newId);
  };

  const updateProjectItem = (id: string, field: string, value: string) => {
    const updated = data.projects.map(proj => {
      if ((proj.id || '') === id) {
        return { ...proj, [field]: value };
      }
      return proj;
    });
    onChange({ ...data, projects: updated });
  };

  const removeProjectItem = (id: string) => {
    const updated = data.projects.filter(proj => (proj.id || '') !== id);
    onChange({ ...data, projects: updated });
    if (expandedProjId === id) {
      setExpandedProjId(updated[0]?.id || null);
    }
  };

  const currentStep = steps[activeStep];

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f9fa] text-slate-900 pb-32 w-full max-w-full overflow-x-hidden">
      
      {/* ===================================================================== */}
      {/* 1. TOP HORIZONTAL STEPPER SLIDER (Exact GoResume Mobile Navigation) */}
      {/* ===================================================================== */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs w-full max-w-full">
        <div 
          ref={stepperRef}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 py-2.5 scroll-smooth"
        >
          {steps.map((st, idx) => {
            const Icon = st.icon;
            const isActive = idx === activeStep;
            const isCompleted = st.isCompleted;

            return (
              <WaterButton
                key={st.id}
                ref={el => { stepButtonRefs.current[idx] = el; }}
                type="button"
                onClick={() => {
                  setActiveStep(idx);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`h-8 px-3.5 rounded-full text-xs font-semibold shrink-0 transition-all flex items-center gap-1.5 cursor-pointer select-none ${
                  isActive
                    ? 'bg-[#FF5400] text-white font-bold shadow-xs scale-102 ring-2 ring-[#FF5400]/20'
                    : isCompleted
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/90 hover:bg-emerald-100/70'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {isCompleted && !isActive ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[3]" />
                ) : (
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                )}
                <span>{st.title}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-white ml-0.5 animate-pulse" />
                )}
              </WaterButton>
            );
          })}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. RESUME STRENGTH & ACTION HEADER BANNER */}
      {/* ===================================================================== */}
      <div className="mx-4 mt-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F9E2E1] text-[#FF5400] flex items-center justify-center font-black text-xs border border-[#FF5400]/25 shadow-2xs">
              {score}%
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-slate-900">Resume Strength</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                  {currentStep.bonus}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Step {activeStep + 1} of {steps.length}: {currentStep.fullTitle}
              </p>
            </div>
          </div>

          {/* Quick Preview Toggle Button */}
          <WaterButton
            type="button"
            onClick={onOpenPreview}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F9E2E1] hover:bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/35 text-xs font-bold transition-all active:scale-95 cursor-pointer shrink-0 shadow-2xs"
            title="Preview Resume"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </WaterButton>
        </div>

        {/* Animated Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-[#FF5400] to-emerald-500 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${Math.max(12, Math.min(score, 100))}%` }}
          />
        </div>

        {/* Helpful Tip */}
        <p className="text-[11px] text-slate-500 leading-relaxed flex items-start gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
          <span>{currentStep.tip}</span>
        </p>
      </div>

      {/* ===================================================================== */}
      {/* 3. STEP CONTENT FORM BODY (Accurate GoResume Spacing & Sizing) */}
      {/* ===================================================================== */}
      <div className="px-4 pt-3 pb-6 space-y-4 max-w-xl mx-auto w-full">

        {/* ------------------------------------------------------------------- */}
        {/* STEP 0: PERSONAL DETAILS */}
        {/* ------------------------------------------------------------------- */}
        {activeStep === 0 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            
            {/* Avatar & Photo Support Box */}
            <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
              <div className="flex items-center gap-3.5">
                {/* Circular Avatar */}
                <div className="relative w-16 h-16 rounded-full bg-[#F9E2E1] text-[#FF5400] font-black text-xl flex items-center justify-center shrink-0 border border-[#FF5400]/25 overflow-hidden shadow-2xs">
                  {data.personal?.photoUrl && supportsPhoto ? (
                    <img src={data.personal.photoUrl} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span>{initials}</span>
                  )}
                </div>

                {/* Status & Upload Link */}
                <div className="flex-1 min-w-0 space-y-1">
                  {supportsPhoto ? (
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-[#FF5400]" />
                        Template supports Photo
                      </span>
                      <div className="flex items-center gap-2.5">
                        <label className="text-xs font-bold text-[#FF5400] hover:underline cursor-pointer flex items-center gap-1">
                          <Upload className="w-3 h-3" />
                          <span>{data.personal?.photoUrl ? 'Change Photo' : 'Upload Photo'}</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onload = (ev) => {
                                  if (ev.target?.result) updatePersonal('photoUrl', ev.target.result as string);
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                        {data.personal?.photoUrl && (
                          <WaterButton
                            type="button"
                            onClick={() => updatePersonal('photoUrl', '')}
                            className="text-xs font-semibold text-rose-500 hover:text-rose-700"
                          >
                            Remove
                          </WaterButton>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span>Template does not use Photo</span>
                      </div>
                      <p className="text-[11px] text-slate-500">Standard clean ATS text format.</p>
                    </div>
                  )}

                  <WaterButton
                    type="button"
                    onClick={onOpenTemplateGallery}
                    className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#FF5400] transition-colors pt-0.5"
                  >
                    <Edit3 className="w-3 h-3 text-slate-400" />
                    <span>Switch Template ({selectedTemplate.name})</span>
                  </WaterButton>
                </div>
              </div>
            </div>

            {/* Form Inputs (Exact GoResume classes) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
              
              {/* Job Title */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-normal text-[#4B4E5A]">
                    Job Title <span className="text-rose-500">*</span>
                  </label>
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                    +8%
                  </span>
                </div>
                <input
                  type="text"
                  value={data.personal?.title || ''}
                  onChange={(e) => updatePersonal('title', e.target.value)}
                  placeholder="add your job title"
                  className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400] transition-all shadow-2xs"
                />
              </div>

              {/* First Name & Last Name (Responsive grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">
                    First Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => handleNameUpdate(e.target.value, lastName)}
                    placeholder="First Name"
                    className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400] transition-all shadow-2xs"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">
                    Last Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => handleNameUpdate(firstName, e.target.value)}
                    placeholder="Last Name"
                    className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400] transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">
                    Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={data.personal?.email || ''}
                      onChange={(e) => updatePersonal('email', e.target.value)}
                      placeholder="add your email"
                      className="w-full h-12 rounded-[12px] border border-slate-200 bg-white pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400] transition-all shadow-2xs"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-normal text-[#4B4E5A]">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                      +4%
                    </span>
                  </div>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      value={data.personal?.phone || ''}
                      onChange={(e) => updatePersonal('phone', e.target.value)}
                      placeholder="add phone number"
                      className="w-full h-12 rounded-[12px] border border-slate-200 bg-white pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400] transition-all shadow-2xs"
                    />
                  </div>
                </div>
              </div>

              {/* Location (City) */}
              <div>
                <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">City, Country</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={data.personal?.location || ''}
                    onChange={(e) => updatePersonal('location', e.target.value)}
                    placeholder="e.g. San Francisco, USA"
                    className="w-full h-12 rounded-[12px] border border-slate-200 bg-white pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400] transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Online Social Links */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Social & Web Links</span>

                <div className="space-y-2.5">
                  <div className="relative">
                    <Linkedin className="w-4 h-4 text-[#0077b5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="url"
                      value={data.personal?.linkedin || ''}
                      onChange={(e) => updatePersonal('linkedin', e.target.value)}
                      placeholder="linkedin.com/in/username"
                      className="w-full h-11 rounded-[12px] border border-slate-200 bg-white pl-10 pr-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                    />
                  </div>

                  <div className="relative">
                    <Github className="w-4 h-4 text-slate-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="url"
                      value={data.personal?.github || ''}
                      onChange={(e) => updatePersonal('github', e.target.value)}
                      placeholder="github.com/username"
                      className="w-full h-11 rounded-[12px] border border-slate-200 bg-white pl-10 pr-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                    />
                  </div>

                  <div className="relative">
                    <Globe className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="url"
                      value={data.personal?.portfolio || ''}
                      onChange={(e) => updatePersonal('portfolio', e.target.value)}
                      placeholder="portfolio website url"
                      className="w-full h-11 rounded-[12px] border border-slate-200 bg-white pl-10 pr-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* STEP 1: PROFESSIONAL SUMMARY */}
        {/* ------------------------------------------------------------------- */}
        {activeStep === 1 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Professional Summary</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Brief 2-4 sentence career overview</p>
                </div>

                <WaterButton
                  type="button"
                  onClick={generateAiSummary}
                  disabled={isGeneratingSummary}
                  className="px-3.5 py-1.5 bg-[#FF5400] hover:bg-[#e04800] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  {isGeneratingSummary ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>AI Enhance</span>
                </WaterButton>
              </div>

              {/* Textarea */}
              <div className="relative">
                <textarea
                  rows={5}
                  value={data.summary || ''}
                  onChange={(e) => onChange({ ...data, summary: e.target.value })}
                  placeholder="Results-driven professional with proven expertise in building robust applications, improving operational metrics, and driving product innovation..."
                  className="w-full p-3.5 bg-white border border-slate-200 rounded-[12px] text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400] transition-all leading-relaxed shadow-2xs"
                />
                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1 px-1">
                  <span>Recommended: 200–400 characters</span>
                  <span className={(data.summary?.length || 0) > 600 ? 'text-amber-600 font-bold' : ''}>
                    {data.summary?.length || 0} characters
                  </span>
                </div>
              </div>

              {/* Suggested Starters */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Quick Starters (Tap to use)</span>
                <div className="space-y-2">
                  {[
                    "Results-oriented engineer with deep expertise in scalable architecture and high-availability systems.",
                    "Frontend specialist passionate about crafting fluid, accessible user interfaces with modern web tech.",
                    "Technical leader with track record of mentoring engineering squads and accelerating delivery cycles."
                  ].map((starter, sIdx) => (
                    <WaterButton
                      key={sIdx}
                      type="button"
                      onClick={() => onChange({ ...data, summary: starter })}
                      className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-[#FF5400]/50 hover:bg-[#F9E2E1]/50 text-xs text-slate-700 transition-all flex items-start gap-2 cursor-pointer shadow-2xs"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#FF5400] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{starter}</span>
                    </WaterButton>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* STEP 2: WORK EXPERIENCE */}
        {/* ------------------------------------------------------------------- */}
        {activeStep === 2 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            
            {/* List of Accordion Experience Cards */}
            <div className="space-y-3">
              {data.experience.map((exp, idx) => {
                const expId = exp.id || `exp-${idx}`;
                const isExpanded = expandedExpId === expId;

                return (
                  <div 
                    key={expId}
                    className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden transition-all"
                  >
                    {/* Accordion Header */}
                    <div 
                      onClick={() => setExpandedExpId(isExpanded ? null : expId)}
                      className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-[#F9E2E1] text-[#FF5400] flex items-center justify-center font-bold text-xs shrink-0 border border-[#FF5400]/25 shadow-2xs">
                          #{idx + 1}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-[15px] font-semibold text-slate-900 truncate">
                            {exp.role || 'Job Title'}
                          </h4>
                          <p className="text-xs text-slate-500 truncate">
                            {exp.company || 'Employer'} • {exp.dates || 'Dates'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <WaterButton
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeExperienceItem(expId);
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                          title="Delete role"
                        >
                          <Trash2 className="w-4 h-4" />
                        </WaterButton>
                        <div className="text-slate-400">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>

                    {/* Accordion Body */}
                    {isExpanded && (
                      <div className="p-4 pt-1 border-t border-slate-100 space-y-3.5 bg-slate-50/50">
                        <div>
                          <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">
                            Job Title <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={exp.role || ''}
                            onChange={(e) => updateExperienceItem(expId, 'role', e.target.value)}
                            placeholder="e.g. Senior Software Engineer"
                            className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400]"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">
                            Employer <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={exp.company || ''}
                            onChange={(e) => updateExperienceItem(expId, 'company', e.target.value)}
                            placeholder="e.g. Google, Stripe"
                            className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400]"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">City</label>
                          <input
                            type="text"
                            value={exp.location || ''}
                            onChange={(e) => updateExperienceItem(expId, 'location', e.target.value)}
                            placeholder="your city"
                            className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400]"
                          />
                        </div>

                        {/* Dates with Currently here checkbox */}
                        <div className="space-y-2">
                          <label className="block text-xs font-normal text-[#4B4E5A]">Dates of Employment</label>
                          <input
                            type="text"
                            value={exp.dates || ''}
                            onChange={(e) => updateExperienceItem(expId, 'dates', e.target.value)}
                            placeholder="e.g. May 2021 - Present"
                            className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                          />

                          <label className="flex items-center gap-2 mt-1 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={Boolean(exp.dates && exp.dates.toLowerCase().includes('present'))}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  updateExperienceItem(expId, 'dates', exp.dates ? `${exp.dates.split('-')[0].trim()} - Present` : '2023 - Present');
                                } else {
                                  updateExperienceItem(expId, 'dates', exp.dates.replace(/\s*-\s*Present/i, ''));
                                }
                              }}
                              className="h-4 w-4 rounded border-slate-300 text-[#FF5400] focus:ring-[#FF5400]"
                            />
                            <span className="text-xs text-[#4B4E5A]">Currently here</span>
                          </label>
                        </div>

                        {/* Description */}
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="block text-xs font-normal text-[#4B4E5A]">Description</label>
                            <WaterButton
                              type="button"
                              onClick={() => handleEnhanceExperience(expId)}
                              disabled={enhancingExpId === expId || !exp.description?.trim()}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F9E2E1] hover:bg-[#F9E2E1] text-[#FF5400] text-[11px] font-bold border border-[#FF5400]/35 transition-all active:scale-95 disabled:opacity-40 cursor-pointer"
                              title="Enhance bullet points into Google XYZ action verbs"
                            >
                              {enhancingExpId === expId ? (
                                <RefreshCw className="w-3 h-3 animate-spin text-[#FF5400]" />
                              ) : (
                                <Sparkles className="w-3 h-3 text-[#FF5400]" />
                              )}
                              <span>Enhance Bullets</span>
                            </WaterButton>
                          </div>
                          <textarea
                            rows={4}
                            value={exp.description || ''}
                            onChange={(e) => updateExperienceItem(expId, 'description', e.target.value)}
                            placeholder="• Built distributed microservices serving production traffic&#10;• Optimized database indexing to reduce query response times"
                            className="w-full p-3.5 bg-white border border-slate-200 rounded-[12px] text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] leading-relaxed shadow-2xs"
                          />

                          {/* Grounded Bullet Enhancement Diff Card */}
                          {enhancedExpBullets?.id === expId && (
                            <div className="mt-2.5 p-3 rounded-xl bg-[#F9E2E1]/80 border border-[#FF5400]/35 space-y-2 animate-in fade-in duration-150">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-black flex items-center gap-1">
                                  <Sparkles className="w-3.5 h-3.5 text-[#FF5400]" />
                                  <span>Grounded AI Enhancement</span>
                                </span>
                                <span className="text-[10px] text-[#FF5400] font-semibold bg-[#F9E2E1]/70 px-1.5 py-0.2 rounded-full">Zero Invented Facts</span>
                              </div>
                              <div className="p-2.5 rounded-lg bg-white border border-[#FF5400]/25 text-xs text-slate-800 font-medium whitespace-pre-line leading-relaxed shadow-2xs">
                                {enhancedExpBullets.appliedText}
                              </div>
                              <div className="flex items-center justify-end gap-2 pt-1">
                                <WaterButton
                                  type="button"
                                  onClick={() => setEnhancedExpBullets(null)}
                                  className="px-3 py-1 text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
                                >
                                  Dismiss
                                </WaterButton>
                                <WaterButton
                                  type="button"
                                  onClick={() => {
                                    updateExperienceItem(expId, 'description', enhancedExpBullets.appliedText);
                                    setEnhancedExpBullets(null);
                                  }}
                                  className="px-3.5 py-1.5 bg-[#FF5400] text-white text-xs font-bold rounded-lg shadow-xs hover:bg-[#e04800] active:scale-95 cursor-pointer"
                                >
                                  Apply to Experience
                                </WaterButton>
                              </div>
                            </div>
                          )}
                        </div>

                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Add Experience Button */}
            <WaterButton
              type="button"
              onClick={addExperienceItem}
              className="w-full h-12 border-2 border-dashed border-[#FF5400]/35 text-[#FF5400] rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#F9E2E1] transition-all cursor-pointer shadow-2xs active:scale-98"
            >
              <Plus className="w-4 h-4" />
              <span>Add Work Experience</span>
            </WaterButton>

          </div>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* STEP 3: EDUCATION */}
        {/* ------------------------------------------------------------------- */}
        {activeStep === 3 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            
            <div className="space-y-3">
              {data.education.map((edu, idx) => {
                const eduId = edu.id || `edu-${idx}`;
                const isExpanded = expandedEduId === eduId;

                return (
                  <div 
                    key={eduId}
                    className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden transition-all"
                  >
                    <div 
                      onClick={() => setExpandedEduId(isExpanded ? null : eduId)}
                      className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-[#F9E2E1] text-[#FF5400] flex items-center justify-center font-bold text-xs shrink-0 border border-[#FF5400]/25 shadow-2xs">
                          #{idx + 1}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-[15px] font-semibold text-slate-900 truncate">
                            {edu.degree || 'Degree'}
                          </h4>
                          <p className="text-xs text-slate-500 truncate">
                            {edu.school || 'School / University'} • {edu.year || 'Year'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <WaterButton
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeEducationItem(eduId);
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                          title="Delete degree"
                        >
                          <Trash2 className="w-4 h-4" />
                        </WaterButton>
                        <div className="text-slate-400">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-4 pt-1 border-t border-slate-100 space-y-3.5 bg-slate-50/50">
                        <div>
                          <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">
                            School / University <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={edu.school || ''}
                            onChange={(e) => updateEducationItem(eduId, 'school', e.target.value)}
                            placeholder="e.g. Stanford University"
                            className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">
                            Degree <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={edu.degree || ''}
                            onChange={(e) => updateEducationItem(eduId, 'degree', e.target.value)}
                            placeholder="e.g. B.S. in Computer Science"
                            className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-3">
                          <div>
                            <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">Graduation Year</label>
                            <input
                              type="text"
                              value={edu.year || ''}
                              onChange={(e) => updateEducationItem(eduId, 'year', e.target.value)}
                              placeholder="e.g. 2024"
                              className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                            />
                          </div>

                          <div>
                            <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">Score / CGPA</label>
                            <input
                              type="text"
                              value={edu.gpa || ''}
                              onChange={(e) => updateEducationItem(eduId, 'gpa', e.target.value)}
                              placeholder="e.g. 3.9 / 4.0 or First Class"
                              className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <WaterButton
              type="button"
              onClick={addEducationItem}
              className="w-full h-12 border-2 border-dashed border-[#FF5400]/35 text-[#FF5400] rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#F9E2E1] transition-all cursor-pointer shadow-2xs active:scale-98"
            >
              <Plus className="w-4 h-4" />
              <span>Add Education</span>
            </WaterButton>

          </div>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* STEP 4: SKILLS (with GoResume 5-Level Proficiency) */}
        {/* ------------------------------------------------------------------- */}
        {activeStep === 4 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
              
              <div>
                <h4 className="text-sm font-bold text-slate-900">Add Technical & Core Skills</h4>
                <p className="text-xs text-slate-500 mt-0.5">Recruiter ATS engines score matching skills against job briefs</p>
              </div>

              {/* Input row */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newSkillInput}
                  onChange={(e) => setNewSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addSkill(newSkillInput);
                    }
                  }}
                  placeholder="e.g. React, Next.js, Python"
                  className="flex-1 h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] focus:ring-1 focus:ring-[#FF5400]"
                />
                <WaterButton
                  type="button"
                  onClick={() => addSkill(newSkillInput)}
                  className="h-12 px-5 bg-[#FF5400] hover:bg-[#e04800] text-white rounded-xl font-bold text-xs shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  Add
                </WaterButton>
              </div>

              {/* GoResume 5-Level Proficiency Pills (Exact chunk 3114) */}
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-normal text-[#4B4E5A]">
                    Proficiency Level — <span className="font-bold text-[#FF5400]">{newSkillLevel}</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {SKILL_PROFICIENCY_LEVELS.map((level) => {
                    const isSelected = newSkillLevel === level.label;
                    return (
                      <WaterButton
                        key={level.label}
                        type="button"
                        onClick={() => setNewSkillLevel(level.label)}
                        className={`h-8 flex-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-500 text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {level.label}
                      </WaterButton>
                    );
                  })}
                </div>
              </div>

              {/* Active Skills List */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Current Skills ({currentSkillsList.length})</span>
                  {currentSkillsList.length >= 8 && (
                    <span className="text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> ATS Optimal
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {currentSkillsList.map((skill, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-[#F9E2E1] text-[#FF5400] text-xs font-bold flex items-center gap-2 border border-[#FF5400]/35 shadow-2xs"
                    >
                      <span>{skill}</span>
                      <WaterButton 
                        type="button" 
                        onClick={() => removeSkill(skill)}
                        className="text-[#FF5400] hover:text-rose-600 font-bold transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </WaterButton>
                    </span>
                  ))}
                  {currentSkillsList.length === 0 && (
                    <p className="text-xs text-slate-400 italic py-2">
                      No skills added yet. Use the input above or tap recommended skills below.
                    </p>
                  )}
                </div>
              </div>

              {/* Recommended Skills Pills */}
              {suggestedSkills.length > 0 && (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Recommended for your profile (Tap + to add)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestedSkills.slice(0, 10).map((skill, idx) => (
                      <WaterButton
                        key={idx}
                        type="button"
                        onClick={() => addSkill(skill)}
                        className="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-[#F9E2E1] text-slate-700 hover:text-[#FF5400] border border-slate-200 hover:border-[#FF5400]/35 text-xs font-medium flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <Plus className="w-3 h-3 text-[#FF5400]" />
                        <span>{skill}</span>
                      </WaterButton>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* STEP 5: PROJECTS */}
        {/* ------------------------------------------------------------------- */}
        {activeStep === 5 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            
            <div className="space-y-3">
              {data.projects.map((proj, idx) => {
                const projId = proj.id || `proj-${idx}`;
                const isExpanded = expandedProjId === projId;

                return (
                  <div 
                    key={projId}
                    className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden transition-all"
                  >
                    <div 
                      onClick={() => setExpandedProjId(isExpanded ? null : projId)}
                      className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-[#F9E2E1] text-[#FF5400] flex items-center justify-center font-bold text-xs shrink-0 border border-[#FF5400]/25 shadow-2xs">
                          #{idx + 1}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-[15px] font-semibold text-slate-900 truncate">
                            {proj.title || 'Project Title'}
                          </h4>
                          <p className="text-xs text-slate-500 truncate">
                            {proj.technologies || 'Technologies used'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <WaterButton
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeProjectItem(projId);
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                          title="Delete project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </WaterButton>
                        <div className="text-slate-400">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-4 pt-1 border-t border-slate-100 space-y-3.5 bg-slate-50/50">
                        <div>
                          <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">Project Title</label>
                          <input
                            type="text"
                            value={proj.title || ''}
                            onChange={(e) => updateProjectItem(projId, 'title', e.target.value)}
                            placeholder="e.g. AI Workflow Platform"
                            className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">Technologies Used</label>
                          <input
                            type="text"
                            value={proj.technologies || ''}
                            onChange={(e) => updateProjectItem(projId, 'technologies', e.target.value)}
                            placeholder="e.g. React, Next.js, Node.js, PostgreSQL"
                            className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-normal text-[#4B4E5A]">Project Link / URL</label>
                          <input
                            type="url"
                            value={proj.url || ''}
                            onChange={(e) => updateProjectItem(projId, 'url', e.target.value)}
                            placeholder="https://github.com/..."
                            className="w-full h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400]"
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="block text-xs font-normal text-[#4B4E5A]">Description & Deliverables</label>
                            <WaterButton
                              type="button"
                              onClick={() => handleStructureProject(projId)}
                              disabled={structuringProjId === projId || !proj.description?.trim()}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F9E2E1] hover:bg-[#F9E2E1] text-[#FF5400] text-[11px] font-bold border border-[#FF5400]/35 transition-all active:scale-95 disabled:opacity-40 cursor-pointer"
                              title="Structure into Problem, Implementation, and Outcome"
                            >
                              {structuringProjId === projId ? (
                                <RefreshCw className="w-3 h-3 animate-spin text-[#FF5400]" />
                              ) : (
                                <Sparkles className="w-3 h-3 text-[#FF5400]" />
                              )}
                              <span>Structure with AI</span>
                            </WaterButton>
                          </div>
                          <textarea
                            rows={3}
                            value={proj.description || ''}
                            onChange={(e) => updateProjectItem(projId, 'description', e.target.value)}
                            placeholder="Describe what problem you solved, technical architecture, and key deliverables..."
                            className="w-full p-3.5 bg-white border border-slate-200 rounded-[12px] text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] leading-relaxed shadow-2xs"
                          />

                          {/* Grounded Project Structure Diff Card */}
                          {structuredProjectResult?.id === projId && (
                            <div className="mt-2.5 p-3 rounded-xl bg-[#F9E2E1]/80 border border-[#FF5400]/35 space-y-2 animate-in fade-in duration-150">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-black flex items-center gap-1">
                                  <Sparkles className="w-3.5 h-3.5 text-[#FF5400]" />
                                  <span>Structured Project Overview</span>
                                </span>
                                <span className="text-[10px] text-[#FF5400] font-semibold bg-[#F9E2E1]/70 px-1.5 py-0.2 rounded-full">Grounded & Verified</span>
                              </div>
                              <div className="p-2.5 rounded-lg bg-white border border-[#FF5400]/25 text-xs text-slate-800 font-medium whitespace-pre-line leading-relaxed shadow-2xs">
                                {structuredProjectResult.formattedDescription}
                              </div>
                              <div className="flex items-center justify-end gap-2 pt-1">
                                <WaterButton
                                  type="button"
                                  onClick={() => setStructuredProjectResult(null)}
                                  className="px-3 py-1 text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
                                >
                                  Dismiss
                                </WaterButton>
                                <WaterButton
                                  type="button"
                                  onClick={() => {
                                    updateProjectItem(projId, 'description', structuredProjectResult.formattedDescription);
                                    setStructuredProjectResult(null);
                                  }}
                                  className="px-3.5 py-1.5 bg-[#FF5400] text-white text-xs font-bold rounded-lg shadow-xs hover:bg-[#e04800] active:scale-95 cursor-pointer"
                                >
                                  Apply to Project
                                </WaterButton>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <WaterButton
              type="button"
              onClick={addProjectItem}
              className="w-full h-12 border-2 border-dashed border-[#FF5400]/35 text-[#FF5400] rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#F9E2E1] transition-all cursor-pointer shadow-2xs active:scale-98"
            >
              <Plus className="w-4 h-4" />
              <span>Add Standout Project</span>
            </WaterButton>

          </div>
        )}

        {/* ------------------------------------------------------------------- */}
        {/* STEP 6: CERTIFICATIONS */}
        {/* ------------------------------------------------------------------- */}
        {activeStep === 6 && (
          <div className="space-y-4 animate-in fade-in duration-200 w-full min-w-0 max-w-full">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4 w-full min-w-0 max-w-full overflow-hidden">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#F9E2E1] text-[#FF5400] flex items-center justify-center font-bold text-sm shrink-0 border border-[#FF5400]/25 shadow-2xs">
                    <Award className="w-5 h-5 text-[#FF5400]" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 truncate">Certifications & Honors</h4>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">Verified credentials highlight specialized skills</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F9E2E1] text-[#FF5400] border border-[#FF5400]/35 shrink-0">
                  {(data.certifications || []).length} added
                </span>
              </div>

              {/* Add certification input row */}
              <div className="flex items-center gap-2 w-full min-w-0">
                <input
                  type="text"
                  value={newCertInput}
                  onChange={(e) => setNewCertInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const clean = newCertInput.trim();
                      if (clean) {
                        const updated = [...(data.certifications || []), clean];
                        onChange({ ...data, certifications: updated });
                        setNewCertInput('');
                      }
                    }
                  }}
                  placeholder="e.g. AWS Solutions Architect, PMP..."
                  className="flex-1 min-w-0 h-12 rounded-[12px] border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#FF5400] shadow-2xs"
                />
                <WaterButton
                  type="button"
                  onClick={() => {
                    const clean = newCertInput.trim();
                    if (clean) {
                      const updated = [...(data.certifications || []), clean];
                      onChange({ ...data, certifications: updated });
                      setNewCertInput('');
                    }
                  }}
                  className="h-12 px-4 sm:px-5 bg-[#FF5400] hover:bg-[#e04800] text-white rounded-xl font-bold text-xs shadow-xs transition-all active:scale-95 cursor-pointer shrink-0"
                >
                  Add
                </WaterButton>
              </div>

              {/* List of Certifications */}
              <div className="space-y-2 pt-1 w-full min-w-0">
                {(data.certifications || []).map((cert, idx) => (
                  <div 
                    key={idx}
                    className="p-3 bg-white border border-slate-200 hover:border-[#FF5400]/35 rounded-xl flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 shadow-2xs transition-all w-full min-w-0"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <Award className="w-4 h-4 text-[#FF5400] shrink-0" />
                      <input
                        type="text"
                        value={cert}
                        onChange={(e) => {
                          const updated = [...(data.certifications || [])];
                          updated[idx] = e.target.value;
                          onChange({ ...data, certifications: updated });
                        }}
                        className="w-full min-w-0 bg-transparent text-xs font-semibold text-slate-900 focus:outline-none focus:bg-slate-50 rounded px-1.5 py-0.5"
                      />
                    </div>
                    <WaterButton
                      type="button"
                      onClick={() => {
                        const updated = (data.certifications || []).filter((_, i) => i !== idx);
                        onChange({ ...data, certifications: updated });
                      }}
                      className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                      title="Remove certificate"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </WaterButton>
                  </div>
                ))}
                {(data.certifications || []).length === 0 && (
                  <div className="p-4 text-center rounded-xl border border-dashed border-slate-200 bg-slate-50/50 space-y-1">
                    <p className="text-xs font-semibold text-slate-600">No certifications added yet</p>
                    <p className="text-[11px] text-slate-400">Type above or tap a popular credential below.</p>
                  </div>
                )}
              </div>

              {/* Popular Recommendations */}
              <div className="pt-3 border-t border-slate-100 space-y-2.5 w-full min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Popular Recommendations
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">Tap to add</span>
                </div>
                <div className="space-y-1.5 w-full min-w-0">
                  {[
                    'AWS Certified Solutions Architect',
                    'Certified Kubernetes Administrator (CKA)',
                    'Google Cloud Professional Architect',
                    'Project Management Professional (PMP)',
                    'Microsoft Certified: Azure Fundamentals',
                    'Meta Front-End Developer Certificate'
                  ].map((cand, idx) => {
                    const isAdded = (data.certifications || []).includes(cand);
                    return (
                      <WaterButton
                        key={idx}
                        type="button"
                        disabled={isAdded}
                        onClick={() => {
                          if (!isAdded) {
                            onChange({ ...data, certifications: [...(data.certifications || []), cand] });
                          }
                        }}
                        className={`w-full p-2.5 rounded-xl border text-xs font-medium flex items-center justify-between gap-2 transition-all cursor-pointer text-left ${
                          isAdded
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200 opacity-60 cursor-default'
                            : 'bg-slate-50/80 hover:bg-[#F9E2E1] text-slate-700 hover:text-[#FF5400] border-slate-200 hover:border-[#FF5400]/35 active:scale-[0.99]'
                        }`}
                      >
                        <span className="truncate flex-1 font-semibold">{cand}</span>
                        {isAdded ? (
                          <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 shrink-0">
                            <Check className="w-3.5 h-3.5" /> Added
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-[11px] font-bold text-[#FF5400] shrink-0">
                            <Plus className="w-3.5 h-3.5" /> Add
                          </span>
                        )}
                      </WaterButton>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* ===================================================================== */}
      {/* 4. STICKY BOTTOM ACTION BAR (Exact GoResume chunk 5822: w-full fixed z-30 inset-x-0 bottom-0) */}
      {/* ===================================================================== */}
      <div className="w-full fixed z-30 inset-x-0 bottom-0 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <div className="max-w-xl mx-auto flex flex-col space-y-2.5">
          
          {/* Stepper Dots & Step Counter */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5">
              {steps.map((st, idx) => (
                <WaterButton
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setActiveStep(idx);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`transition-all duration-200 cursor-pointer ${
                    idx === activeStep 
                      ? 'w-7 h-2 rounded-full bg-[#FF5400]' 
                      : st.isCompleted
                        ? 'w-2 h-2 rounded-full bg-emerald-500'
                        : 'w-2 h-2 rounded-full bg-slate-200 hover:bg-slate-300'
                  }`}
                  title={st.title}
                  aria-label={st.title}
                />
              ))}
            </div>

            <span className="text-[11px] font-bold text-slate-500">
              {activeStep + 1} of {steps.length}
            </span>
          </div>

          {/* Buttons Row */}
          <div className="flex items-center gap-2.5">
            {activeStep > 0 && (
              <WaterButton
                type="button"
                onClick={handleBack}
                className="h-12 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5 active:scale-95 transition-all shadow-2xs shrink-0 cursor-pointer"
                title="Previous Section"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </WaterButton>
            )}

            <WaterButton
              type="button"
              onClick={handleNext}
              className="flex-1 h-12 bg-[#FF5400] hover:bg-[#e04800] active:scale-98 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>
                {activeStep < steps.length - 1 
                  ? `Next: ${steps[activeStep + 1].title}` 
                  : 'Finish & Preview Resume'}
              </span>
              {activeStep < steps.length - 1 ? (
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
            </WaterButton>
          </div>

        </div>
      </div>

      {/* ===================================================================== */}
      {/* 5. GROUNDED AI SUMMARY VARIANTS MODAL / BOTTOM SHEET */}
      {/* ===================================================================== */}
      {isSummaryModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex flex-col justify-end sm:justify-center p-0 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-lg w-full mx-auto max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#F9E2E1] text-[#FF5400] flex items-center justify-center font-bold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Grounded AI Summary Options</h3>
                  <p className="text-[11px] text-slate-500">Fact-checked using your verified experience</p>
                </div>
              </div>
              <WaterButton
                type="button"
                onClick={() => setIsSummaryModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </WaterButton>
            </div>

            {/* Variants Body */}
            <div className="p-4 overflow-y-auto space-y-3 flex-1">
              {summaryVariants.map((v) => (
                <div
                  key={v.id}
                  className="p-4 rounded-xl border border-slate-200 hover:border-[#FF5400]/50 hover:bg-[#F9E2E1]/30 transition-all space-y-2.5 shadow-2xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{v.title}</span>
                    <div className="flex items-center gap-1">
                      {(v.highlights || []).slice(0, 2).map((h, i) => (
                        <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    {v.text}
                  </p>

                  <WaterButton
                    type="button"
                    onClick={() => {
                      onChange({ ...data, summary: v.text });
                      setIsSummaryModalOpen(false);
                    }}
                    className="w-full py-2 bg-[#FF5400] hover:bg-[#e04800] text-white text-xs font-bold rounded-xl shadow-xs transition-all active:scale-98 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply This Summary</span>
                  </WaterButton>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
              <WaterButton
                type="button"
                onClick={generateAiSummary}
                disabled={isGeneratingSummary}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingSummary ? 'animate-spin' : ''}`} />
                <span>Regenerate</span>
              </WaterButton>

              <WaterButton
                type="button"
                onClick={() => setIsSummaryModalOpen(false)}
                className="px-4 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Cancel
              </WaterButton>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
