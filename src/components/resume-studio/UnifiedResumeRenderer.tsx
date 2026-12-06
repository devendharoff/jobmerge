'use client';

import React, { useRef, useEffect } from 'react';
import { Pencil, Plus, ArrowUp, ArrowDown, Copy, X } from 'lucide-react';
import { GoResumeTemplate } from '../../data/goresumeTemplates';
import { StudioResumeDoc, StudioSectionId, SECTION_LABELS } from './types';

export interface UnifiedResumeRendererProps {
  doc: StudioResumeDoc;
  template: GoResumeTemplate;
  editable?: boolean;
  onChange?: (next: StudioResumeDoc) => void;
  onEditSection?: (section: StudioSectionId | 'personal') => void;
}

interface EditableTextProps {
  value: string;
  editable?: boolean;
  onCommit: (val: string) => void;
  placeholder?: string;
  multiline?: boolean;
  style?: React.CSSProperties;
  className?: string;
  as?: 'div' | 'span';
}

function EditableText({
  value,
  editable = true,
  onCommit,
  placeholder = 'Click to edit...',
  multiline = false,
  style,
  className = '',
  as = 'span',
}: EditableTextProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (document.activeElement !== el && el.innerText !== (value || '')) {
      el.innerText = value || '';
    }
  }, [value]);

  const handleBlur = () => {
    const el = ref.current;
    if (!el) return;
    const next = el.innerText;
    if (next !== (value || '')) {
      onCommit(next);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!multiline && e.key === 'Enter') {
      e.preventDefault();
      ref.current?.blur();
    }
  };

  const Tag = as;
  return (
    <Tag
      ref={ref as any}
      contentEditable={editable}
      suppressContentEditableWarning
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      data-placeholder={placeholder}
      className={`outline-none transition-colors ${
        editable
          ? 'hover:bg-indigo-50/60 focus:bg-indigo-50/90 focus:ring-1 focus:ring-indigo-400/70 rounded-[3px] cursor-text empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400'
          : ''
      } ${className}`}
      style={{
        whiteSpace: multiline ? 'pre-line' : undefined,
        ...style,
      }}
    >
      {value}
    </Tag>
  );
}

function LogoBadge({ company, accent }: { company: string; accent: string }) {
  const letters = (company || 'CO')
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      style={{
        display: 'inline-grid',
        placeItems: 'center',
        width: 24,
        height: 24,
        borderRadius: 6,
        background: `${accent}18`,
        color: accent,
        fontWeight: 800,
        fontSize: 10,
        border: `1px solid ${accent}33`,
        flexShrink: 0,
      }}
    >
      {letters || 'CO'}
    </span>
  );
}

