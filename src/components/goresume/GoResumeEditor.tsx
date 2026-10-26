import React, { useState } from 'react';
import { 
  User, Briefcase, GraduationCap, Code, FolderGit2, Award, 
  Plus, Trash2, ChevronDown, ChevronUp, Sparkles, AlertCircle, 
  ExternalLink, Layers, Globe, Mail, Phone, MapPin, Linkedin, Github
} from 'lucide-react';
import { ResumeData } from './GoResumeTemplateRenderer';

interface GoResumeEditorProps {
  data: ResumeData;
  onChange: (updated: ResumeData) => void;
}

export default function GoResumeEditor({ data, onChange }: GoResumeEditorProps) {
  const [activeAccordion, setActiveAccordion] = useState<string>('personal');
  const [newSkillInput, setNewSkillInput] = useState('');

  const toggleAccordion = (section: string) => {
    setActiveAccordion(prev => prev === section ? '' : section);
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
    <div className="w-full space-y-4 text-left antialiased">
      
      {/* 1. PERSONAL INFORMATION ACCORDION */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleAccordion('personal')}
          className="w-full p-4.5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Personal Information</h3>
              <p className="text-[11px] text-slate-500 font-medium">Name, headline, contact reachability</p>
            </div>
          </div>
          {activeAccordion === 'personal' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'personal' && (
          <div className="p-5 border-t border-gray-150 space-y-4 bg-slate-50/40">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700">Full Name</label>
                <input
                  type="text"
                  value={data.personal.name}
                  onChange={e => updatePersonal('name', e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full h-9.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700">Professional Headline</label>
                <input
                  type="text"
                  value={data.personal.title}
                  onChange={e => updatePersonal('title', e.target.value)}
                  placeholder="e.g. Senior Full-Stack Engineer"
                  className="w-full h-9.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700">Email Address</label>
                <input
                  type="email"
                  value={data.personal.email}
                  onChange={e => updatePersonal('email', e.target.value)}
                  placeholder="alex.morgan@example.com"
                  className="w-full h-9.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700">Phone Number</label>
                <input
                  type="text"
                  value={data.personal.phone}
                  onChange={e => updatePersonal('phone', e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="w-full h-9.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700">Location (City, Country)</label>
                <input
                  type="text"
                  value={data.personal.location}
                  onChange={e => updatePersonal('location', e.target.value)}
                  placeholder="San Francisco, CA"
                  className="w-full h-9.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700">LinkedIn Profile</label>
                <input
                  type="text"
                  value={data.personal.linkedin || ''}
                  onChange={e => updatePersonal('linkedin', e.target.value)}
                  placeholder="linkedin.com/in/alexmorgan"
                  className="w-full h-9.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700">GitHub Profile</label>
                <input
                  type="text"
                  value={data.personal.github || ''}
                  onChange={e => updatePersonal('github', e.target.value)}
                  placeholder="github.com/alexmorgan"
                  className="w-full h-9.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700">Portfolio Website</label>
                <input
                  type="text"
                  value={data.personal.portfolio || ''}
                  onChange={e => updatePersonal('portfolio', e.target.value)}
                  placeholder="alexmorgan.dev"
                  className="w-full h-9.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none transition-all"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. PROFESSIONAL SUMMARY ACCORDION */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleAccordion('summary')}
          className="w-full p-4.5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Professional Summary</h3>
              <p className="text-[11px] text-slate-500 font-medium">Elevator pitch and executive positioning</p>
            </div>
          </div>
          {activeAccordion === 'summary' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'summary' && (
          <div className="p-5 border-t border-gray-150 space-y-3 bg-slate-50/40">
            <textarea
              rows={4}
              value={data.summary}
              onChange={e => updateSummary(e.target.value)}
              placeholder="e.g. Versatile Software Engineer with 6+ years of experience designing, building, and deploying fault-tolerant distributed web applications..."
              className="w-full p-3 bg-white border border-gray-200 rounded-xl text-xs font-medium focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none transition-all leading-relaxed"
            />
            <div className="flex justify-between items-center text-[10.5px] text-slate-500 font-semibold">
              <span>{data.summary?.length || 0} characters</span>
              <span className="text-purple-600">Tip: Aim for 250-450 characters for peak ATS score.</span>
            </div>
          </div>
        )}
      </div>

      {/* 3. WORK EXPERIENCE ACCORDION */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleAccordion('experience')}
          className="w-full p-4.5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Work Experience</h3>
              <p className="text-[11px] text-slate-500 font-medium">{data.experience?.length || 0} roles documented</p>
            </div>
          </div>
          {activeAccordion === 'experience' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'experience' && (
          <div className="p-5 border-t border-gray-150 space-y-5 bg-slate-50/40">
            <button
              type="button"
              onClick={addExperience}
              className="w-full py-2.5 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs rounded-xl border border-purple-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Work Experience</span>
            </button>

            <div className="space-y-4">
              {data.experience.map((exp, idx) => (
                <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-200/80 shadow-2xs space-y-3 relative group">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                    <span className="text-xs font-black text-slate-800">Position #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      className="p-1 text-gray-400 hover:text-rose-600 transition-colors"
                      title="Remove role"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">Job Role / Title</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={e => updateExperience(idx, 'role', e.target.value)}
                        placeholder="e.g. Lead Frontend Architect"
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">Company Name</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={e => updateExperience(idx, 'company', e.target.value)}
                        placeholder="e.g. Stripe, Airbnb"
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">Dates (e.g. 2022 - Present)</label>
                      <input
                        type="text"
                        value={exp.dates}
                        onChange={e => updateExperience(idx, 'dates', e.target.value)}
                        placeholder="Jan 2022 - Present"
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">Location (City, Country)</label>
                      <input
                        type="text"
                        value={exp.location || ''}
                        onChange={e => updateExperience(idx, 'location', e.target.value)}
                        placeholder="New York, NY"
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 pt-1">
                    <label className="text-[10px] font-bold text-slate-600">Key Achievements & Bullet Points (1 per line)</label>
                    <textarea
                      rows={3}
                      value={exp.description}
                      onChange={e => updateExperience(idx, 'description', e.target.value)}
                      placeholder="• Spearheaded frontend migration to Next.js, boosting core vitals by 45%&#10;• Orchestrated micro-frontends serving 2.5M active monthly sessions"
                      className="w-full p-2.5 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-medium focus:border-purple-600 focus:bg-white outline-none leading-relaxed"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. CORE SKILLS ACCORDION */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleAccordion('skills')}
          className="w-full p-4.5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Code className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Skills & Competencies</h3>
              <p className="text-[11px] text-slate-500 font-medium">{currentSkillsList.length} skills listed</p>
            </div>
          </div>
          {activeAccordion === 'skills' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'skills' && (
          <div className="p-5 border-t border-gray-150 space-y-4 bg-slate-50/40">
            <div className="flex gap-2">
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
                className="flex-1 h-9.5 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:ring-2 focus:ring-purple-600/15 outline-none"
              />
              <button
                type="button"
                onClick={() => addSkill(newSkillInput)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Add
              </button>
            </div>

            {/* Current Active Skills Chips */}
            <div className="flex flex-wrap gap-1.5 min-h-[40px] p-3 bg-white rounded-xl border border-gray-200/80">
              {currentSkillsList.length === 0 ? (
                <span className="text-xs text-gray-400 italic">No skills added yet. Type above or click suggestions below.</span>
              ) : (
                currentSkillsList.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 border border-purple-200 text-xs font-bold"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="hover:text-purple-900"
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
            </div>

            {/* Quick Suggestions */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Quick Add In-Demand Skills:</span>
              <div className="flex flex-wrap gap-1.5">
                {popularSkillsSuggestions.map(sug => {
                  const alreadyHas = currentSkillsList.includes(sug);
                  if (alreadyHas) return null;
                  return (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => addSkill(sug)}
                      className="px-2 py-0.5 rounded-md bg-white hover:bg-purple-50 hover:text-purple-700 border border-gray-200 text-[10px] font-semibold text-slate-600 transition-colors cursor-pointer"
                    >
                      + {sug}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. EDUCATION ACCORDION */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleAccordion('education')}
          className="w-full p-4.5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Education</h3>
              <p className="text-[11px] text-slate-500 font-medium">{data.education?.length || 0} degrees documented</p>
            </div>
          </div>
          {activeAccordion === 'education' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'education' && (
          <div className="p-5 border-t border-gray-150 space-y-4 bg-slate-50/40">
            <button
              type="button"
              onClick={addEducation}
              className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs rounded-xl border border-purple-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Education Degree</span>
            </button>

            <div className="space-y-3">
              {data.education.map((edu, idx) => (
                <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-200/80 shadow-2xs space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                    <span className="text-xs font-black text-slate-800">Education #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeEducation(idx)}
                      className="p-1 text-gray-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">Degree / Major</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={e => updateEducation(idx, 'degree', e.target.value)}
                        placeholder="B.S. in Computer Science"
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">School / University</label>
                      <input
                        type="text"
                        value={edu.school}
                        onChange={e => updateEducation(idx, 'school', e.target.value)}
                        placeholder="University of California, Berkeley"
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">Year / Graduation Date</label>
                      <input
                        type="text"
                        value={edu.year}
                        onChange={e => updateEducation(idx, 'year', e.target.value)}
                        placeholder="2018 - 2022"
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">GPA / Honors (Optional)</label>
                      <input
                        type="text"
                        value={edu.gpa || ''}
                        onChange={e => updateEducation(idx, 'gpa', e.target.value)}
                        placeholder="3.8 / 4.0"
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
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
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleAccordion('projects')}
          className="w-full p-4.5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <FolderGit2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Projects & Portfolio</h3>
              <p className="text-[11px] text-slate-500 font-medium">{data.projects?.length || 0} projects added</p>
            </div>
          </div>
          {activeAccordion === 'projects' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'projects' && (
          <div className="p-5 border-t border-gray-150 space-y-4 bg-slate-50/40">
            <button
              type="button"
              onClick={addProject}
              className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs rounded-xl border border-purple-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Project</span>
            </button>

            <div className="space-y-3">
              {data.projects.map((proj, idx) => (
                <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-200/80 shadow-2xs space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                    <span className="text-xs font-black text-slate-800">Project #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeProject(idx)}
                      className="p-1 text-gray-400 hover:text-rose-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">Project Title</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={e => updateProject(idx, 'title', e.target.value)}
                        placeholder="Cloud Data Streamer"
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600">Live URL / Repo</label>
                      <input
                        type="text"
                        value={proj.url || ''}
                        onChange={e => updateProject(idx, 'url', e.target.value)}
                        placeholder="https://github.com/..."
                        className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Tech Stack Used</label>
                    <input
                      type="text"
                      value={proj.technologies || ''}
                      onChange={e => updateProject(idx, 'technologies', e.target.value)}
                      placeholder="React, TypeScript, Golang, Redis"
                      className="w-full h-8.5 px-3 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 focus:bg-white outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-600">Description</label>
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={e => updateProject(idx, 'description', e.target.value)}
                      placeholder="High-throughput event streaming platform that handles 50,000 requests/sec with 99.99% uptime."
                      className="w-full p-2.5 bg-slate-50/50 border border-gray-200 rounded-xl text-xs font-medium focus:border-purple-600 focus:bg-white outline-none leading-relaxed"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 7. CERTIFICATIONS ACCORDION */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleAccordion('certifications')}
          className="w-full p-4.5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Certifications</h3>
              <p className="text-[11px] text-slate-500 font-medium">{data.certifications?.length || 0} credentials listed</p>
            </div>
          </div>
          {activeAccordion === 'certifications' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'certifications' && (
          <div className="p-5 border-t border-gray-150 space-y-3 bg-slate-50/40">
            <button
              type="button"
              onClick={addCertification}
              className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs rounded-xl border border-purple-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Certification</span>
            </button>

            <div className="space-y-2">
              {(data.certifications || []).map((cert, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={cert}
                    onChange={e => updateCertification(idx, e.target.value)}
                    placeholder="e.g. AWS Certified Solutions Architect"
                    className="flex-1 h-9 px-3 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:border-purple-600 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeCertification(idx)}
                    className="p-2 text-gray-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
