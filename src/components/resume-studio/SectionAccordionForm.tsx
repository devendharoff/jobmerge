'use client';

import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  X,
  Sparkles,
  Loader2,
  Check,
  Wand2,
} from 'lucide-react';
import { StudioResumeDoc, StudioSectionId } from './types';

interface SectionAccordionFormProps {
  section: StudioSectionId | 'personal';
  doc: StudioResumeDoc;
  onChange: (next: StudioResumeDoc) => void;
}

interface SummaryVariant {
  id: string;
  title: string;
  text: string;
}

interface AchievementSuggestion {
  title: string;
  detail: string;
}

export default function SectionAccordionForm({
  section,
  doc,
  onChange,
}: SectionAccordionFormProps) {
  const [skillInput, setSkillInput] = useState('');
  const [certInput, setCertInput] = useState('');

  // Inline AI states
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryVariants, setSummaryVariants] = useState<SummaryVariant[]>([]);

  const [bulletLoadingIdx, setBulletLoadingIdx] = useState<number | null>(null);
  const [bulletPrompts, setBulletPrompts] = useState<Record<number, string>>({});
  const [bulletPreview, setBulletPreview] = useState<{ idx: number; text: string } | null>(null);

  const [strengthLoading, setStrengthLoading] = useState(false);
  const [strengthFocus, setStrengthFocus] = useState('');
  const [strengthSuggestions, setStrengthSuggestions] = useState<AchievementSuggestion[]>([]);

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

  const handleAiSummary = async () => {
    setSummaryLoading(true);
    try {
      const res = await fetch('/api/ai/enhance-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentSummary: doc.personal.summary,
          targetRole: doc.personal.title,
          experiences: doc.experience.map((e) => ({
            role: e.role,
            company: e.company,
            dates: e.dates,
            description: e.bullets,
          })),
          skills: doc.skills,
          education: doc.education,
        }),
      });
      const data = await res.json();
      if (data?.ok && Array.isArray(data.variants)) {
        setSummaryVariants(data.variants);
      }
    } finally {
      setSummaryLoading(false);
    }
  };

  const handleAiBullets = async (idx: number) => {
    const exp = doc.experience[idx];
    if (!exp || !exp.bullets.trim()) return;
    setBulletLoadingIdx(idx);
    try {
      const res = await fetch('/api/ai/enhance-bullets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText: exp.bullets,
          role: exp.role,
          company: exp.company,
          skillsUsed: doc.skills.slice(0, 8).join(', '),
          customPrompt: bulletPrompts[idx] || '',
          context: 'experience',
        }),
      });
      const data = await res.json();
      if (data?.ok && data.appliedText) {
        setBulletPreview({ idx, text: data.appliedText });
      }
    } finally {
      setBulletLoadingIdx(null);
    }
  };

  const handleAiStrengths = async () => {
    setStrengthLoading(true);
    try {
      const res = await fetch('/api/ai/highlight-strengths', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: doc.personal.title,
          summary: doc.personal.summary,
          experiences: doc.experience,
          skills: doc.skills,
          customRequest: strengthFocus,
        }),
      });
      const data = await res.json();
      if (data?.ok && Array.isArray(data.achievements)) {
        setStrengthSuggestions(data.achievements);
      }
    } finally {
      setStrengthLoading(false);
    }
  };

  if (section === 'personal') {
    return (
      <div className="pt-2.5 pb-1 px-1 space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">Full Name</label>
            <input
              type="text"
              value={doc.personal.name}
              onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, name: e.target.value } }))}
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">Headline / Role</label>
            <input
              type="text"
              value={doc.personal.title}
              onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, title: e.target.value } }))}
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">Email</label>
            <input
              type="email"
              value={doc.personal.email}
              onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, email: e.target.value } }))}
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">Phone</label>
            <input
              type="text"
              value={doc.personal.phone}
              onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, phone: e.target.value } }))}
              placeholder="+1 (555) 000-0000"
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">Location</label>
            <input
              type="text"
              value={doc.personal.location}
              onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, location: e.target.value } }))}
              placeholder="City, State"
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">LinkedIn</label>
            <input
              type="text"
              value={doc.personal.linkedin}
              onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, linkedin: e.target.value } }))}
              placeholder="linkedin.com/in/you"
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">GitHub</label>
            <input
              type="text"
              value={doc.personal.github}
              onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, github: e.target.value } }))}
              placeholder="github.com/you"
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1">Photo URL</label>
            <input
              type="text"
              value={doc.personal.photo}
              onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, photo: e.target.value } }))}
              placeholder="https://..."
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
            />
          </div>
        </div>
      </div>
    );
  }

  if (section === 'summary') {
    const words = doc.personal.summary.trim().split(/\s+/).filter(Boolean).length;
    return (
      <div className="pt-2.5 pb-1 px-1 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-500">Professional Summary</span>
          <span className="text-[10px] text-slate-400">
            {words} words · {doc.personal.summary.length} chars
          </span>
        </div>
        <textarea
          rows={4}
          value={doc.personal.summary}
          onChange={(e) => update((p) => ({ ...p, personal: { ...p.personal, summary: e.target.value } }))}
          placeholder="Write a concise 2-4 sentence summary..."
          className="w-full px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 leading-relaxed"
        />
        <button
          type="button"
          onClick={handleAiSummary}
          disabled={summaryLoading}
          className="w-full py-1.5 px-3 rounded-lg bg-indigo-600 text-white text-[11px] font-bold hover:bg-indigo-700 disabled:opacity-60 flex items-center justify-center gap-1.5 shadow-xs transition-colors"
        >
          {summaryLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
          {summaryLoading ? 'Generating 3 Grounded Variants...' : 'AI Write Summary (3 Styles)'}
        </button>

        {summaryVariants.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700">
                Click a variant to apply
              </span>
              <button
                type="button"
                onClick={() => setSummaryVariants([])}
                className="text-[10px] text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            </div>
            {summaryVariants.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  update((p) => ({ ...p, personal: { ...p.personal, summary: v.text } }));
                  setSummaryVariants([]);
                }}
                className="w-full text-left p-2.5 rounded-lg border border-indigo-200 bg-indigo-50/40 hover:bg-indigo-50 hover:border-indigo-400 transition-colors"
              >
                <div className="text-[11px] font-bold text-indigo-800 mb-0.5">{v.title}</div>
                <div className="text-[11px] text-slate-700 leading-snug">{v.text}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (section === 'experience') {
    return (
      <div className="pt-2.5 pb-1 px-1 space-y-2.5">
        {doc.experience.map((exp, idx) => (
          <div key={exp.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Role #{idx + 1}</span>
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => update((p) => ({ ...p, experience: moveArr(p.experience, idx, -1) }))}
                  className="p-1 text-slate-400 hover:text-indigo-600"
                >
                  <ArrowUp className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => update((p) => ({ ...p, experience: moveArr(p.experience, idx, 1) }))}
                  className="p-1 text-slate-400 hover:text-indigo-600"
                >
                  <ArrowDown className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => update((p) => ({ ...p, experience: p.experience.filter((_, i) => i !== idx) }))}
                  className="p-1 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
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
                className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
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
                className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
              />
              <input
                type="text"
                placeholder="Dates"
                value={exp.dates}
                onChange={(e) =>
                  update((p) => ({
                    ...p,
                    experience: p.experience.map((x, i) => (i === idx ? { ...x, dates: e.target.value } : x)),
                  }))
                }
                className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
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
                className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
              />
            </div>
            <textarea
              rows={3}
              placeholder="• Led ...&#10;• Increased ..."
              value={exp.bullets}
              onChange={(e) =>
                update((p) => ({
                  ...p,
                  experience: p.experience.map((x, i) => (i === idx ? { ...x, bullets: e.target.value } : x)),
                }))
              }
              className="w-full px-2 py-1.5 text-xs bg-white border border-slate-200 rounded-md leading-relaxed"
            />
            {/* Inline AI Bullet Rewriter + Open-form Custom Prompt */}
            <div className="flex gap-1.5 pt-0.5">
              <input
                type="text"
                value={bulletPrompts[idx] || ''}
                onChange={(e) => setBulletPrompts((p) => ({ ...p, [idx]: e.target.value }))}
                placeholder="Optional AI prompt (e.g. shorter, leadership)..."
                className="flex-1 px-2 py-1 text-[11px] bg-white border border-slate-200 rounded-md"
              />
              <button
                type="button"
                onClick={() => handleAiBullets(idx)}
                disabled={bulletLoadingIdx === idx}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-600 text-white text-[11px] font-bold hover:bg-indigo-700 disabled:opacity-60 shrink-0"
              >
                {bulletLoadingIdx === idx ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Wand2 className="w-3 h-3" />
                )}
                Rewrite
              </button>
            </div>
            {bulletPreview?.idx === idx && (
              <div className="p-2 rounded-md border border-indigo-200 bg-indigo-50/70 space-y-1.5">
                <div className="text-[10px] font-bold text-indigo-800 uppercase">AI Suggested Rewrite</div>
                <div className="text-[11px] text-slate-700 whitespace-pre-line leading-snug">
                  {bulletPreview.text}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      update((p) => ({
                        ...p,
                        experience: p.experience.map((x, i) =>
                          i === idx ? { ...x, bullets: bulletPreview.text } : x
                        ),
                      }));
                      setBulletPreview(null);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-indigo-600 text-white text-[10px] font-bold hover:bg-indigo-700"
                  >
                    <Check className="w-3 h-3" />
                    Apply
                  </button>
                  <button
                    type="button"
                    onClick={() => setBulletPreview(null)}
                    className="px-2 py-1 rounded text-[10px] font-semibold text-slate-600 hover:bg-slate-200/70"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}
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
          className="w-full py-1.5 rounded-lg border border-dashed border-slate-300 text-[11px] font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Experience
        </button>
      </div>
    );
  }

  if (section === 'education') {
    return (
      <div className="pt-2.5 pb-1 px-1 space-y-2">
        {doc.education.map((ed, idx) => (
          <div key={ed.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500">Education #{idx + 1}</span>
              <button
                type="button"
                onClick={() => update((p) => ({ ...p, education: p.education.filter((_, i) => i !== idx) }))}
                className="p-0.5 text-slate-400 hover:text-rose-600"
              >
                <Trash2 className="w-3 h-3" />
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
              className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
            />
            <div className="grid grid-cols-2 gap-1.5">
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
                className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
              />
              <input
                type="text"
                placeholder="Dates"
                value={ed.dates}
                onChange={(e) =>
                  update((p) => ({
                    ...p,
                    education: p.education.map((x, i) => (i === idx ? { ...x, dates: e.target.value } : x)),
                  }))
                }
                className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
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
          className="w-full py-1.5 rounded-lg border border-dashed border-slate-300 text-[11px] font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Education
        </button>
      </div>
    );
  }

  if (section === 'skills') {
    return (
      <div className="pt-2.5 pb-1 px-1 space-y-2">
        <div className="flex gap-1.5">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
            placeholder="Add skills (comma-separated)..."
            className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
          />
          <button
            type="button"
            onClick={handleAddSkill}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-[11px] font-bold hover:bg-indigo-700"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {doc.skills.map((sk, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 text-[11px] font-semibold"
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
    );
  }

  if (section === 'projects') {
    return (
      <div className="pt-2.5 pb-1 px-1 space-y-2">
        {doc.projects.map((pr, idx) => (
          <div key={pr.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500">Project #{idx + 1}</span>
              <button
                type="button"
                onClick={() => update((p) => ({ ...p, projects: p.projects.filter((_, i) => i !== idx) }))}
                className="p-0.5 text-slate-400 hover:text-rose-600"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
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
                className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
              />
              <input
                type="text"
                placeholder="Link"
                value={pr.link}
                onChange={(e) =>
                  update((p) => ({
                    ...p,
                    projects: p.projects.map((x, i) => (i === idx ? { ...x, link: e.target.value } : x)),
                  }))
                }
                className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Description..."
              value={pr.description}
              onChange={(e) =>
                update((p) => ({
                  ...p,
                  projects: p.projects.map((x, i) => (i === idx ? { ...x, description: e.target.value } : x)),
                }))
              }
              className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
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
          className="w-full py-1.5 rounded-lg border border-dashed border-slate-300 text-[11px] font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </div>
    );
  }

  if (section === 'achievements') {
    return (
      <div className="pt-2.5 pb-1 px-1 space-y-2.5">
        {doc.achievements.map((a, idx) => (
          <div key={a.id || idx} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500">Achievement #{idx + 1}</span>
              <button
                type="button"
                onClick={() => update((p) => ({ ...p, achievements: p.achievements.filter((_, i) => i !== idx) }))}
                className="p-0.5 text-slate-400 hover:text-rose-600"
              >
                <Trash2 className="w-3 h-3" />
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
              className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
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
              className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
            />
          </div>
        ))}

        <div className="p-2 rounded-lg border border-indigo-100 bg-indigo-50/40 space-y-1.5">
          <div className="flex gap-1.5">
            <input
              type="text"
              value={strengthFocus}
              onChange={(e) => setStrengthFocus(e.target.value)}
              placeholder="Optional focus (e.g. Revenue, Scale)..."
              className="flex-1 px-2 py-1 text-[11px] bg-white border border-slate-200 rounded-md"
            />
            <button
              type="button"
              onClick={handleAiStrengths}
              disabled={strengthLoading}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-indigo-600 text-white text-[11px] font-bold hover:bg-indigo-700 disabled:opacity-60 shrink-0"
            >
              {strengthLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
              Highlight
            </button>
          </div>
          {strengthSuggestions.length > 0 && (
            <div className="space-y-1 pt-1">
              {strengthSuggestions.map((s, i) => (
                <div key={i} className="p-2 rounded bg-white border border-indigo-200 flex items-start justify-between gap-2">
                  <div className="text-[11px]">
                    <div className="font-bold text-indigo-800">{s.title}</div>
                    <div className="text-slate-600">{s.detail}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      update((p) => ({
                        ...p,
                        achievements: [
                          ...p.achievements,
                          { id: `ach-${Date.now()}-${i}`, title: s.title, detail: s.detail },
                        ],
                      }));
                      setStrengthSuggestions((prev) => prev.filter((_, idx) => idx !== i));
                    }}
                    className="px-2 py-0.5 rounded bg-indigo-600 text-white text-[10px] font-bold shrink-0"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            update((p) => ({
              ...p,
              achievements: [...p.achievements, { id: `ach-${Date.now()}`, title: 'Key Achievement', detail: 'Impact details' }],
            }))
          }
          className="w-full py-1.5 rounded-lg border border-dashed border-slate-300 text-[11px] font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Achievement
        </button>
      </div>
    );
  }

  if (section === 'languages') {
    return (
      <div className="pt-2.5 pb-1 px-1 space-y-2">
        {doc.languages.map((lg, idx) => (
          <div key={lg.id || idx} className="flex items-center gap-1.5">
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
              className="flex-1 px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
            />
            <input
              type="text"
              placeholder="Level"
              value={lg.level}
              onChange={(e) =>
                update((p) => ({
                  ...p,
                  languages: p.languages.map((x, i) => (i === idx ? { ...x, level: e.target.value } : x)),
                }))
              }
              className="w-24 px-2 py-1 text-xs bg-white border border-slate-200 rounded-md"
            />
            <button
              type="button"
              onClick={() => update((p) => ({ ...p, languages: p.languages.filter((_, i) => i !== idx) }))}
              className="p-1 text-slate-400 hover:text-rose-600"
            >
              <Trash2 className="w-3 h-3" />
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
          className="w-full py-1.5 rounded-lg border border-dashed border-slate-300 text-[11px] font-bold text-slate-600 hover:border-indigo-500 hover:text-indigo-600 flex items-center justify-center gap-1"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Language
        </button>
      </div>
    );
  }

  return (
    <div className="pt-2.5 pb-1 px-1 space-y-2">
      <div className="flex gap-1.5">
        <input
          type="text"
          value={certInput}
          onChange={(e) => setCertInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCert())}
          placeholder="Add certification..."
          className="flex-1 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
        />
        <button
          type="button"
          onClick={handleAddCert}
          className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-[11px] font-bold hover:bg-indigo-700"
        >
          Add
        </button>
      </div>
      <div className="space-y-1.5">
        {doc.certifications.map((c, idx) => (
          <div key={idx} className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
            <span className="truncate">{c}</span>
            <button
              type="button"
              onClick={() => update((p) => ({ ...p, certifications: p.certifications.filter((_, i) => i !== idx) }))}
              className="text-slate-400 hover:text-rose-600"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
