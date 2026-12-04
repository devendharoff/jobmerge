import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, Github, Plus, Trash2, X } from 'lucide-react';
import { GoResumeTemplate } from '../../data/goresumeTemplates';

export interface ResumeData {
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    portfolio?: string;
    linkedin?: string;
    github?: string;
    photoUrl?: string;
  };
  summary: string;
  experience: Array<{
    id?: string;
    company: string;
    role: string;
    dates: string;
    location?: string;
    description: string;
    technologies?: string;
  }>;
  education: Array<{
    id?: string;
    school: string;
    degree: string;
    year: string;
    gpa?: string;
    coursework?: string;
  }>;
  skills: {
    languages?: string;
    frameworks?: string;
    tools?: string;
    competencies?: string;
    [key: string]: any;
  } | string[];
  projects: Array<{
    id?: string;
    title: string;
    technologies?: string;
    description: string;
    url?: string;
  }>;
  certifications?: string[];
  languages?: string[];
}

export interface GoResumeTemplateRendererProps {
  template: GoResumeTemplate;
  data: ResumeData;
  color?: string;
  fontFamily?: 'dmsans' | 'inter' | 'poppins' | 'serif' | 'mono' | 'grotesk' | 'sans';
  pageMargins?: 'narrow' | 'normal' | 'wide';
  sectionSpacing?: 'compact' | 'normal' | 'more';
  lineHeight?: 'condensed' | 'normal' | 'spacious';
  columnLayout?: 'single' | 'double' | 'multi';
  sectionOrder?: string[];
  docSize?: 'a4' | 'us-letter';
  className?: string;
  scale?: number;
  editable?: boolean;
  onUpdate?: (updated: ResumeData) => void;
  onSectionOrderChange?: (newOrder: string[]) => void;
}

export type TemplateArchetype = 'single-column' | 'ivy-league' | 'ats-minimal' | 'classic' | 'double-column' | 'modern-header' | 'timeline' | 'multicolumn' | 'high-performer' | 'minimal' | 'creative' | 'table-grid' | 'sidebar-dark' | 'sidebar-light' | 'sidebar-academic' | 'academic-formal' | 'ats-accent-bar' | 'ats-boxed-header' | 'ats-technical-matrix' | 'ats-executive-grid' | 'ats-elegant-serif' | 'modern-banner';

export function getTemplateArchetype(template: GoResumeTemplate): TemplateArchetype {
  const id = template.id?.toLowerCase() || '';
  if (id === 'harvard' || id === 'ink' || id === 'engineeringresumes' || id === 'sb2nov') return 'ivy-league';
  return 'single-column';
}

interface RenderCvThemeSpec {
  font: string;
  headerAlign: 'center' | 'left';
  nameSize: string;
  nameBold: boolean;
  sectionSize: string;
  sectionBold: boolean;
  sectionSmallCaps?: boolean;
  leftAccentBar?: boolean;
}

const RENDERCV_THEMES: Record<string, RenderCvThemeSpec> = {
  classic: { font: "'Inter', 'Source Sans 3', sans-serif", headerAlign: 'center', nameSize: '30px', nameBold: true, sectionSize: '15px', sectionBold: true },
  ember: { font: "Georgia, 'Gentium Book Plus', serif", headerAlign: 'center', nameSize: '30px', nameBold: true, sectionSize: '14px', sectionBold: false, sectionSmallCaps: true },
  engineeringclassic: { font: "'Raleway', 'Inter', sans-serif", headerAlign: 'left', nameSize: '30px', nameBold: false, sectionSize: '15px', sectionBold: false },
  engineeringresumes: { font: "Georgia, 'Times New Roman', serif", headerAlign: 'center', nameSize: '25px', nameBold: false, sectionSize: '13.5px', sectionBold: true },
  harvard: { font: "Georgia, 'Times New Roman', serif", headerAlign: 'center', nameSize: '25px', nameBold: true, sectionSize: '14px', sectionBold: true },
  ink: { font: "'EB Garamond', Georgia, serif", headerAlign: 'left', nameSize: '32px', nameBold: true, sectionSize: '15px', sectionBold: true, sectionSmallCaps: true },
  moderncv: { font: "'Inter', sans-serif", headerAlign: 'left', nameSize: '25px', nameBold: false, sectionSize: '15px', sectionBold: false, leftAccentBar: true },
  opal: { font: "'Inter', 'Lato', sans-serif", headerAlign: 'center', nameSize: '26px', nameBold: true, sectionSize: '13.5px', sectionBold: false, sectionSmallCaps: true },
  sb2nov: { font: "Georgia, 'Times New Roman', serif", headerAlign: 'center', nameSize: '30px', nameBold: true, sectionSize: '15px', sectionBold: true },
};

