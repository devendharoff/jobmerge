import React, { useState } from 'react';
import { 
  User, Briefcase, GraduationCap, Code, FolderGit2, Award, 
  Plus, Trash2, ArrowRight, ArrowLeft, Sparkles, Check, 
  HelpCircle, Globe, Mail, Phone, MapPin, Linkedin, Github, ChevronRight
} from 'lucide-react';
import { ResumeData } from '../GoResumeTemplateRenderer';
import { GoResumeTemplate } from '../../../data/goresumeTemplates';

interface ResumeScratchStepProps {
  initialData: ResumeData;
  selectedTemplate: GoResumeTemplate;
  onSaveAndProceed: (data: ResumeData) => void;
  onBack: () => void;
}

type ScratchSection = 'personal' | 'summary' | 'education' | 'experience' | 'projects' | 'skills' | 'certifications';

export default function ResumeScratchStep({
  initialData,
  selectedTemplate,
  onSaveAndProceed,
  onBack
}: ResumeScratchStepProps) {
  const [data, setData] = useState<ResumeData>(initialData);
  const [currentSection, setCurrentSection] = useState<ScratchSection>('personal');
  const [newSkillInput, setNewSkillInput] = useState('');

  const sections: { id: ScratchSection; label: string; optional?: boolean }[] = [
    { id: 'personal', label: '1. Personal Info' },
    { id: 'summary', label: '2. Summary', optional: true },
    { id: 'education', label: '3. Education' },
    { id: 'experience', label: '4. Experience', optional: true },
    { id: 'projects', label: '5. Projects', optional: true },
    { id: 'skills', label: '6. Skills' },
    { id: 'certifications', label: '7. Certifications', optional: true }
  ];

  const currentIndex = sections.findIndex(s => s.id === currentSection);

  const goNext = () => {
    if (currentIndex < sections.length - 1) {
      setCurrentSection(sections[currentIndex + 1].id);
    } else {
      onSaveAndProceed(data);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentSection(sections[currentIndex - 1].id);
    } else {
      onBack();
    }
  };

  // Updaters
  const updatePersonal = (field: keyof ResumeData['personal'], value: string) => {
    setData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  // Experience handlers
  const addExperience = () => {
    setData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: `exp-${Date.now()}`,
          company: '',
          role: '',
          dates: '',
          location: '',
          description: '',
          technologies: ''
        }
      ]
    }));
  };

  const updateExperience = (index: number, field: string, value: string) => {
    setData(prev => {
      const exp = [...prev.experience];
      exp[index] = { ...exp[index], [field]: value };
      return { ...prev, experience: exp };
    });
  };

  const removeExperience = (index: number) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  // Education handlers
  const addEducation = () => {
    setData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: `edu-${Date.now()}`,
          school: '',
          degree: '',
          year: '',
          gpa: '',
          coursework: ''
        }
      ]
    }));
  };

  const updateEducation = (index: number, field: string, value: string) => {
    setData(prev => {
      const edu = [...prev.education];
      edu[index] = { ...edu[index], [field]: value };
      return { ...prev, education: edu };
    });
  };

  const removeEducation = (index: number) => {
    setData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  // Projects handlers
  const addProject = () => {
    setData(prev => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          title: '',
          technologies: '',
          description: '',
          url: ''
        }
      ]
    }));
  };

  const updateProject = (index: number, field: string, value: string) => {
    setData(prev => {
      const p = [...prev.projects];
      p[index] = { ...p[index], [field]: value };
      return { ...prev, projects: p };
    });
  };

  const removeProject = (index: number) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  // Skills handlers
  const currentSkillsList: string[] = Array.isArray(data.skills)
    ? data.skills
    : Object.values(data.skills || {}).filter(v => typeof v === 'string').join(',').split(',').map(s => s.trim()).filter(Boolean);

  const addSkill = (skill: string) => {
    const clean = skill.trim();
    if (!clean || currentSkillsList.includes(clean)) return;
    const updated = [...currentSkillsList, clean];
    setData(prev => ({ ...prev, skills: updated }));
    setNewSkillInput('');
  };

  const removeSkill = (skill: string) => {
    const updated = currentSkillsList.filter(s => s !== skill);
    setData(prev => ({ ...prev, skills: updated }));
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col animate-fade-in text-slate-800">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <button
            onClick={goPrev}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-1 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Guided Resume Builder
          </h1>
          <p className="text-xs text-slate-500">
            Building with <span className="font-bold text-[#4f46e5]">{selectedTemplate.name}</span> template. You can skip any optional section.
          </p>
        </div>

        <button
          onClick={() => onSaveAndProceed(data)}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition self-start sm:self-auto"
        >
          <span>Finish & Review All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Stepper Tabs Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 scrollbar-none border-b border-slate-200">
        {sections.map((sec, idx) => {
          const isActive = sec.id === currentSection;
          const isDone = idx < currentIndex;

          return (
            <button
              key={sec.id}
              onClick={() => setCurrentSection(sec.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#4f46e5] text-white shadow-xs'
                  : isDone
                    ? 'bg-indigo-50 text-[#4f46e5] hover:bg-indigo-100'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800'
              }`}
            >
              {isDone && <Check className="w-3 h-3 stroke-3" />}
              <span>{sec.label}</span>
              {sec.optional && (
                <span className="text-[9px] opacity-75 font-normal">(opt)</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Section Content Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs mb-8">
        
        {/* 1. PERSONAL INFORMATION */}
        {currentSection === 'personal' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-100">
              <User className="w-5 h-5 text-[#4f46e5]" />
              <h2 className="text-lg font-black text-slate-900">Personal & Contact Details</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Alexander Wright"
                  value={data.personal.name}
                  onChange={(e) => updatePersonal('name', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Target Professional Title</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Full-Stack Engineer"
                  value={data.personal.title}
                  onChange={(e) => updatePersonal('title', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Email Address *</label>
                <input
                  type="email"
                  placeholder="e.g. alex.wright@example.com"
                  value={data.personal.email}
                  onChange={(e) => updatePersonal('email', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="e.g. +91 98765 43210"
                  value={data.personal.phone}
                  onChange={(e) => updatePersonal('phone', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Location / City</label>
                <input
                  type="text"
                  placeholder="e.g. Bengaluru, Karnataka"
                  value={data.personal.location}
                  onChange={(e) => updatePersonal('location', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">LinkedIn Profile</label>
                <input
                  type="text"
                  placeholder="e.g. linkedin.com/in/alexanderwright"
                  value={data.personal.linkedin || ''}
                  onChange={(e) => updatePersonal('linkedin', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">GitHub Profile</label>
                <input
                  type="text"
                  placeholder="e.g. github.com/alexwright"
                  value={data.personal.github || ''}
                  onChange={(e) => updatePersonal('github', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Portfolio or Website</label>
                <input
                  type="text"
                  placeholder="e.g. alexwright.dev"
                  value={data.personal.portfolio || ''}
                  onChange={(e) => updatePersonal('portfolio', e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. SUMMARY */}
        {currentSection === 'summary' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#4f46e5]" />
                <h2 className="text-lg font-black text-slate-900">Professional Summary</h2>
              </div>
              <span className="text-xs text-slate-400">Optional</span>
            </div>

            <p className="text-xs text-slate-500">
              Highlight your top competencies, primary domain, and key impact. Keep it concise (2-4 sentences).
            </p>

            <textarea
              rows={5}
              placeholder="e.g. Results-driven Software Engineer with 5+ years of experience building high-scale distributed systems, cloud microservices, and modern web applications..."
              value={data.summary}
              onChange={(e) => setData(prev => ({ ...prev, summary: e.target.value }))}
              className="w-full p-3.5 text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5] leading-relaxed"
            />
          </div>
        )}

        {/* 3. EDUCATION */}
        {currentSection === 'education' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#4f46e5]" />
                <h2 className="text-lg font-black text-slate-900">Education</h2>
              </div>
              <button
                onClick={addEducation}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] font-bold text-xs flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add Degree / School
              </button>
            </div>

            {data.education.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <GraduationCap className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-600">No education entries added yet.</p>
                <button
                  onClick={addEducation}
                  className="mt-3 px-3 py-1.5 bg-[#4f46e5] text-white text-xs font-bold rounded-lg"
                >
                  Add Education Entry
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {data.education.map((edu, idx) => (
                  <div key={edu.id || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Degree #{idx + 1}</span>
                      <button
                        onClick={() => removeEducation(idx)}
                        className="text-xs text-rose-600 hover:text-rose-800 flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">University / College</label>
                        <input
                          type="text"
                          placeholder="e.g. Indian Institute of Technology (IIT) Delhi"
                          value={edu.school}
                          onChange={(e) => updateEducation(idx, 'school', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Degree & Major</label>
                        <input
                          type="text"
                          placeholder="e.g. B.S. in Computer Science"
                          value={edu.degree}
                          onChange={(e) => updateEducation(idx, 'degree', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Graduation Dates / Year</label>
                        <input
                          type="text"
                          placeholder="e.g. 2018 - 2022"
                          value={edu.year}
                          onChange={(e) => updateEducation(idx, 'year', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">GPA (Optional)</label>
                        <input
                          type="text"
                          placeholder="e.g. 3.8 / 4.0"
                          value={edu.gpa || ''}
                          onChange={(e) => updateEducation(idx, 'gpa', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4. WORK EXPERIENCE */}
        {currentSection === 'experience' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#4f46e5]" />
                <h2 className="text-lg font-black text-slate-900">Work Experience & Internships</h2>
              </div>
              <button
                onClick={addExperience}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] font-bold text-xs flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add Experience
              </button>
            </div>

            {data.experience.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <Briefcase className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-600">No work experience added yet.</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Students and freshers can skip this and focus on Projects & Education.</p>
                <button
                  onClick={addExperience}
                  className="mt-3 px-3 py-1.5 bg-[#4f46e5] text-white text-xs font-bold rounded-lg"
                >
                  Add Work Experience
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {data.experience.map((exp, idx) => (
                  <div key={exp.id || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Position #{idx + 1}</span>
                      <button
                        onClick={() => removeExperience(idx)}
                        className="text-xs text-rose-600 hover:text-rose-800 flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Company / Organization</label>
                        <input
                          type="text"
                          placeholder="e.g. Stripe, Google, Acme Corp"
                          value={exp.company}
                          onChange={(e) => updateExperience(idx, 'company', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Job Title</label>
                        <input
                          type="text"
                          placeholder="e.g. Senior Software Engineer"
                          value={exp.role}
                          onChange={(e) => updateExperience(idx, 'role', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Dates</label>
                        <input
                          type="text"
                          placeholder="e.g. 2022 - Present"
                          value={exp.dates}
                          onChange={(e) => updateExperience(idx, 'dates', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Location (Optional)</label>
                        <input
                          type="text"
                          placeholder="e.g. Bengaluru, Karnataka / Remote"
                          value={exp.location || ''}
                          onChange={(e) => updateExperience(idx, 'location', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">
                        Responsibilities & Achievements (Bullet format)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="• Architected microservices pipeline reducing latency by 35%...&#10;• Led team of 6 engineers migrating databases..."
                        value={exp.description}
                        onChange={(e) => updateExperience(idx, 'description', e.target.value)}
                        className="w-full p-2.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5] leading-relaxed"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 5. PROJECTS */}
        {currentSection === 'projects' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-[#4f46e5]" />
                <h2 className="text-lg font-black text-slate-900">Projects & Initiatives</h2>
              </div>
              <button
                onClick={addProject}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] font-bold text-xs flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add Project
              </button>
            </div>

            {data.projects.length === 0 ? (
              <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <FolderGit2 className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-600">No projects added yet.</p>
                <button
                  onClick={addProject}
                  className="mt-3 px-3 py-1.5 bg-[#4f46e5] text-white text-xs font-bold rounded-lg"
                >
                  Add Project Entry
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {data.projects.map((proj, idx) => (
                  <div key={proj.id || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500">Project #{idx + 1}</span>
                      <button
                        onClick={() => removeProject(idx)}
                        className="text-xs text-rose-600 hover:text-rose-800 flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Project Name</label>
                        <input
                          type="text"
                          placeholder="e.g. HyperQueue - Distributed Message Broker"
                          value={proj.title}
                          onChange={(e) => updateProject(idx, 'title', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-600 block mb-1">Technologies Used</label>
                        <input
                          type="text"
                          placeholder="e.g. Next.js, TypeScript, PostgreSQL"
                          value={proj.technologies || ''}
                          onChange={(e) => updateProject(idx, 'technologies', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">Description / Impact</label>
                      <textarea
                        rows={2}
                        placeholder="Built scalable event-driven pipeline serving 50k requests/sec..."
                        value={proj.description}
                        onChange={(e) => updateProject(idx, 'description', e.target.value)}
                        className="w-full p-2.5 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 6. SKILLS */}
        {currentSection === 'skills' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5 text-[#4f46e5]" />
                <h2 className="text-lg font-black text-slate-900">Skills & Competencies</h2>
              </div>
              <span className="text-xs text-slate-500">{currentSkillsList.length} skills listed</span>
            </div>

            {/* Quick add input */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type a skill and press Enter or click Add (e.g. TypeScript, React, SQL)..."
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill(newSkillInput);
                  }
                }}
                className="flex-1 px-3 py-2 text-xs sm:text-sm bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
              />
              <button
                onClick={() => addSkill(newSkillInput)}
                className="px-4 py-2 bg-[#4f46e5] text-white text-xs font-bold rounded-xl hover:bg-[#4338ca] transition"
              >
                Add Skill
              </button>
            </div>

            {/* Skills Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {currentSkillsList.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-[#4f46e5] border border-indigo-200 flex items-center gap-1.5"
                >
                  <span>{skill}</span>
                  <button
                    onClick={() => removeSkill(skill)}
                    className="hover:text-rose-600 transition"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 7. CERTIFICATIONS */}
        {currentSection === 'certifications' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#4f46e5]" />
                <h2 className="text-lg font-black text-slate-900">Certifications & Accreditations</h2>
              </div>
              <span className="text-xs text-slate-400">Optional</span>
            </div>

            <p className="text-xs text-slate-500">
              Add any relevant industry licenses, certificates, or specialized courses.
            </p>

            <div className="space-y-3">
              {(data.certifications || []).map((cert, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={cert}
                    onChange={(e) => {
                      const updated = [...(data.certifications || [])];
                      updated[idx] = e.target.value;
                      setData(prev => ({ ...prev, certifications: updated }));
                    }}
                    className="flex-1 px-3 py-2 text-xs bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#4f46e5]"
                  />
                  <button
                    onClick={() => {
                      const updated = (data.certifications || []).filter((_, i) => i !== idx);
                      setData(prev => ({ ...prev, certifications: updated }));
                    }}
                    className="p-2 text-rose-500 hover:text-rose-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              <button
                onClick={() => {
                  setData(prev => ({
                    ...prev,
                    certifications: [...(prev.certifications || []), '']
                  }));
                }}
                className="px-3.5 py-1.5 bg-indigo-50 text-[#4f46e5] font-bold text-xs rounded-xl flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Certification
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Stepper Footer Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          onClick={goPrev}
          className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition"
        >
          {currentIndex === 0 ? 'Back to Templates' : 'Previous Section'}
        </button>

        <div className="flex items-center gap-2">
          {sections[currentIndex].optional && (
            <button
              onClick={goNext}
              className="px-4 py-2.5 text-slate-500 hover:text-slate-800 text-xs font-semibold transition"
            >
              Skip Section
            </button>
          )}

          <button
            onClick={goNext}
            className="px-5 py-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition active:scale-98"
          >
            <span>{currentIndex === sections.length - 1 ? 'Proceed to Review' : 'Next Section'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
}
