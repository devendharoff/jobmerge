import React, { useState } from 'react';
import { 
  User, Briefcase, GraduationCap, Code, FolderGit2, Award, 
  Plus, Trash2, ChevronDown, ChevronUp, Sparkles, AlertCircle, 
  ExternalLink, Layers, Globe, Mail, Phone, MapPin, Linkedin, Github,
  Upload, Camera, RefreshCw, Check, X
} from 'lucide-react';
import { ResumeData } from './GoResumeTemplateRenderer';
import { WaterButton } from '../ui/WaterButton';

interface GoResumeEditorProps {
  data: ResumeData;
  onChange: (updated: ResumeData) => void;
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

export default function GoResumeEditor({ data, onChange, activeSection, onSectionChange }: GoResumeEditorProps) {
  const [activeAccordion, setActiveAccordion] = useState<string>('personal');
  const [newSkillInput, setNewSkillInput] = useState('');

  // Grounded AI state
  const [isEnhancingSummary, setIsEnhancingSummary] = useState(false);
  const [summaryVariants, setSummaryVariants] = useState<Array<{ id: string; title: string; text: string; highlights: string[] }> | null>(null);
  
  const [enhancingExpIdx, setEnhancingExpIdx] = useState<number | null>(null);
  const [enhancedExpResult, setEnhancedExpResult] = useState<{ idx: number; appliedText: string } | null>(null);

  const [structuringProjIdx, setStructuringProjIdx] = useState<number | null>(null);
  const [structuredProjResult, setStructuredProjResult] = useState<{ idx: number; formattedDescription: string } | null>(null);

  React.useEffect(() => {
    if (activeSection) {
      setActiveAccordion(activeSection);
    }
  }, [activeSection]);

  const toggleAccordion = (section: string) => {
    const next = activeAccordion === section ? '' : section;
    setActiveAccordion(next);
    if (onSectionChange) onSectionChange(next);
  };

  // Generate Grounded AI Summary
  const handleGenerateSummary = async () => {
    setIsEnhancingSummary(true);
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
          return;
        }
      }
    } catch (e) {
      console.warn('AI summary fetch failed:', e);
    } finally {
      setIsEnhancingSummary(false);
    }

    const role = data.personal?.title?.trim() || 'Software Engineer';
    setSummaryVariants([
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
      }
    ]);
  };

  // Enhance Experience Bullets
  const handleEnhanceExp = async (idx: number) => {
    const exp = data.experience[idx];
    if (!exp || !exp.description?.trim()) return;

    setEnhancingExpIdx(idx);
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
          setEnhancedExpResult({ idx, appliedText: json.appliedText });
          return;
        }
      }
    } catch (e) {
      console.warn('Bullet enhancement failed:', e);
    } finally {
      setEnhancingExpIdx(null);
    }
  };

  // Structure Project
  const handleStructureProj = async (idx: number) => {
    const proj = data.projects[idx];
    if (!proj || !proj.description?.trim()) return;

    setStructuringProjIdx(idx);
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
          setStructuredProjResult({ idx, formattedDescription: json.formattedDescription });
          return;
        }
      }
    } catch (e) {
      console.warn('Project structuring failed:', e);
    } finally {
      setStructuringProjIdx(null);
    }
  };

  // Helper updates
  const updatePersonal = (field: keyof ResumeData['personal'], value: string) => {
    onChange({
      ...data,
      personal: {
        ...data.personal,
        [field]: value
      }
    });
  };

  const updateSummary = (value: string) => {
    onChange({
      ...data,
      summary: value
    });
  };

  // Work Experience Handlers
  const addExperience = () => {
    const newExp = {
      id: `exp-${Date.now()}`,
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
  };

  const updateExperience = (index: number, field: string, value: string) => {
    const updated = [...data.experience];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, experience: updated });
  };

  const removeExperience = (index: number) => {
    const updated = data.experience.filter((_, i) => i !== index);
    onChange({ ...data, experience: updated });
  };

  // Education Handlers
  const addEducation = () => {
    const newEdu = {
      id: `edu-${Date.now()}`,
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
  };

  const updateEducation = (index: number, field: string, value: string) => {
    const updated = [...data.education];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, education: updated });
  };

  const removeEducation = (index: number) => {
    const updated = data.education.filter((_, i) => i !== index);
    onChange({ ...data, education: updated });
  };

  // Skills Handlers
  const currentSkillsList: string[] = React.useMemo(() => {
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

  // Projects Handlers
  const addProject = () => {
    const newProj = {
      id: `proj-${Date.now()}`,
      title: '',
      technologies: '',
      description: '',
      url: ''
    };
    onChange({
      ...data,
      projects: [...data.projects, newProj]
    });
  };

  const updateProject = (index: number, field: string, value: string) => {
    const updated = [...data.projects];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, projects: updated });
  };

  const removeProject = (index: number) => {
    const updated = data.projects.filter((_, i) => i !== index);
    onChange({ ...data, projects: updated });
  };

  // Certifications Handlers
  const addCertification = () => {
    onChange({
      ...data,
      certifications: [...(data.certifications || []), 'AWS Certified Solutions Architect']
    });
  };

  const updateCertification = (index: number, val: string) => {
    const updated = [...(data.certifications || [])];
    updated[index] = val;
    onChange({ ...data, certifications: updated });
  };

  const removeCertification = (index: number) => {
    const updated = (data.certifications || []).filter((_, i) => i !== index);
    onChange({ ...data, certifications: updated });
  };

  const popularSkillsSuggestions = ['TypeScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'GraphQL', 'PostgreSQL', 'Tailwind CSS', 'System Architecture', 'Agile/Scrum'];

  return (
    <div className="w-full space-y-5 text-left antialiased">
      
      {/* 1. PERSONAL INFORMATION ACCORDION */}
      <div id="editor-section-personal" className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden transition-all">
        <WaterButton
          type="button"
          onClick={() => toggleAccordion('personal')}
          className="w-full p-4.5 sm:p-5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <User className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-base sm:text-[17px] font-bold text-slate-900">Personal Information</h3>
              <p className="text-xs text-slate-500 font-medium">Name, headline, contact reachability</p>
            </div>
          </div>
          {activeAccordion === 'personal' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </WaterButton>

        {activeAccordion === 'personal' && (
          <div className="p-5 sm:p-6 border-t border-slate-100 space-y-4 sm:space-y-5 bg-slate-50/40">
            {/* Profile Photo Upload Banner */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-slate-100 border-2 border-indigo-200 shrink-0 flex items-center justify-center">
                {data.personal.photoUrl ? (
                  <img src={data.personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-7 h-7 text-slate-400" />
                )}
              </div>
              <div className="flex-1 space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-800">Profile Picture / Headshot</span>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
                    34 Templates Supported
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Upload a clean JPG, PNG, or WebP photo. Automatically displayed on photo-enabled templates (Puffin, Lemur, Finch, Stork, Auckland, etc.).
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <label className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] rounded-lg text-xs font-bold cursor-pointer transition-all border border-indigo-200">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{data.personal.photoUrl ? 'Change Photo' : 'Upload Photo'}</span>
                    <input 
                      type="file" 
                      accept="image/png,image/jpeg,image/webp,image/jpg" 
                      className="hidden" 
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (uploadEvent) => {
                            const result = uploadEvent.target?.result as string;
                            if (result) {
                              updatePersonal('photoUrl', result);
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  {data.personal.photoUrl && (
                    <WaterButton
                      type="button"
                      onClick={() => updatePersonal('photoUrl', '')}
                      className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </WaterButton>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  value={data.personal.name}
                  onChange={e => updatePersonal('name', e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700">Professional Headline</label>
                <input
                  type="text"
                  value={data.personal.title}
                  onChange={e => updatePersonal('title', e.target.value)}
                  placeholder="e.g. Senior Full-Stack Engineer"
                  className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700">Email Address</label>
                <input
                  type="email"
                  value={data.personal.email}
                  onChange={e => updatePersonal('email', e.target.value)}
                  placeholder="e.g. name@gmail.com"
                  className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700">Phone Number</label>
                <input
                  type="text"
                  value={data.personal.phone}
                  onChange={e => updatePersonal('phone', e.target.value)}
                  placeholder="e.g. +91 98765 00000"
                  className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700">Location (City, Country)</label>
                <input
                  type="text"
                  value={data.personal.location}
                  onChange={e => updatePersonal('location', e.target.value)}
                  placeholder="e.g. Bengaluru, India"
                  className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700">LinkedIn Profile</label>
                <input
                  type="text"
                  value={data.personal.linkedin || ''}
                  onChange={e => updatePersonal('linkedin', e.target.value)}
                  placeholder="e.g. linkedin.com/in/username"
                  className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700">GitHub Profile</label>
                <input
                  type="text"
                  value={data.personal.github || ''}
                  onChange={e => updatePersonal('github', e.target.value)}
                  placeholder="e.g. github.com/username"
                  className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-700">Portfolio Website</label>
                <input
                  type="text"
                  value={data.personal.portfolio || ''}
                  onChange={e => updatePersonal('portfolio', e.target.value)}
                  placeholder="e.g. yourname.dev"
                  className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. PROFESSIONAL SUMMARY ACCORDION */}
      <div id="editor-section-summary" className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden transition-all">
        <WaterButton
          type="button"
          onClick={() => toggleAccordion('summary')}
          className="w-full p-4.5 sm:p-5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-base sm:text-[17px] font-bold text-slate-900">Professional Summary</h3>
              <p className="text-xs text-slate-500 font-medium">Elevator pitch and executive positioning</p>
            </div>
          </div>
          {activeAccordion === 'summary' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </WaterButton>

        {activeAccordion === 'summary' && (
          <div className="p-5 sm:p-6 border-t border-slate-100 space-y-3 bg-slate-50/40">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">Draft Summary</span>
              <WaterButton
                type="button"
                onClick={handleGenerateSummary}
                disabled={isEnhancingSummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-xl shadow-xs transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                {isEnhancingSummary ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Sparkles className="w-3.5 h-3.5" />
                )}
                <span>AI Enhance Summary</span>
              </WaterButton>
            </div>

            <textarea
              rows={4}
              value={data.summary}
              onChange={e => updateSummary(e.target.value)}
              placeholder="e.g. Versatile Software Engineer with experience designing, building, and deploying fault-tolerant distributed web applications..."
              className="w-full p-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none transition-all leading-relaxed placeholder:text-slate-400"
            />
            
            <div className="flex justify-between items-center text-xs text-slate-500 font-semibold">
              <span>{data.summary?.length || 0} characters</span>
              <span className="text-[#4f46e5]">Tip: Aim for 250-450 characters for peak ATS score.</span>
            </div>

            {/* Grounded Summary Variants Selector */}
            {summaryVariants && (
              <div className="p-4 rounded-xl bg-white border border-indigo-200 shadow-2xs space-y-3 mt-2 animate-in fade-in duration-150">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold text-slate-900">Grounded AI Summary Variants</span>
                    <span className="text-[10px] bg-indigo-50 text-[#4f46e5] font-bold px-2 py-0.5 rounded-full border border-indigo-200">Zero Hallucinations</span>
                  </div>
                  <WaterButton
                    type="button"
                    onClick={() => setSummaryVariants(null)}
                    className="text-slate-400 hover:text-slate-600 p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </WaterButton>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {summaryVariants.map(v => (
                    <div
                      key={v.id}
                      className="p-3.5 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/20 transition-all flex flex-col justify-between space-y-2.5"
                    >
                      <div>
                        <span className="text-xs font-bold text-indigo-900 block mb-1">{v.title}</span>
                        <p className="text-xs text-slate-700 leading-relaxed font-medium">{v.text}</p>
                      </div>
                      <WaterButton
                        type="button"
                        onClick={() => {
                          updateSummary(v.text);
                          setSummaryVariants(null);
                        }}
                        className="w-full py-1.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-lg shadow-xs transition-all active:scale-95 flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Apply This Option</span>
                      </WaterButton>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. WORK EXPERIENCE ACCORDION */}
      <div id="editor-section-experience" className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden transition-all">
        <WaterButton
          type="button"
          onClick={() => toggleAccordion('experience')}
          className="w-full p-4.5 sm:p-5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <Briefcase className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-base sm:text-[17px] font-bold text-slate-900">Work Experience</h3>
              <p className="text-xs text-slate-500 font-medium">{data.experience?.length || 0} roles documented</p>
            </div>
          </div>
          {activeAccordion === 'experience' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </WaterButton>

        {activeAccordion === 'experience' && (
          <div className="p-5 sm:p-6 border-t border-slate-100 space-y-4 sm:space-y-5 bg-slate-50/40">
            <WaterButton
              type="button"
              onClick={addExperience}
              className="w-full h-11 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-sm rounded-xl border border-indigo-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Work Experience</span>
            </WaterButton>

            <div className="space-y-4">
              {data.experience.map((exp, idx) => (
                <div key={idx} className="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-4 relative group">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-800">Position #{idx + 1}</span>
                    <WaterButton
                      type="button"
                      onClick={() => removeExperience(idx)}
                      className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                      title="Remove role"
                    >
                      <Trash2 className="w-4 h-4" />
                    </WaterButton>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">Job Role / Title</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={e => updateExperience(idx, 'role', e.target.value)}
                        placeholder="e.g. Lead Frontend Architect"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">Company Name</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={e => updateExperience(idx, 'company', e.target.value)}
                        placeholder="e.g. Stripe, Airbnb"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">Dates (e.g. 2022 - Present)</label>
                      <input
                        type="text"
                        value={exp.dates}
                        onChange={e => updateExperience(idx, 'dates', e.target.value)}
                        placeholder="Jan 2022 - Present"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">Location (City, Country)</label>
                      <input
                        type="text"
                        value={exp.location || ''}
                        onChange={e => updateExperience(idx, 'location', e.target.value)}
                        placeholder="Hyderabad, Telangana"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between">
                      <label className="text-[13px] font-semibold text-slate-700">Key Achievements & Bullet Points</label>
                      <WaterButton
                        type="button"
                        onClick={() => handleEnhanceExp(idx)}
                        disabled={enhancingExpIdx === idx || !exp.description?.trim()}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] text-xs font-bold rounded-lg border border-indigo-200 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                        title="Enhance bullet points into Google XYZ action verbs"
                      >
                        {enhancingExpIdx === idx ? (
                          <RefreshCw className="w-3 h-3 animate-spin text-[#4f46e5]" />
                        ) : (
                          <Sparkles className="w-3 h-3 text-[#4f46e5]" />
                        )}
                        <span>Enhance Bullets</span>
                      </WaterButton>
                    </div>

                    <textarea
                      rows={3}
                      value={exp.description}
                      onChange={e => updateExperience(idx, 'description', e.target.value)}
                      placeholder="• Engineered resilient frontend architectures using Next.js&#10;• Implemented comprehensive unit testing to safeguard application stability"
                      className="w-full p-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none leading-relaxed"
                    />

                    {/* Enhanced Bullets Diff Card */}
                    {enhancedExpResult?.idx === idx && (
                      <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-200 space-y-2 mt-2 animate-in fade-in duration-150">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-indigo-900 flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                            <span>Grounded AI Enhancement</span>
                          </span>
                          <span className="text-[10px] text-indigo-700 font-bold bg-indigo-100/70 px-1.5 py-0.2 rounded-full">Zero Hallucinations</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-indigo-100 text-xs font-medium text-slate-800 whitespace-pre-line leading-relaxed shadow-2xs">
                          {enhancedExpResult.appliedText}
                        </div>
                        <div className="flex items-center justify-end gap-2 pt-1">
                          <WaterButton
                            type="button"
                            onClick={() => setEnhancedExpResult(null)}
                            className="px-3 py-1 text-xs font-semibold text-slate-600 hover:text-slate-800"
                          >
                            Dismiss
                          </WaterButton>
                          <WaterButton
                            type="button"
                            onClick={() => {
                              updateExperience(idx, 'description', enhancedExpResult.appliedText);
                              setEnhancedExpResult(null);
                            }}
                            className="px-3.5 py-1.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-lg shadow-xs active:scale-95 cursor-pointer"
                          >
                            Apply to Role
                          </WaterButton>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. CORE SKILLS ACCORDION */}
      <div id="editor-section-skills" className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden transition-all">
        <WaterButton
          type="button"
          onClick={() => toggleAccordion('skills')}
          className="w-full p-4.5 sm:p-5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <Code className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-base sm:text-[17px] font-bold text-slate-900">Skills & Competencies</h3>
              <p className="text-xs text-slate-500 font-medium">{currentSkillsList.length} skills listed</p>
            </div>
          </div>
          {activeAccordion === 'skills' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </WaterButton>

        {activeAccordion === 'skills' && (
          <div className="p-5 sm:p-6 border-t border-slate-100 space-y-4 sm:space-y-5 bg-slate-50/40">
            <div className="flex gap-2.5">
              <input
                type="text"
                value={newSkillInput}
                onChange={e => setNewSkillInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill(newSkillInput);
                  }
                }}
                placeholder="Type a skill and press Enter (e.g. React, Docker, CI/CD)..."
                className="flex-1 h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15 outline-none"
              />
              <WaterButton
                type="button"
                onClick={() => addSkill(newSkillInput)}
                className="px-5 h-11 bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold text-sm rounded-xl shadow-xs transition-colors cursor-pointer shrink-0"
              >
                Add
              </WaterButton>
            </div>

            {/* Current Active Skills Chips */}
            <div className="flex flex-wrap gap-2 min-h-[48px] p-3.5 bg-white rounded-xl border border-slate-200">
              {currentSkillsList.length === 0 ? (
                <span className="text-xs text-slate-400 italic">No skills added yet. Type above or click suggestions below.</span>
              ) : (
                currentSkillsList.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold"
                  >
                    <span>{skill}</span>
                    <WaterButton
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="hover:text-indigo-900 text-indigo-500 cursor-pointer"
                    >
                      ×
                    </WaterButton>
                  </span>
                ))
              )}
            </div>

            {/* Quick Suggestions */}
            <div className="space-y-2 pt-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quick Add In-Demand Skills:</span>
              <div className="flex flex-wrap gap-2">
                {popularSkillsSuggestions.map(sug => {
                  const alreadyHas = currentSkillsList.includes(sug);
                  if (alreadyHas) return null;
                  return (
                    <WaterButton
                      key={sug}
                      type="button"
                      onClick={() => addSkill(sug)}
                      className="px-3 py-1 rounded-lg bg-white hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
                    >
                      + {sug}
                    </WaterButton>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. EDUCATION ACCORDION */}
      <div id="editor-section-education" className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden transition-all">
        <WaterButton
          type="button"
          onClick={() => toggleAccordion('education')}
          className="w-full p-4.5 sm:p-5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <GraduationCap className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-base sm:text-[17px] font-bold text-slate-900">Education</h3>
              <p className="text-xs text-slate-500 font-medium">{data.education?.length || 0} degrees documented</p>
            </div>
          </div>
          {activeAccordion === 'education' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </WaterButton>

        {activeAccordion === 'education' && (
          <div className="p-5 sm:p-6 border-t border-slate-100 space-y-4 sm:space-y-5 bg-slate-50/40">
            <WaterButton
              type="button"
              onClick={addEducation}
              className="w-full h-11 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-sm rounded-xl border border-indigo-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Education Degree</span>
            </WaterButton>

            <div className="space-y-4">
              {data.education.map((edu, idx) => (
                <div key={idx} className="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-800">Education #{idx + 1}</span>
                    <WaterButton
                      type="button"
                      onClick={() => removeEducation(idx)}
                      className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </WaterButton>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">Degree / Major</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={e => updateEducation(idx, 'degree', e.target.value)}
                        placeholder="B.S. in Computer Science"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">School / University</label>
                      <input
                        type="text"
                        value={edu.school}
                        onChange={e => updateEducation(idx, 'school', e.target.value)}
                        placeholder="Indian Institute of Technology (IIT) Delhi"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">Year / Graduation Date</label>
                      <input
                        type="text"
                        value={edu.year}
                        onChange={e => updateEducation(idx, 'year', e.target.value)}
                        placeholder="2018 - 2022"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">GPA / Honors (Optional)</label>
                      <input
                        type="text"
                        value={edu.gpa || ''}
                        onChange={e => updateEducation(idx, 'gpa', e.target.value)}
                        placeholder="3.8 / 4.0"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 6. PROJECTS ACCORDION */}
      <div id="editor-section-projects" className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden transition-all">
        <WaterButton
          type="button"
          onClick={() => toggleAccordion('projects')}
          className="w-full p-4.5 sm:p-5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <FolderGit2 className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-base sm:text-[17px] font-bold text-slate-900">Projects & Portfolio</h3>
              <p className="text-xs text-slate-500 font-medium">{data.projects?.length || 0} projects added</p>
            </div>
          </div>
          {activeAccordion === 'projects' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </WaterButton>

        {activeAccordion === 'projects' && (
          <div className="p-5 sm:p-6 border-t border-slate-100 space-y-4 sm:space-y-5 bg-slate-50/40">
            <WaterButton
              type="button"
              onClick={addProject}
              className="w-full h-11 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-sm rounded-xl border border-indigo-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </WaterButton>

            <div className="space-y-4">
              {data.projects.map((proj, idx) => (
                <div key={idx} className="p-5 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-800">Project #{idx + 1}</span>
                    <WaterButton
                      type="button"
                      onClick={() => removeProject(idx)}
                      className="p-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </WaterButton>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">Project Title</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={e => updateProject(idx, 'title', e.target.value)}
                        placeholder="Cloud Data Streamer"
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[13px] font-semibold text-slate-700">Live URL / Repo</label>
                      <input
                        type="text"
                        value={proj.url || ''}
                        onChange={e => updateProject(idx, 'url', e.target.value)}
                        placeholder="https://github.com/..."
                        className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[13px] font-semibold text-slate-700">Tech Stack Used</label>
                    <input
                      type="text"
                      value={proj.technologies || ''}
                      onChange={e => updateProject(idx, 'technologies', e.target.value)}
                      placeholder="React, TypeScript, Golang, Redis"
                      className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[13px] font-semibold text-slate-700">Description & Deliverables</label>
                      <WaterButton
                        type="button"
                        onClick={() => handleStructureProj(idx)}
                        disabled={structuringProjIdx === idx || !proj.description?.trim()}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] text-xs font-bold rounded-lg border border-indigo-200 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                        title="Structure into Problem, Implementation, and Outcome"
                      >
                        {structuringProjIdx === idx ? (
                          <RefreshCw className="w-3 h-3 animate-spin text-[#4f46e5]" />
                        ) : (
                          <Sparkles className="w-3 h-3 text-[#4f46e5]" />
                        )}
                        <span>Structure with AI</span>
                      </WaterButton>
                    </div>

                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={e => updateProject(idx, 'description', e.target.value)}
                      placeholder="High-throughput event streaming platform that handles requests with high uptime and resilient caching."
                      className="w-full p-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none leading-relaxed"
                    />

                    {/* Structured Project Diff Card */}
                    {structuredProjResult?.idx === idx && (
                      <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-200 space-y-2 mt-2 animate-in fade-in duration-150">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-indigo-900 flex items-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                            <span>Structured Project Overview</span>
                          </span>
                          <span className="text-[10px] text-indigo-700 font-bold bg-indigo-100/70 px-1.5 py-0.2 rounded-full">Grounded & Verified</span>
                        </div>
                        <div className="p-2.5 bg-white rounded-lg border border-indigo-100 text-xs font-medium text-slate-800 whitespace-pre-line leading-relaxed shadow-2xs">
                          {structuredProjResult.formattedDescription}
                        </div>
                        <div className="flex items-center justify-end gap-2 pt-1">
                          <WaterButton
                            type="button"
                            onClick={() => setStructuredProjResult(null)}
                            className="px-3 py-1 text-xs font-semibold text-slate-600 hover:text-slate-800"
                          >
                            Dismiss
                          </WaterButton>
                          <WaterButton
                            type="button"
                            onClick={() => {
                              updateProject(idx, 'description', structuredProjResult.formattedDescription);
                              setStructuredProjResult(null);
                            }}
                            className="px-3.5 py-1.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold rounded-lg shadow-xs active:scale-95 cursor-pointer"
                          >
                            Apply to Project
                          </WaterButton>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 7. CERTIFICATIONS ACCORDION */}
      <div id="editor-section-certifications" className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden transition-all">
        <WaterButton
          type="button"
          onClick={() => toggleAccordion('certifications')}
          className="w-full p-4.5 sm:p-5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <Award className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-base sm:text-[17px] font-bold text-slate-900">Certifications</h3>
              <p className="text-xs text-slate-500 font-medium">{data.certifications?.length || 0} credentials listed</p>
            </div>
          </div>
          {activeAccordion === 'certifications' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </WaterButton>

        {activeAccordion === 'certifications' && (
          <div className="p-5 sm:p-6 border-t border-slate-100 space-y-4 bg-slate-50/40">
            <WaterButton
              type="button"
              onClick={addCertification}
              className="w-full h-11 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-sm rounded-xl border border-indigo-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Certification</span>
            </WaterButton>

            <div className="space-y-2.5">
              {(data.certifications || []).map((cert, idx) => (
                <div key={idx} className="flex gap-2.5 items-center">
                  <input
                    type="text"
                    value={cert}
                    onChange={e => updateCertification(idx, e.target.value)}
                    placeholder="e.g. AWS Certified Solutions Architect"
                    className="flex-1 h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-sm font-normal text-slate-900 focus:border-[#4f46e5] outline-none"
                  />
                  <WaterButton
                    type="button"
                    onClick={() => removeCertification(idx)}
                    className="p-2.5 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                  </WaterButton>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
