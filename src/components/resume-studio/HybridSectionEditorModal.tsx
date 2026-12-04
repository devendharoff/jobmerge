'use client';

import React, { useState } from 'react';
import {
  X,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Check,
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Award,
  FolderGit2,
  Wrench,
  Languages,
  BadgeCheck,
} from 'lucide-react';
import { StudioResumeDoc, StudioSectionId, SECTION_LABELS } from './types';

interface HybridSectionEditorModalProps {
  section: StudioSectionId | 'personal' | null;
  doc: StudioResumeDoc;
  onChange: (next: StudioResumeDoc) => void;
  onClose: () => void;
  onSelectSection: (sec: StudioSectionId | 'personal') => void;
}

const SECTION_ICONS: Record<StudioSectionId | 'personal', React.ReactNode> = {
  personal: <User className="w-4 h-4" />,
  summary: <FileText className="w-4 h-4" />,
  experience: <Briefcase className="w-4 h-4" />,
  education: <GraduationCap className="w-4 h-4" />,
  achievements: <Award className="w-4 h-4" />,
  projects: <FolderGit2 className="w-4 h-4" />,
  skills: <Wrench className="w-4 h-4" />,
  languages: <Languages className="w-4 h-4" />,
  certifications: <BadgeCheck className="w-4 h-4" />,
};