export default function GoResumeTemplateRenderer({
  template, data, color, fontFamily, pageMargins = 'normal', sectionSpacing = 'normal',
  lineHeight = 'normal', sectionOrder, docSize = 'a4', className = '', scale, editable = false, onUpdate,
}: GoResumeTemplateRendererProps) {
  const id = template.id?.toLowerCase() || 'classic';
  const spec = RENDERCV_THEMES[id] || RENDERCV_THEMES.classic;
  const accentColor = color || template.defaultColor || '#004f90';

  const {
    personal = { name: '', title: '', email: '', phone: '', location: '' },
    summary = '', experience = [], education = [], skills = [], projects = [], certifications = [], languages = []
  } = data;

  const parseBullets = (desc: string): string[] => desc ? desc.split('\n').map(l => l.trim().replace(/^[-•*]\s*/, '')).filter(Boolean) : [];
  const joinBullets = (bullets: string[]): string => bullets.map(b => `• ${b}`).join('\n');

  const cleanSkillsList: string[] = React.useMemo(() => {
    if (!skills) return [];
    if (Array.isArray(skills)) return skills.filter(Boolean);
    const all: string[] = [];
    ['languages', 'frameworks', 'databases', 'tools', 'competencies'].forEach(key => {
      const val = (skills as any)[key];
      if (typeof val === 'string' && val.trim()) {
        val.split(/[,•\n]+/).forEach(s => { const clean = s.trim(); if (clean && !all.includes(clean)) all.push(clean); });
      }
    });
    return (all.length > 0 ? all : ((skills as any).all || [])).filter((s: string) => s.trim().length >= 1 && s.trim().length <= 40);
  }, [skills]);

  const isCompletelyEmpty = !personal.name && !personal.title && experience.length === 0 && education.length === 0;
  const displayName = personal.name || (isCompletelyEmpty ? 'Your Full Name' : '');
  const displayTitle = personal.title || (isCompletelyEmpty ? 'Target Role / Job Title' : '');
  const displayEmail = personal.email || (isCompletelyEmpty ? 'email@example.com' : '');
  const displayPhone = (personal.phone && !personal.phone.includes('98765 43210') && personal.phone !== '9876543210') ? personal.phone : (isCompletelyEmpty ? '+91 98765 00000' : '');
  const displayLocation = personal.location || (isCompletelyEmpty ? 'Bengaluru, India' : '');
  const displaySummary = summary || (isCompletelyEmpty ? 'Results-driven professional with expertise in delivering scalable solutions and measurable business impact.' : '');

  const displayExperience = experience.length > 0 ? experience : (isCompletelyEmpty ? [
    { company: 'Enterprise Tech Systems', role: 'Senior Software Engineer', dates: '2022 - Present', location: 'Bengaluru, India', description: '• Architected scalable cloud services handling 15M+ daily requests with 99.99% uptime.\n• Reduced data processing latency by 42% through query optimization.' }
  ] : []);
  const displayEducation = education.length > 0 ? education : (isCompletelyEmpty ? [
    { school: 'IIT Bombay', degree: 'B.Tech in Computer Science', year: '2018 - 2022', gpa: '9.1 / 10' }
  ] : []);
  const displayProjects = projects.length > 0 ? projects : (isCompletelyEmpty ? [
    { title: 'CloudFlow Orchestrator', technologies: 'TypeScript, Node.js, Redis', description: 'Distributed workflow execution engine with fault-tolerant state recovery.' }
  ] : []);
  const displaySkills = cleanSkillsList.length > 0 ? cleanSkillsList : (isCompletelyEmpty ? ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'] : []);
  const displayCertifications = (certifications && certifications.length > 0) ? certifications : (isCompletelyEmpty ? ['AWS Certified Solutions Architect'] : []);
  const displayLanguages = (languages && languages.length > 0) ? languages : (isCompletelyEmpty ? ['English (Fluent)', 'Hindi (Native)'] : []);

  const handleUpdatePersonal = (field: string, val: string) => onUpdate?.({ ...data, personal: { ...data.personal, [field]: val } });
  const handleUpdateSummary = (val: string) => onUpdate?.({ ...data, summary: val });
  const handleUpdateExp = (idx: number, field: string, val: string) => { const next = [...(data.experience || [])]; if (next[idx]) { next[idx] = { ...next[idx], [field]: val }; onUpdate?.({ ...data, experience: next }); } };
  const handleAddExpBullet = (expIdx: number) => { const next = [...(data.experience || [])]; if (next[expIdx]) { const b = parseBullets(next[expIdx].description); b.push('Delivered measurable impact.'); next[expIdx] = { ...next[expIdx], description: joinBullets(b) }; onUpdate?.({ ...data, experience: next }); } };
  const handleUpdateExpBullet = (expIdx: number, bIdx: number, val: string) => { const next = [...(data.experience || [])]; if (next[expIdx]) { const b = parseBullets(next[expIdx].description); b[bIdx] = val; next[expIdx] = { ...next[expIdx], description: joinBullets(b) }; onUpdate?.({ ...data, experience: next }); } };
  const handleDeleteExpBullet = (expIdx: number, bIdx: number) => { const next = [...(data.experience || [])]; if (next[expIdx]) { const b = parseBullets(next[expIdx].description); b.splice(bIdx, 1); next[expIdx] = { ...next[expIdx], description: joinBullets(b) }; onUpdate?.({ ...data, experience: next }); } };
  const handleAddExperience = () => onUpdate?.({ ...data, experience: [{ id: `exp-${Date.now()}`, company: 'Company', role: 'Role', dates: '2023 - Present', location: 'City', description: '• Key achievement.' }, ...(data.experience || [])] });
  const handleDeleteExperience = (idx: number) => { const next = [...(data.experience || [])]; next.splice(idx, 1); onUpdate?.({ ...data, experience: next }); };
  const handleUpdateEdu = (idx: number, field: string, val: string) => { const next = [...(data.education || [])]; if (next[idx]) { next[idx] = { ...next[idx], [field]: val }; onUpdate?.({ ...data, education: next }); } };
  const handleAddEducation = () => onUpdate?.({ ...data, education: [{ id: `edu-${Date.now()}`, school: 'University', degree: 'Degree', year: '2020 - 2024' }, ...(data.education || [])] });
  const handleDeleteEducation = (idx: number) => { const next = [...(data.education || [])]; next.splice(idx, 1); onUpdate?.({ ...data, education: next }); };
  const handleUpdateProj = (idx: number, field: string, val: string) => { const next = [...(data.projects || [])]; if (next[idx]) { next[idx] = { ...next[idx], [field]: val }; onUpdate?.({ ...data, projects: next }); } };
  const handleAddProject = () => onUpdate?.({ ...data, projects: [{ title: 'Project', technologies: 'Tech', description: 'Description.' }, ...(data.projects || [])] });
  const handleDeleteProject = (idx: number) => { const next = [...(data.projects || [])]; next.splice(idx, 1); onUpdate?.({ ...data, projects: next }); };
  const handleUpdateSkill = (idx: number, val: string) => { const c = Array.isArray(data.skills) ? [...data.skills] : [...cleanSkillsList]; c[idx] = val; onUpdate?.({ ...data, skills: c }); };
  const handleAddSkill = () => { const c = Array.isArray(data.skills) ? [...data.skills] : [...cleanSkillsList]; c.push('New Skill'); onUpdate?.({ ...data, skills: c }); };
  const handleDeleteSkill = (idx: number) => { const c = Array.isArray(data.skills) ? [...data.skills] : [...cleanSkillsList]; c.splice(idx, 1); onUpdate?.({ ...data, skills: c }); };
  const handleUpdateCert = (idx: number, val: string) => { const c = [...(data.certifications || [])]; c[idx] = val; onUpdate?.({ ...data, certifications: c }); };
  const handleAddCert = () => onUpdate?.({ ...data, certifications: [...(data.certifications || []), 'New Certification'] });
  const handleDeleteCert = (idx: number) => { const c = [...(data.certifications || [])]; c.splice(idx, 1); onUpdate?.({ ...data, certifications: c }); };
  const handleUpdateLanguage = (idx: number, val: string) => { const c = [...(data.languages || [])]; c[idx] = val; onUpdate?.({ ...data, languages: c }); };
  const handleAddLanguage = () => onUpdate?.({ ...data, languages: [...(data.languages || []), 'English (Fluent)'] });
  const handleDeleteLanguage = (idx: number) => { const c = [...(data.languages || [])]; c.splice(idx, 1); onUpdate?.({ ...data, languages: c }); };

  const InlineText = ({ value, onSave, placeholder, className = '', style = {}, as = 'span' }: {
    value: string; onSave: (val: string) => void; placeholder: string; className?: string; style?: React.CSSProperties; as?: 'span' | 'p';
  }) => {
    if (!editable) { const Tag = as as any; return <Tag className={className} style={style}>{value || placeholder}</Tag>; }
    return (
      <span
        contentEditable suppressContentEditableWarning spellCheck={false}
        onBlur={(e) => { const t = e.currentTarget.textContent?.trim() || ''; if (t !== value) onSave(t); }}
        onKeyDown={(e) => { if (e.key === 'Enter' && as !== 'p') { e.preventDefault(); (e.target as HTMLElement).blur(); } }}
        className={`outline-none hover:bg-slate-100 focus:bg-indigo-50 focus:ring-1 focus:ring-indigo-500 rounded px-0.5 cursor-text ${className}`}
        style={style}
      >
        {value || placeholder}
      </span>
    );
  };

  const paperWidth = docSize === 'us-letter' ? '816px' : '794px';
  const paperHeight = docSize === 'us-letter' ? '1056px' : '1123px';
  const padPx = pageMargins === 'narrow' ? 32 : pageMargins === 'wide' ? 56 : 44;
  const secGap = sectionSpacing === 'compact' ? '12px' : sectionSpacing === 'more' ? '22px' : '16px';
  const lh = lineHeight === 'condensed' ? '1.35' : lineHeight === 'spacious' ? '1.65' : '1.45';
  const resolvedFont = fontFamily === 'serif' ? "Georgia, 'Times New Roman', serif" : fontFamily === 'mono' ? "'JetBrains Mono', monospace" : spec.font;
  const activeOrder = (sectionOrder && sectionOrder.length > 0) ? sectionOrder : ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages'];

  const renderSectionHeader = (title: string, onAdd?: () => void, addLabel = 'Add') => (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      borderBottom: spec.leftAccentBar ? 'none' : `1px solid ${accentColor}`,
      borderLeft: spec.leftAccentBar ? `4px solid ${accentColor}` : 'none',
      paddingLeft: spec.leftAccentBar ? '10px' : '0',
      paddingBottom: '3px', marginBottom: '8px',
    }}>
      <h2 style={{
        fontSize: spec.sectionSize, fontWeight: spec.sectionBold ? 700 : 500,
        fontVariant: spec.sectionSmallCaps ? 'small-caps' : 'normal',
        color: accentColor, margin: 0,
      }}>{title}</h2>
      {editable && onAdd && (
        <button type="button" onClick={onAdd} className="no-print opacity-0 group-hover/sec:opacity-100 transition-opacity" style={{ fontSize: '11px', fontWeight: 600, color: accentColor, background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
          <Plus className="w-3 h-3" /> {addLabel}
        </button>
      )}
    </div>
  );

  return (
    <div id="resume-document" className={className} style={{ width: paperWidth, minHeight: paperHeight, backgroundColor: '#ffffff', color: '#111827', fontFamily: resolvedFont, padding: `${padPx}px`, boxSizing: 'border-box', transform: scale ? `scale(${scale})` : undefined, transformOrigin: 'top left', textAlign: 'left' }}>
      <header style={{ textAlign: spec.headerAlign, marginBottom: secGap }}>
        <h1 style={{ fontSize: spec.nameSize, fontWeight: spec.nameBold ? 700 : 400, color: accentColor, margin: 0, lineHeight: 1.15 }}>
          <InlineText value={displayName} onSave={(v) => handleUpdatePersonal('name', v)} placeholder="Your Full Name" />
        </h1>
        <div style={{ fontSize: '13.5px', fontWeight: 500, color: '#374151', marginTop: '3px' }}>
          <InlineText value={displayTitle} onSave={(v) => handleUpdatePersonal('title', v)} placeholder="Target Role" />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: spec.headerAlign === 'center' ? 'center' : 'flex-start', gap: '6px 14px', marginTop: '8px', fontSize: '11.5px', color: '#374151' }}>
          {displayLocation && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}><MapPin className="w-3 h-3 shrink-0" /><InlineText value={personal.location} onSave={(v) => handleUpdatePersonal('location', v)} placeholder="City, Country" /></span>}
          {displayEmail && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}><Mail className="w-3 h-3 shrink-0" /><InlineText value={personal.email} onSave={(v) => handleUpdatePersonal('email', v)} placeholder="email@example.com" /></span>}
          {displayPhone && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}><Phone className="w-3 h-3 shrink-0" /><InlineText value={displayPhone} onSave={(v) => handleUpdatePersonal('phone', v)} placeholder="+91 98765 00000" /></span>}
          {personal.linkedin && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}><Linkedin className="w-3 h-3 shrink-0" /><InlineText value={personal.linkedin} onSave={(v) => handleUpdatePersonal('linkedin', v)} placeholder="linkedin.com/in/handle" /></span>}
          {personal.github && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}><Github className="w-3 h-3 shrink-0" /><InlineText value={personal.github} onSave={(v) => handleUpdatePersonal('github', v)} placeholder="github.com/user" /></span>}
          {personal.portfolio && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}><Globe className="w-3 h-3 shrink-0" /><InlineText value={personal.portfolio} onSave={(v) => handleUpdatePersonal('portfolio', v)} placeholder="portfolio.dev" /></span>}
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: secGap }}>
        {activeOrder.map(secId => {
          if (secId === 'summary' && (displaySummary || isCompletelyEmpty)) {
            return (
              <section key={secId}>
                {renderSectionHeader('Summary')}
                <div style={{ fontSize: '12px', lineHeight: lh, color: '#1f2937' }}><InlineText value={displaySummary} onSave={handleUpdateSummary} placeholder="Professional summary..." as="p" /></div>
              </section>
            );
          }
          if (secId === 'experience') {
            return (
              <section key={secId}>
                {renderSectionHeader('Experience', handleAddExperience, 'Add Role')}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {displayExperience.map((exp, idx) => (
                    <div key={idx} style={{ position: 'relative' }}>
                      {editable && (
                        <div className="no-print" style={{ position: 'absolute', top: 0, right: 0, display: 'flex', gap: '6px' }}>
                          <button type="button" onClick={() => handleAddExpBullet(idx)} style={{ fontSize: '10px', fontWeight: 600, color: accentColor, cursor: 'pointer' }}>+ Bullet</button>
                          <button type="button" onClick={() => handleDeleteExperience(idx)} style={{ color: '#ef4444', cursor: 'pointer' }}><Trash2 className="w-3 h-3" /></button>
                        </div>
                      )}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', fontSize: '13px', fontWeight: 700, color: '#111827' }}>
                        <span style={{ flex: 1, minWidth: 0 }}><InlineText value={exp.company} onSave={(v) => handleUpdateExp(idx, 'company', v)} placeholder="Company" />, <span style={{ fontWeight: 500, fontStyle: 'italic' }}><InlineText value={exp.role} onSave={(v) => handleUpdateExp(idx, 'role', v)} placeholder="Role" /></span></span>
                        <span style={{ fontSize: '11.5px', fontWeight: 400, color: '#4b5563', flexShrink: 0, whiteSpace: 'nowrap' }}><InlineText value={exp.dates} onSave={(v) => handleUpdateExp(idx, 'dates', v)} placeholder="Dates" /></span>
                      </div>
                      <ul style={{ margin: '4px 0 0 0', paddingLeft: '18px', listStyleType: 'disc', fontSize: '12px', lineHeight: lh, color: '#1f2937' }}>
                        {parseBullets(exp.description).map((b, bIdx) => (
                          <li key={bIdx} style={{ marginBottom: '2px' }}>
                            <InlineText value={b} onSave={(v) => handleUpdateExpBullet(idx, bIdx, v)} placeholder="Accomplishment..." />
                            {editable && <button type="button" onClick={() => handleDeleteExpBullet(idx, bIdx)} className="no-print" style={{ marginLeft: '6px', color: '#94a3b8', cursor: 'pointer' }}><X className="w-2.5 h-2.5 inline" /></button>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            );
          }
          if (secId === 'education') {
            return (
              <section key={secId}>
                {renderSectionHeader('Education', handleAddEducation, 'Add Degree')}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {displayEducation.map((edu, idx) => (
                    <div key={idx} style={{ position: 'relative' }}>
                      {editable && <button type="button" onClick={() => handleDeleteEducation(idx)} className="no-print" style={{ position: 'absolute', top: 0, right: 0, color: '#ef4444', cursor: 'pointer' }}><Trash2 className="w-3 h-3" /></button>}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', fontSize: '12.5px', fontWeight: 700, color: '#111827' }}>
                        <span style={{ flex: 1, minWidth: 0 }}><InlineText value={edu.school} onSave={(v) => handleUpdateEdu(idx, 'school', v)} placeholder="University" />, <span style={{ fontWeight: 400 }}><InlineText value={edu.degree} onSave={(v) => handleUpdateEdu(idx, 'degree', v)} placeholder="Degree" /></span></span>
                        <span style={{ fontSize: '11.5px', fontWeight: 400, color: '#4b5563', flexShrink: 0, whiteSpace: 'nowrap' }}><InlineText value={edu.year} onSave={(v) => handleUpdateEdu(idx, 'year', v)} placeholder="Year" /></span>
                      </div>
                      {edu.gpa && <div style={{ fontSize: '11.5px', color: '#4b5563' }}>GPA: <InlineText value={edu.gpa} onSave={(v) => handleUpdateEdu(idx, 'gpa', v)} placeholder="3.8" /></div>}
                    </div>
                  ))}
                </div>
              </section>
            );
          }
          if (secId === 'skills') {
            return (
              <section key={secId}>
                {renderSectionHeader('Skills', handleAddSkill, 'Add Skill')}
                <div style={{ fontSize: '12px', lineHeight: lh, color: '#1f2937' }}>
                  {displaySkills.map((s, idx) => (
                    <React.Fragment key={idx}>
                      {idx > 0 && <span>, </span>}
                      <InlineText value={s} onSave={(v) => handleUpdateSkill(idx, v)} placeholder="Skill" />
                      {editable && <button type="button" onClick={() => handleDeleteSkill(idx)} className="no-print" style={{ marginLeft: '2px', color: '#94a3b8', cursor: 'pointer' }}><X className="w-2.5 h-2.5 inline" /></button>}
                    </React.Fragment>
                  ))}
                </div>
              </section>
            );
          }
          if (secId === 'projects' && displayProjects.length > 0) {
            return (
              <section key={secId}>
                {renderSectionHeader('Projects', handleAddProject, 'Add Project')}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {displayProjects.map((p, idx) => (
                    <div key={idx} style={{ position: 'relative' }}>
                      {editable && <button type="button" onClick={() => handleDeleteProject(idx)} className="no-print" style={{ position: 'absolute', top: 0, right: 0, color: '#ef4444', cursor: 'pointer' }}><Trash2 className="w-3 h-3" /></button>}
                      <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#111827' }}>
                        <InlineText value={p.title} onSave={(v) => handleUpdateProj(idx, 'title', v)} placeholder="Project" />
                        {p.technologies && <span style={{ fontWeight: 400, fontSize: '11.5px', color: '#4b5563', marginLeft: '8px' }}>({p.technologies})</span>}
                      </div>
                      <div style={{ fontSize: '12px', lineHeight: lh, color: '#1f2937' }}><InlineText value={p.description} onSave={(v) => handleUpdateProj(idx, 'description', v)} placeholder="Description..." as="p" /></div>
                    </div>
                  ))}
                </div>
              </section>
            );
          }
          if (secId === 'certifications' && (displayCertifications.length > 0 || editable)) {
            return (
              <section key={secId}>
                {renderSectionHeader('Certifications', handleAddCert, 'Add')}
                <ul style={{ margin: 0, paddingLeft: '18px', listStyleType: 'disc', fontSize: '12px', lineHeight: lh, color: '#1f2937' }}>
                  {displayCertifications.map((c, idx) => (
                    <li key={idx}><InlineText value={c} onSave={(v) => handleUpdateCert(idx, v)} placeholder="Certification" />{editable && <button type="button" onClick={() => handleDeleteCert(idx)} className="no-print" style={{ marginLeft: '6px', color: '#94a3b8', cursor: 'pointer' }}><X className="w-2.5 h-2.5 inline" /></button>}</li>
                  ))}
                </ul>
              </section>
            );
          }
          if (secId === 'languages' && (displayLanguages.length > 0 || editable)) {
            return (
              <section key={secId}>
                {renderSectionHeader('Languages', handleAddLanguage, 'Add')}
                <div style={{ fontSize: '12px', color: '#1f2937' }}>
                  {displayLanguages.map((l, idx) => (
                    <React.Fragment key={idx}>{idx > 0 && <span> • </span>}<InlineText value={l} onSave={(v) => handleUpdateLanguage(idx, v)} placeholder="Language" />{editable && <button type="button" onClick={() => handleDeleteLanguage(idx)} className="no-print" style={{ marginLeft: '4px', color: '#94a3b8', cursor: 'pointer' }}><X className="w-2.5 h-2.5 inline" /></button>}</React.Fragment>
                  ))}
                </div>
              </section>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}
