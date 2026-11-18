import React from 'react';
import { 
  Mail, Phone, MapPin, Globe, Linkedin, Github, Calendar, CheckCircle2, 
  Award, Briefcase, GraduationCap, Code, Languages as LangIcon, ExternalLink,
  Sparkles, Check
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

export type TemplateArchetype = 
  | 'table-grid'          // Caddisfly, Stonefly, Mayfly
  | 'sidebar-dark'        // Puffin, Bear, Finch, Lemur, Coral, Draco, Whale, Rhino, etc.
  | 'sidebar-light'       // Auckland, Stockholm, Stork, Mantis, Prawn, Colt, Egret, Ibis
  | 'sidebar-academic'    // Cambridge, Dublin, Chicken
  | 'academic-formal'     // Harvard, Oxford
  | 'ats-accent-bar'      // Shark, Falcon, Canary, Gecko, Panther, Wren, Slug, Frog
  | 'ats-boxed-header'    // Eagle, Avocet, Weevil, Grebe, Genet, Hyrex, Hornet, Haddock, Lapwing, Lion, Tiger
  | 'ats-technical-matrix' // Wolf, Lynx, Viper, Cobra, Badger, Beaver
  | 'ats-executive-grid'  // Hyena, Cheetah, Jaguar, Leopard, Fox, Wolfhound
  | 'ats-elegant-serif'   // Swan, Crane, Dove, Heron, Flamingo
  | 'ats-minimal'         // Anchovy, Marlin, Stickbug, Halibut, Pelican, Coyote, Sloth
  | 'modern-banner';      // Chafer, Osprey, Kestrel, Budgie, Alpaca, Walrus, Badger, Zorilla, Dolphin, Rabbit

/**
 * Maps every one of the 99 GoResume templates to its signature visual design archetype
 */
export function getTemplateArchetype(template: GoResumeTemplate): TemplateArchetype {
  const id = template.id?.toLowerCase() || '';

  // 1. Signature GoResume Table-format designs
  if (['caddisfly', 'stonefly', 'mayfly'].includes(id)) {
    return 'table-grid';
  }

  // 2. Academic / Ivy League formal layouts
  if (['harvard', 'oxford'].includes(id) || template.layout === 'academic-formal') {
    return 'academic-formal';
  }

  // 3. Two-Column Sidebar Layouts
  if (template.layout === 'two-column-sidebar') {
    if (['auckland', 'stockholm', 'stork', 'mantis', 'prawn', 'colt', 'egret', 'ibis'].includes(id)) {
      return 'sidebar-light';
    }
    if (['cambridge', 'dublin', 'chicken'].includes(id)) {
      return 'sidebar-academic';
    }
    return 'sidebar-dark';
  }

  // 4. Modern Header Banner Layouts
  if (template.layout === 'modern-header') {
    return 'modern-banner';
  }

  // 5. Technical Specialist & Developer Matrix Layouts
  if (['wolf', 'lynx', 'viper', 'cobra', 'badger', 'beaver'].includes(id)) {
    return 'ats-technical-matrix';
  }

  // 6. Executive Leadership & Milestone Layouts
  if (['hyena', 'cheetah', 'jaguar', 'leopard', 'fox', 'wolfhound'].includes(id)) {
    return 'ats-executive-grid';
  }

  // 7. Elegant Minimalist & Editorial Serif Layouts
  if (['swan', 'crane', 'dove', 'heron', 'flamingo'].includes(id)) {
    return 'ats-elegant-serif';
  }

  // 8. Single-Column ATS Layouts
  if (['shark', 'falcon', 'canary', 'gecko', 'panther', 'wren', 'slug', 'frog'].includes(id)) {
    return 'ats-accent-bar';
  }
  if (['eagle', 'avocet', 'weevil', 'grebe', 'genet', 'hyrex', 'hornet', 'haddock', 'lapwing', 'lion', 'tiger'].includes(id)) {
    return 'ats-boxed-header';
  }

  // Comprehensive Category-based mapping for remaining single-column templates
  if (template.category === 'Technical') {
    return 'ats-technical-matrix';
  }
  if (template.category === 'Executive') {
    return 'ats-executive-grid';
  }
  if (template.category === 'Academic') {
    return 'academic-formal';
  }
  if (template.category === 'Creative') {
    return 'ats-accent-bar';
  }
  if (template.category === 'Corporate' || template.category === 'Modern') {
    return 'ats-boxed-header';
  }

  return 'ats-minimal';
}

export default function GoResumeTemplateRenderer({
  template,
  data,
  color,
  fontFamily = 'dmsans',
  className = '',
  scale
}: GoResumeTemplateRendererProps) {
  const accentColor = color || template.defaultColor || '#4f46e5';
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

  const archetype = React.useMemo(() => getTemplateArchetype(template), [template]);

  // Clean bullet point parser for experience description
  const parseBullets = (desc: string): string[] => {
    if (!desc) return [];
    return desc
      .split('\n')
      .map(line => line.trim().replace(/^[-•*]\s*/, ''))
      .filter(Boolean);
  };

  // Normalize and sanitize skills into clean array without sentence fragments or bloat
  const rawSkillsList: string[] = React.useMemo(() => {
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

  // Fallback guided sample data for empty new resumes so the design is ALWAYS visible and renders
  const isCompletelyEmpty = !personal.name && !personal.title && experience.length === 0 && education.length === 0;

  const displayName = personal.name || (isCompletelyEmpty ? 'Your Name' : '');
  const displayTitle = personal.title || (isCompletelyEmpty ? 'Target Job Title' : '');
  const displayEmail = personal.email || (isCompletelyEmpty ? 'your.name@example.com' : '');
  const displayPhone = (personal.phone && !personal.phone.includes('98765 43210') && personal.phone !== '9876543210') 
    ? personal.phone 
    : (isCompletelyEmpty ? '+91 ••••• •••••' : '');
  const displayLocation = (personal.location && !personal.location.includes('Bengaluru, Karnataka') && !personal.location.includes('San Francisco')) 
    ? personal.location 
    : (personal.location || (isCompletelyEmpty ? 'City, Country' : ''));
  const displaySummary = summary || (isCompletelyEmpty ? 'High-impact professional with demonstrated expertise in delivering scalable solutions, driving core KPIs, and collaborating across cross-functional teams.' : '');

  const displayExperience = experience.length > 0 ? experience : (isCompletelyEmpty ? [
    {
      company: 'Premier Enterprise or Technology Co.',
      role: 'Senior Professional / Role Lead',
      dates: '2023 - Present',
      location: 'Location / Remote',
      description: 'Spearheaded key initiatives driving 35%+ improvement in core operational metrics.\nArchitected and executed end-to-end deliverables adhering to top industry standards.\nCollaborated cross-functionally with senior stakeholders to optimize delivery pipelines.',
      technologies: 'Core Domain, Analytics, Workflow Automation'
    },
    {
      company: 'High-Growth Tech or Corporate Group',
      role: 'Core Associate / Engineer',
      dates: '2021 - 2023',
      location: 'Location',
      description: 'Built and scaled critical functional modules with 99.9% reliability.\nReduced system latency and processing bottlenecks by 40% through iterative optimization.',
      technologies: 'Problem Solving, Modern Stack, Agile'
    }
  ] : []);

  const displayEducation = education.length > 0 ? education : (isCompletelyEmpty ? [
    {
      school: 'University / Premier Institute',
      degree: 'Bachelor of Technology / Science in Relevant Field',
      year: 'Graduation Year',
      gpa: 'First Class / Honors'
    }
  ] : []);

  const displaySkills: string[] = rawSkillsList.length > 0 ? rawSkillsList : (isCompletelyEmpty ? [
    'System Architecture', 'Core Domain Expertise', 'Full-Lifecycle Delivery',
    'Cross-Functional Leadership', 'Performance Optimization', 'Agile & DevOps',
    'Data Analysis', 'Continuous Integration'
  ] : []);

  const displayProjects = projects.length > 0 ? projects : (isCompletelyEmpty ? [
    {
      title: 'Scalable Enterprise Initiative',
      technologies: 'Primary Tools & Technologies',
      description: 'Engineered an end-to-end solution serving thousands of active users with robust fault-tolerance.',
      url: ''
    }
  ] : []);

  const displayCertifications = (certifications && certifications.length > 0) ? certifications : [];
  const displayLanguages = (languages && languages.length > 0) ? languages : [];

  // Typography selection
  const fontStyle = React.useMemo(() => {
    if (archetype === 'academic-formal' || archetype === 'ats-elegant-serif') {
      return { fontFamily: "'Merriweather', Georgia, serif" };
    }
    if (archetype === 'ats-technical-matrix') {
      return { fontFamily: "'Inter', sans-serif" };
    }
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
  }, [fontFamily, archetype]);

  // Luminance calculation for light sidebar contrast
  const isLightSidebar = React.useMemo(() => {
    if (archetype === 'sidebar-light') return true;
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
  }, [accentColor, archetype]);

  const sbText = isLightSidebar ? 'text-slate-900' : 'text-white';
  const sbSubtext = isLightSidebar ? 'text-slate-700' : 'text-white/90';
  const sbMuted = isLightSidebar ? 'text-slate-500' : 'text-white/70';
  const sbBorder = isLightSidebar ? 'border-slate-300' : 'border-white/20';
  const sbChipBg = isLightSidebar ? 'bg-slate-200/80 text-slate-800 border-slate-300' : 'bg-white/15 text-white border-white/15';

  // Base A4 container styles (794px width x 1123px min-height at 96 DPI)
  const baseContainerStyle: React.CSSProperties = {
    width: '794px',
    minHeight: '1123px',
    transform: scale ? `scale(${scale})` : undefined,
    transformOrigin: 'top left',
    ...fontStyle
  };

  // =========================================================================
  // ARCHETYPE 1: TABLE-GRID (Caddisfly, Stonefly, Mayfly)
  // Structured 2-column table grid with bordered cells and tabular headers
  // =========================================================================
  if (archetype === 'table-grid') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-900 p-8 shadow-xl text-left ${className}`}
        style={{ ...baseContainerStyle, display: 'block' }}
      >
        {/* Table Top Header */}
        <div className="pb-4 border-b-2 border-slate-900 flex justify-between items-end gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-black uppercase tracking-tight text-slate-900">
              {displayName}
            </h1>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: accentColor }}>
              {displayTitle}
            </p>
          </div>

          <div className="text-right text-[10.5px] font-semibold text-slate-700 space-y-0.5">
            {displayEmail && <p>{displayEmail}</p>}
            {displayPhone && <p>{displayPhone}</p>}
            {displayLocation && <p>{displayLocation}</p>}
            {personal.linkedin && <p className="text-slate-500">{personal.linkedin}</p>}
          </div>
        </div>

        {/* Structured Table Body */}
        <div className="mt-5 border border-slate-300 rounded-sm divide-y divide-slate-300">
          
          {/* Row 1: Executive Profile */}
          {displaySummary && (
            <div className="flex divide-x divide-slate-300">
              <div className="w-[190px] shrink-0 bg-slate-50 p-3.5 text-xs font-black uppercase tracking-wider text-slate-900 flex items-start">
                Profile
              </div>
              <div className="flex-1 p-3.5 text-[11px] leading-relaxed text-slate-700">
                {displaySummary}
              </div>
            </div>
          )}

          {/* Row 2: Experience */}
          {displayExperience.length > 0 && (
            <div className="flex divide-x divide-slate-300">
              <div className="w-[190px] shrink-0 bg-slate-50 p-3.5 text-xs font-black uppercase tracking-wider text-slate-900 flex items-start">
                Experience
              </div>
              <div className="flex-1 p-3.5 space-y-4">
                {displayExperience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-black text-slate-900">{exp.role}</span>
                      <span className="text-[10px] font-bold text-slate-500">{exp.dates}</span>
                    </div>
                    <div className="flex justify-between items-baseline text-[11px] font-bold text-slate-700">
                      <span style={{ color: accentColor }}>{exp.company}</span>
                      {exp.location && <span className="text-slate-400 font-normal">{exp.location}</span>}
                    </div>
                    <div className="space-y-0.5 text-slate-700 text-[10.5px] leading-relaxed mt-1">
                      {parseBullets(exp.description).map((bullet, bIdx) => (
                        <p key={bIdx}>• {bullet}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Row 3: Education */}
          {displayEducation.length > 0 && (
            <div className="flex divide-x divide-slate-300">
              <div className="w-[190px] shrink-0 bg-slate-50 p-3.5 text-xs font-black uppercase tracking-wider text-slate-900 flex items-start">
                Education
              </div>
              <div className="flex-1 p-3.5 space-y-2">
                {displayEducation.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start text-[11px]">
                    <div>
                      <p className="font-bold text-slate-900">{edu.degree}</p>
                      <p className="text-slate-600">{edu.school}</p>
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

          {/* Row 4: Skills */}
          {displaySkills.length > 0 && (
            <div className="flex divide-x divide-slate-300">
              <div className="w-[190px] shrink-0 bg-slate-50 p-3.5 text-xs font-black uppercase tracking-wider text-slate-900 flex items-start">
                Expertise
              </div>
              <div className="flex-1 p-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {(displaySkills.length > 24 ? displaySkills.slice(0, 24) : displaySkills).map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="px-2 py-0.5 bg-slate-100 text-slate-800 text-[10px] font-bold rounded border border-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                  {displaySkills.length > 24 && (
                    <span className="px-2 py-0.5 bg-slate-200 text-slate-700 text-[10px] font-bold rounded">
                      +{displaySkills.length - 24} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Row 5: Projects */}
          {displayProjects.length > 0 && (
            <div className="flex divide-x divide-slate-300">
              <div className="w-[190px] shrink-0 bg-slate-50 p-3.5 text-xs font-black uppercase tracking-wider text-slate-900 flex items-start">
                Projects
              </div>
              <div className="flex-1 p-3.5 space-y-2.5">
                {displayProjects.map((proj, pIdx) => (
                  <div key={pIdx} className="space-y-0.5">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-slate-900">{proj.title}</span>
                      {proj.url && <span className="text-[10px] text-indigo-600 underline">{proj.url}</span>}
                    </div>
                    {proj.technologies && <p className="text-[10px] font-semibold text-slate-500">Tech: {proj.technologies}</p>}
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
  // ARCHETYPE 2, 3, 4: TWO-COLUMN SIDEBAR (Puffin, Auckland, Stockholm, Cambridge)
  // Distinctive colored or light sidebar with high-contrast credentials
  // =========================================================================
  if (archetype === 'sidebar-dark' || archetype === 'sidebar-light' || archetype === 'sidebar-academic') {
    const isLight = archetype === 'sidebar-light';
    const sidebarBg = isLight ? '#F1F5F9' : accentColor;
    const isAcademic = archetype === 'sidebar-academic';

    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-800 shadow-xl flex flex-row ${className}`}
        style={{ ...baseContainerStyle, display: 'flex', flexDirection: 'row' }}
      >
        {/* Left Column / Sidebar */}
        <div 
          className={`w-[260px] p-7 flex flex-col justify-between shrink-0 ${sbText}`}
          style={{ backgroundColor: sidebarBg, minHeight: '100%' }}
        >
          <div className="space-y-6">
            
            {/* Photo / Avatar (Only if template supportsPhoto) */}
            {template.supportsPhoto && (
              personal.photoUrl ? (
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/60 mx-auto shadow-md">
                  <img src={personal.photoUrl} alt={displayName} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto shadow-xs ${isLight ? 'bg-black/10 border border-slate-300 text-slate-800' : 'bg-white/15 border border-white/20 text-white'}`}>
                  {displayName ? displayName.slice(0, 2).toUpperCase() : 'ME'}
                </div>
              )
            )}

            {/* Contact Details */}
            <div className="space-y-3 pt-2">
              <h3 className={`text-[11px] font-black uppercase tracking-widest border-b pb-1 ${sbMuted} ${sbBorder}`}>
                Contact
              </h3>
              <div className={`space-y-2 text-[11px] font-medium ${sbSubtext}`}>
                {displayEmail && (
                  <div className="flex items-center gap-2 truncate">
                    <Mail className={`w-3.5 h-3.5 shrink-0 ${sbMuted}`} />
                    <span className="truncate">{displayEmail}</span>
                  </div>
                )}
                {displayPhone && (
                  <div className="flex items-center gap-2">
                    <Phone className={`w-3.5 h-3.5 shrink-0 ${sbMuted}`} />
                    <span>{displayPhone}</span>
                  </div>
                )}
                {displayLocation && (
                  <div className="flex items-center gap-2">
                    <MapPin className={`w-3.5 h-3.5 shrink-0 ${sbMuted}`} />
                    <span>{displayLocation}</span>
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
              </div>
            </div>

            {/* Skills in Sidebar */}
            {displaySkills.length > 0 && (
              <div className="space-y-3">
                <h3 className={`text-[11px] font-black uppercase tracking-widest border-b pb-1 ${sbMuted} ${sbBorder}`}>
                  Skills & Expertise
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {(displaySkills.length > 20 ? displaySkills.slice(0, 20) : displaySkills).map((skill, i) => (
                    <span 
                      key={i}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${sbChipBg}`}
                    >
                      {skill}
                    </span>
                  ))}
                  {displaySkills.length > 20 && (
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border opacity-80 ${sbChipBg}`}>
                      +{displaySkills.length - 20} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Education in Sidebar */}
            {displayEducation.length > 0 && (
              <div className="space-y-3">
                <h3 className={`text-[11px] font-black uppercase tracking-widest border-b pb-1 ${sbMuted} ${sbBorder}`}>
                  Education
                </h3>
                <div className="space-y-2.5 text-left">
                  {displayEducation.map((edu, idx) => (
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

            {/* Certifications in Sidebar */}
            {displayCertifications.length > 0 && (
              <div className="space-y-2">
                <h3 className={`text-[11px] font-black uppercase tracking-widest border-b pb-1 ${sbMuted} ${sbBorder}`}>
                  Certifications
                </h3>
                <div className={`space-y-1.5 text-[10px] ${sbSubtext}`}>
                  {displayCertifications.map((cert, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className={`w-3 h-3 shrink-0 mt-0.5 ${sbMuted}`} />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          <div className="pt-4 text-center">
            <span className={`text-[9px] tracking-wider uppercase font-bold ${sbMuted}`}>
              GoResume • {template.name}
            </span>
          </div>
        </div>

        {/* Right Main Column */}
        <div className="w-[534px] flex-1 p-8 space-y-6 text-left min-w-0">
          
          {/* Header Title */}
          <div className="space-y-1 border-b border-gray-150 pb-4">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              {displayName}
            </h1>
            <p className="text-sm font-bold tracking-wide uppercase" style={{ color: accentColor }}>
              {displayTitle}
            </p>
          </div>

          {/* Professional Summary */}
          {displaySummary && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                Professional Summary
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-600 font-normal">
                {displaySummary}
              </p>
            </div>
          )}

          {/* Work Experience */}
          {displayExperience.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                Work Experience
              </h2>
              <div className="space-y-4">
                {displayExperience.map((exp, idx) => (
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

          {/* Key Projects */}
          {displayProjects.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                Key Projects
              </h2>
              <div className="space-y-3">
                {displayProjects.map((proj, pIdx) => (
                  <div key={pIdx} className="space-y-0.5">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-bold text-slate-900">{proj.title}</h3>
                      {proj.url && <span className="text-[10px] text-indigo-600 underline truncate max-w-[140px]">{proj.url}</span>}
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
  // ARCHETYPE 5: ACADEMIC & FORMAL (Harvard, Oxford)
  // Classical serif typography with double rule lines and centered credentials
  // =========================================================================
  if (archetype === 'academic-formal') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-900 p-10 shadow-xl ${className}`}
        style={{ ...baseContainerStyle, display: 'block' }}
      >
        {/* Centered Academic Header */}
        <div className="text-center space-y-2 pb-4 border-b-2 border-slate-900">
          {template.supportsPhoto && (
            personal.photoUrl ? (
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-slate-800 mx-auto shadow-sm">
                <img src={personal.photoUrl} alt={displayName} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-400 flex items-center justify-center text-slate-800 font-bold mx-auto text-base">
                {displayName ? displayName.slice(0, 2).toUpperCase() : 'ME'}
              </div>
            )
          )}
          <h1 className="text-2xl font-bold tracking-widest uppercase text-slate-900">
            {displayName}
          </h1>
          <p className="text-xs font-bold italic text-slate-700 tracking-wider">
            {displayTitle}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 text-[10.5px] text-slate-600 pt-1 font-serif">
            {displayLocation && <span>{displayLocation}</span>}
            {displayPhone && <span>• {displayPhone}</span>}
            {displayEmail && <span>• {displayEmail}</span>}
            {personal.linkedin && <span>• {personal.linkedin}</span>}
            {personal.portfolio && <span>• {personal.portfolio}</span>}
          </div>
        </div>

        <div className="space-y-5 pt-4 text-left font-serif">
          
          {/* Executive Profile */}
          {displaySummary && (
            <div className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Executive Profile
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-700">{displaySummary}</p>
            </div>
          )}

          {/* Education - Prominent in Academic */}
          {displayEducation.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Education
              </h2>
              <div className="space-y-2">
                {displayEducation.map((edu, idx) => (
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
          {displayExperience.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Professional Experience
              </h2>
              <div className="space-y-3.5">
                {displayExperience.map((exp, idx) => (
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
          {displaySkills.length > 0 && (
            <div className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Areas of Expertise & Skills
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-700">
                {(displaySkills.length > 24 ? displaySkills.slice(0, 24) : displaySkills).join(' • ')}
                {displaySkills.length > 24 && ` • +${displaySkills.length - 24} more`}
              </p>
            </div>
          )}

          {/* Projects */}
          {displayProjects.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-0.5">
                Key Initiatives & Projects
              </h2>
              <div className="space-y-2 text-[11px]">
                {displayProjects.map((proj, pIdx) => (
                  <div key={pIdx}>
                    <span className="font-bold text-slate-900">{proj.title}</span>
                    {proj.technologies && <span className="italic text-slate-600"> ({proj.technologies})</span>}
                    <p className="text-[10.5px] text-slate-700 mt-0.5">{proj.description}</p>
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
  // ARCHETYPE 6: ATS ACCENT-BAR (Shark, Wolf, Falcon, Canary, Gecko, Panther)
  // Left colored vertical stripe on section headers with tech tag badges
  // =========================================================================
  if (archetype === 'ats-accent-bar') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-900 p-9 shadow-xl text-left ${className}`}
        style={{ ...baseContainerStyle, display: 'block' }}
      >
        {/* Tech Header */}
        <div className="pb-3 border-b-2" style={{ borderColor: accentColor }}>
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">
                {displayName}
              </h1>
              <p className="text-xs font-bold uppercase tracking-widest mt-0.5 font-mono" style={{ color: accentColor }}>
                {displayTitle}
              </p>
            </div>

            <div className="text-right text-[10.5px] font-medium text-slate-600 shrink-0 space-y-0.5 font-mono">
              {displayEmail && <p>{displayEmail}</p>}
              {displayPhone && <p>{displayPhone}</p>}
              {displayLocation && <p>{displayLocation}</p>}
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
          
          {/* Summary */}
          {displaySummary && (
            <div className="space-y-1">
              <h2 
                className="text-xs font-black uppercase tracking-wider pl-3 border-l-4"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Executive Profile
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-700 pl-3">
                {displaySummary}
              </p>
            </div>
          )}

          {/* Technical Competencies Matrix */}
          {displaySkills.length > 0 && (
            <div className="space-y-1.5">
              <h2 
                className="text-xs font-black uppercase tracking-wider pl-3 border-l-4"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Technical & Core Competencies
              </h2>
              <div className="flex flex-wrap gap-1.5 pl-3">
                {(displaySkills.length > 24 ? displaySkills.slice(0, 24) : displaySkills).map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-2 py-0.5 bg-slate-100 text-slate-800 text-[10px] font-bold font-mono rounded border border-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Work Experience */}
          {displayExperience.length > 0 && (
            <div className="space-y-2">
              <h2 
                className="text-xs font-black uppercase tracking-wider pl-3 border-l-4"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Work Experience
              </h2>
              <div className="space-y-3.5 pl-3">
                {displayExperience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-black text-slate-900">{exp.role}</h3>
                      <span className="text-[10px] font-bold text-slate-500 font-mono">{exp.dates}</span>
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
                      <p className="text-[10px] font-bold text-slate-500 pl-3 font-mono">
                        Tech: {exp.technologies}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {displayEducation.length > 0 && (
            <div className="space-y-1.5">
              <h2 
                className="text-xs font-black uppercase tracking-wider pl-3 border-l-4"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Education
              </h2>
              <div className="space-y-2 pl-3">
                {displayEducation.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start text-[11px]">
                    <div>
                      <span className="font-bold text-slate-900">{edu.degree}</span>
                      <span className="text-slate-600"> — {edu.school}</span>
                    </div>
                    <div className="text-right font-mono">
                      <span className="font-semibold text-slate-500">{edu.year}</span>
                      {edu.gpa && <p className="text-[10px] text-slate-600 font-bold">GPA: {edu.gpa}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Projects */}
          {displayProjects.length > 0 && (
            <div className="space-y-1.5">
              <h2 
                className="text-xs font-black uppercase tracking-wider pl-3 border-l-4"
                style={{ borderColor: accentColor, color: accentColor }}
              >
                Key Technical Projects
              </h2>
              <div className="space-y-2.5 pl-3">
                {displayProjects.map((proj, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-bold text-slate-900">{proj.title}</h3>
                      {proj.url && <span className="text-[10px] text-indigo-600 underline font-mono">{proj.url}</span>}
                    </div>
                    {proj.technologies && (
                      <p className="text-[10px] font-semibold text-slate-500 font-mono">Stack: {proj.technologies}</p>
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
  // ARCHETYPE 7: ATS BOXED-HEADER (Eagle, Avocet, Weevil, Grebe, Genet, Hyrex)
  // Subtle tinted section banner badges with right capsule date badges
  // =========================================================================
  if (archetype === 'ats-boxed-header') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-900 p-9 shadow-xl text-left ${className}`}
        style={{ ...baseContainerStyle, display: 'block' }}
      >
        {/* Corporate Header */}
        <div className="pb-3 border-b border-slate-300">
          <div className="flex justify-between items-start gap-4">
            {template.supportsPhoto && (
              <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-300 shrink-0 shadow-xs">
                {personal.photoUrl ? (
                  <img src={personal.photoUrl} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-sm">
                    {displayName ? displayName.slice(0, 2).toUpperCase() : 'ME'}
                  </div>
                )}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
                {displayName}
              </h1>
              <p className="text-xs font-bold uppercase tracking-wider mt-0.5 text-slate-600">
                {displayTitle}
              </p>
            </div>

            <div className="text-right text-[10.5px] font-medium text-slate-600 shrink-0 space-y-0.5">
              {displayEmail && <p>{displayEmail}</p>}
              {displayPhone && <p>{displayPhone}</p>}
              {displayLocation && <p>{displayLocation}</p>}
            </div>
          </div>

          {/* Social Row */}
          <div className="flex flex-wrap items-center gap-4 text-[10px] text-slate-500 pt-2 font-medium">
            {personal.linkedin && <span className="flex items-center gap-1"><Linkedin className="w-3 h-3" /> {personal.linkedin}</span>}
            {personal.github && <span className="flex items-center gap-1"><Github className="w-3 h-3" /> {personal.github}</span>}
            {personal.portfolio && <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {personal.portfolio}</span>}
          </div>
        </div>

        <div className="space-y-4 pt-4">
          
          {/* Summary */}
          {displaySummary && (
            <div className="space-y-1">
              <div 
                className="px-2.5 py-1 rounded bg-slate-100 text-slate-900 text-[11px] font-black uppercase tracking-wider inline-block"
                style={{ borderLeft: `3px solid ${accentColor}` }}
              >
                Executive Profile
              </div>
              <p className="text-[11px] leading-relaxed text-slate-700 pt-0.5">
                {displaySummary}
              </p>
            </div>
          )}

          {/* Skills */}
          {displaySkills.length > 0 && (
            <div className="space-y-1.5">
              <div 
                className="px-2.5 py-1 rounded bg-slate-100 text-slate-900 text-[11px] font-black uppercase tracking-wider inline-block"
                style={{ borderLeft: `3px solid ${accentColor}` }}
              >
                Core Competencies
              </div>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {(displaySkills.length > 24 ? displaySkills.slice(0, 24) : displaySkills).map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-2 py-0.5 bg-slate-50 text-slate-800 text-[10px] font-bold rounded border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {displayExperience.length > 0 && (
            <div className="space-y-2">
              <div 
                className="px-2.5 py-1 rounded bg-slate-100 text-slate-900 text-[11px] font-black uppercase tracking-wider inline-block"
                style={{ borderLeft: `3px solid ${accentColor}` }}
              >
                Professional Experience
              </div>
              <div className="space-y-3.5 pt-0.5">
                {displayExperience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-black text-slate-900">{exp.role}</h3>
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-[9.5px] font-bold text-slate-600 border border-slate-200">
                        {exp.dates}
                      </span>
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
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {displayEducation.length > 0 && (
            <div className="space-y-1.5">
              <div 
                className="px-2.5 py-1 rounded bg-slate-100 text-slate-900 text-[11px] font-black uppercase tracking-wider inline-block"
                style={{ borderLeft: `3px solid ${accentColor}` }}
              >
                Education
              </div>
              <div className="space-y-2 pt-0.5">
                {displayEducation.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start text-[11px]">
                    <div>
                      <span className="font-bold text-slate-900">{edu.degree}</span>
                      <span className="text-slate-600"> — {edu.school}</span>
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

        </div>
      </div>
    );
  }

  // =========================================================================
  // ARCHETYPE: ATS TECHNICAL MATRIX (Wolf, Lynx, Viper, Cobra, Badger, Beaver)
  // Dedicated engineering matrix with 2-column tech hierarchy & monospace tags
  // =========================================================================
  if (archetype === 'ats-technical-matrix') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-900 p-9 shadow-xl text-left ${className}`}
        style={{ ...baseContainerStyle, ...fontStyle, display: 'block' }}
      >
        {/* Engineering Header */}
        <div className="pb-3 border-b-2" style={{ borderColor: accentColor }}>
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
                  {displayName}
                </h1>
                <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                  Engineer
                </span>
              </div>
              <p className="text-xs font-bold uppercase tracking-wider mt-0.5 font-mono" style={{ color: accentColor }}>
                {displayTitle}
              </p>
            </div>

            <div className="text-right text-[10.5px] font-mono text-slate-600 shrink-0 space-y-0.5">
              {displayEmail && <p>{displayEmail}</p>}
              {displayPhone && <p>{displayPhone}</p>}
              {displayLocation && <p>{displayLocation}</p>}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[10px] text-slate-500 pt-2 font-mono">
            {personal.github && <span className="flex items-center gap-1"><Github className="w-3 h-3" /> {personal.github}</span>}
            {personal.linkedin && <span className="flex items-center gap-1"><Linkedin className="w-3 h-3" /> {personal.linkedin}</span>}
            {personal.portfolio && <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {personal.portfolio}</span>}
          </div>
        </div>

        <div className="space-y-4 pt-4">
          {/* Executive Summary */}
          {displaySummary && (
            <div className="space-y-1">
              <h2 className="text-xs font-mono font-black uppercase tracking-wider pb-1 border-b" style={{ color: accentColor, borderColor: '#e2e8f0' }}>
                Technical Summary
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-700">
                {displaySummary}
              </p>
            </div>
          )}

          {/* Core Technical Competencies (2-Column Matrix) */}
          {displaySkills.length > 0 && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-mono font-black uppercase tracking-wider pb-1 border-b" style={{ color: accentColor, borderColor: '#e2e8f0' }}>
                Technical Matrix & Core Stack
              </h2>
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[10px]">
                <div className="p-2 rounded bg-slate-50 border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1 uppercase tracking-wider text-[9px] text-indigo-700">
                    Core Languages & Frameworks
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {displaySkills.slice(0, Math.ceil(displaySkills.length / 2)).map((s, idx) => (
                      <span key={idx} className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-800">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-2 rounded bg-slate-50 border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1 uppercase tracking-wider text-[9px] text-emerald-700">
                    Cloud, Systems & DevOps
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {displaySkills.slice(Math.ceil(displaySkills.length / 2)).map((s, idx) => (
                      <span key={idx} className="bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-800">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Work Experience with Tech Stack Badges */}
          {displayExperience.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-black uppercase tracking-wider pb-1 border-b" style={{ color: accentColor, borderColor: '#e2e8f0' }}>
                Engineering Experience
              </h2>
              <div className="space-y-3.5">
                {displayExperience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline font-mono">
                      <h3 className="text-xs font-black text-slate-900">{exp.role}</h3>
                      <span className="text-[10px] font-bold text-slate-500">{exp.dates}</span>
                    </div>
                    <div className="flex justify-between items-baseline text-[11px] font-bold text-slate-700">
                      <span style={{ color: accentColor }}>{exp.company}</span>
                      {exp.location && <span className="text-slate-400 font-normal">{exp.location}</span>}
                    </div>
                    <div className="pl-3 space-y-0.5 text-slate-700 text-[10.5px] leading-relaxed border-l-2" style={{ borderColor: accentColor }}>
                      {parseBullets(exp.description).map((b, bIdx) => (
                        <p key={bIdx}>• {b}</p>
                      ))}
                    </div>
                    {exp.technologies && (
                      <div className="pl-3 pt-0.5">
                        <span className="text-[9.5px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 inline-block">
                          Stack: {exp.technologies}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {displayProjects.length > 0 && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-mono font-black uppercase tracking-wider pb-1 border-b" style={{ color: accentColor, borderColor: '#e2e8f0' }}>
                Key Technical Projects
              </h2>
              <div className="space-y-2.5">
                {displayProjects.map((proj, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-bold text-slate-900">{proj.title}</h3>
                      {proj.url && <span className="text-[10px] text-indigo-600 underline font-mono">{proj.url}</span>}
                    </div>
                    {proj.technologies && (
                      <p className="text-[10px] font-mono text-slate-500">Tech: {proj.technologies}</p>
                    )}
                    <p className="text-[10.5px] leading-relaxed text-slate-600">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {displayEducation.length > 0 && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-mono font-black uppercase tracking-wider pb-1 border-b" style={{ color: accentColor, borderColor: '#e2e8f0' }}>
                Education & Credentials
              </h2>
              <div className="space-y-2">
                {displayEducation.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start text-[11px]">
                    <div>
                      <span className="font-bold text-slate-900">{edu.degree}</span>
                      <span className="text-slate-600"> — {edu.school}</span>
                    </div>
                    <span className="font-mono text-slate-500 font-semibold text-[10px]">{edu.year}</span>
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
  // ARCHETYPE: ATS EXECUTIVE GRID (Hyena, Cheetah, Jaguar, Leopard, Fox, Wolfhound)
  // Leadership & Corporate style with tinted title pill & timeline milestone accents
  // =========================================================================
  if (archetype === 'ats-executive-grid') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-900 p-9 shadow-xl text-left ${className}`}
        style={{ ...baseContainerStyle, ...fontStyle, display: 'block' }}
      >
        {/* Executive Tinted Header */}
        <div className="pb-4 border-b-2 border-slate-800">
          <div className="flex justify-between items-center gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-900">
                {displayName}
              </h1>
              <div className="inline-block px-3 py-1 rounded-md text-xs font-black uppercase tracking-widest" style={{ backgroundColor: accentColor || '#C6BDDA', color: '#1e293b' }}>
                {displayTitle}
              </div>
            </div>

            <div className="text-right text-[10.5px] font-bold text-slate-700 space-y-0.5">
              {displayEmail && <p>{displayEmail}</p>}
              {displayPhone && <p>{displayPhone}</p>}
              {displayLocation && <p>{displayLocation}</p>}
              {personal.linkedin && <p className="text-slate-500 font-medium">{personal.linkedin}</p>}
            </div>
          </div>
        </div>

        <div className="space-y-5 pt-5">
          {/* Executive Profile Summary */}
          {displaySummary && (
            <div className="p-3.5 rounded-lg border-l-4 bg-slate-50/80" style={{ borderColor: accentColor || '#C6BDDA' }}>
              <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 mb-1">
                Executive Profile
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-700 font-medium">
                {displaySummary}
              </p>
            </div>
          )}

          {/* Strategic Competencies Grid */}
          {displaySkills.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-black uppercase tracking-wider pb-1 border-b border-slate-300 text-slate-900">
                Strategic Competencies & Governance
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {displaySkills.map((s, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 p-1.5 rounded bg-slate-50 border border-slate-200 text-[10.5px] font-bold text-slate-800">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor || '#4f46e5' }} />
                    <span className="truncate">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Leadership Experience */}
          {displayExperience.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="text-xs font-black uppercase tracking-wider pb-1 border-b border-slate-300 text-slate-900">
                Professional Experience & Leadership
              </h2>
              <div className="space-y-4">
                {displayExperience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-black text-slate-900">{exp.role}</h3>
                      <span className="text-[10px] font-bold text-slate-500">{exp.dates}</span>
                    </div>
                    <div className="flex justify-between items-baseline text-[11px] font-bold">
                      <span className="text-slate-800">{exp.company}</span>
                      {exp.location && <span className="text-slate-400 font-normal">{exp.location}</span>}
                    </div>
                    <div className="pl-3 space-y-0.5 text-slate-700 text-[10.5px] leading-relaxed border-l-2 border-slate-300 mt-1">
                      {parseBullets(exp.description).map((bullet, bIdx) => (
                        <p key={bIdx}>• {bullet}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {displayEducation.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-black uppercase tracking-wider pb-1 border-b border-slate-300 text-slate-900">
                Education & Credentials
              </h2>
              <div className="space-y-2">
                {displayEducation.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start text-[11px]">
                    <div>
                      <p className="font-black text-slate-900">{edu.degree}</p>
                      <p className="text-slate-600">{edu.school}</p>
                    </div>
                    <span className="font-bold text-slate-500 text-[10px]">{edu.year}</span>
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
  // ARCHETYPE: ATS ELEGANT SERIF (Swan, Crane, Dove, Heron, Flamingo)
  // Refined typography, centered alignment, delicate diamond dividers & generous air
  // =========================================================================
  if (archetype === 'ats-elegant-serif') {
    return (
      <div 
        id="resume-document"
        className={`bg-white text-slate-900 p-10 shadow-xl text-left ${className}`}
        style={{ ...baseContainerStyle, ...fontStyle, display: 'block' }}
      >
        {/* Centered Editorial Header */}
        <div className="text-center space-y-2 pb-4 border-b border-slate-300">
          <h1 className="text-3xl font-normal tracking-wide uppercase text-slate-900" style={{ letterSpacing: '0.15em' }}>
            {displayName}
          </h1>
          <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: accentColor || '#475569', letterSpacing: '0.2em' }}>
            {displayTitle}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-2.5 text-[10.5px] text-slate-500 pt-1 font-sans">
            {displayLocation && <span>{displayLocation}</span>}
            {displayPhone && <span>◆</span>}
            {displayPhone && <span>{displayPhone}</span>}
            {displayEmail && <span>◆</span>}
            {displayEmail && <span>{displayEmail}</span>}
            {personal.linkedin && <span>◆</span>}
            {personal.linkedin && <span>{personal.linkedin}</span>}
          </div>
        </div>

        <div className="space-y-5 pt-5">
          {/* Professional Narrative */}
          {displaySummary && (
            <div className="text-center max-w-2xl mx-auto space-y-1">
              <h2 className="text-xs uppercase tracking-widest text-slate-400 font-semibold" style={{ letterSpacing: '0.15em' }}>
                Summary
              </h2>
              <p className="text-[11px] leading-relaxed text-slate-700 italic">
                "{displaySummary}"
              </p>
            </div>
          )}

          {/* Experience */}
          {displayExperience.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-200" />
                <h2 className="text-xs uppercase tracking-widest text-slate-900 font-bold" style={{ letterSpacing: '0.15em' }}>
                  Experience
                </h2>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <div className="space-y-4">
                {displayExperience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xs font-bold text-slate-900">{exp.role}</h3>
                      <span className="text-[10px] text-slate-400 font-sans">{exp.dates}</span>
                    </div>
                    <div className="flex justify-between items-baseline text-[11px]">
                      <span className="italic text-slate-700">{exp.company}</span>
                      {exp.location && <span className="text-slate-400 text-[10px]">{exp.location}</span>}
                    </div>
                    <div className="space-y-0.5 text-slate-600 text-[10.5px] leading-relaxed pt-0.5">
                      {parseBullets(exp.description).map((bullet, bIdx) => (
                        <p key={bIdx}>• {bullet}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {displayEducation.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-200" />
                <h2 className="text-xs uppercase tracking-widest text-slate-900 font-bold" style={{ letterSpacing: '0.15em' }}>
                  Education
                </h2>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <div className="space-y-2">
                {displayEducation.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start text-[11px]">
                    <div>
                      <p className="font-bold text-slate-900">{edu.degree}</p>
                      <p className="italic text-slate-600">{edu.school}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 font-sans">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Competencies */}
          {displaySkills.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-200" />
                <h2 className="text-xs uppercase tracking-widest text-slate-900 font-bold" style={{ letterSpacing: '0.15em' }}>
                  Expertise
                </h2>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {displaySkills.map((s, idx) => (
                  <span key={idx} className="px-2.5 py-0.5 rounded-full bg-slate-50 border border-slate-200 text-[10px] text-slate-700 font-sans">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // ARCHETYPE 9: MODERN-BANNER (Chafer, Osprey, Kestrel, Budgie, Alpaca, Walrus)
  // Bold top colored banner with contact strip and 2-column asymmetric body
  // =========================================================================
  if (archetype === 'modern-banner') {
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
            <h1 className="text-3xl font-black tracking-tight">{displayName}</h1>
            <p className="text-sm font-bold uppercase tracking-widest opacity-90">{displayTitle}</p>
            {displaySummary && (
              <p className="text-[11px] leading-relaxed opacity-85 pt-1 max-w-xl font-normal">
                {displaySummary}
              </p>
            )}
          </div>

          {template.supportsPhoto && (
            personal.photoUrl ? (
              <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-white/80 shadow-lg shrink-0">
                <img src={personal.photoUrl} alt="" className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-white text-2xl font-black shrink-0">
                {displayName ? displayName.slice(0, 2).toUpperCase() : 'ME'}
              </div>
            )
          )}
        </div>

        {/* Contact Strip */}
        <div className="bg-slate-50 border-b border-slate-200 px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-[10.5px] font-semibold text-slate-600">
          {displayEmail && (
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {displayEmail}</span>
          )}
          {displayPhone && (
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-slate-400" /> {displayPhone}</span>
          )}
          {displayLocation && (
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {displayLocation}</span>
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
            {displayExperience.length > 0 && (
              <div className="space-y-3">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Work Experience
                </h2>
                <div className="space-y-4">
                  {displayExperience.map((exp, idx) => (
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
            {displayProjects.length > 0 && (
              <div className="space-y-3">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Key Projects
                </h2>
                <div className="space-y-3">
                  {displayProjects.map((proj, pIdx) => (
                    <div key={pIdx} className="space-y-0.5">
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xs font-bold text-slate-900">{proj.title}</h3>
                        {proj.url && <span className="text-[10px] text-indigo-600 underline">{proj.url}</span>}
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
            {displaySkills.length > 0 && (
              <div className="space-y-2">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Expertise
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(displaySkills.length > 20 ? displaySkills.slice(0, 20) : displaySkills).map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="px-2 py-0.5 bg-slate-100 text-slate-800 text-[10px] font-bold rounded border border-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                  {displaySkills.length > 20 && (
                    <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded border border-indigo-200">
                      +{displaySkills.length - 20} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Education */}
            {displayEducation.length > 0 && (
              <div className="space-y-2">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Education
                </h2>
                <div className="space-y-2">
                  {displayEducation.map((edu, idx) => (
                    <div key={idx} className="text-[11px] space-y-0.5">
                      <p className="font-bold text-slate-900">{edu.degree}</p>
                      <p className="text-slate-600 text-[10px]">{edu.school}</p>
                      <span className="text-[9.5px] text-slate-400 font-semibold">{edu.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {displayCertifications.length > 0 && (
              <div className="space-y-2">
                <h2 
                  className="text-xs font-black uppercase tracking-wider pb-1 border-b-2"
                  style={{ borderColor: accentColor, color: accentColor }}
                >
                  Certifications
                </h2>
                <div className="space-y-1 text-[10px] text-slate-700">
                  {displayCertifications.map((c, i) => (
                    <div key={i} className="flex items-start gap-1">
                      <span className="text-indigo-600">•</span>
                      <span>{c}</span>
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
  // ARCHETYPE 8: ATS MINIMAL (Default single-column ATS: Anchovy, Marlin, Stickbug, etc.)
  // Clean, high-legibility ATS layout with horizontal dividers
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
          {template.supportsPhoto && (
            <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-300 shrink-0 shadow-xs">
              {personal.photoUrl ? (
                <img src={personal.photoUrl} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-sm">
                  {displayName ? displayName.slice(0, 2).toUpperCase() : 'ME'}
                </div>
              )}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
              {displayName}
            </h1>
            <p className="text-xs font-bold uppercase tracking-wider mt-0.5" style={{ color: accentColor }}>
              {displayTitle}
            </p>
          </div>

          <div className="text-right text-[10.5px] font-medium text-slate-600 shrink-0 space-y-0.5">
            {displayEmail && <p>{displayEmail}</p>}
            {displayPhone && <p>{displayPhone}</p>}
            {displayLocation && <p>{displayLocation}</p>}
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
        {displaySummary && (
          <div className="space-y-1">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Professional Summary
            </h2>
            <p className="text-[11px] leading-relaxed text-slate-700">
              {displaySummary}
            </p>
          </div>
        )}

        {/* Core Skills */}
        {displaySkills.length > 0 && (
          <div className="space-y-1.5">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Technical & Core Competencies
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(displaySkills.length > 24 ? displaySkills.slice(0, 24) : displaySkills).map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  className="px-2 py-0.5 bg-slate-100 text-slate-800 text-[10px] font-bold rounded border border-slate-200"
                >
                  {skill}
                </span>
              ))}
              {displaySkills.length > 24 && (
                <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded border border-indigo-200">
                  +{displaySkills.length - 24} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Work Experience */}
        {displayExperience.length > 0 && (
          <div className="space-y-2">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Professional Experience
            </h2>
            <div className="space-y-3.5">
              {displayExperience.map((exp, idx) => (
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
        {displayEducation.length > 0 && (
          <div className="space-y-1.5">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Education & Academic Credentials
            </h2>
            <div className="space-y-2">
              {displayEducation.map((edu, idx) => (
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
        {displayProjects.length > 0 && (
          <div className="space-y-1.5">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Key Technical Projects
            </h2>
            <div className="space-y-2.5">
              {displayProjects.map((proj, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-bold text-slate-900">{proj.title}</h3>
                    {proj.url && <span className="text-[10px] text-indigo-600 underline">{proj.url}</span>}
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
        {displayCertifications.length > 0 && (
          <div className="space-y-1">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Certifications & Accreditations
            </h2>
            <div className="flex flex-wrap gap-2 text-[10.5px] text-slate-700 pt-1">
              {displayCertifications.map((cert, cIdx) => (
                <span key={cIdx} className="flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                  <Award className="w-3 h-3 text-indigo-600" /> {cert}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {displayLanguages.length > 0 && (
          <div className="space-y-1">
            <h2 
              className="text-xs font-black uppercase tracking-wider pb-1 border-b"
              style={{ color: accentColor, borderColor: '#e2e8f0' }}
            >
              Languages
            </h2>
            <div className="flex flex-wrap gap-3 text-[10.5px] text-slate-700 pt-1 font-medium">
              {displayLanguages.map((l, lIdx) => (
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