export default function HybridSectionEditorModal({
  section,
  doc,
  onChange,
  onClose,
  onSelectSection,
}: HybridSectionEditorModalProps) {
  const [skillInput, setSkillInput] = useState('');
  const [certInput, setCertInput] = useState('');

  if (!section) return null;

  const update = (updater: (prev: StudioResumeDoc) => StudioResumeDoc) => {
    onChange({ ...updater(doc), updatedAt: new Date().toISOString() });
  };

  const moveArr = <T,>(arr: T[], idx: number, dir: -1 | 1): T[] => {
    const next = [...arr];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return next;
    [next[idx], next[target]] = [next[target], next[idx]];
    return next;
  };

  const allTabs: Array<{ id: StudioSectionId | 'personal'; label: string }> = [
    { id: 'personal', label: 'Header' },
    { id: 'summary', label: 'Summary' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'languages', label: 'Languages' },
    { id: 'certifications', label: 'Certifications' },
  ];

  const handleAddSkill = () => {
    const items = skillInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!items.length) return;
    update((prev) => ({
      ...prev,
      skills: Array.from(new Set([...prev.skills, ...items])),
    }));
    setSkillInput('');
  };

  const handleAddCert = () => {
    const val = certInput.trim();
    if (!val) return;
    update((prev) => ({
      ...prev,
      certifications: [...prev.certifications, val],
    }));
    setCertInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/40 backdrop-blur-[2px]">
      <div className="w-full max-w-xl h-full bg-white border-l border-slate-200 shadow-2xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              {SECTION_ICONS[section]}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {section === 'personal' ? 'Header & Contact Details' : `Edit ${SECTION_LABELS[section]}`}
              </h3>
              <p className="text-xs text-slate-500">
                Hybrid mode — changes sync live with inline canvas
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Switcher Pills */}
        <div className="px-5 py-2.5 border-b border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar bg-white">
          {allTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectSection(t.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                section === t.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {section === 'personal' && (
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={doc.personal.name}
                    onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, name: e.target.value } }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Headline / Role Title</label>
                  <input
                    type="text"
                    value={doc.personal.title}
                    onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, title: e.target.value } }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={doc.personal.email}
                    onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, email: e.target.value } }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={doc.personal.phone}
                    onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, phone: e.target.value } }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={doc.personal.location}
                    onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, location: e.target.value } }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn</label>
                  <input
                    type="text"
                    value={doc.personal.linkedin}
                    onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, linkedin: e.target.value } }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">GitHub</label>
                  <input
                    type="text"
                    value={doc.personal.github}
                    onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, github: e.target.value } }))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Photo URL (optional)</label>
                  <input
                    type="text"
                    value={doc.personal.photo}
                    onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, photo: e.target.value } }))}
                    placeholder="https://..."
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}

          {section === 'summary' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700">Professional Summary</label>
                <span className="text-[11px] text-slate-400">
                  {doc.personal.summary.trim().split(/\s+/).filter(Boolean).length} words · {doc.personal.summary.length} chars
                </span>
              </div>
              <textarea
                rows={6}
                value={doc.personal.summary}
                onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, summary: e.target.value } }))}
                placeholder="Write a concise 2-4 sentence summary highlighting years of experience, core domain, and measurable impact..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 leading-relaxed"
              />
              <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-800 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span>
                  Tip: Keep your summary under 60 words and include 2+ quantifiable outcomes or domain keywords for higher ATS scores.
                </span>
              </div>
            </div>
          )}

          {section === 'experience' && (
            <div className="space-y-4">
              {doc.experience.map((exp, idx) => (
                <div key={exp.id || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Role #{idx + 1}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => update((p) => ({ ...p, experience: moveArr(p.experience, idx, -1) }))}
                        className="p-1 text-slate-400 hover:text-indigo-600 rounded"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => update((p) => ({ ...p, experience: moveArr(p.experience, idx, 1) }))}
                        className="p-1 text-slate-400 hover:text-indigo-600 rounded"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => update((p) => ({ ...p, experience: p.experience.filter((_, i) => i !== idx) }))}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Role / Title"
                      value={exp.role}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          experience: p.experience.map((x, i) => (i === idx ? { ...x, role: e.target.value } : x)),
                        }))
                      }
                      className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={exp.company}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          experience: p.experience.map((x, i) => (i === idx ? { ...x, company: e.target.value } : x)),
                        }))
                      }
                      className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Dates (e.g. 2021 – Present)"
                      value={exp.dates}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          experience: p.experience.map((x, i) => (i === idx ? { ...x, dates: e.target.value } : x)),
                        }))
                      }
                      className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Location"
                      value={exp.location}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          experience: p.experience.map((x, i) => (i === idx ? { ...x, location: e.target.value } : x)),
                        }))
                      }
                      className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                  </div>
                  <textarea
                    rows={4}
                    placeholder="• Led ...&#10;• Increased ..."
                    value={exp.bullets}
                    onChange={(e) =>
                      update((p) => ({
                        ...p,
                        experience: p.experience.map((x, i) => (i === idx ? { ...x, bullets: e.target.value } : x)),
                      }))
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg leading-relaxed"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  update((p) => ({
                    ...p,
                    experience: [
                      ...p.experience,
                      {
                        id: `exp-${Date.now()}`,
                        role: 'New Role',
                        company: 'Company Name',
                        location: 'Remote',
                        dates: '2024 – Present',
                        bullets: '• Delivered measurable impact.',
                      },
                    ],
                  }))
                }
                className="w-full py-2.5 rounded-xl border-2 border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50/40 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Experience Entry
              </button>
            </div>
          )}

          {section === 'education' && (
            <div className="space-y-3">
              {doc.education.map((ed, idx) => (
                <div key={ed.id || idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">Education #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => update((p) => ({ ...p, education: p.education.filter((_, i) => i !== idx) }))}
                      className="p-1 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Degree / Major"
                    value={ed.degree}
                    onChange={(e) =>
                      update((p) => ({
                        ...p,
                        education: p.education.map((x, i) => (i === idx ? { ...x, degree: e.target.value } : x)),
                      }))
                    }
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="School / University"
                      value={ed.school}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          education: p.education.map((x, i) => (i === idx ? { ...x, school: e.target.value } : x)),
                        }))
                      }
                      className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Dates (e.g. 2018 – 2022)"
                      value={ed.dates}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          education: p.education.map((x, i) => (i === idx ? { ...x, dates: e.target.value } : x)),
                        }))
                      }
                      className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  update((p) => ({
                    ...p,
                    education: [
                      ...p.education,
                      { id: `edu-${Date.now()}`, degree: 'B.S. in Computer Science', school: 'University', dates: '2020 – 2024' },
                    ],
                  }))
                }
                className="w-full py-2.5 rounded-xl border-2 border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Add Education
              </button>
            </div>
          )}

          {section === 'skills' && (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  placeholder="Add skills (comma-separated, e.g. React, Python, SQL)"
                  className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {doc.skills.map((sk, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold"
                  >
                    {sk}
                    <button
                      type="button"
                      onClick={() => update((p) => ({ ...p, skills: p.skills.filter((_, i) => i !== idx) }))}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {section === 'projects' && (
            <div className="space-y-3">
              {doc.projects.map((pr, idx) => (
                <div key={pr.id || idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">Project #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => update((p) => ({ ...p, projects: p.projects.filter((_, i) => i !== idx) }))}
                      className="p-1 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Project Name"
                      value={pr.name}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          projects: p.projects.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)),
                        }))
                      }
                      className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Link (e.g. github.com/...)"
                      value={pr.link}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          projects: p.projects.map((x, i) => (i === idx ? { ...x, link: e.target.value } : x)),
                        }))
                      }
                      className="px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Description & impact..."
                    value={pr.description}
                    onChange={(e) =>
                      update((p) => ({
                        ...p,
                        projects: p.projects.map((x, i) => (i === idx ? { ...x, description: e.target.value } : x)),
                      }))
                    }
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  update((p) => ({
                    ...p,
                    projects: [
                      ...p.projects,
                      { id: `proj-${Date.now()}`, name: 'New Project', link: 'github.com/user/repo', description: 'Built ...' },
                    ],
                  }))
                }
                className="w-full py-2.5 rounded-xl border-2 border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Add Project
              </button>
            </div>
          )}

          {section === 'achievements' && (
            <div className="space-y-3">
              {doc.achievements.map((a, idx) => (
                <div key={a.id || idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">Achievement #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => update((p) => ({ ...p, achievements: p.achievements.filter((_, i) => i !== idx) }))}
                      className="p-1 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Title"
                    value={a.title}
                    onChange={(e) =>
                      update((p) => ({
                        ...p,
                        achievements: p.achievements.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)),
                      }))
                    }
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                  />
                  <textarea
                    rows={2}
                    placeholder="Details..."
                    value={a.detail}
                    onChange={(e) =>
                      update((p) => ({
                        ...p,
                        achievements: p.achievements.map((x, i) => (i === idx ? { ...x, detail: e.target.value } : x)),
                      }))
                    }
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  update((p) => ({
                    ...p,
                    achievements: [...p.achievements, { id: `ach-${Date.now()}`, title: 'Key Achievement', detail: 'Impact details' }],
                  }))
                }
                className="w-full py-2.5 rounded-xl border-2 border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Add Achievement
              </button>
            </div>
          )}

          {section === 'languages' && (
            <div className="space-y-3">
              {doc.languages.map((lg, idx) => (
                <div key={lg.id || idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Language"
                    value={lg.name}
                    onChange={(e) =>
                      update((p) => ({
                        ...p,
                        languages: p.languages.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)),
                      }))
                    }
                    className="flex-1 px-3 py-1.5 text-sm border border-slate-200 rounded-lg"
                  />
                  <input
                    type="text"
                    placeholder="Level (e.g. Native)"
                    value={lg.level}
                    onChange={(e) =>
                      update((p) => ({
                        ...p,
                        languages: p.languages.map((x, i) => (i === idx ? { ...x, level: e.target.value } : x)),
                      }))
                    }
                    className="w-36 px-3 py-1.5 text-sm border border-slate-200 rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => update((p) => ({ ...p, languages: p.languages.filter((_, i) => i !== idx) }))}
                    className="p-1.5 text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  update((p) => ({
                    ...p,
                    languages: [...p.languages, { id: `lang-${Date.now()}`, name: 'Spanish', level: 'Conversational' }],
                  }))
                }
                className="w-full py-2.5 rounded-xl border-2 border-dashed border-slate-300 text-xs font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                Add Language
              </button>
            </div>
          )}

          {section === 'certifications' && (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={certInput}
                  onChange={(e) => setCertInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCert())}
                  placeholder="Add certification..."
                  className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-xl"
                />
                <button
                  type="button"
                  onClick={handleAddCert}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
                >
                  Add
                </button>
              </div>
              <div className="space-y-2">
                {doc.certifications.map((c, idx) => (
                  <div key={idx} className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm">
                    <span>{c}</span>
                    <button
                      type="button"
                      onClick={() => update((p) => ({ ...p, certifications: p.certifications.filter((_, i) => i !== idx) }))}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-xs text-slate-500">All changes auto-saved to your resume</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 shadow-sm"
          >
            <Check className="w-3.5 h-3.5" />
            Done Editing
          </button>
        </div>
      </div>
    </div>
  );
}
