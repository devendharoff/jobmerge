import React, { useState } from 'react';
import { 
  Lock, Edit3, Camera, Upload, Trash2, Plus, Sparkles, 
  ChevronRight, ArrowLeft, ArrowRight, Check, Briefcase, 
  GraduationCap, Code, FolderGit2, Award, FileText
} from 'lucide-react';
import { ResumeData } from './GoResumeTemplateRenderer';
import { GoResumeTemplate } from '../../data/goresumeTemplates';

interface GoResumeMobileWizardProps {
  data: ResumeData;
  onChange: (updated: ResumeData) => void;
  selectedTemplate: GoResumeTemplate;
  onOpenTemplateGallery: () => void;
  onOpenPreview: () => void;
  score?: number;
}

export default function GoResumeMobileWizard({
  data,
  onChange,
  selectedTemplate,
  onOpenTemplateGallery,
  onOpenPreview,
  score = 8
}: GoResumeMobileWizardProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [newSkillInput, setNewSkillInput] = useState<string>('');
  const [newCertInput, setNewCertInput] = useState<string>('');

  // 1. Name split helpers
  const nameParts = (data.personal.name || '').trim().split(/\s+/);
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

  // Initials for avatar
  const initials = (firstName.slice(0, 1) + (lastName ? lastName.slice(0, 1) : firstName.slice(1, 2))).toUpperCase() || 'CV';

  // Skills helpers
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

  // Steps configuration
  const steps = [
    { title: 'Personal Details', nextLabel: 'Next: Professional Summary' },
    { title: 'Professional Summary', nextLabel: 'Next: Work Experience' },
    { title: 'Work Experience', nextLabel: 'Next: Education' },
    { title: 'Education', nextLabel: 'Next: Skills' },
    { title: 'Skills', nextLabel: 'Next: Projects' },
    { title: 'Projects', nextLabel: 'Next: Certifications' },
    { title: 'Certifications', nextLabel: 'Finish & Preview Resume' }
  ];

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onOpenPreview();
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const supportsPhoto = Boolean(selectedTemplate.supportsPhoto);

  return (
    <div className="flex flex-col min-h-[calc(100vh-120px)] bg-white text-slate-900 pb-28">
      
      {/* Scrollable Form Content */}
      <div className="px-5 pt-4 pb-6 space-y-6">
        
        {/* =================================================================== */}
        {/* STEP 0: PERSONAL DETAILS (1:1 with Image 2) */}
        {/* =================================================================== */}
        {activeStep === 0 && (
          <div className="space-y-5 animate-in fade-in duration-150">
            
            {/* Header: Section Title + Bonus Badge */}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Personal Details</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                  +12%
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Adding your phone number and email increases positive recruiter responses by 64%.
              </p>
            </div>

            {/* Avatar & Template Photo Support Status Box (Image 2) */}
            <div className="flex items-center gap-4 py-2">
              {/* Circular Avatar */}
              <div className="relative w-20 h-20 rounded-full bg-[#E5E0FA] text-[#5B4DFB] font-bold text-2xl flex items-center justify-center shrink-0 border border-purple-100 overflow-hidden shadow-2xs">
                {data.personal.photoUrl && supportsPhoto ? (
                  <img src={data.personal.photoUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <span>{initials}</span>
                )}
              </div>

              {/* Status Info */}
              <div className="flex flex-col justify-center space-y-1">
                {supportsPhoto ? (
                  <div className="space-y-1">
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <Camera className="w-4 h-4 text-purple-600" />
                      Template supports Photo
                    </span>
                    <label className="text-xs font-semibold text-[#5B4DFB] hover:underline cursor-pointer flex items-center gap-1">
                      <Upload className="w-3 h-3" />
                      <span>{data.personal.photoUrl ? 'Replace Photo' : 'Upload Photo'}</span>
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
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <Lock className="w-4 h-4 text-slate-700 shrink-0" />
                    <span>Template does not support Photo</span>
                  </div>
                )}

                {/* Change Template Link */}
                <button
                  type="button"
                  onClick={onOpenTemplateGallery}
                  className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 border-b border-dashed border-slate-400 w-fit pt-0.5 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3 text-slate-400" />
                  <span>Change Template</span>
                </button>
              </div>
            </div>

            {/* Inputs Group (1:1 with Image 2) */}
            <div className="space-y-4 pt-1">
              
              {/* Current Job Title + Badge */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-slate-700">Current Job Title</label>
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                    +8%
                  </span>
                </div>
                <input
                  type="text"
                  value={data.personal.title || ''}
                  onChange={(e) => updatePersonal('title', e.target.value)}
                  placeholder="add your job title"
                  className="w-full h-12 px-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB] focus:ring-2 focus:ring-[#5B4DFB]/10 transition-all shadow-2xs"
                />
              </div>

              {/* First Name & Last Name (Split 50/50 in one row) */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">First Name</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => handleNameUpdate(e.target.value, lastName)}
                    placeholder="First Name"
                    className="w-full h-12 px-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB] focus:ring-2 focus:ring-[#5B4DFB]/10 transition-all shadow-2xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700">Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => handleNameUpdate(firstName, e.target.value)}
                    placeholder="Last Name"
                    className="w-full h-12 px-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB] focus:ring-2 focus:ring-[#5B4DFB]/10 transition-all shadow-2xs"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Email Address</label>
                <input
                  type="email"
                  value={data.personal.email || ''}
                  onChange={(e) => updatePersonal('email', e.target.value)}
                  placeholder="add your email"
                  className="w-full h-12 px-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB] focus:ring-2 focus:ring-[#5B4DFB]/10 transition-all shadow-2xs"
                />
              </div>

              {/* Phone Number + Badge */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold text-slate-700">Phone Number</label>
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                    +4%
                  </span>
                </div>
                <input
                  type="tel"
                  value={data.personal.phone || ''}
                  onChange={(e) => updatePersonal('phone', e.target.value)}
                  placeholder="add phone number"
                  className="w-full h-12 px-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB] focus:ring-2 focus:ring-[#5B4DFB]/10 transition-all shadow-2xs"
                />
              </div>

              {/* Location (City / Country) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">City, Country</label>
                <input
                  type="text"
                  value={data.personal.location || ''}
                  onChange={(e) => updatePersonal('location', e.target.value)}
                  placeholder="e.g. San Francisco, USA or Bengaluru, India"
                  className="w-full h-12 px-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB] focus:ring-2 focus:ring-[#5B4DFB]/10 transition-all shadow-2xs"
                />
              </div>
            </div>

          </div>
        )}

        {/* =================================================================== */}
        {/* STEP 1: PROFESSIONAL SUMMARY */}
        {/* =================================================================== */}
        {activeStep === 1 && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Professional Summary</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                  +15%
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                A concise 2-4 sentence summary showcasing your core expertise and value proposition.
              </p>
            </div>

            <div className="space-y-2">
              <textarea
                rows={6}
                value={data.summary || ''}
                onChange={(e) => onChange({ ...data, summary: e.target.value })}
                placeholder="Results-driven professional with expertise in leading cross-functional teams, driving impact, and building scalable solutions..."
                className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB] focus:ring-2 focus:ring-[#5B4DFB]/10 transition-all shadow-2xs leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* STEP 2: WORK EXPERIENCE */}
        {/* =================================================================== */}
        {activeStep === 2 && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Work Experience</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                  +25%
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Highlight your most recent positions, measurable metrics, and technical contributions.
              </p>
            </div>

            <div className="space-y-4">
              {data.experience.map((exp, idx) => (
                <div key={exp.id || idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Position #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = data.experience.filter((_, i) => i !== idx);
                        onChange({ ...data, experience: updated });
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={exp.role || ''}
                    onChange={(e) => {
                      const updated = [...data.experience];
                      updated[idx] = { ...updated[idx], role: e.target.value };
                      onChange({ ...data, experience: updated });
                    }}
                    placeholder="Job Title / Role (e.g. Senior Software Engineer)"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                  />

                  <input
                    type="text"
                    value={exp.company || ''}
                    onChange={(e) => {
                      const updated = [...data.experience];
                      updated[idx] = { ...updated[idx], company: e.target.value };
                      onChange({ ...data, experience: updated });
                    }}
                    placeholder="Company Name (e.g. Google, Stripe)"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={exp.dates || ''}
                      onChange={(e) => {
                        const updated = [...data.experience];
                        updated[idx] = { ...updated[idx], dates: e.target.value };
                        onChange({ ...data, experience: updated });
                      }}
                      placeholder="Dates (e.g. 2022 - Present)"
                      className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                    />
                    <input
                      type="text"
                      value={exp.location || ''}
                      onChange={(e) => {
                        const updated = [...data.experience];
                        updated[idx] = { ...updated[idx], location: e.target.value };
                        onChange({ ...data, experience: updated });
                      }}
                      placeholder="Location (e.g. Remote)"
                      className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                    />
                  </div>

                  <textarea
                    rows={3}
                    value={exp.description || ''}
                    onChange={(e) => {
                      const updated = [...data.experience];
                      updated[idx] = { ...updated[idx], description: e.target.value };
                      onChange({ ...data, experience: updated });
                    }}
                    placeholder="Bullet points and achievements (use • for bullet points)"
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={() => {
                  const newExp = {
                    id: `exp-${Date.now()}`,
                    company: '',
                    role: '',
                    dates: '',
                    location: '',
                    description: ''
                  };
                  onChange({ ...data, experience: [...data.experience, newExp] });
                }}
                className="w-full py-3 border-2 border-dashed border-purple-200 rounded-2xl text-xs font-bold text-[#5B4DFB] hover:bg-purple-50 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Experience
              </button>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* STEP 3: EDUCATION */}
        {/* =================================================================== */}
        {activeStep === 3 && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Education</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                  +10%
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Add your academic background, degree titles, universities, and graduation dates.
              </p>
            </div>

            <div className="space-y-4">
              {data.education.map((edu, idx) => (
                <div key={edu.id || idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Degree #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = data.education.filter((_, i) => i !== idx);
                        onChange({ ...data, education: updated });
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={edu.degree || ''}
                    onChange={(e) => {
                      const updated = [...data.education];
                      updated[idx] = { ...updated[idx], degree: e.target.value };
                      onChange({ ...data, education: updated });
                    }}
                    placeholder="Degree (e.g. B.Tech in Computer Science)"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                  />

                  <input
                    type="text"
                    value={edu.school || ''}
                    onChange={(e) => {
                      const updated = [...data.education];
                      updated[idx] = { ...updated[idx], school: e.target.value };
                      onChange({ ...data, education: updated });
                    }}
                    placeholder="University / College Name"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={edu.year || ''}
                      onChange={(e) => {
                        const updated = [...data.education];
                        updated[idx] = { ...updated[idx], year: e.target.value };
                        onChange({ ...data, education: updated });
                      }}
                      placeholder="Graduation Year (e.g. 2023)"
                      className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                    />
                    <input
                      type="text"
                      value={edu.gpa || ''}
                      onChange={(e) => {
                        const updated = [...data.education];
                        updated[idx] = { ...updated[idx], gpa: e.target.value };
                        onChange({ ...data, education: updated });
                      }}
                      placeholder="GPA (e.g. 3.8 / 4.0)"
                      className="w-full h-10 px-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => {
                  const newEdu = {
                    id: `edu-${Date.now()}`,
                    school: '',
                    degree: '',
                    year: '',
                    gpa: '',
                    coursework: ''
                  };
                  onChange({ ...data, education: [...data.education, newEdu] });
                }}
                className="w-full py-3 border-2 border-dashed border-purple-200 rounded-2xl text-xs font-bold text-[#5B4DFB] hover:bg-purple-50 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Education
              </button>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* STEP 4: SKILLS */}
        {/* =================================================================== */}
        {activeStep === 4 && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Skills</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                  +15%
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Add 6-12 relevant technical tools and professional competencies.
              </p>
            </div>

            {/* Input to add skill */}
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
                placeholder="Type a skill and press Enter (e.g. React, Python)"
                className="flex-1 h-12 px-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
              />
              <button
                type="button"
                onClick={() => addSkill(newSkillInput)}
                className="h-12 px-5 bg-[#5B4DFB] text-white rounded-2xl font-bold text-xs shadow-xs"
              >
                Add
              </button>
            </div>

            {/* Skills chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {currentSkillsList.map((skill, idx) => (
                <span 
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full bg-purple-50 text-[#5B4DFB] text-xs font-semibold flex items-center gap-1.5 border border-purple-200/60"
                >
                  <span>{skill}</span>
                  <button 
                    type="button" 
                    onClick={() => removeSkill(skill)}
                    className="hover:text-rose-600 font-bold"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* STEP 5: PROJECTS */}
        {/* =================================================================== */}
        {activeStep === 5 && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Projects</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                  +10%
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Add standout portfolio projects, open-source work, or company initiatives.
              </p>
            </div>

            <div className="space-y-4">
              {data.projects.map((proj, idx) => (
                <div key={proj.id || idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Project #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = data.projects.filter((_, i) => i !== idx);
                        onChange({ ...data, projects: updated });
                      }}
                      className="text-rose-500 hover:text-rose-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={proj.title || ''}
                    onChange={(e) => {
                      const updated = [...data.projects];
                      updated[idx] = { ...updated[idx], title: e.target.value };
                      onChange({ ...data, projects: updated });
                    }}
                    placeholder="Project Name (e.g. AI Workflow Platform)"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                  />

                  <input
                    type="text"
                    value={proj.technologies || ''}
                    onChange={(e) => {
                      const updated = [...data.projects];
                      updated[idx] = { ...updated[idx], technologies: e.target.value };
                      onChange({ ...data, projects: updated });
                    }}
                    placeholder="Technologies (e.g. TypeScript, Next.js, Python)"
                    className="w-full h-11 px-3.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                  />

                  <textarea
                    rows={3}
                    value={proj.description || ''}
                    onChange={(e) => {
                      const updated = [...data.projects];
                      updated[idx] = { ...updated[idx], description: e.target.value };
                      onChange({ ...data, projects: updated });
                    }}
                    placeholder="What did you build and what was the impact?"
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={() => {
                  const newProj = {
                    id: `proj-${Date.now()}`,
                    title: '',
                    technologies: '',
                    description: '',
                    url: ''
                  };
                  onChange({ ...data, projects: [...data.projects, newProj] });
                }}
                className="w-full py-3 border-2 border-dashed border-purple-200 rounded-2xl text-xs font-bold text-[#5B4DFB] hover:bg-purple-50 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* STEP 6: CERTIFICATIONS */}
        {/* =================================================================== */}
        {activeStep === 6 && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Certifications</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#DDF8E9] text-[#0E7A4A]">
                  +6%
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Add professional certificates, licenses, or honors (e.g. AWS Certified Solutions Architect).
              </p>
            </div>

            {/* Input to add certificate */}
            <div className="flex items-center gap-2">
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
                placeholder="e.g. AWS Certified Solutions Architect"
                className="flex-1 h-12 px-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#5B4DFB]"
              />
              <button
                type="button"
                onClick={() => {
                  const clean = newCertInput.trim();
                  if (clean) {
                    const updated = [...(data.certifications || []), clean];
                    onChange({ ...data, certifications: updated });
                    setNewCertInput('');
                  }
                }}
                className="h-12 px-5 bg-[#5B4DFB] text-white rounded-2xl font-bold text-xs shadow-xs"
              >
                Add
              </button>
            </div>

            {/* List of Certifications */}
            <div className="space-y-2 pt-1">
              {(data.certifications || []).map((cert, idx) => (
                <div 
                  key={idx}
                  className="p-3 bg-purple-50/60 border border-purple-200/70 rounded-xl flex items-center justify-between text-xs font-semibold text-slate-800"
                >
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#5B4DFB] shrink-0" />
                    <span>{cert}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = (data.certifications || []).filter((_, i) => i !== idx);
                      onChange({ ...data, certifications: updated });
                    }}
                    className="text-slate-400 hover:text-rose-600 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ===================================================================== */}
      {/* STEPPER DOTS + STICKY BOTTOM BUTTON (1:1 with Image 2) */}
      {/* ===================================================================== */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 px-5 py-4 z-30 flex flex-col items-center space-y-3.5 shadow-xl">
        
        {/* Stepper Dots Indicator (Image 2) */}
        <div className="flex items-center gap-2">
          {steps.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`transition-all duration-200 cursor-pointer ${
                idx === activeStep 
                  ? 'w-8 h-2 rounded-full bg-[#5B4DFB]' 
                  : 'w-2 h-2 rounded-full bg-purple-200 hover:bg-purple-300'
              }`}
              title={steps[idx].title}
              aria-label={steps[idx].title}
            />
          ))}
        </div>

        {/* Primary Purple Action Button (Image 2: "Next: Professional Summary") */}
        <div className="w-full flex items-center gap-2">
          {activeStep > 0 && (
            <button
              type="button"
              onClick={handleBack}
              className="h-12 w-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 shrink-0 cursor-pointer"
              title="Previous Step"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={handleNext}
            className="flex-1 h-12 bg-[#5B4DFB] hover:bg-[#4939E3] active:scale-98 text-white font-semibold text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{steps[activeStep].nextLabel}</span>
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>

    </div>
  );
}