export default function UnifiedResumeRenderer({
  doc,
  template,
  editable = true,
  onChange,
  onEditSection,
}: UnifiedResumeRendererProps) {
  const p = doc.personal;
  const s = doc.style;
  const accent = s.accent || template.defaultColor || '#204050';
  const font = s.font || template.font || 'Rubik, sans-serif';
  const layout = template.layout || 'double-column';
  const hasPhoto = s.showPhoto !== undefined ? s.showPhoto : Boolean(template.supportsPhoto);
  const hasLogos = s.showLogos !== undefined ? s.showLogos : Boolean(template.hasLogos);
  const pad = s.margin || 34;
  const lh = s.lineHeight || 1.48;
  const fs = s.fontSize || 11;

  const updateDoc = (updater: (prev: StudioResumeDoc) => StudioResumeDoc) => {
    if (!onChange) return;
    onChange({ ...updater(doc), updatedAt: new Date().toISOString() });
  };

  const updatePersonal = (key: keyof typeof p, val: string) => {
    updateDoc((prev) => ({ ...prev, personal: { ...prev.personal, [key]: val } }));
  };

  const moveItem = <T,>(arr: T[], idx: number, dir: -1 | 1): T[] => {
    const next = [...arr];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return next;
    [next[idx], next[target]] = [next[target], next[idx]];
    return next;
  };

  const addEntry = (sec: StudioSectionId) => {
    updateDoc((prev) => {
      if (sec === 'experience') {
        return {
          ...prev,
          experience: [
            ...prev.experience,
            {
              id: `exp-${Date.now()}`,
              role: 'New Role',
              company: 'Company Name',
              location: 'City, State',
              dates: '2024 – Present',
              bullets: '• Key achievement with measurable impact.',
            },
          ],
        };
      }
      if (sec === 'education') {
        return {
          ...prev,
          education: [
            ...prev.education,
            { id: `edu-${Date.now()}`, degree: 'Degree / Major', school: 'University Name', dates: '2020 – 2024' },
          ],
        };
      }
      if (sec === 'achievements') {
        return {
          ...prev,
          achievements: [
            ...prev.achievements,
            { id: `ach-${Date.now()}`, title: 'Key Achievement', detail: 'Measurable outcome or award.' },
          ],
        };
      }
      if (sec === 'projects') {
        return {
          ...prev,
          projects: [
            ...prev.projects,
            { id: `proj-${Date.now()}`, name: 'Project Name', link: 'github.com/user/repo', description: 'Brief project description.' },
          ],
        };
      }
      if (sec === 'skills') {
        return { ...prev, skills: [...prev.skills, 'New Skill'] };
      }
      if (sec === 'languages') {
        return { ...prev, languages: [...prev.languages, { id: `lang-${Date.now()}`, name: 'Language', level: 'Conversational' }] };
      }
      if (sec === 'certifications') {
        return { ...prev, certifications: [...prev.certifications, 'New Certification'] };
      }
      return prev;
    });
  };

  const SectionWrapper = ({
    id,
    children,
  }: {
    id: StudioSectionId;
    children: React.ReactNode;
  }) => (
    <div className="group/sec relative">
      {editable && onEditSection && (
        <button
          type="button"
          onClick={() => onEditSection(id)}
          className="print:hidden opacity-0 group-hover/sec:opacity-100 transition-opacity absolute -top-1 right-0 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-600 text-white shadow-sm hover:bg-indigo-700"
          title={`Edit ${SECTION_LABELS[id]} via form`}
        >
          <Pencil className="w-2.5 h-2.5" />
          Edit
        </button>
      )}
      {children}
    </div>
  );

  const EntryControls = ({
    onUp,
    onDown,
    onDup,
    onDel,
    showReorder = true,
  }: {
    onUp?: () => void;
    onDown?: () => void;
    onDup?: () => void;
    onDel: () => void;
    showReorder?: boolean;
  }) => {
    if (!editable) return null;
    return (
      <div className="print:hidden opacity-0 group-hover/entry:opacity-100 transition-opacity absolute -top-2 right-0 z-10 flex items-center gap-0.5 bg-white border border-slate-200 rounded-md shadow-sm px-1 py-0.5">
        {showReorder && onUp && (
          <button type="button" onClick={onUp} className="p-0.5 text-slate-500 hover:text-indigo-600" title="Move up">
            <ArrowUp className="w-3 h-3" />
          </button>
        )}
        {showReorder && onDown && (
          <button type="button" onClick={onDown} className="p-0.5 text-slate-500 hover:text-indigo-600" title="Move down">
            <ArrowDown className="w-3 h-3" />
          </button>
        )}
        {onDup && (
          <button type="button" onClick={onDup} className="p-0.5 text-slate-500 hover:text-indigo-600" title="Duplicate">
            <Copy className="w-3 h-3" />
          </button>
        )}
        <button type="button" onClick={onDel} className="p-0.5 text-slate-500 hover:text-rose-600" title="Delete">
          <X className="w-3 h-3" />
        </button>
      </div>
    );
  };

  const AddInlineBtn = ({ sec, label, darkBg = false }: { sec: StudioSectionId; label: string; darkBg?: boolean }) => {
    if (!editable) return null;
    return (
      <button
        type="button"
        onClick={() => addEntry(sec)}
        className={`print:hidden opacity-0 group-hover/sec:opacity-100 focus:opacity-100 mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded border border-dashed transition-opacity ${
          darkBg
            ? 'border-white/35 text-white/80 hover:bg-white/10'
            : 'border-slate-300 text-slate-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/50'
        }`}
      >
        <Plus className="w-2.5 h-2.5" />
        {label}
      </button>
    );
  };

  const avatarBox = (size = 78, border = accent, radius = '50%', forceShow = false) => {
    if (!hasPhoto && !forceShow) return null;
    if (p.photo) {
      return (
        <img
          src={p.photo}
          alt={p.name || 'Profile'}
          style={{
            width: size,
            height: size,
            borderRadius: radius,
            objectFit: 'cover',
            border: `2.5px solid ${border}`,
            flexShrink: 0,
          }}
        />
      );
    }
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          background: accent,
          color: '#fff',
          display: 'grid',
          placeItems: 'center',
          fontWeight: 800,
          fontSize: Math.round(size * 0.32),
          border: `2px solid ${border}`,
          flexShrink: 0,
        }}
      >
        {(p.name || 'U').slice(0, 2).toUpperCase()}
      </div>
    );
  };

  const ContactRow = ({ dark = false, sep = ' • ' }: { dark?: boolean; sep?: string }) => {
    const items: Array<{ key: keyof typeof p; val: string; placeholder: string }> = [
      { key: 'email', val: p.email, placeholder: 'email@example.com' },
      { key: 'phone', val: p.phone, placeholder: '+1 (555) 000-0000' },
      { key: 'location', val: p.location, placeholder: 'City, State' },
      { key: 'linkedin', val: p.linkedin, placeholder: 'linkedin.com/in/you' },
    ];
    if (p.github) items.push({ key: 'github', val: p.github, placeholder: 'github.com/you' });
    const visible = items.filter((i) => Boolean(i.val && i.val.trim()));
    if (visible.length === 0 && editable) {
      visible.push(items[0], items[2]);
    }
    return (
      <div style={{ color: dark ? 'rgba(255,255,255,0.88)' : '#4B5563', fontSize: '0.92em', marginTop: 5 }}>
        {visible.map((item, idx) => (
          <React.Fragment key={item.key}>
            {idx > 0 && <span>{sep}</span>}
            <EditableText
              value={item.val}
              editable={editable}
              placeholder={item.placeholder}
              onCommit={(val) => updatePersonal(item.key, val)}
            />
          </React.Fragment>
        ))}
      </div>
    );
  };

  // --- Shared Section Content Renderers ---
  const renderExp = (opts: { tight?: boolean; roleColor?: string; dateColor?: string; compColor?: string } = {}) => (
    <div>
      {doc.experience.map((e, i) => (
        <div key={e.id || i} className="group/entry relative" style={{ marginBottom: opts.tight ? 7 : 10 }}>
          <EntryControls
            onUp={() => updateDoc((prev) => ({ ...prev, experience: moveItem(prev.experience, i, -1) }))}
            onDown={() => updateDoc((prev) => ({ ...prev, experience: moveItem(prev.experience, i, 1) }))}
            onDup={() =>
              updateDoc((prev) => {
                const next = [...prev.experience];
                next.splice(i + 1, 0, { ...e, id: `exp-${Date.now()}` });
                return { ...prev, experience: next };
              })
            }
            onDel={() => updateDoc((prev) => ({ ...prev, experience: prev.experience.filter((_, idx) => idx !== i) }))}
          />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            {hasLogos && <LogoBadge company={e.company} accent={accent} />}
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <EditableText
                  value={e.role}
                  editable={editable}
                  onCommit={(val) =>
                    updateDoc((prev) => ({
                      ...prev,
                      experience: prev.experience.map((x, idx) => (idx === i ? { ...x, role: val } : x)),
                    }))
                  }
                  style={{ fontWeight: 700, fontSize: '1.08em', color: opts.roleColor || '#111827' }}
                />
                <EditableText
                  value={e.dates}
                  editable={editable}
                  onCommit={(val) =>
                    updateDoc((prev) => ({
                      ...prev,
                      experience: prev.experience.map((x, idx) => (idx === i ? { ...x, dates: val } : x)),
                    }))
                  }
                  style={{ fontSize: '0.94em', color: opts.dateColor || '#6B7280', whiteSpace: 'nowrap' }}
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1em',
                  fontWeight: 600,
                  color: opts.compColor || accent,
                  marginBottom: 3,
                }}
              >
                <EditableText
                  value={e.company}
                  editable={editable}
                  onCommit={(val) =>
                    updateDoc((prev) => ({
                      ...prev,
                      experience: prev.experience.map((x, idx) => (idx === i ? { ...x, company: val } : x)),
                    }))
                  }
                />
                <EditableText
                  value={e.location}
                  editable={editable}
                  onCommit={(val) =>
                    updateDoc((prev) => ({
                      ...prev,
                      experience: prev.experience.map((x, idx) => (idx === i ? { ...x, location: val } : x)),
                    }))
                  }
                  style={{ color: '#6B7280', fontWeight: 400 }}
                />
              </div>
              <EditableText
                as="div"
                multiline
                value={e.bullets}
                editable={editable}
                onCommit={(val) =>
                  updateDoc((prev) => ({
                    ...prev,
                    experience: prev.experience.map((x, idx) => (idx === i ? { ...x, bullets: val } : x)),
                  }))
                }
                style={{ fontSize: '0.98em', lineHeight: lh, color: '#374151' }}
              />
            </div>
          </div>
        </div>
      ))}
      <AddInlineBtn sec="experience" label="Add Experience" />
    </div>
  );

  const renderTimelineExp = () => (
    <div>
      {doc.experience.map((e, i) => (
        <div
          key={e.id || i}
          className="group/entry relative"
          style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 18, marginBottom: 12 }}
        >
          <EntryControls
            onUp={() => updateDoc((prev) => ({ ...prev, experience: moveItem(prev.experience, i, -1) }))}
            onDown={() => updateDoc((prev) => ({ ...prev, experience: moveItem(prev.experience, i, 1) }))}
            onDel={() => updateDoc((prev) => ({ ...prev, experience: prev.experience.filter((_, idx) => idx !== i) }))}
          />
          <div style={{ fontSize: '0.95em', fontWeight: 700, color: '#111827', paddingTop: 2 }}>
            <EditableText
              as="div"
              value={e.dates}
              editable={editable}
              onCommit={(val) =>
                updateDoc((prev) => ({
                  ...prev,
                  experience: prev.experience.map((x, idx) => (idx === i ? { ...x, dates: val } : x)),
                }))
              }
            />
            <EditableText
              as="div"
              value={e.location}
              editable={editable}
              onCommit={(val) =>
                updateDoc((prev) => ({
                  ...prev,
                  experience: prev.experience.map((x, idx) => (idx === i ? { ...x, location: val } : x)),
                }))
              }
              style={{ fontWeight: 400, color: '#6B7280', marginTop: 2 }}
            />
          </div>
          <div style={{ borderLeft: '1.5px solid #CBD5E1', paddingLeft: 16, position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                left: -5,
                top: 4,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: accent,
              }}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {hasLogos && <LogoBadge company={e.company} accent={accent} />}
              <div>
                <EditableText
                  as="div"
                  value={e.role}
                  editable={editable}
                  onCommit={(val) =>
                    updateDoc((prev) => ({
                      ...prev,
                      experience: prev.experience.map((x, idx) => (idx === i ? { ...x, role: val } : x)),
                    }))
                  }
                  style={{ fontWeight: 700, fontSize: '1.08em' }}
                />
                <EditableText
                  as="div"
                  value={e.company}
                  editable={editable}
                  onCommit={(val) =>
                    updateDoc((prev) => ({
                      ...prev,
                      experience: prev.experience.map((x, idx) => (idx === i ? { ...x, company: val } : x)),
                    }))
                  }
                  style={{ fontSize: '1em', fontWeight: 600, color: accent }}
                />
              </div>
            </div>
            <EditableText
              as="div"
              multiline
              value={e.bullets}
              editable={editable}
              onCommit={(val) =>
                updateDoc((prev) => ({
                  ...prev,
                  experience: prev.experience.map((x, idx) => (idx === i ? { ...x, bullets: val } : x)),
                }))
              }
              style={{ fontSize: '0.98em', lineHeight: lh, color: '#374151', marginTop: 4 }}
            />
          </div>
        </div>
      ))}
      <AddInlineBtn sec="experience" label="Add Experience" />
    </div>
  );

  const renderEdu = (darkBg = false) => (
    <div>
      {doc.education.map((ed, i) => (
        <div key={ed.id || i} className="group/entry relative" style={{ marginBottom: 8 }}>
          <EntryControls
            showReorder={false}
            onDel={() => updateDoc((prev) => ({ ...prev, education: prev.education.filter((_, idx) => idx !== i) }))}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
            <EditableText
              value={ed.degree}
              editable={editable}
              onCommit={(val) =>
                updateDoc((prev) => ({
                  ...prev,
                  education: prev.education.map((x, idx) => (idx === i ? { ...x, degree: val } : x)),
                }))
              }
              style={{ fontWeight: 700, fontSize: '1.04em', color: darkBg ? '#fff' : '#111827' }}
            />
            <EditableText
              value={ed.dates}
              editable={editable}
              onCommit={(val) =>
                updateDoc((prev) => ({
                  ...prev,
                  education: prev.education.map((x, idx) => (idx === i ? { ...x, dates: val } : x)),
                }))
              }
              style={{ fontSize: '0.9em', color: darkBg ? 'rgba(255,255,255,0.75)' : '#6B7280' }}
            />
          </div>
          <EditableText
            as="div"
            value={ed.school}
            editable={editable}
            onCommit={(val) =>
              updateDoc((prev) => ({
                ...prev,
                education: prev.education.map((x, idx) => (idx === i ? { ...x, school: val } : x)),
              }))
            }
            style={{ fontSize: '0.98em', color: darkBg ? 'rgba(255,255,255,0.88)' : accent, fontWeight: 600 }}
          />
        </div>
      ))}
      <AddInlineBtn sec="education" label="Add Education" darkBg={darkBg} />
    </div>
  );

  const renderAch = (darkBg = false) => (
    <div>
      {doc.achievements.map((a, i) => (
        <div key={a.id || i} className="group/entry relative" style={{ marginBottom: 8 }}>
          <EntryControls
            showReorder={false}
            onDel={() => updateDoc((prev) => ({ ...prev, achievements: prev.achievements.filter((_, idx) => idx !== i) }))}
          />
          <div style={{ fontWeight: 700, fontSize: '1.04em', color: darkBg ? '#fff' : accent }}>
            ★{' '}
            <EditableText
              value={a.title}
              editable={editable}
              onCommit={(val) =>
                updateDoc((prev) => ({
                  ...prev,
                  achievements: prev.achievements.map((x, idx) => (idx === i ? { ...x, title: val } : x)),
                }))
              }
            />
          </div>
          <EditableText
            as="div"
            value={a.detail}
            editable={editable}
            onCommit={(val) =>
              updateDoc((prev) => ({
                ...prev,
                achievements: prev.achievements.map((x, idx) => (idx === i ? { ...x, detail: val } : x)),
              }))
            }
            style={{ fontSize: '0.95em', lineHeight: 1.45, color: darkBg ? 'rgba(255,255,255,0.85)' : '#374151' }}
          />
        </div>
      ))}
      <AddInlineBtn sec="achievements" label="Add Achievement" darkBg={darkBg} />
    </div>
  );

  const renderSkills = (style: 'underline' | 'inline' = 'underline', darkBg = false) => (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {doc.skills.map((sk, i) => {
          const chipStyle: React.CSSProperties =
            style === 'inline'
              ? { fontSize: '0.98em', fontWeight: 600, color: darkBg ? '#fff' : '#1F2937', padding: '1px 4px' }
              : {
                  borderBottom: `1.5px solid ${darkBg ? 'rgba(255,255,255,0.5)' : accent}`,
                  padding: '2px 6px',
                  fontSize: '0.95em',
                  fontWeight: 600,
                  background: darkBg ? 'rgba(255,255,255,0.12)' : `${accent}0D`,
                  borderRadius: 4,
                  color: darkBg ? '#fff' : '#111827',
                };
          return (
            <span key={i} className="group/skill" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, ...chipStyle }}>
              <EditableText
                value={sk}
                editable={editable}
                onCommit={(val) =>
                  updateDoc((prev) => ({
                    ...prev,
                    skills: prev.skills.map((x, idx) => (idx === i ? val : x)),
                  }))
                }
              />
              {editable && (
                <button
                  type="button"
                  onClick={() => updateDoc((prev) => ({ ...prev, skills: prev.skills.filter((_, idx) => idx !== i) }))}
                  className="print:hidden opacity-0 group-hover/skill:opacity-100 focus:opacity-100 transition-opacity text-slate-400 hover:text-rose-500 text-[10px] leading-none"
                >
                  ×
                </button>
              )}
            </span>
          );
        })}
      </div>
      <AddInlineBtn sec="skills" label="Add Skill" darkBg={darkBg} />
    </div>
  );

  const renderProj = (asTable = false, darkBg = false) => {
    if (asTable) {
      return (
        <div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95em', marginBottom: 8 }}>
            <thead>
              <tr style={{ background: `${accent}18`, color: accent, textAlign: 'left' }}>
                <th style={{ padding: '6px 8px', border: '1px solid #E5E7EB' }}>Project name</th>
                <th style={{ padding: '6px 8px', border: '1px solid #E5E7EB' }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {doc.projects.map((pr, i) => (
                <tr key={pr.id || i}>
                  <td style={{ padding: '6px 8px', border: '1px solid #E5E7EB', fontWeight: 700 }}>
                    <EditableText
                      value={pr.name}
                      editable={editable}
                      onCommit={(val) =>
                        updateDoc((prev) => ({
                          ...prev,
                          projects: prev.projects.map((x, idx) => (idx === i ? { ...x, name: val } : x)),
                        }))
                      }
                    />
                  </td>
                  <td style={{ padding: '6px 8px', border: '1px solid #E5E7EB' }}>
                    <EditableText
                      value={pr.description}
                      editable={editable}
                      onCommit={(val) =>
                        updateDoc((prev) => ({
                          ...prev,
                          projects: prev.projects.map((x, idx) => (idx === i ? { ...x, description: val } : x)),
                        }))
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <AddInlineBtn sec="projects" label="Add Project" darkBg={darkBg} />
        </div>
      );
    }
    return (
      <div>
        {doc.projects.map((pr, i) => (
          <div key={pr.id || i} className="group/entry relative" style={{ marginBottom: 8 }}>
            <EntryControls
              showReorder={false}
              onDel={() => updateDoc((prev) => ({ ...prev, projects: prev.projects.filter((_, idx) => idx !== i) }))}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <EditableText
                value={pr.name}
                editable={editable}
                onCommit={(val) =>
                  updateDoc((prev) => ({
                    ...prev,
                    projects: prev.projects.map((x, idx) => (idx === i ? { ...x, name: val } : x)),
                  }))
                }
                style={{ fontWeight: 700, fontSize: '1.04em', color: darkBg ? '#fff' : '#111827' }}
              />
              <EditableText
                value={pr.link}
                editable={editable}
                onCommit={(val) =>
                  updateDoc((prev) => ({
                    ...prev,
                    projects: prev.projects.map((x, idx) => (idx === i ? { ...x, link: val } : x)),
                  }))
                }
                style={{ fontSize: '0.95em', color: darkBg ? 'rgba(255,255,255,0.85)' : accent }}
              />
            </div>
            <EditableText
              as="div"
              value={pr.description}
              editable={editable}
              onCommit={(val) =>
                updateDoc((prev) => ({
                  ...prev,
                  projects: prev.projects.map((x, idx) => (idx === i ? { ...x, description: val } : x)),
                }))
              }
              style={{ fontSize: '0.95em', lineHeight: 1.45, color: darkBg ? 'rgba(255,255,255,0.85)' : '#374151' }}
            />
          </div>
        ))}
        <AddInlineBtn sec="projects" label="Add Project" darkBg={darkBg} />
      </div>
    );
  };

  const renderLangs = (style: 'dots' | 'bars' = 'dots', darkBg = false) => (
    <div>
      {doc.languages.map((lg, i) => (
        <div
          key={lg.id || i}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.98em',
            marginBottom: 5,
            color: darkBg ? '#fff' : '#111827',
          }}
        >
          <EditableText
            value={lg.name}
            editable={editable}
            onCommit={(val) =>
              updateDoc((prev) => ({
                ...prev,
                languages: prev.languages.map((x, idx) => (idx === i ? { ...x, name: val } : x)),
              }))
            }
            style={{ fontWeight: 600 }}
          />
          {style === 'bars' ? (
            <div style={{ width: 90, height: 4, background: darkBg ? 'rgba(255,255,255,0.2)' : '#E5E7EB', borderRadius: 999 }}>
              <div
                style={{
                  width: `${i === 0 ? 95 : 75}%`,
                  height: '100%',
                  background: darkBg ? '#fff' : accent,
                  borderRadius: 999,
                }}
              />
            </div>
          ) : (
            <EditableText
              value={lg.level}
              editable={editable}
              onCommit={(val) =>
                updateDoc((prev) => ({
                  ...prev,
                  languages: prev.languages.map((x, idx) => (idx === i ? { ...x, level: val } : x)),
                }))
              }
              style={{ color: darkBg ? 'rgba(255,255,255,0.8)' : '#6B7280' }}
            />
          )}
        </div>
      ))}
      <AddInlineBtn sec="languages" label="Add Language" darkBg={darkBg} />
    </div>
  );

  const renderCerts = (darkBg = false) => (
    <div>
      {doc.certifications.map((c, i) => (
        <div key={i} className="group/entry relative" style={{ fontSize: '0.96em', marginBottom: 4, color: darkBg ? 'rgba(255,255,255,0.9)' : '#374151' }}>
          <EntryControls
            showReorder={false}
            onDel={() => updateDoc((prev) => ({ ...prev, certifications: prev.certifications.filter((_, idx) => idx !== i) }))}
          />
          •{' '}
          <EditableText
            value={c}
            editable={editable}
            onCommit={(val) =>
              updateDoc((prev) => ({
                ...prev,
                certifications: prev.certifications.map((x, idx) => (idx === i ? val : x)),
              }))
            }
          />
        </div>
      ))}
      <AddInlineBtn sec="certifications" label="Add Certification" darkBg={darkBg} />
    </div>
  );

  const renderSection = (
    id: StudioSectionId,
    cfg: {
      accentColor?: string;
      headingStyle: 'centered' | 'sidebar-dark' | 'crest' | 'underline' | 'thin-grey' | 'clean' | 'imprint';
      skillStyle: 'underline' | 'inline';
      expStyle?: 'timeline' | 'standard';
      projTable?: boolean;
      tight?: boolean;
      darkBg?: boolean;
    }
  ) => {
    const isSectionEmpty =
      (id === 'summary' && !p.summary?.trim()) ||
      (id === 'experience' && doc.experience.length === 0) ||
      (id === 'education' && doc.education.length === 0) ||
      (id === 'achievements' && doc.achievements.length === 0) ||
      (id === 'skills' && doc.skills.length === 0) ||
      (id === 'projects' && doc.projects.length === 0) ||
      (id === 'languages' && doc.languages.length === 0) ||
      (id === 'certifications' && doc.certifications.length === 0);
    if (isSectionEmpty) return null;

    const col = cfg.accentColor || accent;
    const title = SECTION_LABELS[id] || id;
    const darkBg = Boolean(cfg.darkBg);

    let heading: React.ReactNode;
    if (cfg.headingStyle === 'centered') {
      heading = (
        <div
          style={{
            textAlign: 'center',
            fontWeight: 700,
            fontSize: '1.18em',
            color: col,
            borderBottom: `1.5px solid ${col}`,
            paddingBottom: 3,
            margin: '14px 0 8px',
          }}
        >
          {title}
        </div>
      );
    } else if (cfg.headingStyle === 'sidebar-dark') {
      heading = (
        <div
          style={{
            fontWeight: 800,
            fontSize: '1.04em',
            textTransform: 'uppercase',
            borderBottom: '1px solid rgba(255,255,255,0.3)',
            paddingBottom: 4,
            margin: '14px 0 8px',
          }}
        >
          {title}
        </div>
      );
    } else if (cfg.headingStyle === 'crest') {
      heading = (
        <div
          style={{
            borderTop: '1px solid #E5E0D5',
            paddingTop: 10,
            marginTop: 12,
            fontSize: '0.92em',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: col,
            marginBottom: 8,
          }}
        >
          {title}
        </div>
      );
    } else if (cfg.headingStyle === 'thin-grey') {
      heading = (
        <div
          style={{
            fontWeight: 700,
            fontSize: '0.95em',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            color: '#4B5563',
            borderBottom: '1px solid #D1D5DB',
            paddingBottom: 3,
            margin: '13px 0 8px',
          }}
        >
          {title}
        </div>
      );
    } else if (cfg.headingStyle === 'clean') {
      heading = (
        <div
          style={{
            fontWeight: 700,
            fontSize: '0.95em',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: col,
            margin: '13px 0 6px',
          }}
        >
          {title}
        </div>
      );
    } else if (cfg.headingStyle === 'imprint') {
      heading = (
        <div
          style={{
            fontWeight: 800,
            fontSize: '0.88em',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: '#111827',
            margin: '14px 0 7px',
          }}
        >
          {title}
        </div>
      );
    } else {
      heading = (
        <div
          style={{
            fontWeight: 800,
            fontSize: '1.05em',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: col,
            borderBottom: `2px solid ${col}`,
            paddingBottom: 3,
            margin: '14px 0 8px',
          }}
        >
          {title}
        </div>
      );
    }

    let body: React.ReactNode = null;
    if (id === 'summary') {
      body = (
        <EditableText
          as="div"
          multiline
          value={p.summary}
          editable={editable}
          onCommit={(val) => updatePersonal('summary', val)}
          style={{
            fontSize: '1em',
            lineHeight: lh,
            color: darkBg ? 'rgba(255,255,255,0.9)' : '#374151',
            fontStyle: layout === 'imprint' || layout === 'crest' ? 'italic' : undefined,
          }}
        />
      );
    } else if (id === 'experience') {
      body = cfg.expStyle === 'timeline' ? renderTimelineExp() : renderExp({ tight: cfg.tight, compColor: col });
    } else if (id === 'education') {
      body = renderEdu(darkBg);
    } else if (id === 'achievements') {
      body = renderAch(darkBg);
    } else if (id === 'skills') {
      body = renderSkills(cfg.skillStyle, darkBg);
    } else if (id === 'projects') {
      body = renderProj(cfg.projTable, darkBg);
    } else if (id === 'languages') {
      body = renderLangs(layout === 'elegant' || layout === 'modern' ? 'bars' : 'dots', darkBg);
    } else if (id === 'certifications') {
      body = renderCerts(darkBg);
    }

    return (
      <SectionWrapper key={id} id={id}>
        {heading}
        {body}
      </SectionWrapper>
    );
  };

  const visibleLeft = doc.layout.left.filter((id) => doc.enabledSections.includes(id));
  const visibleRight = doc.layout.right.filter((id) => doc.enabledSections.includes(id));
  const allOrdered = [...visibleLeft, ...visibleRight];

  const HeaderEditBtn = () =>
    editable && onEditSection ? (
      <button
        type="button"
        onClick={() => onEditSection('personal')}
        className="print:hidden opacity-0 group-hover/hdr:opacity-100 transition-opacity absolute top-0 right-0 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-600 text-white shadow-sm hover:bg-indigo-700"
      >
        <Pencil className="w-2.5 h-2.5" />
        Edit Header
      </button>
    ) : null;

  // ============================================================================
  // GORESUME TEMPLATES (14 exact layouts)
  // ============================================================================
  const secBar = (title: string, bg: string, col = '#fff') => (
    <div
      style={{
        background: bg,
        color: col,
        fontWeight: 800,
        fontSize: '1em',
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        padding: '4px 10px',
        borderRadius: 3,
        margin: '13px 0 8px',
      }}
    >
      {title}
    </div>
  );

  const secRule = (title: string, col: string, border = '1.5px solid') => (
    <div
      style={{
        fontWeight: 800,
        fontSize: '1.08em',
        letterSpacing: '0.04em',
        color: col,
        borderBottom: `${border} ${col}`,
        paddingBottom: 3,
        margin: '14px 0 8px',
      }}
    >
      {title}
    </div>
  );

  const puffinBox = (title: string) => (
    <div
      style={{
        border: `1.5px solid ${accent}`,
        color: '#111827',
        fontWeight: 800,
        fontSize: '0.98em',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        textAlign: 'center',
        padding: '4px 10px',
        margin: '14px 0 10px',
      }}
    >
      {title}
    </div>
  );

  if (layout === 'puffin-right-sidebar') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, display: 'grid', gridTemplateColumns: '1fr 245px', minHeight: 1123, color: '#111827', background: '#fff' }}>
        <div style={{ padding: `${pad}px 26px` }}>
          <div className="group/hdr relative" style={{ textAlign: 'center', paddingBottom: 10, marginBottom: 10 }}>
            <HeaderEditBtn />
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.25em', fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginTop: 4 }}>
              <span style={{ flex: 1, height: 1.5, background: accent }} />
              <EditableText as="span" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.05em', fontWeight: 600, color: '#374151' }} />
              <span style={{ flex: 1, height: 1.5, background: accent }} />
            </div>
          </div>
          {doc.enabledSections.includes('summary') && (
            <SectionWrapper id="summary">
              <EditableText as="div" multiline value={p.summary} editable={editable} onCommit={(v) => updatePersonal('summary', v)} style={{ fontSize: '0.98em', lineHeight: lh, color: '#374151', marginBottom: 12 }} />
            </SectionWrapper>
          )}
          {doc.enabledSections.includes('experience') && (
            <SectionWrapper id="experience">{puffinBox('Work Experience')}{renderTimelineExp()}</SectionWrapper>
          )}
          {doc.enabledSections.includes('projects') && (
            <SectionWrapper id="projects">{puffinBox('Projects')}{renderProj()}</SectionWrapper>
          )}
          {doc.enabledSections.includes('certifications') && (
            <SectionWrapper id="certifications">{puffinBox('Certifications & Development')}{renderCerts()}</SectionWrapper>
          )}
        </div>
        <div style={{ background: '#FFFFFF', padding: `${pad}px 20px`, minHeight: 1123, borderLeft: `1.5px solid ${accent}` }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>{avatarBox(108, accent, '2px', true)}</div>
          {puffinBox('Contact')}
          <div style={{ fontSize: '0.94em', lineHeight: 1.75, wordBreak: 'break-word', color: '#334155' }}>
            <div><EditableText value={p.phone} editable={editable} placeholder="Phone" onCommit={(v) => updatePersonal('phone', v)} /></div>
            <div><EditableText value={p.location} editable={editable} placeholder="Location" onCommit={(v) => updatePersonal('location', v)} /></div>
            <div><EditableText value={p.email} editable={editable} placeholder="Email" onCommit={(v) => updatePersonal('email', v)} /></div>
            <div><EditableText value={p.linkedin} editable={editable} placeholder="LinkedIn" onCommit={(v) => updatePersonal('linkedin', v)} /></div>
          </div>
          {doc.enabledSections.includes('education') && (
            <SectionWrapper id="education">{puffinBox('Education')}{renderEdu()}</SectionWrapper>
          )}
          {doc.enabledSections.includes('skills') && (
            <SectionWrapper id="skills">{puffinBox('Skills')}{renderSkills('inline')}</SectionWrapper>
          )}
          {doc.enabledSections.includes('languages') && (
            <SectionWrapper id="languages">{puffinBox('Languages')}{renderLangs('bars')}</SectionWrapper>
          )}
        </div>
      </div>
    );
  }

  if (layout === 'caddisfly-table' || layout === 'stonefly-blue-table') {
    const isBlue = layout === 'stonefly-blue-table';
    const thBg = isBlue ? accent : '#F3F4F6';
    const thCol = isBlue ? '#FFFFFF' : '#111827';
    const secHead = (t: string) =>
      isBlue ? (
        secBar(t, accent)
      ) : (
        <div style={{ background: '#E5E7EB', color: '#111827', fontWeight: 800, fontSize: '1em', padding: '4px 10px', margin: '12px 0 8px' }}>{t}</div>
      );
    return (
      <div style={{ fontFamily: font, fontSize: fs, padding: `${pad}px 38px`, color: '#111827', minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ textAlign: 'center', marginBottom: 10 }}>
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.1em', fontWeight: 800 }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.12em', fontWeight: 700, color: accent }} />
          <ContactRow />
        </div>
        {doc.enabledSections.includes('summary') && (
          <SectionWrapper id="summary">
            {secHead('Summary')}
            <EditableText as="div" multiline value={p.summary} editable={editable} onCommit={(v) => updatePersonal('summary', v)} style={{ fontSize: '1em', lineHeight: lh, color: '#374151' }} />
          </SectionWrapper>
        )}
        {doc.enabledSections.includes('experience') && (
          <SectionWrapper id="experience">
            {secHead('Work Experience')}
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '1em' }}>
              <thead>
                <tr style={{ background: thBg, color: thCol, textAlign: 'left' }}>
                  <th style={{ padding: '6px 8px', border: '1px solid #D1D5DB', width: '26%' }}>Position & Company</th>
                  <th style={{ padding: '6px 8px', border: '1px solid #D1D5DB' }}>Description</th>
                  <th style={{ padding: '6px 8px', border: '1px solid #D1D5DB', width: '18%' }}>Dates</th>
                </tr>
              </thead>
              <tbody>
                {doc.experience.map((e, i) => (
                  <tr key={e.id || i}>
                    <td style={{ padding: '7px 8px', border: '1px solid #D1D5DB', verticalAlign: 'top' }}>
                      <strong><EditableText value={e.role} editable={editable} onCommit={(v) => updateDoc((prev) => ({ ...prev, experience: prev.experience.map((x, idx) => (idx === i ? { ...x, role: v } : x)) }))} /></strong>
                      <br />
                      <EditableText value={e.company} editable={editable} onCommit={(v) => updateDoc((prev) => ({ ...prev, experience: prev.experience.map((x, idx) => (idx === i ? { ...x, company: v } : x)) }))} style={{ color: accent, fontWeight: 600 }} />
                    </td>
                    <td style={{ padding: '7px 8px', border: '1px solid #D1D5DB', verticalAlign: 'top' }}>
                      <EditableText as="div" multiline value={e.bullets} editable={editable} onCommit={(v) => updateDoc((prev) => ({ ...prev, experience: prev.experience.map((x, idx) => (idx === i ? { ...x, bullets: v } : x)) }))} style={{ lineHeight: lh }} />
                    </td>
                    <td style={{ padding: '7px 8px', border: '1px solid #D1D5DB', verticalAlign: 'top', color: '#4B5563' }}>
                      <EditableText value={e.dates} editable={editable} onCommit={(v) => updateDoc((prev) => ({ ...prev, experience: prev.experience.map((x, idx) => (idx === i ? { ...x, dates: v } : x)) }))} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <AddInlineBtn sec="experience" label="Add Experience" />
          </SectionWrapper>
        )}
        {doc.enabledSections.includes('education') && (
          <SectionWrapper id="education">{secHead('Education')}{renderEdu()}</SectionWrapper>
        )}
        {doc.enabledSections.includes('skills') && (
          <SectionWrapper id="skills">{secHead('Skills')}{renderSkills('underline')}</SectionWrapper>
        )}
      </div>
    );
  }

  if (layout === 'mayfly-date-left') {
    const sec = (t: string) => (
      <div style={{ background: '#F3F4F6', borderLeft: `3px solid ${accent}`, fontWeight: 800, fontSize: '1em', padding: '4px 10px', margin: '13px 0 8px' }}>{t}</div>
    );
    return (
      <div style={{ fontFamily: font, fontSize: fs, padding: `${pad}px 38px`, color: '#111827', minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ textAlign: 'center', marginBottom: 12 }}>
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.1em', fontWeight: 800 }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.1em', color: accent, fontWeight: 600 }} />
          <ContactRow />
        </div>
        {doc.enabledSections.includes('summary') && (
          <SectionWrapper id="summary">{sec('Summary')}<EditableText as="div" multiline value={p.summary} editable={editable} onCommit={(v) => updatePersonal('summary', v)} style={{ lineHeight: lh, color: '#374151' }} /></SectionWrapper>
        )}
        {doc.enabledSections.includes('experience') && (
          <SectionWrapper id="experience">{sec('Work Experience')}{renderTimelineExp()}</SectionWrapper>
        )}
        {doc.enabledSections.includes('education') && (
          <SectionWrapper id="education">{sec('Education')}{renderEdu()}</SectionWrapper>
        )}
        {doc.enabledSections.includes('skills') && (
          <SectionWrapper id="skills">{sec('Skills')}{renderSkills('underline')}</SectionWrapper>
        )}
      </div>
    );
  }

  if (layout === 'bear-asymmetric') {
    const row = (id: StudioSectionId, label: string, content: React.ReactNode) => (
      <SectionWrapper key={id} id={id}>
        <div style={{ display: 'grid', gridTemplateColumns: '175px 1fr', gap: 22, padding: '12px 0', borderTop: '1px solid #E5E7EB' }}>
          <div style={{ fontWeight: 800, fontSize: '1em', letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, paddingTop: 2 }}>{label}</div>
          <div>{content}</div>
        </div>
      </SectionWrapper>
    );
    return (
      <div style={{ fontFamily: font, fontSize: fs, padding: `${pad}px 36px`, color: '#111827', minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ display: 'grid', gridTemplateColumns: '175px 1fr', gap: 22, alignItems: 'center', paddingBottom: 14 }}>
          <HeaderEditBtn />
          <div style={{ display: 'flex', justifyContent: 'center' }}>{avatarBox(90, '#E5E7EB', '10px', true)}</div>
          <div>
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.25em', fontWeight: 800, textTransform: 'uppercase' }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.15em', fontWeight: 600, color: accent, marginBottom: 6 }} />
            <ContactRow />
          </div>
        </div>
        {doc.enabledSections.includes('summary') && row('summary', 'About Me', <EditableText as="div" multiline value={p.summary} editable={editable} onCommit={(v) => updatePersonal('summary', v)} style={{ lineHeight: lh, color: '#374151' }} />)}
        {doc.enabledSections.includes('experience') && row('experience', 'Experience', renderExp())}
        {doc.enabledSections.includes('education') && row('education', 'Education', renderEdu())}
        {doc.enabledSections.includes('skills') && row('skills', 'Skills', renderSkills('inline'))}
        {doc.enabledSections.includes('projects') && row('projects', 'Projects', renderProj())}
      </div>
    );
  }

  if (layout === 'swan-split-skills') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, padding: `${pad}px 40px`, color: '#111827', minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `2px solid ${accent}`, paddingBottom: 14, marginBottom: 12, gap: 16 }}>
          <HeaderEditBtn />
          <div>
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.25em', fontWeight: 800, color: accent, textTransform: 'uppercase' }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.15em', fontWeight: 700, color: '#111827', marginTop: 2 }} />
            <ContactRow />
          </div>
          {avatarBox(74, accent, '8px', true)}
        </div>
        {allOrdered.map((id) => renderSection(id, { headingStyle: 'underline', skillStyle: 'underline' }))}
      </div>
    );
  }

  if (layout === 'hen-teal-diagonal') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, color: '#111827', minHeight: 1123 }}>
        <div
          className="group/hdr relative"
          style={{
            background: accent,
            color: '#fff',
            padding: `28px ${pad}px 42px`,
            clipPath: 'polygon(0 0, 100% 0, 100% 82%, 0 100%)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 20,
          }}
        >
          <HeaderEditBtn />
          <div>
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.4em', fontWeight: 800, textTransform: 'uppercase' }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.15em', fontWeight: 600, opacity: 0.9 }} />
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.94em', lineHeight: 1.7, opacity: 0.95 }}>
            <div><EditableText value={p.location} editable={editable} onCommit={(v) => updatePersonal('location', v)} /></div>
            <div><EditableText value={p.phone} editable={editable} onCommit={(v) => updatePersonal('phone', v)} /></div>
            <div><EditableText value={p.email} editable={editable} onCommit={(v) => updatePersonal('email', v)} /></div>
            <div><EditableText value={p.linkedin} editable={editable} onCommit={(v) => updatePersonal('linkedin', v)} /></div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.95fr', gap: 26, padding: `14px ${pad}px ${pad}px` }}>
          <div>{visibleLeft.map((id) => renderSection(id, { headingStyle: 'underline', skillStyle: 'underline' }))}</div>
          <div>{visibleRight.map((id) => renderSection(id, { headingStyle: 'underline', skillStyle: 'underline' }))}</div>
        </div>
      </div>
    );
  }

  if (layout === 'raven-pill-grid') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, padding: `${pad}px 38px`, color: '#111827', minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ paddingBottom: 10, marginBottom: 12 }}>
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.2em', fontWeight: 800, color: accent, textTransform: 'uppercase' }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.12em', fontWeight: 700, color: '#111827', marginTop: 2 }} />
          {doc.enabledSections.includes('summary') && (
            <EditableText as="div" multiline value={p.summary} editable={editable} onCommit={(v) => updatePersonal('summary', v)} style={{ fontSize: '0.96em', lineHeight: lh, color: '#374151', marginTop: 6 }} />
          )}
          <div style={{ borderTop: '1.5px solid #111827', borderBottom: '1.5px solid #111827', padding: '5px 0', marginTop: 10, textAlign: 'center' }}>
            <ContactRow />
          </div>
        </div>
        {doc.enabledSections.includes('skills') && (
          <SectionWrapper id="skills">
            {secRule('SKILLS', accent, 'none')}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
              {doc.skills.map((sk, i) => (
                <span key={i} style={{ background: accent, color: '#fff', padding: '3px 10px', borderRadius: 5, fontSize: '0.92em', fontWeight: 600 }}>
                  {sk}
                </span>
              ))}
            </div>
          </SectionWrapper>
        )}
        {allOrdered.filter((id) => id !== 'summary' && id !== 'skills').map((id) => renderSection(id, { headingStyle: 'clean', skillStyle: 'underline' }))}
      </div>
    );
  }

  if (layout === 'harvard-blue-sidebar') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, display: 'grid', gridTemplateColumns: '245px 1fr', minHeight: 1123, color: '#111827' }}>
        <div style={{ background: accent, color: '#fff', padding: `${pad}px 20px`, minHeight: 1123 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>{avatarBox(108, '#fff', '50%', true)}</div>
          <div className="group/hdr relative" style={{ marginBottom: 16 }}>
            <HeaderEditBtn />
            <div style={{ fontSize: '1.18em', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: 4, marginBottom: 8 }}>Personal Details</div>
            <div style={{ fontSize: '0.94em', lineHeight: 1.65 }}>
              <strong><EditableText value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} /></strong>
              <br />
              <EditableText value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} />
              <div style={{ marginTop: 8, opacity: 0.92 }}>
                <div><EditableText value={p.phone} editable={editable} onCommit={(v) => updatePersonal('phone', v)} /></div>
                <div><EditableText value={p.email} editable={editable} onCommit={(v) => updatePersonal('email', v)} /></div>
                <div><EditableText value={p.location} editable={editable} onCommit={(v) => updatePersonal('location', v)} /></div>
                <div><EditableText value={p.linkedin} editable={editable} onCommit={(v) => updatePersonal('linkedin', v)} /></div>
              </div>
            </div>
          </div>
          {doc.enabledSections.includes('skills') && (
            <SectionWrapper id="skills">
              <div style={{ fontSize: '1.18em', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: 4, marginBottom: 8 }}>Skills</div>
              {doc.skills.map((s, i) => (
                <div key={i} style={{ marginBottom: 6, fontSize: '0.94em' }}>
                  <div>{s}</div>
                  <div style={{ marginTop: 2 }}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        style={{
                          display: 'inline-block',
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          border: '1px solid #fff',
                          background: n <= 5 - (i % 2) ? '#fff' : 'transparent',
                          marginRight: 3,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </SectionWrapper>
          )}
          {visibleRight.filter((id) => id !== 'skills').map((id) => renderSection(id, { headingStyle: 'sidebar-dark', skillStyle: 'inline', darkBg: true }))}
        </div>
        <div style={{ padding: `${pad}px 30px`, fontFamily: 'Inter, sans-serif' }}>
          {doc.enabledSections.includes('summary') && (
            <SectionWrapper id="summary">
              <div style={{ fontFamily: font, fontSize: '1.45em', fontWeight: 700, marginBottom: 6 }}>Profile</div>
              <EditableText as="div" multiline value={p.summary} editable={editable} onCommit={(v) => updatePersonal('summary', v)} style={{ fontSize: '0.98em', lineHeight: lh, color: '#374151', marginBottom: 14 }} />
            </SectionWrapper>
          )}
          {doc.enabledSections.includes('experience') && (
            <SectionWrapper id="experience">
              <div style={{ fontFamily: font, fontSize: '1.45em', fontWeight: 700, marginBottom: 10 }}>Work Experience</div>
              {renderTimelineExp()}
            </SectionWrapper>
          )}
          {visibleLeft.filter((id) => id !== 'summary' && id !== 'experience').map((id) => renderSection(id, { headingStyle: 'clean', accentColor: '#111827', skillStyle: 'inline' }))}
        </div>
      </div>
    );
  }

  if (layout === 'dublin-green-sidebar') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, display: 'grid', gridTemplateColumns: '245px 1fr', minHeight: 1123, color: '#111827' }}>
        <div style={{ background: accent, color: '#fff', padding: `${pad}px 20px`, minHeight: 1123 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>{avatarBox(104, '#fff', '50%', true)}</div>
          <div className="group/hdr relative" style={{ textAlign: 'center', marginBottom: 16 }}>
            <HeaderEditBtn />
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '1.5em', fontWeight: 800 }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1em', opacity: 0.88, marginTop: 2 }} />
          </div>
          <div style={{ fontSize: '0.94em', lineHeight: 1.65, opacity: 0.92, marginBottom: 14 }}>
            <div style={{ fontWeight: 700, fontSize: '1.08em', marginBottom: 4 }}>Personal Details</div>
            <div><EditableText value={p.location} editable={editable} onCommit={(v) => updatePersonal('location', v)} /></div>
            <div><EditableText value={p.phone} editable={editable} onCommit={(v) => updatePersonal('phone', v)} /></div>
            <div><EditableText value={p.email} editable={editable} onCommit={(v) => updatePersonal('email', v)} /></div>
            <div><EditableText value={p.linkedin} editable={editable} onCommit={(v) => updatePersonal('linkedin', v)} /></div>
          </div>
          {doc.enabledSections.includes('skills') && (
            <SectionWrapper id="skills">
              <div style={{ fontWeight: 700, fontSize: '1.08em', margin: '12px 0 6px' }}>Skills</div>
              {doc.skills.map((s, i) => (
                <div key={i} style={{ marginBottom: 7 }}>
                  <div style={{ fontSize: '0.94em', marginBottom: 2 }}>{s}</div>
                  <div style={{ height: 3, background: 'rgba(255,255,255,0.25)' }}>
                    <div style={{ width: `${90 - (i % 3) * 12}%`, height: '100%', background: '#fff' }} />
                  </div>
                </div>
              ))}
            </SectionWrapper>
          )}
          {visibleRight.filter((id) => id !== 'skills').map((id) => renderSection(id, { headingStyle: 'sidebar-dark', skillStyle: 'inline', darkBg: true }))}
        </div>
        <div style={{ padding: `${pad}px 30px` }}>
          {visibleLeft.map((id) => renderSection(id, { headingStyle: 'clean', accentColor: '#111827', skillStyle: 'inline' }))}
        </div>
      </div>
    );
  }

  if (layout === 'stockholm-blue-2col') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, padding: `${pad}px 38px`, color: '#111827', minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18 }}>
          <HeaderEditBtn />
          {avatarBox(76, '#E5E7EB', '10px', true)}
          <div>
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.3em', fontWeight: 700, color: accent }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.15em', color: '#374151', fontWeight: 500 }} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 0.85fr', gap: 28 }}>
          <div>{visibleLeft.map((id) => renderSection(id, { headingStyle: 'clean', skillStyle: 'inline' }))}</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95em', textTransform: 'uppercase', letterSpacing: '0.08em', color: accent, marginBottom: 6 }}>Details</div>
            <div style={{ fontSize: '0.92em', lineHeight: 1.7, color: '#374151', marginBottom: 12 }}>
              <div><EditableText value={p.phone} editable={editable} onCommit={(v) => updatePersonal('phone', v)} /></div>
              <div><EditableText value={p.email} editable={editable} onCommit={(v) => updatePersonal('email', v)} /></div>
              <div><EditableText value={p.location} editable={editable} onCommit={(v) => updatePersonal('location', v)} /></div>
              <div><EditableText value={p.linkedin} editable={editable} onCommit={(v) => updatePersonal('linkedin', v)} /></div>
            </div>
            {doc.enabledSections.includes('skills') && (
              <SectionWrapper id="skills">
                <div style={{ fontWeight: 700, fontSize: '0.95em', textTransform: 'uppercase', letterSpacing: '0.08em', color: accent, margin: '12px 0 6px' }}>Skills</div>
                {doc.skills.map((s, i) => (
                  <div key={i} style={{ marginBottom: 7 }}>
                    <div style={{ fontSize: '0.94em', marginBottom: 2 }}>{s}</div>
                    <div style={{ height: 3, background: '#E5E7EB' }}>
                      <div style={{ width: `${92 - (i % 4) * 10}%`, height: '100%', background: accent }} />
                    </div>
                  </div>
                ))}
              </SectionWrapper>
            )}
            {visibleRight.filter((id) => id !== 'skills').map((id) => renderSection(id, { headingStyle: 'clean', skillStyle: 'inline' }))}
          </div>
        </div>
      </div>
    );
  }

  if (layout === 'auckland-boxed-header') {
    return (
      <div
        style={{
          fontFamily: font,
          fontSize: fs,
          position: 'relative',
          minHeight: 1123,
          background: 'linear-gradient(90deg, #E5E7EB 250px, #FFFFFF 250px)',
          padding: `${pad}px 34px`,
          color: '#111827',
        }}
      >
        <div className="group/hdr relative" style={{ border: '2px solid #111827', background: '#FFFFFF', textAlign: 'center', padding: '16px 24px', margin: '0 auto 24px', maxWidth: 460 }}>
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.1em', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase' }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1em', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#4B5563', marginTop: 4 }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', gap: 34 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.95em', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#111827', marginBottom: 6 }}>Personal Details</div>
            <div style={{ fontSize: '0.92em', lineHeight: 1.7, color: '#374151', marginBottom: 14 }}>
              <div><EditableText value={p.phone} editable={editable} onCommit={(v) => updatePersonal('phone', v)} /></div>
              <div><EditableText value={p.location} editable={editable} onCommit={(v) => updatePersonal('location', v)} /></div>
              <div><EditableText value={p.email} editable={editable} onCommit={(v) => updatePersonal('email', v)} /></div>
            </div>
            {visibleRight.map((id) => renderSection(id, { headingStyle: 'clean', skillStyle: 'inline', accentColor: '#111827' }))}
          </div>
          <div>{visibleLeft.map((id) => renderSection(id, { headingStyle: 'clean', skillStyle: 'inline', accentColor: '#111827' }))}</div>
        </div>
      </div>
    );
  }

  if (layout === 'falcon-thick-bar') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, padding: `${pad}px 42px`, color: '#111827', minHeight: 1123 }}>
        <div className="group/hdr relative">
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.35em', fontWeight: 800 }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.15em', color: '#374151', marginTop: 2 }} />
          <ContactRow sep="  /  " />
        </div>
        <div style={{ height: 6, background: accent || '#111827', margin: '12px 0 16px' }} />
        {allOrdered.map((id) => renderSection(id, { headingStyle: 'clean', skillStyle: 'inline', accentColor: '#111827' }))}
      </div>
    );
  }

  if (layout === 'eagle-classic-serif') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, padding: `${pad}px 44px`, color: '#111827', minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ textAlign: 'center', borderBottom: '1.5px solid #111827', paddingBottom: 10, marginBottom: 12 }}>
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.1em', fontWeight: 700 }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.12em', color: '#374151', marginTop: 2 }} />
          <ContactRow sep="  |  " />
        </div>
        {allOrdered.map((id) => renderSection(id, { headingStyle: id === 'summary' ? 'centered' : 'underline', skillStyle: 'inline', accentColor: '#111827' }))}
      </div>
    );
  }

  // ============================================================================
  // ENHANCV TEMPLATES (23 exact layouts)
  // ============================================================================

  // 1. ELEGANT (White left column + Dark right sidebar)
  if (layout === 'elegant') {
    const sideCol = accent === '#374151' ? '#1B3B5A' : accent;
    return (
      <div style={{ fontFamily: font, display: 'grid', gridTemplateColumns: '1fr 255px', minHeight: 1123, fontSize: fs }}>
        <div style={{ padding: `${pad}px 28px` }}>
          <div className="group/hdr relative">
            <HeaderEditBtn />
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.2em', fontWeight: 800, textTransform: 'uppercase' }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.15em', fontWeight: 600, color: sideCol, marginTop: 2 }} />
            <ContactRow />
          </div>
          {visibleLeft.map((id) => renderSection(id, { accentColor: sideCol, headingStyle: 'underline', skillStyle: 'inline' }))}
        </div>
        <div style={{ background: sideCol, color: '#fff', padding: `${pad}px 22px`, minHeight: 1123 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            {hasPhoto ? (
              avatarBox(88, '#fff')
            ) : (
              <div style={{ width: 76, height: 76, borderRadius: '50%', background: 'rgba(255,255,255,0.16)', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 24 }}>
                {(p.name || 'U').slice(0, 2).toUpperCase()}
              </div>
            )}
          </div>
          {visibleRight.map((id) => renderSection(id, { accentColor: sideCol, headingStyle: 'sidebar-dark', skillStyle: 'inline', darkBg: true }))}
        </div>
      </div>
    );
  }

  // 2. POLISHED (Dark left sidebar + White right column)
  if (layout === 'polished') {
    const sideCol = accent === '#374151' ? '#035956' : accent;
    return (
      <div style={{ fontFamily: font, display: 'grid', gridTemplateColumns: '245px 1fr', minHeight: 1123, fontSize: fs }}>
        <div style={{ background: sideCol, color: '#fff', padding: `${pad}px 20px`, minHeight: 1123 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
            {hasPhoto ? (
              avatarBox(92, '#fff', '10px')
            ) : (
              <div style={{ width: 82, height: 82, borderRadius: 10, background: 'rgba(255,255,255,0.16)', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 26 }}>
                {(p.name || 'U').slice(0, 2).toUpperCase()}
              </div>
            )}
          </div>
          {visibleRight.map((id) => renderSection(id, { accentColor: sideCol, headingStyle: 'sidebar-dark', skillStyle: 'inline', darkBg: true }))}
        </div>
        <div style={{ padding: `${pad}px 28px` }}>
          <div className="group/hdr relative">
            <HeaderEditBtn />
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.2em', fontWeight: 800, textTransform: 'uppercase' }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.15em', fontWeight: 600, color: sideCol, marginTop: 2 }} />
            <ContactRow />
          </div>
          {visibleLeft.map((id) => renderSection(id, { accentColor: sideCol, headingStyle: 'underline', skillStyle: 'inline' }))}
        </div>
      </div>
    );
  }

  // 3. IVY LEAGUE (Centered single column)
  if (layout === 'ivy-league') {
    return (
      <div style={{ fontFamily: font, padding: `${pad}px ${pad + 6}px`, fontSize: fs, minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 8 }}>
          <HeaderEditBtn />
          <div style={{ textAlign: 'center' }}>
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.2em', fontWeight: 700, color: '#111827' }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.1em', color: accent, marginTop: 2 }} />
            <ContactRow />
          </div>
          {avatarBox(68, accent)}
        </div>
        {allOrdered.map((id) => renderSection(id, { headingStyle: 'centered', skillStyle: 'inline' }))}
      </div>
    );
  }

  // 4. CREST (Warm ivory paper, centered header)
  if (layout === 'crest') {
    return (
      <div style={{ fontFamily: font, background: '#FAF8F4', padding: `${pad + 6}px ${pad + 10}px`, minHeight: 1123, fontSize: fs }}>
        <div className="group/hdr relative" style={{ textAlign: 'center' }}>
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.4em', fontWeight: 400, color: '#1F2937' }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '0.92em', letterSpacing: '0.14em', textTransform: 'uppercase', color: accent, marginTop: 4 }} />
          <div style={{ borderTop: '1px solid #E5E0D5', borderBottom: '1px solid #E5E0D5', padding: '7px 0', margin: '12px 0' }}>
            <ContactRow />
          </div>
        </div>
        {allOrdered.map((id) => renderSection(id, { headingStyle: 'crest', skillStyle: 'inline' }))}
      </div>
    );
  }

  // 5. TIMELINE
  if (layout === 'timeline') {
    return (
      <div style={{ fontFamily: font, padding: `${pad}px ${pad + 4}px`, fontSize: fs, minHeight: 1123 }}>
        <div className="group/hdr relative">
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.3em', fontWeight: 800, textTransform: 'uppercase' }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.15em', fontWeight: 600, color: accent, marginTop: 2 }} />
          <ContactRow />
        </div>
        {allOrdered.map((id) => renderSection(id, { headingStyle: 'underline', skillStyle: 'underline', expStyle: 'timeline' }))}
      </div>
    );
  }

  // 6. CREATIVE (Colored top banner + 2-col body)
  if (layout === 'creative') {
    return (
      <div style={{ fontFamily: font, fontSize: fs, minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ background: accent, color: '#fff', padding: `28px ${pad}px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 18 }}>
          <HeaderEditBtn />
          <div>
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.3em', fontWeight: 800, textTransform: 'uppercase' }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.15em', opacity: 0.92, fontWeight: 600, marginTop: 2 }} />
            <ContactRow dark />
          </div>
          {avatarBox(80, '#fff')}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.9fr', gap: 24, padding: `16px ${pad}px ${pad}px` }}>
          <div>{visibleLeft.map((id) => renderSection(id, { headingStyle: 'thin-grey', skillStyle: 'underline' }))}</div>
          <div>{visibleRight.map((id) => renderSection(id, { headingStyle: 'thin-grey', skillStyle: 'underline' }))}</div>
        </div>
      </div>
    );
  }

  // 6B. STYLISH (White top header + narrow left sidebar + wide right main column)
  if (layout === 'stylish') {
    return (
      <div style={{ fontFamily: font, padding: `${pad}px`, fontSize: fs, minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ paddingBottom: 12, marginBottom: 6 }}>
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.35em', fontWeight: 400, textTransform: 'uppercase', color: '#0F2942', letterSpacing: '0.02em' }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.1em', fontWeight: 500, color: accent, marginTop: 2 }} />
          <ContactRow />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '0.88fr 1.45fr', gap: 26 }}>
          <div>{visibleRight.map((id) => renderSection(id, { headingStyle: 'thin-grey', skillStyle: 'underline' }))}</div>
          <div>{visibleLeft.map((id) => renderSection(id, { headingStyle: 'thin-grey', skillStyle: 'underline' }))}</div>
        </div>
      </div>
    );
  }

  // 6C. CONTEMPORARY (Photo top-left + narrow left sidebar + wide right column with pill headline)
  if (layout === 'contemporary') {
    return (
      <div style={{ fontFamily: font, padding: `${pad}px`, fontSize: fs, minHeight: 1123 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.88fr 1.45fr', gap: 28 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
              {avatarBox(112, `${accent}44`, '38% 62% 52% 48% / 44% 48% 52% 56%', true)}
            </div>
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontWeight: 800, fontSize: '0.95em', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#111827', marginBottom: 6 }}>Contacts</div>
              <div style={{ fontSize: '0.92em', color: '#374151', lineHeight: 1.7 }}>
                {p.phone && <div><EditableText value={p.phone} editable={editable} onCommit={(v) => updatePersonal('phone', v)} /></div>}
                {p.email && <div><EditableText value={p.email} editable={editable} onCommit={(v) => updatePersonal('email', v)} /></div>}
                {p.linkedin && <div><EditableText value={p.linkedin} editable={editable} onCommit={(v) => updatePersonal('linkedin', v)} /></div>}
                {p.location && <div><EditableText value={p.location} editable={editable} onCommit={(v) => updatePersonal('location', v)} /></div>}
              </div>
            </div>
            {visibleRight.map((id) => renderSection(id, { headingStyle: 'clean', skillStyle: 'inline' }))}
          </div>
          <div>
            <div className="group/hdr relative" style={{ marginBottom: 14 }}>
              <HeaderEditBtn />
              <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.5em', fontWeight: 300, textTransform: 'uppercase', color: '#1F2937', letterSpacing: '0.03em' }} />
              <div style={{ background: `${accent}35`, padding: '7px 14px', borderRadius: '0 999px 999px 0', marginTop: 6 }}>
                <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '0.98em', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#111827' }} />
              </div>
            </div>
            {visibleLeft.map((id) => renderSection(id, { headingStyle: 'clean', skillStyle: 'inline' }))}
          </div>
        </div>
      </div>
    );
  }

  // 7. IMPRINT (Minimal light serif/sans, no header border, italic summary)
  if (layout === 'imprint') {
    return (
      <div style={{ fontFamily: font, padding: `${pad}px ${pad + 8}px`, fontSize: fs, minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ borderBottom: '1px solid #E5E7EB', paddingBottom: 12, marginBottom: 10 }}>
          <HeaderEditBtn />
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.3em', fontWeight: 300, color: '#111827' }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.05em', fontWeight: 500, color: accent, marginTop: 2 }} />
          <ContactRow />
        </div>
        {allOrdered.map((id) => renderSection(id, { headingStyle: 'imprint', skillStyle: 'inline' }))}
      </div>
    );
  }

  // 7B. SINGLE COLUMN / CLASSIC
  if (layout === 'single-column' || layout === 'classic') {
    return (
      <div style={{ fontFamily: font, padding: `${pad}px ${pad + 6}px`, fontSize: fs, minHeight: 1123 }}>
        <div className="group/hdr relative" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `2px solid ${accent}`, paddingBottom: 12, marginBottom: 10 }}>
          <HeaderEditBtn />
          <div>
            <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: '2.25em', fontWeight: 800 }} />
            <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.12em', fontWeight: 600, color: accent }} />
            <ContactRow />
          </div>
          {avatarBox(72, accent)}
        </div>
        {allOrdered.map((id) => renderSection(id, { headingStyle: 'underline', skillStyle: 'underline' }))}
      </div>
    );
  }

  // 8. DOUBLE COLUMN / HIGH PERFORMER / MODERN / COMPACT / MINIMAL
  const isCompact = layout === 'compact';
  const isModernOrCompact = layout === 'modern' || layout === 'compact' || layout === 'high-performer';
  const isMinimal = layout === 'minimal';
  return (
    <div style={{ fontFamily: font, padding: isCompact ? 24 : pad, fontSize: fs, minHeight: 1123 }}>
      <div className="group/hdr relative" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 18, paddingBottom: 10 }}>
        <HeaderEditBtn />
        <div>
          <EditableText as="div" value={p.name} editable={editable} onCommit={(v) => updatePersonal('name', v)} style={{ fontSize: isCompact ? '2em' : '2.35em', fontWeight: isMinimal ? 500 : 800, color: layout === 'modern' || layout === 'compact' ? accent : '#111827', textTransform: isMinimal || layout === 'high-performer' || layout === 'double-column' ? 'uppercase' : undefined }} />
          <EditableText as="div" value={p.title} editable={editable} onCommit={(v) => updatePersonal('title', v)} style={{ fontSize: '1.12em', fontWeight: 600, color: layout === 'modern' ? '#EA580C' : accent, marginTop: 2 }} />
          <ContactRow />
        </div>
        {avatarBox(76, accent)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.45fr 0.9fr', gap: isCompact ? 16 : 24 }}>
        <div>
          {visibleLeft.map((id) =>
            renderSection(id, {
              headingStyle: isMinimal ? 'clean' : isModernOrCompact ? 'thin-grey' : 'underline',
              skillStyle: isMinimal ? 'inline' : 'underline',
              projTable: layout === 'high-performer',
              tight: isCompact,
            })
          )}
        </div>
        <div>
          {visibleRight.map((id) =>
            renderSection(id, {
              headingStyle: isMinimal ? 'clean' : isModernOrCompact ? 'thin-grey' : 'underline',
              skillStyle: isMinimal ? 'inline' : 'underline',
              projTable: layout === 'high-performer',
              tight: isCompact,
            })
          )}
        </div>
      </div>
    </div>
  );
}
