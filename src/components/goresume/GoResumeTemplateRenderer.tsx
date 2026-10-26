import React from 'react';
import { 
  Mail, Phone, MapPin, Globe, Linkedin, Github, Calendar, CheckCircle2, 
  Award, Briefcase, GraduationCap, Code, Languages as LangIcon, ExternalLink
} from 'lucide-react';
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
  className?: string;
  scale?: number;
}

export default function GoResumeTemplateRenderer({
  template,
  data,
  color,
  fontFamily = 'dmsans',
  className = '',
  scale
}: GoResumeTemplateRendererProps) {
  const accentColor = color || template.defaultColor || '#635ba9';
  const { 
    personal = { name: '', title: '', email: '', phone: '', location: '' }, 
    summary = '', 
    experience = [], 
    education = [], 
    skills = [], 
    projects = [], 
    certifications = [],
    languages = []
  } = data;

  // Normalize and sanitize skills into clean array without sentence fragments or bloat
  const skillsList: string[] = React.useMemo(() => {
    if (!skills) return [];
    let list: string[] = [];
    if (Array.isArray(skills)) {
      list = skills.filter(Boolean);
    } else if (typeof skills === 'object') {
      const all: string[] = [];
      ['languages', 'frameworks', 'databases', 'tools', 'competencies'].forEach(key => {
        const val = (skills as any)[key];
        if (typeof val === 'string' && val.trim()) {
          val.split(/[,•\n]+/).forEach(s => {
            const clean = s.trim();
            if (clean && !all.includes(clean)) all.push(clean);
          });
        }
      });
      list = all.length > 0 ? all : (Array.isArray((skills as any).all) ? (skills as any).all : []);
    }

    // Filter out filler words, generic verbs, and sentence fragments
    const JUNK_WORDS = new Set([
      'and', 'or', 'the', 'of', 'in', 'for', 'with', 'to', 'from', 'by',
      'and tools', 'understanding', 'responsible for', 'project-based learning', 
      'interpersonal skills', 'design', 'implementing', 'delivering', 'end-to-end',
      'performance optimization', 'problem solving', 'working on', 'etc', 'such as'
    ]);

    return list.filter(s => {
      const trimmed = s.trim();
      return trimmed.length >= 2 && trimmed.length <= 35 && !JUNK_WORDS.has(trimmed.toLowerCase()) && trimmed.split(' ').length <= 3;
    });
  }, [skills]);

  // Clean bullet point parser for experience description
  const parseBullets = (desc: string): string[] => {
    if (!desc) return [];
    return desc
      .split('\n')
      .map(line => line.trim().replace(/^[-•*]\s*/, ''))
      .filter(Boolean);
  };

  // Font family inline style mapping for exact GoResume typography
  const fontStyle = React.useMemo(() => {
    switch (fontFamily) {
      case 'dmsans':
        return { fontFamily: "'DM Sans', sans-serif" };
      case 'poppins':
        return { fontFamily: "'Poppins', sans-serif" };
      case 'serif':
        return { fontFamily: "'Merriweather', Georgia, serif" };
      case 'mono':
        return { fontFamily: "'JetBrains Mono', monospace" };
      case 'grotesk':
        return { fontFamily: "'Space Grotesk', sans-serif" };
      case 'sans':
      case 'inter':
      default:
        return { fontFamily: "'Inter', sans-serif" };
    }
  }, [fontFamily]);

  // Luminance calculation to ensure high-contrast text on light sidebar templates (e.g. Auckland #E9E9E9)
  const isLightSidebar = React.useMemo(() => {
    if (!accentColor || !accentColor.startsWith('#')) return false;
    const hex = accentColor.replace('#', '');
    let r = 0, g = 0, b = 0;
    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16);
      g = parseInt(hex[1] + hex[1], 16);
      b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length === 6) {
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
    }
    return (r * 299 + g * 587 + b * 114) / 1000 > 170;
  }, [accentColor]);

  const sbText = isLightSidebar ? 'text-slate-900' : 'text-white';
  const sbSubtext = isLightSidebar ? 'text-slate-700' : 'text-white/90';
  const sbMuted = isLightSidebar ? 'text-slate-500' : 'text-white/70';
  const sbBorder = isLightSidebar ? 'border-slate-300' : 'border-white/20';
  const sbChipBg = isLightSidebar ? 'bg-slate-200/80 text-slate-800 border-slate-300' : 'bg-white/15 text-white border-white/15';

  // Base A4 container styles
  const baseContainerStyle: React.CSSProperties = {
    width: '794px',
    minHeight: '1123px',
    transform: scale ? `scale(${scale})` : undefined,
    transformOrigin: 'top left',
    ...fontStyle
  };

  // =========================================================================
  // 1. TWO-COLUMN SIDEBAR LAYOUT (Puffin, Auckland, Cambridge, Dublin, Bear)
  // =========================================================================
  if (template.layout === 'two-column-sidebar') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-800 shadow-xl flex flex-row ${className}`}
        style={{ ...baseContainerStyle, display: 'flex', flexDirection: 'row' }}
      >
        {/* Left Column / Sidebar */}
        <div 
          className={`w-[260px] p-7 flex flex-col justify-between shrink-0 ${sbText}`}
          style={{ backgroundColor: accentColor, minHeight: '100%' }}
        >
          <div className="space-y-6">
            
            {/* Photo / Initials Avatar */}
            {personal.photoUrl ? (
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/60 mx-auto shadow-md">
                <img src={personal.photoUrl} alt={personal.name} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto shadow-xs ${isLightSidebar ? 'bg-black/10 border border-slate-300 text-slate-800' : 'bg-white/15 border border-white/20 text-white'}`}>
                {personal.name ? personal.name.slice(0, 2).toUpperCase() : 'ME'}
              </div>
            )}

            {/* Contact Details */}
            <div className="space-y-3 pt-2">
              <h3 className={`text-[11px] font-black uppercase tracking-widest border-b pb-1 ${sbMuted} ${sbBorder}`}>
                Contact
              </h3>
              <div className={`space-y-2 text-[11px] font-medium ${sbSubtext}`}>
                {personal.email && (
                  <div className="flex items-center gap-2 truncate">
                    <Mail className={`w-3.5 h-3.5 shrink-0 ${sbMuted}`} />
                    <span className="truncate">{personal.email}</span>
                  </div>
                )}
                {personal.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className={`w-3.5 h-3.5 shrink-0 ${sbMuted}`} />
                    <span>{personal.phone}</span>
                  </div>
                )}
                {personal.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className={`w-3.5 h-3.5 shrink-0 ${sbMuted}`} />
                    <span>{personal.location}</span>
                  </div>
                )}
                {personal.portfolio && (
                  <div className="flex items-center gap-2 truncate">
                    <Globe className={`w-3.5 h-3.5 shrink-0 ${sbMuted}`} />
                    <span className="truncate">{personal.portfolio}</span>
                  </div>
                )}
                {personal.linkedin && (
                  <div className="flex items-center gap-2 truncate">
                    <Linkedin className={`w-3.5 h-3.5 shrink-0 ${sbMuted}`} />
                    <span className="truncate">{personal.linkedin}</span>
                  </div>
                )}
                {personal.github && (
                  <div className="flex items-center gap-2 truncate">
                    <Github className={`w-3.5 h-3.5 shrink-0 ${sbMuted}`} />
                    <span className="truncate">{personal.github}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Skills */}
            {skillsList.length > 0 && (
              <div className="space-y-3">
                <h3 className={`text-[11px] font-black uppercase tracking-widest border-b pb-1 ${sbMuted} ${sbBorder}`}>
                  Core Skills
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {(skillsList.length > 20 ? skillsList.slice(0, 20) : skillsList).map((skill, i) => (
                    <span 
                      key={i}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${sbChipBg}`}
                    >
                      {skill}
                    </span>
                  ))}
                  {skillsList.length > 20 && (
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border opacity-80 ${sbChipBg}`}>
                      +{skillsList.length - 20} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Education in Sidebar */}
            {education.length > 0 && (
              <div className="space-y-3">
                <h3 className={`text-[11px] font-black uppercase tracking-widest border-b pb-1 ${sbMuted} ${sbBorder}`}>
                  Education
                </h3>
                <div className="space-y-2.5 text-left">
                  {education.map((edu, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <p className={`text-[11px] font-bold leading-snug ${sbText}`}>{edu.degree}</p>
                      <p className={`text-[10px] ${sbSubtext}`}>{edu.school}</p>
                      <div className="flex justify-between items-center text-[9px] opacity-75">
                        <span>{edu.year}</span>
                        {edu.gpa && <span>GPA: {edu.gpa}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div className="space-y-2">
                <h3 className={`text-[11px] font-black uppercase tracking-widest border-b pb-1 ${sbMuted} ${sbBorder}`}>
                  Certifications
                </h3>
                <div className={`space-y-1.5 text-[10px] ${sbSubtext}`}>
                  {certifications.map((cert, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className={`w-3 h-3 shrink-0 mt-0.5 ${sbMuted}`} />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
              <div className="space-y-2">
                <h3 className={`text-[11px] font-black uppercase tracking-widest border-b pb-1 ${sbMuted} ${sbBorder}`}>
                  Languages
                </h3>
                <div className={`space-y-1 text-[10px] ${sbSubtext}`}>
                  {languages.map((lang, lIdx) => (
                    <div key={lIdx} className="flex items-center gap-1.5">
                      <LangIcon className={`w-3 h-3 shrink-0 ${sbMuted}`} />
                      <span>{lang}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          <div className="pt-4 text-center">
            <span className={`text-[9px] tracking-wider uppercase font-bold ${sbMuted}`}>GoResume • {template.name}</span>
          </div>
        </div>

        {/* Right Main Column */}
        <div className="w-[534px] flex-1 p-8 space-y-6 text-left min-w-0">
          
          {/* Header Title */}
          <div className="space-y-1 border-b border-gray-150 pb-4">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              {personal.name || 'Your Full Name'}
            </h1>
            <p className="text-sm font-bold tracking-wide uppercase" style={{ color: accentColor }}>
              {personal.title || 'Professional Title'}
            </p>
          </div>

          {/* Professional Summary */}
          {summary && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                Professional Summary
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-600 font-normal">
                {summary}
              </p>
            </div>
          )}

          {/* Work Experience */}
          {experience.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                Work Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-bold text-slate-900">{exp.role}</h3>
                      <span className="text-[10px] font-semibold text-slate-400">{exp.dates}</span>
                    </div>
                    <div className="flex justify-between items-baseline text-[11px] font-semibold text-slate-600">
                      <span>{exp.company}</span>
                      {exp.location && <span className="text-slate-400">{exp.location}</span>}
                    </div>
                    <div className="text-[10.5px] leading-relaxed text-slate-600 pl-3 border-l-2 border-gray-200 space-y-0.5 mt-1">
                      {parseBullets(exp.description).map((bullet, bIdx) => (
                        <p key={bIdx}>• {bullet}</p>
                      ))}
                    </div>
                    {exp.technologies && (
                      <p className="text-[10px] font-semibold text-slate-500 pt-0.5">
                        <span className="font-bold">Technologies:</span> {exp.technologies}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                Key Projects
              </h2>
              <div className="space-y-3">
                {projects.map((proj, pIdx) => (
                  <div key={pIdx} className="space-y-0.5">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-bold text-slate-900">{proj.title}</h3>
                      {proj.url && <span className="text-[10px] text-purple-600 underline truncate max-w-[140px]">{proj.url}</span>}
                    </div>
                    {proj.technologies && (
                      <p className="text-[10px] font-bold text-slate-500">Tech: {proj.technologies}</p>
                    )}
                    <p className="text-[10.5px] leading-relaxed text-slate-600">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. MODERN HEADER LAYOUT (Caddisfly, Stonefly, Mayfly, Chafer)
  // =========================================================================
  if (template.layout === 'modern-header') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-900 shadow-xl flex flex-col text-left ${className}`}
        style={{ ...baseContainerStyle, display: 'flex', flexDirection: 'column' }}
      >
        {/* Full-bleed Top Modern Banner */}
        <div 
          className="p-8 text-white relative flex flex-row items-center justify-between gap-6"
          style={{ backgroundColor: accentColor }}
        >
          <div className="space-y-1.5 flex-1 text-left">
            <h1 className="text-3xl font-black tracking-tight">{personal.name || 'Your Full Name'}</h1>
            <p className="text-sm font-bold uppercase tracking-widest opacity-90">{personal.title || 'Professional Title'}</p>
            {summary && (
              <p className="text-[11px] leading-relaxed opacity-85 pt-1 max-w-xl font-normal">
                {summary}
              </p>
            )}
          </div>

          {personal.photoUrl ? (
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-white/80 shadow-lg shrink-0">
              <img src={personal.photoUrl} alt="" className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-white text-2xl font-black shrink-0">
              {personal.name ? personal.name.slice(0, 2).toUpperCase() : 'ME'}
            </div>
          )}
        </div>

        {/* Contact Strip */}
        <div className="bg-slate-50 border-b border-slate-200 px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-[10.5px] font-semibold text-slate-600">
          {personal.email && (
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {personal.email}</span>
          )}
          {personal.phone && (
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400" /> {personal.phone}</span>
          )}
          {personal.location && (
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {personal.location}</span>
          )}
          {personal.linkedin && (
            <span className="flex items-center gap-1.5"><Linkedin className="w-3.5 h-3.5 text-slate-400" /> {personal.linkedin}</span>
          )}
          {personal.portfolio && (
            <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-slate-400" /> {personal.portfolio}</span>
          )}
        </div>

        {/* Body 2-Column Split */}
        <div className="p-8 flex flex-row gap-8 flex-1">
          
          {/* Main Left: Experience & Projects (65% width) */}
          <div className="w-[65%] space-y-6">
            
            {/* Work Experience */}
            {experience.length > 0 && (
              <div className="space-y-3">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Work Experience
                </h2>
                <div className="space-y-4">
                  {experience.map((exp, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">{exp.role}</h3>
                        <span className="text-[10px] font-semibold text-slate-400">{exp.dates}</span>
                      </div>
                      <div className="flex justify-between items-baseline text-[11px] font-semibold text-slate-600">
                        <span>{exp.company}</span>
                        {exp.location && <span className="text-slate-400">{exp.location}</span>}
                      </div>
                      <div className="text-[10.5px] leading-relaxed text-slate-600 pl-3 border-l-2 border-slate-200 space-y-0.5 mt-1">
                        {parseBullets(exp.description).map((b, bIdx) => (
                          <p key={bIdx}>• {b}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {projects.length > 0 && (
              <div className="space-y-3">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Key Projects
                </h2>
                <div className="space-y-3">
                  {projects.map((proj, pIdx) => (
                    <div key={pIdx} className="space-y-0.5">
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">{proj.title}</h3>
                        {proj.url && <span className="text-[10px] text-purple-600 underline">{proj.url}</span>}
                      </div>
                      {proj.technologies && <p className="text-[10px] font-semibold text-slate-500">Tech: {proj.technologies}</p>}
                      <p className="text-[10.5px] leading-relaxed text-slate-600">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Sidebar: Skills, Education, Certifications, Languages (35% width) */}
          <div className="w-[35%] space-y-6">
            
            {/* Skills */}
            {skillsList.length > 0 && (
              <div className="space-y-2">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Expertise
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(skillsList.length > 20 ? skillsList.slice(0, 20) : skillsList).map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="px-2 py-0.5 bg-slate-100 text-slate-800 text-[10px] font-bold rounded border border-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                  {skillsList.length > 20 && (
                    <span className="px-2 py-0.5 bg-purple-50 text-purple-700 text-[10px] font-bold rounded border border-purple-200">
                      +{skillsList.length - 20} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Education */}
            {education.length > 0 && (
              <div className="space-y-2">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Education
                </h2>
                <div className="space-y-2">
                  {education.map((edu, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <p className="text-[11px] font-bold text-slate-900 leading-snug">{edu.degree}</p>
                      <p className="text-[10px] text-slate-600">{edu.school}</p>
                      <div className="flex justify-between text-[9px] text-slate-400 font-medium">
                        <span>{edu.year}</span>
                        {edu.gpa && <span>GPA: {edu.gpa}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div className="space-y-2">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Certifications
                </h2>
                <div className="space-y-1.5 text-[10px] text-slate-700">
                  {certifications.map((cert, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Languages */}
            {languages && languages.length > 0 && (
              <div className="space-y-2">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Languages
                </h2>
                <div className="space-y-1 text-[10px] text-slate-700">
                  {languages.map((l, lIdx) => (
                    <div key={lIdx} className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      <span>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. ACADEMIC & FORMAL LAYOUT (Harvard, Stockholm, Oxford)
  // =========================================================================
  if (template.layout === 'academic-formal') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-900 p-10 shadow-xl ${className}`}
        style={{ ...baseContainerStyle, display: 'block' }}
      >
        {/* Centered Academic Header */}
        <div className="text-center space-y-1.5 pb-4 border-b-2 border-slate-900">
          <h1 className="text-2xl font-bold tracking-wide uppercase text-slate-900">
            {personal.name || 'Your Full Name'}
          </h1>
          <p className="text-xs font-bold italic text-slate-700 tracking-wider">
            {personal.title || 'Professional Title'}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 text-[10.5px] text-slate-600 pt-1">
            {personal.location && <span>{personal.location}</span>}
            {personal.phone && <span>• {personal.phone}</span>}
            {personal.email && <span>• {personal.email}</span>}
            {personal.linkedin && <span>• {personal.linkedin}</span>}
            {personal.portfolio && <span>• {personal.portfolio}</span>}
          </div>
        </div>

        <div className="space-y-5 pt-4 text-left">
          
          {/* Summary */}
          {summary && (
            <div className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Executive Profile
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-700">{summary}</p>
            </div>
          )}

          {/* Education - Prominent in Academic */}
          {education.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Education
              </h2>
              <div className="space-y-2">
                {education.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start text-[11px]">
                    <div>
                      <p className="font-bold text-slate-900">{edu.school}</p>
                      <p className="italic text-slate-700">{edu.degree}</p>
                      {edu.coursework && <p className="text-[10px] text-slate-600 mt-0.5">Coursework: {edu.coursework}</p>}
                    </div>
                    <div className="text-right">
                      <span className="font-semibold text-slate-600">{edu.year}</span>
                      {edu.gpa && <p className="text-[10px] text-slate-500 font-semibold">GPA: {edu.gpa}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Professional Experience
              </h2>
              <div className="space-y-3.5">
                {experience.map((exp, idx) => (
                  <div key={idx} className="space-y-1 text-[11px]">
                    <div className="flex justify-between items-baseline font-bold text-slate-900">
                      <span>{exp.company}</span>
                      <span className="font-normal text-slate-600">{exp.dates}</span>
                    </div>
                    <div className="flex justify-between items-baseline italic text-slate-700">
                      <span>{exp.role}</span>
                      {exp.location && <span className="font-normal not-italic text-slate-500">{exp.location}</span>}
                    </div>
                    <div className="pl-3 space-y-0.5 text-slate-700 text-[10.5px]">
                      {parseBullets(exp.description).map((bullet, bIdx) => (
                        <p key={bIdx}>• {bullet}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {skillsList.length > 0 && (
            <div className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Areas of Expertise & Skills
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-700">
                {(skillsList.length > 24 ? skillsList.slice(0, 24) : skillsList).join(' • ')}
                {skillsList.length > 24 && ` • +${skillsList.length - 24} more`}
              </p>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Key Initiatives & Projects
              </h2>
              <div className="space-y-2 text-[11px]">
                {projects.map((proj, pIdx) => (
                  <div key={pIdx}>
                    <span className="font-bold text-slate-900">{proj.title}</span>
                    {proj.technologies && <span className="italic text-slate-600"> ({proj.technologies})</span>}
                    <p className="text-[10.5px] text-slate-700 mt-0.5">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications & Languages */}
          {((certifications && certifications.length > 0) || (languages && languages.length > 0)) && (
            <div className="grid grid-cols-2 gap-4 pt-1">
              {certifications && certifications.length > 0 && (
                <div className="space-y-1">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                    Certifications
                  </h2>
                  <div className="space-y-0.5 text-[10.5px] text-slate-700">
                    {certifications.map((c, i) => (
                      <p key={i}>• {c}</p>
                    ))}
                  </div>
                </div>
              )}
              {languages && languages.length > 0 && (
                <div className="space-y-1">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                    Languages
                  </h2>
                  <div className="space-y-0.5 text-[10.5px] text-slate-700">
                    {languages.map((l, i) => (
                      <p key={i}>• {l}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. SINGLE-COLUMN ATS SAFE LAYOUT (Shark, Eagle, Anchovy, Marlin, Wolf)
  // =========================================================================
  return (
    <div 
      id="resume-document"
      className={`bg-white text-slate-900 p-9 shadow-xl text-left ${className}`}
      style={{ ...baseContainerStyle, display: 'block' }}
    >
      {/* Top Header */}
      <div className="pb-3 border-b-2" style={{ borderColor: accentColor }}>
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
              {personal.name || 'Your Full Name'}
            </h1>
            <p className="text-xs font-bold uppercase tracking-wider mt-0.5" style={{ color: accentColor }}>
              {personal.title || 'Professional Title'}
            </p>
          </div>

          <div className="text-right text-[10.5px] font-medium text-slate-600 shrink-0 space-y-0.5">
            {personal.email && <p>{personal.email}</p>}
            {personal.phone && <p>{personal.phone}</p>}
            {personal.location && <p>{personal.location}</p>}
          </div>
        </div>

        {/* Links row */}
        <div className="flex flex-wrap items-center gap-4 text-[10px] text-slate-500 pt-2 font-medium">
          {personal.linkedin && <span className="flex items-center gap-1"><Linkedin className="w-3 h-3" /> {personal.linkedin}</span>}
          {personal.github && <span className="flex items-center gap-1"><Github className="w-3 h-3" /> {personal.github}</span>}
          {personal.portfolio && <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {personal.portfolio}</span>}
        </div>
      </div>

      <div className="space-y-4 pt-4">
        
        {/* Professional Summary */}
        {summary && (
          <div className="space-y-1">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Professional Summary
            </h2>
            <p className="text-[11px] leading-relaxed text-slate-700">
              {summary}
            </p>
          </div>
        )}

        {/* Core Skills */}
        {skillsList.length > 0 && (
          <div className="space-y-1.5">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Technical & Core Competencies
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(skillsList.length > 24 ? skillsList.slice(0, 24) : skillsList).map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  className="px-2 py-0.5 bg-slate-100 text-slate-800 text-[10px] font-bold rounded border border-slate-200"
                >
                  {skill}
                </span>
              ))}
              {skillsList.length > 24 && (
                <span className="px-2 py-0.5 bg-purple-50 text-purple-700 text-[10px] font-bold rounded border border-purple-200">
                  +{skillsList.length - 24} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Work Experience */}
        {experience.length > 0 && (
          <div className="space-y-2">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Professional Experience
            </h2>
            <div className="space-y-3.5">
              {experience.map((exp, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-black text-slate-900">{exp.role}</h3>
                    <span className="text-[10px] font-bold text-slate-500">{exp.dates}</span>
                  </div>
                  <div className="flex justify-between items-baseline text-[11px] font-bold text-slate-700">
                    <span style={{ color: accentColor }}>{exp.company}</span>
                    {exp.location && <span className="text-slate-400 font-normal">{exp.location}</span>}
                  </div>
                  <div className="pl-3 space-y-0.5 text-slate-700 text-[10.5px] leading-relaxed border-l-2 border-slate-200">
                    {parseBullets(exp.description).map((bullet, bIdx) => (
                      <p key={bIdx}>• {bullet}</p>
                    ))}
                  </div>
                  {exp.technologies && (
                    <p className="text-[10px] font-bold text-slate-500 pl-3">
                      Tech Stack: {exp.technologies}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="space-y-1.5">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Education & Academic Credentials
            </h2>
            <div className="space-y-2">
              {education.map((edu, idx) => (
                <div key={idx} className="flex justify-between items-start text-[11px]">
                  <div>
                    <span className="font-bold text-slate-900">{edu.degree}</span>
                    <span className="text-slate-600"> — {edu.school}</span>
                    {edu.coursework && <p className="text-[10px] text-slate-500 mt-0.5">Coursework: {edu.coursework}</p>}
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-slate-500">{edu.year}</span>
                    {edu.gpa && <p className="text-[10px] text-slate-600 font-bold">GPA: {edu.gpa}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Projects */}
        {projects.length > 0 && (
          <div className="space-y-1.5">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Key Technical Projects
            </h2>
            <div className="space-y-2.5">
              {projects.map((proj, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-bold text-slate-900">{proj.title}</h3>
                    {proj.url && <span className="text-[10px] text-purple-600 underline">{proj.url}</span>}
                  </div>
                  {proj.technologies && (
                    <p className="text-[10px] font-semibold text-slate-500">Tech Stack: {proj.technologies}</p>
                  )}
                  <p className="text-[10.5px] leading-relaxed text-slate-600">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications && certifications.length > 0 && (
          <div className="space-y-1">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Certifications & Accreditations
            </h2>
            <div className="flex flex-wrap gap-2 text-[10.5px] text-slate-700 pt-1">
              {certifications.map((cert, cIdx) => (
                <span key={cIdx} className="flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                  <Award className="w-3 h-3 text-purple-600" /> {cert}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {languages && languages.length > 0 && (
          <div className="space-y-1">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Languages
            </h2>
            <div className="flex flex-wrap gap-3 text-[10.5px] text-slate-700 pt-1 font-medium">
              {languages.map((l, lIdx) => (
                <span key={lIdx} className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" /> {l}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
