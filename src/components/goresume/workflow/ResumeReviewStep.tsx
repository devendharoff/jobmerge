import React, { useState } from 'react';
import { 
  User, Briefcase, GraduationCap, Code, FolderGit2, Award, 
  Plus, Trash2, ArrowRight, ArrowLeft, Sparkles, Check, 
  HelpCircle, ChevronDown, ChevronUp, MoveRight, AlertCircle, 
  FileText, ShieldAlert, CheckCircle2, Sliders, RefreshCw
} from 'lucide-react';
import { ResumeData } from '../GoResumeTemplateRenderer';
import { ClassifiedResume } from '../../../utils/resumeClassifier';
import { GoResumeTemplate } from '../../../data/goresumeTemplates';

interface ResumeReviewStepProps {
  data: ResumeData;
  rawClassified?: ClassifiedResume | null;
  selectedTemplate: GoResumeTemplate;
  onChange: (updated: ResumeData) => void;
  onProceedToTailoring: () => void;
  onProceedToDesign: () => void;
  onBack: () => void;
}

export default function ResumeReviewStep({
  data,
  rawClassified,
  selectedTemplate,
  onChange,
  onProceedToTailoring,
  onProceedToDesign,
  onBack
}: ResumeReviewStepProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'personal' | 'summary' | 'experience' | 'education' | 'projects' | 'skills' | 'certifications'>('all');
  const [newSkillText, setNewSkillText] = useState('');
  const [unclassifiedItems, setUnclassifiedItems] = useState<string[]>(() => {
    if (rawClassified?.additional && rawClassified.additional.length > 0) {
      return rawClassified.additional
        .map(a => `${a.title || ''}${a.description ? `: ${a.description}` : ''}`.trim())
        .filter(Boolean);
    }
    return [];
  });

  // Reclassification: Move an experience entry to projects
  const moveExperienceToProjects = (index: number) => {
    const exp = data.experience[index];
    if (!exp) return;

    const newProject = {
      id: `proj-${Date.now()}`,
      title: `${exp.role} - ${exp.company}`,
      technologies: exp.technologies || '',
      description: exp.description || '',
      url: ''
    };

    const updatedExp = data.experience.filter((_, i) => i !== index);
    const updatedProj = [...data.projects, newProject];

    onChange({
      ...data,
      experience: updatedExp,
      projects: updatedProj
    });
  };

  // Reclassification: Move a project entry to work experience
  const moveProjectToExperience = (index: number) => {
    const proj = data.projects[index];
    if (!proj) return;

    const newExp = {
      id: `exp-${Date.now()}`,
      company: proj.title,
      role: 'Project Contributor',
      dates: '',
      location: '',
      description: proj.description || '',
      technologies: proj.technologies || ''
    };

    const updatedProj = data.projects.filter((_, i) => i !== index);
    const updatedExp = [...data.experience, newExp];

    onChange({
      ...data,
      projects: updatedProj,
      experience: updatedExp
    });
  };

  // Unclassified helpers
  const convertUnclassifiedToSkill = (text: string, idx: number) => {
    const currentSkills = Array.isArray(data.skills)
      ? [...data.skills]
      : Object.values(data.skills || {}).filter(v => typeof v === 'string').join(',').split(',').map(s => s.trim()).filter(Boolean);

    if (!currentSkills.includes(text.trim())) {
      currentSkills.push(text.trim());
    }

    onChange({ ...data, skills: currentSkills });
    setUnclassifiedItems(prev => prev.filter((_, i) => i !== idx));
  };

  const convertUnclassifiedToSummary = (text: string, idx: number) => {
    const updatedSummary = data.summary 
      ? `${data.summary}\n\n${text.trim()}` 
      : text.trim();
    onChange({ ...data, summary: updatedSummary });
    setUnclassifiedItems(prev => prev.filter((_, i) => i !== idx));
  };

  const dismissUnclassified = (idx: number) => {
    setUnclassifiedItems(prev => prev.filter((_, i) => i !== idx));
  };

  const currentSkillsList: string[] = Array.isArray(data.skills)
    ? data.skills
    : Object.values(data.skills || {}).filter(v => typeof v === 'string').join(',').split(',').map(s => s.trim()).filter(Boolean);

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col animate-fade-in text-slate-800">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-1 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Review & Verify Information
            </h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
              Verified Schema
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Check and refine every section. You can correct fields, add entries, or reclassify items between sections.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={onProceedToDesign}
            className="px-3.5 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition"
          >
            Skip to Design
          </button>
          <button
            onClick={onProceedToTailoring}
            className="px-4 py-2 text-xs font-black bg-[#635ba9] hover:bg-[#524a91] text-white rounded-xl shadow-md transition flex items-center gap-1.5"
          >
            <span>Proceed to Tailoring</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Unclassified Content Box (Ensures Zero Silent Content Loss) */}
      {unclassifiedItems.length > 0 && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 sm:p-5 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <h3 className="text-xs sm:text-sm font-black text-amber-900">
              Review Unclassified Text Snippets ({unclassifiedItems.length})
            </h3>
          </div>
          <p className="text-[11px] text-amber-800 mb-3 leading-relaxed">
            These lines were found in your document but didn't cleanly map to standard sections. Choose where to place them so no content is discarded:
          </p>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {unclassifiedItems.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-white p-2.5 rounded-xl border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <span className="text-slate-700 italic truncate sm:max-w-md">{item}</span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => convertUnclassifiedToSkill(item, idx)}
                    className="px-2 py-1 bg-purple-50 text-[#635ba9] hover:bg-purple-100 rounded text-[10px] font-bold"
                  >
                    Add as Skill
                  </button>
                  <button
                    onClick={() => convertUnclassifiedToSummary(item, idx)}
                    className="px-2 py-1 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded text-[10px] font-bold"
                  >
                    Add to Summary
                  </button>
                  <button
                    onClick={() => dismissUnclassified(idx)}
                    className="px-2 py-1 text-slate-400 hover:text-slate-600 rounded text-[10px]"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Navigation Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 scrollbar-none border-b border-slate-200">
        {[
          { id: 'all', label: 'All Sections' },
          { id: 'personal', label: 'Personal' },
          { id: 'summary', label: 'Summary' },
          { id: 'experience', label: `Experience (${data.experience.length})` },
          { id: 'education', label: `Education (${data.education.length})` },
          { id: 'projects', label: `Projects (${data.projects.length})` },
          { id: 'skills', label: `Skills (${currentSkillsList.length})` },
          { id: 'certifications', label: `Certifications (${(data.certifications || []).length})` }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-[#635ba9] text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">

        {/* 1. PERSONAL INFORMATION */}
        {(activeTab === 'all' || activeTab === 'personal') && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#635ba9]" />
                <h3 className="font-black text-sm text-slate-900">Personal Information</h3>
              </div>
              <span className="text-[10px] text-slate-400 font-semibold">Header Block</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Full Name</label>
                <input
                  type="text"
                  value={data.personal.name}
                  onChange={(e) => onChange({
                    ...data,
                    personal: { ...data.personal, name: e.target.value }
                  })}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:border-[#635ba9]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Target Title</label>
                <input
                  type="text"
                  value={data.personal.title}
                  onChange={(e) => onChange({
                    ...data,
                    personal: { ...data.personal, title: e.target.value }
                  })}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:border-[#635ba9]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Email</label>
                <input
                  type="email"
                  value={data.personal.email}
                  onChange={(e) => onChange({
                    ...data,
                    personal: { ...data.personal, email: e.target.value }
                  })}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:border-[#635ba9]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Phone</label>
                <input
                  type="text"
                  value={data.personal.phone}
                  onChange={(e) => onChange({
                    ...data,
                    personal: { ...data.personal, phone: e.target.value }
                  })}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:border-[#635ba9]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Location</label>
                <input
                  type="text"
                  value={data.personal.location}
                  onChange={(e) => onChange({
                    ...data,
                    personal: { ...data.personal, location: e.target.value }
                  })}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:border-[#635ba9]"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">LinkedIn</label>
                <input
                  type="text"
                  value={data.personal.linkedin || ''}
                  onChange={(e) => onChange({
                    ...data,
                    personal: { ...data.personal, linkedin: e.target.value }
                  })}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:border-[#635ba9]"
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. SUMMARY */}
        {(activeTab === 'all' || activeTab === 'summary') && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#635ba9]" />
                <h3 className="font-black text-sm text-slate-900">Professional Summary</h3>
              </div>
            </div>

            <textarea
              rows={3}
              value={data.summary}
              onChange={(e) => onChange({ ...data, summary: e.target.value })}
              className="w-full p-3 text-xs bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:border-[#635ba9] leading-relaxed"
            />
          </div>
        )}

        {/* 3. WORK EXPERIENCE & RECLASSIFICATION */}
        {(activeTab === 'all' || activeTab === 'experience') && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#635ba9]" />
                <h3 className="font-black text-sm text-slate-900">
                  Work Experience ({data.experience.length})
                </h3>
              </div>

              <button
                onClick={() => {
                  onChange({
                    ...data,
                    experience: [
                      ...data.experience,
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
                  });
                }}
                className="px-3 py-1 rounded-lg bg-purple-50 text-[#635ba9] text-xs font-bold hover:bg-purple-100 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Experience
              </button>
            </div>

            {data.experience.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No work experience listed. Freshers can proceed with projects.</p>
            ) : (
              <div className="space-y-4">
                {data.experience.map((exp, idx) => (
                  <div key={exp.id || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-700">#{idx + 1} {exp.company || 'Company'}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* RECLASSIFY BUTTON: Move to Projects */}
                        <button
                          onClick={() => moveExperienceToProjects(idx)}
                          className="px-2 py-1 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-bold flex items-center gap-1 transition"
                          title="If this was a personal or academic project rather than full-time employment"
                        >
                          <MoveRight className="w-3 h-3" /> Move to Projects
                        </button>

                        <button
                          onClick={() => {
                            const updated = data.experience.filter((_, i) => i !== idx);
                            onChange({ ...data, experience: updated });
                          }}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-500">Company</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => {
                            const updated = [...data.experience];
                            updated[idx] = { ...updated[idx], company: e.target.value };
                            onChange({ ...data, experience: updated });
                          }}
                          className="w-full px-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-500">Role / Title</label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => {
                            const updated = [...data.experience];
                            updated[idx] = { ...updated[idx], role: e.target.value };
                            onChange({ ...data, experience: updated });
                          }}
                          className="w-full px-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-500">Dates</label>
                        <input
                          type="text"
                          value={exp.dates}
                          onChange={(e) => {
                            const updated = [...data.experience];
                            updated[idx] = { ...updated[idx], dates: e.target.value };
                            onChange({ ...data, experience: updated });
                          }}
                          className="w-full px-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500">Bullets / Description</label>
                      <textarea
                        rows={3}
                        value={exp.description}
                        onChange={(e) => {
                          const updated = [...data.experience];
                          updated[idx] = { ...updated[idx], description: e.target.value };
                          onChange({ ...data, experience: updated });
                        }}
                        className="w-full p-2.5 text-xs bg-white rounded-lg border border-slate-200 leading-relaxed"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4. PROJECTS & RECLASSIFICATION */}
        {(activeTab === 'all' || activeTab === 'projects') && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-[#635ba9]" />
                <h3 className="font-black text-sm text-slate-900">
                  Projects & Initiatives ({data.projects.length})
                </h3>
              </div>

              <button
                onClick={() => {
                  onChange({
                    ...data,
                    projects: [
                      ...data.projects,
                      {
                        id: `proj-${Date.now()}`,
                        title: '',
                        technologies: '',
                        description: '',
                        url: ''
                      }
                    ]
                  });
                }}
                className="px-3 py-1 rounded-lg bg-purple-50 text-[#635ba9] text-xs font-bold hover:bg-purple-100 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Project
              </button>
            </div>

            {data.projects.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No projects listed yet.</p>
            ) : (
              <div className="space-y-4">
                {data.projects.map((proj, idx) => (
                  <div key={proj.id || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700">#{idx + 1} {proj.title || 'Project'}</span>

                      <div className="flex items-center gap-2">
                        {/* RECLASSIFY BUTTON: Move to Experience */}
                        <button
                          onClick={() => moveProjectToExperience(idx)}
                          className="px-2 py-1 rounded bg-purple-50 hover:bg-purple-100 text-[#635ba9] text-[10px] font-bold flex items-center gap-1 transition"
                          title="If this was contract or production client work"
                        >
                          <MoveRight className="w-3 h-3" /> Move to Experience
                        </button>

                        <button
                          onClick={() => {
                            const updated = data.projects.filter((_, i) => i !== idx);
                            onChange({ ...data, projects: updated });
                          }}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-500">Project Title</label>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => {
                            const updated = [...data.projects];
                            updated[idx] = { ...updated[idx], title: e.target.value };
                            onChange({ ...data, projects: updated });
                          }}
                          className="w-full px-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-500">Technologies</label>
                        <input
                          type="text"
                          value={proj.technologies || ''}
                          onChange={(e) => {
                            const updated = [...data.projects];
                            updated[idx] = { ...updated[idx], technologies: e.target.value };
                            onChange({ ...data, projects: updated });
                          }}
                          className="w-full px-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500">Description</label>
                      <textarea
                        rows={2}
                        value={proj.description}
                        onChange={(e) => {
                          const updated = [...data.projects];
                          updated[idx] = { ...updated[idx], description: e.target.value };
                          onChange({ ...data, projects: updated });
                        }}
                        className="w-full p-2.5 text-xs bg-white rounded-lg border border-slate-200 leading-relaxed"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 5. EDUCATION */}
        {(activeTab === 'all' || activeTab === 'education') && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#635ba9]" />
                <h3 className="font-black text-sm text-slate-900">
                  Education ({data.education.length})
                </h3>
              </div>

              <button
                onClick={() => {
                  onChange({
                    ...data,
                    education: [
                      ...data.education,
                      {
                        id: `edu-${Date.now()}`,
                        school: '',
                        degree: '',
                        year: '',
                        gpa: '',
                        coursework: ''
                      }
                    ]
                  });
                }}
                className="px-3 py-1 rounded-lg bg-purple-50 text-[#635ba9] text-xs font-bold hover:bg-purple-100 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Degree
              </button>
            </div>

            <div className="space-y-3">
              {data.education.map((edu, idx) => (
                <div key={edu.id || idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">#{idx + 1} {edu.school || 'Institution'}</span>
                    <button
                      onClick={() => {
                        const updated = data.education.filter((_, i) => i !== idx);
                        onChange({ ...data, education: updated });
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500">University / College</label>
                      <input
                        type="text"
                        value={edu.school}
                        onChange={(e) => {
                          const updated = [...data.education];
                          updated[idx] = { ...updated[idx], school: e.target.value };
                          onChange({ ...data, education: updated });
                        }}
                        className="w-full px-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500">Degree</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => {
                          const updated = [...data.education];
                          updated[idx] = { ...updated[idx], degree: e.target.value };
                          onChange({ ...data, education: updated });
                        }}
                        className="w-full px-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500">Graduation Year</label>
                      <input
                        type="text"
                        value={edu.year}
                        onChange={(e) => {
                          const updated = [...data.education];
                          updated[idx] = { ...updated[idx], year: e.target.value };
                          onChange({ ...data, education: updated });
                        }}
                        className="w-full px-2.5 py-1.5 text-xs bg-white rounded-lg border border-slate-200"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. SKILLS */}
        {(activeTab === 'all' || activeTab === 'skills') && (
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-[#635ba9]" />
                <h3 className="font-black text-sm text-slate-900">
                  Skills & Technical Stack ({currentSkillsList.length})
                </h3>
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type a skill and press Enter..."
                value={newSkillText}
                onChange={(e) => setNewSkillText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const clean = newSkillText.trim();
                    if (clean && !currentSkillsList.includes(clean)) {
                      onChange({ ...data, skills: [...currentSkillsList, clean] });
                      setNewSkillText('');
                    }
                  }
                }}
                className="flex-1 px-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200"
              />
              <button
                onClick={() => {
                  const clean = newSkillText.trim();
                  if (clean && !currentSkillsList.includes(clean)) {
                    onChange({ ...data, skills: [...currentSkillsList, clean] });
                    setNewSkillText('');
                  }
                }}
                className="px-3 py-1.5 bg-[#635ba9] text-white text-xs font-bold rounded-lg"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {currentSkillsList.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-[#635ba9] border border-purple-200 flex items-center gap-1.5"
                >
                  <span>{skill}</span>
                  <button
                    onClick={() => {
                      const updated = currentSkillsList.filter((_, i) => i !== idx);
                      onChange({ ...data, skills: updated });
                    }}
                    className="hover:text-rose-600 transition"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Footer Navigation */}
      <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-200">
        <button
          onClick={onBack}
          className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition"
        >
          Back
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={onProceedToDesign}
            className="px-4 py-2.5 text-slate-600 hover:text-slate-900 text-xs font-semibold transition"
          >
            Skip Tailoring
          </button>

          <button
            onClick={onProceedToTailoring}
            className="px-5 py-2.5 rounded-xl bg-[#635ba9] hover:bg-[#524a91] text-white font-bold text-xs flex items-center gap-1.5 shadow-md transition active:scale-98"
          >
            <span>Smart Tailoring (Optional)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
}
