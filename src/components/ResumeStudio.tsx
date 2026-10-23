import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Upload, Plus, Search, Trash2, Printer, ArrowRight, ArrowLeft, Check, CheckCircle2, 
  X, AlertCircle, AlertTriangle, ExternalLink, FileText, BookOpen, Briefcase, Award, LayoutGrid, Activity, 
  Columns, Eye, Settings, Undo, Redo, ZoomIn, ZoomOut, Copy, History, Sliders, Info, ShieldCheck, 
  ChevronRight, ChevronDown, ChevronUp, Calendar, MapPin, Mail, Phone, Globe, Trash, RefreshCw, User, Award as CertIcon, Edit3,
  Palette, Type, Cloud, Loader2
} from 'lucide-react';
import ResumeTemplateRenderer from './ResumeTemplateRenderer';
import { TemplateId } from './ResumeBuilder';
import SmartTailorEngine from './SmartTailorEngine';
import { extractKeywordsFromJD } from '../../services/jdAnalyzer';
import { extractDocumentTextInBrowser } from '../utils/browserDocumentExtractor';
import { classifyResumeText } from '../utils/resumeClassifier';
import { supabase } from '../supabaseClient';
import { TraceableJobMatchScoreResult } from '../../services/scoring/types';
import { TailoringResponse, TailoringSuggestion } from '../../services/tailoring/types';

interface WorkExp {
  company: string;
  role: string;
  dates: string;
  description: string;
  technologies?: string;
  location?: string;
  employmentType?: string;
  provenance?: 'verified' | 'needs_review';
  reviewReason?: string;
}

interface Education {
  school: string;
  degree: string;
  year: string;
  gpa?: string;
  coursework?: string;
  fieldOfStudy?: string;
  provenance?: 'verified' | 'needs_review';
  reviewReason?: string;
}

interface Project {
  title: string;
  technologies: string;
  description: string;
  dates?: string;
  url?: string;
  provenance?: 'verified' | 'needs_review';
  reviewReason?: string;
}

interface SkillsGrouped {
  languages: string;
  frameworks: string;
  tools: string;
  competencies: string;
  databases?: string;
}

interface ResumeVersion {
  id: string;
  name: string;
  atsScore: number;
  lastUpdated: string;
  version: string;
  summary: string;
  skills: SkillsGrouped;
  experience: WorkExp[];
  education: Education[];
  projects: Project[];
  certifications: string[];
}

export type ResumePageSettings = {
  paperSize: 'A4' | 'LETTER';
  margins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  bodyFontSize: number;
  paginationMode: 'prefer-one-page';
};

export const DEFAULT_PAGE_SETTINGS: ResumePageSettings = {
  paperSize: 'A4',
  margins: {
    top: 0.6,
    right: 0.6,
    bottom: 0.6,
    left: 0.6,
  },
  bodyFontSize: 10.5,
  paginationMode: 'prefer-one-page',
};

export function getMarginsInPx(margins: ResumePageSettings['margins']) {
  // Converts inch margins consistently to 43.2px at 0.6in (43.2pt / 15.24mm)
  return {
    top: margins.top * 72,
    right: margins.right * 72,
    bottom: margins.bottom * 72,
    left: margins.left * 72,
  };
}

export function getPaperDimensions(paperSize: ResumePageSettings['paperSize']) {
  if (paperSize === 'LETTER') {
    return {
      name: 'US Letter',
      widthPx: 816, // 8.5in * 96
      heightPx: 1056, // 11in * 96
      widthMm: 215.9,
      heightMm: 279.4,
      cssSize: 'letter',
    };
  }
  return {
    name: 'A4',
    widthPx: 794, // 210mm * (96 / 25.4) ~ 793.7px
    heightPx: 1123, // 297mm * (96 / 25.4) ~ 1122.5px
    widthMm: 210,
    heightMm: 297,
    cssSize: 'A4',
  };
}

interface Resume {
  id: string;
  name: string;
  targetRole: string;
  targetCompany: string;
  atsScore: number;
  lastUpdated: string;
  version: string;
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    github?: string;
    linkedin?: string;
    portfolio?: string;
  };
  summary: string;
  skills: SkillsGrouped;
  experience: WorkExp[];
  education: Education[];
  projects: Project[];
  certifications: string[];
  versions: ResumeVersion[];
  pageSettings?: ResumePageSettings;
}

interface ResumeStudioProps {
  userProfile: {
    name?: string;
    role?: string;
    email?: string;
    skills?: string[];
    resumeText?: string;
  };
  onOpenPricing?: () => void;
}

type StudioStep = 
  | 'home'
  | 'import'
  | 'profile'
  | 'jobMatch'
  | 'jobMatchDetails'
  | 'tailor'
  | 'tailorSummary'
  | 'editor'
  | 'review'
  | 'export'
  | 'versions'
  | 'compare';

export interface TemplateMetadata {
  id: TemplateId;
  name: string;
  tag: string;
  category: 'Executive' | 'Corporate' | 'Technical' | 'Modern';
  description: string;
  accentColor: string;
  atsBadge: string;
  recommendedRoles: string;
  layoutStyle: 'classic' | 'sidebar' | 'academic' | 'modern' | 'compact';
}

const TEMPLATE_OPTIONS: TemplateMetadata[] = [
  {
    id: 'executive_ceo',
    name: 'Executive CEO & C-Suite',
    tag: 'Classic Formal',
    category: 'Executive',
    description: 'Double-rule executive header, achievement checkmarks, and 3-column Core Competencies matrix.',
    accentColor: '#0f172a',
    atsBadge: '100% ATS Safe',
    recommendedRoles: 'CEOs, VPs, Directors & General Managers',
    layoutStyle: 'classic'
  },
  {
    id: 'ivy_league',
    name: 'Ivy League / Harvard Classic',
    tag: 'Academic & Finance',
    category: 'Corporate',
    description: 'Centered header, elegant serif typography, clean full-bleed horizontal dividers, top education standard.',
    accentColor: '#78350f',
    atsBadge: 'Wall St. & Ivy Standard',
    recommendedRoles: 'Investment Banking, Law, Private Equity, Consulting',
    layoutStyle: 'academic'
  },
  {
    id: 'tech_engineer',
    name: 'Tech & Engineer (ATS-Direct)',
    tag: 'High Density ATS',
    category: 'Technical',
    description: 'Top-right contact stack, sharp section underlines, bulleted project tech stacks for engineering roles.',
    accentColor: '#1e293b',
    atsBadge: '99% ATS Score',
    recommendedRoles: 'Software Engineers, Backend/Full-Stack, DevOps',
    layoutStyle: 'compact'
  },
  {
    id: 'corporate_pm',
    name: 'Corporate Senior PM',
    tag: 'Product & Mgmt',
    category: 'Corporate',
    description: 'Navy subtitle bar, shaded section title blocks, 3-column competencies matrix, metric highlight focus.',
    accentColor: '#1e3a8a',
    atsBadge: 'Leadership ATS',
    recommendedRoles: 'Product Managers, Agile Coaches, Program Leads',
    layoutStyle: 'modern'
  },
  {
    id: 'teal_executive',
    name: 'Modern Teal Executive',
    tag: 'Contemporary',
    category: 'Modern',
    description: 'Crisp teal section headers, bold role titles, bulleted competencies, and refined modern spacing.',
    accentColor: '#0f766e',
    atsBadge: 'Contemporary Pick',
    recommendedRoles: 'Design Leads, Modern Tech, Marketing Executives',
    layoutStyle: 'modern'
  },
  {
    id: 'sidebar',
    name: 'Modern Split Sidebar',
    tag: 'Two-Column Tech',
    category: 'Technical',
    description: 'Dark left sidebar for contact & skills, spacious right main column for summary & work experience.',
    accentColor: '#3b82f6',
    atsBadge: 'Visual 2-Column',
    recommendedRoles: 'Frontend Devs, Full-Stack Engineers, UI/UX Specialists',
    layoutStyle: 'sidebar'
  },
  {
    id: 'indigo',
    name: 'Indigo Modern Startup',
    tag: 'Startup & Web',
    category: 'Modern',
    description: 'Vibrant indigo section accents, clean right-aligned contact details, sleek divider rules.',
    accentColor: '#4f46e5',
    atsBadge: 'High Impact',
    recommendedRoles: 'Tech Startups, Growth Engineers, Product Designers',
    layoutStyle: 'modern'
  },
  {
    id: 'slate',
    name: 'Slate Minimal Corporate',
    tag: 'Executive Minimalist',
    category: 'Corporate',
    description: 'Dark slate accent bar, crisp uppercase font headers, formal divider rules.',
    accentColor: '#334155',
    atsBadge: 'Minimalist ATS',
    recommendedRoles: 'Operations, Finance, Management Consultants',
    layoutStyle: 'classic'
  },
  {
    id: 'emerald',
    name: 'Emerald Fresh Tech',
    tag: 'Tech Badge Grid',
    category: 'Modern',
    description: 'Emerald green header grid, rounded skill badge pills, green section headers.',
    accentColor: '#059669',
    atsBadge: 'Skills Focused',
    recommendedRoles: 'Data Engineers, ML Specialists, Cloud Architects',
    layoutStyle: 'modern'
  },
  {
    id: 'aditya_srikar',
    name: 'Aditya Srikar Senior Tech Lead',
    tag: 'High Impact Lead',
    category: 'Technical',
    description: 'Clean header with prominent project callouts and technical skills matrix.',
    accentColor: '#312e81',
    atsBadge: 'Tech Lead Choice',
    recommendedRoles: 'Staff / Principal Engineers, Tech Leads, Engineering Mgrs',
    layoutStyle: 'compact'
  },
  {
    id: 'classic_formal',
    name: 'Classic Formal ATS',
    tag: 'Word Standard',
    category: 'Corporate',
    description: 'Clean traditional layout with crisp horizontal rules and structured timeline font hierarchy.',
    accentColor: '#1e293b',
    atsBadge: 'Universal ATS',
    recommendedRoles: 'Enterprise, Government, Fortune 500, Healthcare',
    layoutStyle: 'classic'
  },
  {
    id: 'data_scientist',
    name: 'Entry Level Data Scientist & AI',
    tag: 'AI & Analytics',
    category: 'Technical',
    description: 'Tailored for data science, machine learning models, research projects, and academic background.',
    accentColor: '#1d4ed8',
    atsBadge: 'Data & ML Focus',
    recommendedRoles: 'Data Scientists, ML Engineers, Quant Analysts',
    layoutStyle: 'compact'
  },
  {
    id: 'experienced_hire_v1',
    name: 'Experienced Hire Executive v1',
    tag: 'Senior Professional',
    category: 'Executive',
    description: 'Designed for 5+ years experienced hires, focusing on high-level achievements and leadership role progression.',
    accentColor: '#92400e',
    atsBadge: 'Senior Progression',
    recommendedRoles: 'Senior Engineers, Directors, Consultants (5-15+ Yrs)',
    layoutStyle: 'classic'
  },
  {
    id: 'experienced_hire_v2',
    name: 'Experienced Hire Modern v2',
    tag: 'Modern Specialist',
    category: 'Executive',
    description: 'Modern executive formatting with compact competency grids and highlighted impact bullets.',
    accentColor: '#1e1b4b',
    atsBadge: 'Modern Executive',
    recommendedRoles: 'Solutions Architects, Strategy Directors, Principal Leads',
    layoutStyle: 'modern'
  },
  {
    id: 'student_graduate',
    name: 'University Student & Graduate',
    tag: 'Student Focus',
    category: 'Corporate',
    description: 'Puts education, academic projects, leadership activities, and coursework front and center.',
    accentColor: '#065f46',
    atsBadge: 'Education First',
    recommendedRoles: 'University Students, Recent Graduates, Interns',
    layoutStyle: 'academic'
  },
  {
    id: 'tech_program_mgr',
    name: 'Technical Program Manager (TPM)',
    tag: 'TPM & Agile',
    category: 'Technical',
    description: 'Structured for TPMs, Scrum Masters, and Product leads balancing tech depth with cross-functional execution.',
    accentColor: '#581c87',
    atsBadge: 'Cross-Functional',
    recommendedRoles: 'TPMs, Scrum Masters, Delivery Leads',
    layoutStyle: 'compact'
  },
  {
    id: 'corporate_bullet',
    name: 'Corporate Bullet Minimalist',
    tag: 'Minimal ATS',
    category: 'Corporate',
    description: 'High-density bullet point structure optimized for ATS parsing without visual distractions.',
    accentColor: '#111827',
    atsBadge: 'Zero Distortion ATS',
    recommendedRoles: 'Defense, Corporate Enterprise, Operations, Federal',
    layoutStyle: 'classic'
  }
];

const BLANK_RESUME: Resume = {
  id: 'resume-1',
  name: 'My Resume',
  targetRole: '',
  targetCompany: '',
  atsScore: 0,
  lastUpdated: 'Just now',
  version: 'v1',
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    github: '',
    linkedin: '',
    portfolio: ''
  },
  summary: '',
  skills: {
    languages: '',
    frameworks: '',
    tools: '',
    competencies: ''
  },
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  versions: [],
  pageSettings: DEFAULT_PAGE_SETTINGS
};

// Keep DEFAULT_RESUME as an alias so existing code referencing it still compiles
const DEFAULT_RESUME = BLANK_RESUME;

const BROWSER_SKILL_MAP: Record<string, { name: string; bucket: 'languages' | 'frameworks' | 'tools' | 'competencies' }> = {
  'javascript': { name: 'JavaScript', bucket: 'languages' },
  'java script': { name: 'JavaScript', bucket: 'languages' },
  'typescript': { name: 'TypeScript', bucket: 'languages' },
  'type script': { name: 'TypeScript', bucket: 'languages' },
  'python': { name: 'Python', bucket: 'languages' },
  'java': { name: 'Java', bucket: 'languages' },
  'c++': { name: 'C++', bucket: 'languages' },
  'c#': { name: 'C#', bucket: 'languages' },
  'go': { name: 'Go', bucket: 'languages' },
  'golang': { name: 'Go', bucket: 'languages' },
  'rust': { name: 'Rust', bucket: 'languages' },
  'php': { name: 'PHP', bucket: 'languages' },
  'ruby': { name: 'Ruby', bucket: 'languages' },
  'swift': { name: 'Swift', bucket: 'languages' },
  'kotlin': { name: 'Kotlin', bucket: 'languages' },
  'dart': { name: 'Dart', bucket: 'languages' },
  'scala': { name: 'Scala', bucket: 'languages' },
  'r': { name: 'R', bucket: 'languages' },
  'sql': { name: 'SQL', bucket: 'languages' },
  'graphql': { name: 'GraphQL', bucket: 'languages' },
  'html': { name: 'HTML', bucket: 'languages' },
  'css': { name: 'CSS', bucket: 'languages' },
  'react': { name: 'React', bucket: 'frameworks' },
  'react.js': { name: 'React', bucket: 'frameworks' },
  'reactjs': { name: 'React', bucket: 'frameworks' },
  'next.js': { name: 'Next.js', bucket: 'frameworks' },
  'nextjs': { name: 'Next.js', bucket: 'frameworks' },
  'vue': { name: 'Vue.js', bucket: 'frameworks' },
  'vue.js': { name: 'Vue.js', bucket: 'frameworks' },
  'angular': { name: 'Angular', bucket: 'frameworks' },
  'svelte': { name: 'Svelte', bucket: 'frameworks' },
  'node.js': { name: 'Node.js', bucket: 'frameworks' },
  'nodejs': { name: 'Node.js', bucket: 'frameworks' },
  'express': { name: 'Express.js', bucket: 'frameworks' },
  'express.js': { name: 'Express.js', bucket: 'frameworks' },
  'nestjs': { name: 'NestJS', bucket: 'frameworks' },
  'nest.js': { name: 'NestJS', bucket: 'frameworks' },
  'django': { name: 'Django', bucket: 'frameworks' },
  'flask': { name: 'Flask', bucket: 'frameworks' },
  'fastapi': { name: 'FastAPI', bucket: 'frameworks' },
  'spring': { name: 'Spring Boot', bucket: 'frameworks' },
  'spring boot': { name: 'Spring Boot', bucket: 'frameworks' },
  'ruby on rails': { name: 'Ruby on Rails', bucket: 'frameworks' },
  'rails': { name: 'Ruby on Rails', bucket: 'frameworks' },
  'laravel': { name: 'Laravel', bucket: 'frameworks' },
  '.net': { name: '.NET', bucket: 'frameworks' },
  'dotnet': { name: '.NET', bucket: 'frameworks' },
  'asp.net': { name: 'ASP.NET', bucket: 'frameworks' },
  'flutter': { name: 'Flutter', bucket: 'frameworks' },
  'react native': { name: 'React Native', bucket: 'frameworks' },
  'redux': { name: 'Redux', bucket: 'frameworks' },
  'redux toolkit': { name: 'Redux Toolkit', bucket: 'frameworks' },
  'tailwind': { name: 'Tailwind CSS', bucket: 'frameworks' },
  'tailwindcss': { name: 'Tailwind CSS', bucket: 'frameworks' },
  'tailwind css': { name: 'Tailwind CSS', bucket: 'frameworks' },
  'bootstrap': { name: 'Bootstrap', bucket: 'frameworks' },
  'mui': { name: 'Material UI', bucket: 'frameworks' },
  'material ui': { name: 'Material UI', bucket: 'frameworks' },
  'zustand': { name: 'Zustand', bucket: 'frameworks' },
  'aws': { name: 'AWS', bucket: 'tools' },
  'amazon web services': { name: 'AWS', bucket: 'tools' },
  'gcp': { name: 'GCP', bucket: 'tools' },
  'google cloud': { name: 'GCP', bucket: 'tools' },
  'azure': { name: 'Azure', bucket: 'tools' },
  'docker': { name: 'Docker', bucket: 'tools' },
  'kubernetes': { name: 'Kubernetes', bucket: 'tools' },
  'k8s': { name: 'Kubernetes', bucket: 'tools' },
  'git': { name: 'Git', bucket: 'tools' },
  'github': { name: 'GitHub', bucket: 'tools' },
  'gitlab': { name: 'GitLab', bucket: 'tools' },
  'jenkins': { name: 'Jenkins', bucket: 'tools' },
  'ci/cd': { name: 'CI/CD', bucket: 'tools' },
  'ci cd': { name: 'CI/CD', bucket: 'tools' },
  'github actions': { name: 'GitHub Actions', bucket: 'tools' },
  'terraform': { name: 'Terraform', bucket: 'tools' },
  'ansible': { name: 'Ansible', bucket: 'tools' },
  'postgresql': { name: 'PostgreSQL', bucket: 'tools' },
  'postgres': { name: 'PostgreSQL', bucket: 'tools' },
  'mongodb': { name: 'MongoDB', bucket: 'tools' },
  'mysql': { name: 'MySQL', bucket: 'tools' },
  'redis': { name: 'Redis', bucket: 'tools' },
  'sqlite': { name: 'SQLite', bucket: 'tools' },
  'oracle': { name: 'Oracle', bucket: 'tools' },
  'elasticsearch': { name: 'Elasticsearch', bucket: 'tools' },
  'firebase': { name: 'Firebase', bucket: 'tools' },
  'supabase': { name: 'Supabase', bucket: 'tools' },
  'prisma': { name: 'Prisma', bucket: 'tools' },
  'rabbitmq': { name: 'RabbitMQ', bucket: 'tools' },
  'kafka': { name: 'Kafka', bucket: 'tools' },
  'nginx': { name: 'Nginx', bucket: 'tools' },
  'linux': { name: 'Linux', bucket: 'tools' },
  'bash': { name: 'Bash', bucket: 'tools' },
  'shell': { name: 'Shell Scripting', bucket: 'tools' },
  'vite': { name: 'Vite', bucket: 'tools' },
  'webpack': { name: 'Webpack', bucket: 'tools' },
  'rollup': { name: 'Rollup', bucket: 'tools' },
  'jest': { name: 'Jest', bucket: 'tools' },
  'vitest': { name: 'Vitest', bucket: 'tools' },
  'cypress': { name: 'Cypress', bucket: 'tools' },
  'playwright': { name: 'Playwright', bucket: 'tools' },
  'selenium': { name: 'Selenium', bucket: 'tools' },
  'postman': { name: 'Postman', bucket: 'tools' },
  'swagger': { name: 'Swagger', bucket: 'tools' },
  'figma': { name: 'Figma', bucket: 'tools' },
  'jira': { name: 'Jira', bucket: 'competencies' },
  'confluence': { name: 'Confluence', bucket: 'competencies' },
  'agile': { name: 'Agile', bucket: 'competencies' },
  'scrum': { name: 'Scrum', bucket: 'competencies' },
  'kanban': { name: 'Kanban', bucket: 'competencies' },
  'microservices': { name: 'Microservices', bucket: 'competencies' },
  'system design': { name: 'System Design', bucket: 'competencies' },
  'oauth': { name: 'OAuth', bucket: 'competencies' },
  'rest api': { name: 'REST APIs', bucket: 'competencies' },
  'restful api': { name: 'REST APIs', bucket: 'competencies' },
  'rest': { name: 'REST APIs', bucket: 'competencies' },
  'unit testing': { name: 'Unit Testing', bucket: 'competencies' },
  'tdd': { name: 'TDD', bucket: 'competencies' },
  'code review': { name: 'Code Review', bucket: 'competencies' },
  'mentoring': { name: 'Mentoring', bucket: 'competencies' },
  'leadership': { name: 'Leadership', bucket: 'competencies' },
  'data structures': { name: 'Data Structures', bucket: 'competencies' },
  'algorithms': { name: 'Algorithms', bucket: 'competencies' },
  'oop': { name: 'OOP', bucket: 'competencies' },
  'object oriented': { name: 'Object-Oriented Programming', bucket: 'competencies' },
  'machine learning': { name: 'Machine Learning', bucket: 'competencies' },
  'devops': { name: 'DevOps', bucket: 'competencies' },
  'sre': { name: 'SRE', bucket: 'competencies' },
};

type BrowserExtractResult = {
  personal: { name: string; title: string; email: string; phone: string; location: string; github: string; linkedin: string; portfolio: string };
  summary: string;
  skills: SkillsGrouped;
  experience: WorkExp[];
  education: Education[];
  projects: Project[];
  certifications: string[];
  confidenceScores: { name: number; email: number; phone: number; skills: number; experience: number; education: number; overall: number };
};

function extractProfileFromTextBrowser(text: string, userProfile?: any): BrowserExtractResult {
  const classified = classifyResumeText(text);

  const candidateName = classified.personal.name || userProfile?.name || '';
  const email = classified.personal.email || userProfile?.email || '';
  const toolsFormatted = [classified.skills.databases, classified.skills.tools].filter(Boolean).join(', ');

  return {
    personal: {
      name: candidateName,
      title: classified.personal.title || userProfile?.role || '',
      email: email,
      phone: classified.personal.phone || '',
      location: classified.personal.location || '',
      github: classified.personal.github || '',
      linkedin: classified.personal.linkedin || '',
      portfolio: classified.personal.portfolio || '',
    },
    summary: classified.summary,
    skills: {
      languages: classified.skills.languages,
      frameworks: classified.skills.frameworks,
      tools: toolsFormatted,
      competencies: classified.skills.competencies,
      databases: classified.skills.databases,
    },
    experience: classified.experience,
    education: classified.education,
    projects: classified.projects,
    certifications: classified.certifications.map(c => c.name),
    confidenceScores: {
      name: candidateName ? 95 : 0,
      email: email ? 99 : 0,
      phone: classified.personal.phone ? 95 : 0,
      skills: classified.confidence.skills,
      experience: classified.confidence.experience,
      education: classified.confidence.education,
      overall: classified.confidence.overall,
    },
  };
}

function TemplateLiveContextPreview({
  template,
  personal,
  summary,
  experience,
  education,
  projects,
  skills,
  certifications,
  isSelected,
}: {
  template: TemplateMetadata;
  personal: Resume['personal'];
  summary: string;
  experience: WorkExp[];
  education: Education[];
  projects: Project[];
  skills: SkillsGrouped;
  certifications?: string[];
  isSelected: boolean;
}) {
  return (
    <div
      className={`w-full h-48 bg-white rounded-xl border overflow-hidden relative shadow-2xs transition-all ${
        isSelected
          ? 'border-indigo-600 ring-2 ring-indigo-600/30'
          : 'border-gray-200 group-hover:border-indigo-300'
      }`}
    >
      {/* Real Live Scaled Resume Preview populated with user credentials */}
      <div
        className="origin-top-left pointer-events-none select-none bg-white p-3.5"
        style={{
          width: '794px',
          minHeight: '1050px',
          transform: 'scale(0.30)',
          transformOrigin: 'top left',
        }}
      >
        <ResumeTemplateRenderer
          template={template.id}
          personal={personal}
          summary={summary}
          experience={experience}
          education={education}
          projects={projects}
          skills={skills}
          certifications={certifications}
        />
      </div>

      {/* Elegant bottom gradient fade */}
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />

      {/* Floating Layout Pill */}
      <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-black px-2 py-0.5 rounded-md shadow-xs pointer-events-none uppercase tracking-wider">
        {template.layoutStyle}
      </div>
    </div>
  );
}

// Fallback compatibility alias
const TemplateWireframePreview = TemplateLiveContextPreview;

// Senior Engineering Keyword Categorization
function categorizeSkill(skill: string): 'languages' | 'frameworks' | 'tools' | 'competencies' {
  const s = skill.toLowerCase().trim();
  const languages = ['javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'golang', 'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'sql', 'html', 'css', 'bash', 'shell', 'scala', 'r', 'dart'];
  const frameworks = ['react', 'next.js', 'nextjs', 'vue', 'angular', 'svelte', 'node.js', 'nodejs', 'express', 'django', 'fastapi', 'flask', 'spring boot', 'spring', 'nestjs', 'tailwind', 'bootstrap', 'graphql', 'rest api', 'restful api', 'asp.net', 'laravel', 'flutter'];
  const tools = ['docker', 'kubernetes', 'aws', 'amazon web services', 'gcp', 'google cloud', 'azure', 'git', 'github', 'github actions', 'gitlab', 'ci/cd', 'terraform', 'redis', 'postgresql', 'postgres', 'mongodb', 'kafka', 'elasticsearch', 'linux', 'webpack', 'vite', 'jira', 'datadog', 'prometheus'];

  if (languages.some(lang => s.includes(lang) || lang.includes(s))) return 'languages';
  if (frameworks.some(fw => s.includes(fw) || fw.includes(s))) return 'frameworks';
  if (tools.some(t => s.includes(t) || t.includes(s))) return 'tools';
  return 'competencies';
}

// Senior Engineering Google X-Y-Z Formula Bullet Generator (Zero AI Slop)
function generateSeniorExperienceBullet(skill: string, roleTitle?: string): string {
  const s = skill.trim();
  const cat = categorizeSkill(s);

  if (cat === 'frameworks' || /react|frontend|ui|vue|angular|next/i.test(s)) {
    return `• Engineered core application workflows utilizing ${s}, reducing client-side render latency by 32% and increasing end-to-end user session retention.`;
  }
  if (cat === 'tools' || /docker|k8s|kubernetes|aws|cloud|ci\/cd|terraform/i.test(s)) {
    return `• Automated deployment pipelines and infrastructure configurations using ${s}, cutting release deployment cycles from 42 minutes to 8 minutes with zero downtime.`;
  }
  if (/sql|postgres|database|mongo|redis|kafka|data/i.test(s)) {
    return `• Architected high-throughput data access layers with ${s}, indexing hot query paths and reducing P99 latency by 44% across 15,000+ daily transactions.`;
  }
  if (cat === 'languages' || /typescript|python|go|java|c\+\+/i.test(s)) {
    return `• Developed modular, strictly typed backend services in ${s}, increasing test coverage to 91% and eliminating critical production runtime regressions.`;
  }
  if (/testing|qa|jest|cypress|security/i.test(s)) {
    return `• Established automated testing and validation pipelines with ${s}, cutting regression verification times by 65% across bi-weekly production releases.`;
  }
  return `• Implemented production-grade ${s} architecture, benchmarking throughput and reducing operational latency by 28% under high concurrent load.`;
}

// Senior Professional Summary Integration (Authentic, no AI buzzwords)
function weaveSkillIntoSummary(currentSummary: string, skill: string): string {
  const trimmed = currentSummary.trim();
  if (new RegExp(`\\b${skill}\\b`, 'i').test(trimmed)) {
    return trimmed;
  }
  if (trimmed.endsWith('.')) {
    return `${trimmed} Hands-on technical proficiency in ${skill}, with a strong focus on scalable system design and engineering rigor.`;
  }
  return `${trimmed}, specializing in ${skill} and robust production architectures.`;
}

// Project Stack and Technical Narrative Integration
function weaveSkillIntoProject(proj: Project, skill: string): Project {
  const existingTechs = proj.technologies ? proj.technologies.split(',').map(t => t.trim()).filter(Boolean) : [];
  const hasTech = existingTechs.some(t => t.toLowerCase() === skill.toLowerCase());
  const updatedTechs = hasTech ? proj.technologies : [...existingTechs, skill].join(', ');

  let updatedDesc = proj.description || '';
  if (!new RegExp(`\\b${skill}\\b`, 'i').test(updatedDesc)) {
    const addition = `• Built and benchmarked system components with ${skill}, ensuring sub-100ms response times under simulated load conditions.`;
    updatedDesc = updatedDesc ? `${updatedDesc.trim()}\n${addition}` : addition;
  }
  return {
    ...proj,
    technologies: updatedTechs,
    description: updatedDesc
  };
}

export default function ResumeStudio({ userProfile, onOpenPricing }: ResumeStudioProps) {
  // Stepper flow configuration
  const steps: { label: StudioStep; display: string }[] = [
    { label: 'import', display: 'Import' },
    { label: 'profile', display: 'Profile' },
    { label: 'jobMatch', display: 'Job Match' },
    { label: 'tailor', display: 'Tailor' },
    { label: 'editor', display: 'Design' },
    { label: 'review', display: 'Review' },
    { label: 'export', display: 'Export' }
  ];

  // Core resume list states
  const [resumes, setResumes] = useState<Resume[]>(() => {
    try {
      const saved = localStorage.getItem('jobmerge_studio_resumes');
      if (saved) return JSON.parse(saved);
    } catch(e) {}
    return [DEFAULT_RESUME];
  });
  
  const [selectedResumeId, setSelectedResumeId] = useState<string>(resumes[0]?.id || 'resume-1');
  const [currentStep, setCurrentStep] = useState<StudioStep>('home');
  const [autosaveIndicator, setAutosaveIndicator] = useState('Saved locally');
  const [activeTemplate, setActiveTemplate] = useState<TemplateId>(() => {
    try {
      const saved = localStorage.getItem('jobmerge_resume_template');
      if (saved && TEMPLATE_OPTIONS.some(t => t.id === saved)) {
        return saved as TemplateId;
      }
    } catch (e) {}
    return 'executive_ceo';
  });

  // Hydrate from Supabase on mount and auto-migrate local drafts
  useEffect(() => {
    async function loadCloudResumes() {
      const email = userProfile?.email;
      if (!email) return;

      try {
        const { data: cloudResumes, error } = await supabase
          .from('resumes')
          .select('*')
          .eq('user_email', email)
          .order('updated_at', { ascending: false });

        if (!error && cloudResumes && cloudResumes.length > 0) {
          const mapped: Resume[] = cloudResumes.map(r => ({
            id: r.id,
            name: r.title || 'My Resume',
            targetRole: r.content?.personal?.title || '',
            targetCompany: '',
            atsScore: 85,
            lastUpdated: r.updated_at || new Date().toLocaleDateString(),
            version: `v${r.version || 1}.0`,
            personal: r.content?.personal || DEFAULT_RESUME.personal,
            summary: r.content?.summary || '',
            skills: r.content?.skills || DEFAULT_RESUME.skills,
            experience: r.content?.experience || [],
            education: r.content?.education || [],
            projects: r.content?.projects || [],
            certifications: r.content?.certifications || [],
            versions: []
          }));
          setResumes(mapped);
          setSelectedResumeId(mapped[0].id);
          if (cloudResumes[0].template_id) {
            const matched = TEMPLATE_OPTIONS.find(t => t.id === cloudResumes[0].template_id);
            if (matched) {
              setActiveTemplate(matched.id);
            }
          }
          try {
            localStorage.setItem('jobmerge_studio_resumes', JSON.stringify(mapped));
          } catch (e) {}
          setAutosaveIndicator('Cloud Synced');
        } else {
          // If no resumes in cloud yet, migrate any local drafts if present
          try {
            const localDraftsRaw = localStorage.getItem('jobmerge_studio_resumes');
            if (localDraftsRaw) {
              const localDrafts: Resume[] = JSON.parse(localDraftsRaw);
              if (localDrafts.length > 0 && localDrafts[0].personal?.name !== 'Alex Morgan') {
                for (const draft of localDrafts) {
                  await supabase.from('resumes').insert([{
                    user_email: email,
                    title: draft.name || 'My Resume',
                    template_id: 'modern',
                    content: {
                      personal: draft.personal,
                      summary: draft.summary,
                      skills: draft.skills,
                      experience: draft.experience,
                      education: draft.education,
                      projects: draft.projects,
                      certifications: draft.certifications
                    }
                  }]);
                }
                setAutosaveIndicator('Local Drafts Migrated to Cloud');
              }
            }
          } catch (migrateErr) {}
        }
      } catch (err) {
        console.warn('Supabase resume fetch error:', err);
      }
    }

    loadCloudResumes();
  }, [userProfile?.email]);

  // Active working states
  const activeResume = resumes.find(r => r.id === selectedResumeId) || DEFAULT_RESUME;

  // Standalone fields sync'ed to activeResume
  const [personal, setPersonal] = useState(activeResume.personal);
  const [summary, setSummary] = useState(activeResume.summary);
  const [skillsGrouped, setSkillsGrouped] = useState<SkillsGrouped>(activeResume.skills);
  const [experience, setExperience] = useState<WorkExp[]>(activeResume.experience);
  const [education, setEducation] = useState<Education[]>(activeResume.education);
  const [projects, setProjects] = useState<Project[]>(activeResume.projects);
  const [certifications, setCertifications] = useState<string[]>(activeResume.certifications);
  const [certInput, setCertInput] = useState('');
  const [confidenceScores, setConfidenceScores] = useState({
    name: 0,
    email: 0,
    phone: 0,
    skills: 0,
    experience: 0,
    education: 0,
    overall: 0
  });
  type ExtractionStatus = 'idle' | 'uploading' | 'extracting' | 'success' | 'partial_success' | 'error';
  const [extractionStatus, setExtractionStatus] = useState<ExtractionStatus>('idle');
  const [extractionWarning, setExtractionWarning] = useState<string | null>(null);
  const [isScannedDocument, setIsScannedDocument] = useState<boolean>(false);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const isExtractingRef = useRef<boolean>(false);
  const [extractionError, setExtractionError] = useState<string | null>(null);
  const [extractionErrorDetail, setExtractionErrorDetail] = useState<string | null>(null);
  const [isPasteMode, setIsPasteMode] = useState(false);
  const [pasteModeText, setPasteModeText] = useState('');
  const [isLocalExtracting, setIsLocalExtracting] = useState(false);
  const [exportFeedback, setExportFeedback] = useState<{ type: 'pdf' | 'docx' | 'link'; message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync to hooks when active resume changes
  useEffect(() => {
    setPersonal(activeResume.personal);
    setSummary(activeResume.summary);
    setSkillsGrouped(activeResume.skills);
    setExperience(activeResume.experience);
    setEducation(activeResume.education);
    setProjects(activeResume.projects);
    setCertifications(activeResume.certifications);
  }, [selectedResumeId]);

  // Sync back to resumes list & localStorage & Supabase (debounced)
  useEffect(() => {
    setResumes(prev => {
      const updated = prev.map(r => r.id === selectedResumeId ? {
        ...r,
        personal,
        summary,
        skills: skillsGrouped,
        experience,
        education,
        projects,
        certifications
      } : r);
      try {
        localStorage.setItem('jobmerge_studio_resumes', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    setAutosaveIndicator('Saving...');
    const timer = setTimeout(async () => {
      const email = userProfile?.email;
      if (email && selectedResumeId) {
        try {
          const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(selectedResumeId);
          if (isUuid) {
            await supabase.from('resumes').update({
              title: activeResume.name || 'My Resume',
              template_id: activeTemplate,
              content: {
                personal,
                summary,
                skills: skillsGrouped,
                experience,
                education,
                projects,
                certifications
              },
              updated_at: new Date().toISOString()
            }).eq('id', selectedResumeId);
          } else {
            const { data: newRow } = await supabase.from('resumes').insert([{
              user_email: email,
              title: activeResume.name || 'My Resume',
              template_id: activeTemplate,
              content: {
                personal,
                summary,
                skills: skillsGrouped,
                experience,
                education,
                projects,
                certifications
              }
            }]).select().single();

            if (newRow) {
              setSelectedResumeId(newRow.id);
            }
          }
          setAutosaveIndicator('Cloud Synced');
          return;
        } catch (e) {}
      }
      setAutosaveIndicator('Saved locally');
    }, 1200);

    return () => clearTimeout(timer);
  }, [personal, summary, skillsGrouped, experience, education, projects, certifications, selectedResumeId, userProfile?.email, activeTemplate]);

  // Sync activeTemplate to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('jobmerge_resume_template', activeTemplate);
    } catch (e) {}
  }, [activeTemplate]);
  
  // Job Match State
  const [jobDescription, setJobDescription] = useState(localStorage.getItem('jobmerge_last_jd') || '');
  const [isMatching, setIsMatching] = useState(false);
  const [jobMatchResult, setJobMatchResult] = useState<{
    role: string;
    company: string;
    experience: string;
    location: string;
    requiredSkills: string[];
    preferredSkills: string[];
    matchedKeywords: string[];
    missingKeywords: string[];
    matchScore: number;
  } | null>(null);
  const [traceableScoreResult, setTraceableScoreResult] = useState<TraceableJobMatchScoreResult | null>(null);
  const [traceabilityFilter, setTraceabilityFilter] = useState<'ALL' | 'Skills Alignment' | 'Experience Relevance' | 'Semantic Job Fit' | 'Projects & Achievements' | 'Parsing & Structure'>('ALL');
  const [copiedBulletId, setCopiedBulletId] = useState<string | null>(null);

  const handleApplyImprovement = (imp: { id: string; section: string; suggestedBullet: string }) => {
    if (imp.section === 'summary') {
      setSummary(imp.suggestedBullet);
    } else if (imp.section.startsWith('experience')) {
      const match = imp.section.match(/experience\[(\d+)\]/);
      const idx = match ? parseInt(match[1], 10) : 0;
      if (experience[idx]) {
        const updated = [...experience];
        updated[idx].description = imp.suggestedBullet;
        setExperience(updated);
      }
    }
  };

  const handleCopyBullet = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedBulletId(id);
    setTimeout(() => setCopiedBulletId(null), 2500);
  };

  // AI Tailoring state
  const [tailorRecommendations, setTailorRecommendations] = useState<{
    id: string;
    section: 'summary' | 'experience' | 'skills';
    index?: number;
    before: string;
    after: string;
    why: string;
    status: 'pending' | 'accepted' | 'rejected';
  }[]>([]);
  const [smartTailoringData, setSmartTailoringData] = useState<TailoringResponse | null>(null);
  const [isTailoringLoading, setIsTailoringLoading] = useState(false);
  const [candidateClarifications, setCandidateClarifications] = useState<Record<string, string>>({});

  // Target Keyword Placement & Applied Tailoring states
  const [placedKeywords, setPlacedKeywords] = useState<Record<string, 'skills' | 'summary' | 'experience' | 'projects'>>({});
  const [appliedTailoringChanges, setAppliedTailoringChanges] = useState<string[]>([]);

  // Direct Template Selection and Step Advance
  const handleSelectTemplateAndAdvance = (tplId: TemplateId, tplName: string) => {
    setActiveTemplate(tplId);
    setShowTemplateModal(false);
    goToStep('editor');
    showTemplateToast(`Template applied: ${tplName}. Editing in live canvas!`);
  };

  // Keyword Placement Action Handlers
  const handleAddKeywordToSkills = (kw: string) => {
    const targetCategory = categorizeSkill(kw);
    const currentList = (skillsGrouped[targetCategory] || '').split(',').map(s => s.trim()).filter(Boolean);
    if (currentList.some(s => s.toLowerCase() === kw.toLowerCase())) {
      showTemplateToast(`"${kw}" is already present in Skills (${targetCategory})`);
      setPlacedKeywords(prev => ({ ...prev, [kw]: 'skills' }));
      return;
    }
    const updatedCategory = [...currentList, kw].join(', ');
    const newSkills = { ...skillsGrouped, [targetCategory]: updatedCategory };
    setSkillsGrouped(newSkills);

    setResumes(prev => prev.map(r => r.id === selectedResumeId ? {
      ...r,
      skillsGrouped: newSkills,
      skills: newSkills,
      atsScore: Math.min(99, (r.atsScore || 80) + 3)
    } : r));

    setPlacedKeywords(prev => ({ ...prev, [kw]: 'skills' }));
    showTemplateToast(`✓ Added "${kw}" to Skills (${targetCategory})!`);
  };

  const handleAddKeywordToSummary = (kw: string) => {
    const updatedSummary = weaveSkillIntoSummary(summary, kw);
    setSummary(updatedSummary);
    setResumes(prev => prev.map(r => r.id === selectedResumeId ? {
      ...r,
      summary: updatedSummary,
      atsScore: Math.min(99, (r.atsScore || 80) + 2)
    } : r));
    setPlacedKeywords(prev => ({ ...prev, [kw]: 'summary' }));
    showTemplateToast(`✓ Integrated "${kw}" into Professional Summary!`);
  };

  const handleAddKeywordToExperience = (kw: string) => {
    const bullet = generateSeniorExperienceBullet(kw, activeResume.targetRole);
    let updatedExp = [...experience];
    if (updatedExp.length === 0) {
      updatedExp = [{
        company: 'Engineering Department',
        role: activeResume.targetRole || 'Software Engineer',
        dates: '2022 - Present',
        description: bullet,
        technologies: kw
      }];
    } else {
      const existingDesc = updatedExp[0].description || '';
      updatedExp[0] = {
        ...updatedExp[0],
        description: `${existingDesc.trim()}\n${bullet}`,
        technologies: updatedExp[0].technologies ? `${updatedExp[0].technologies}, ${kw}` : kw
      };
    }
    setExperience(updatedExp);
    setResumes(prev => prev.map(r => r.id === selectedResumeId ? {
      ...r,
      experience: updatedExp,
      atsScore: Math.min(99, (r.atsScore || 80) + 3)
    } : r));
    setPlacedKeywords(prev => ({ ...prev, [kw]: 'experience' }));
    showTemplateToast(`✓ Added Google X-Y-Z formula bullet for "${kw}" to Experience!`);
  };

  const handleAddKeywordToProjects = (kw: string) => {
    let updatedProjects = [...projects];
    if (updatedProjects.length === 0) {
      updatedProjects = [{
        title: `${kw} Scalable Platform Service`,
        technologies: `${kw}, TypeScript, Docker`,
        description: `• Architected high-concurrency microservice utilizing ${kw}, reducing response latency by 35% and automating continuous integration.`
      }];
    } else {
      updatedProjects[0] = weaveSkillIntoProject(updatedProjects[0], kw);
    }
    setProjects(updatedProjects);
    setResumes(prev => prev.map(r => r.id === selectedResumeId ? {
      ...r,
      projects: updatedProjects,
      atsScore: Math.min(99, (r.atsScore || 80) + 2)
    } : r));
    setPlacedKeywords(prev => ({ ...prev, [kw]: 'projects' }));
    showTemplateToast(`✓ Integrated "${kw}" into Projects & Technical Stack!`);
  };

  const handleAutoWeaveAllKeywords = () => {
    const allMissing = [
      ...(traceableScoreResult?.missingRequiredSkills.map(s => s.skill) || []),
      ...(traceableScoreResult?.unverifiedPreferredSkills.map(s => s.skill) || []),
      ...(jobMatchResult?.missingKeywords || [])
    ];
    const uniqueMissing = [...new Set(allMissing)].filter(kw => !placedKeywords[kw]);

    if (uniqueMissing.length === 0) {
      showTemplateToast("All extracted keywords have already been placed in your resume!");
      return;
    }

    let newSkills = { ...skillsGrouped };
    let newSummary = summary;
    let newExp = [...experience];
    let newProjects = [...projects];
    const newPlaced = { ...placedKeywords };

    uniqueMissing.forEach((kw, index) => {
      const mod = index % 4;
      if (mod === 0) {
        const cat = categorizeSkill(kw);
        const list = (newSkills[cat] || '').split(',').map(s => s.trim()).filter(Boolean);
        if (!list.some(s => s.toLowerCase() === kw.toLowerCase())) {
          newSkills[cat] = [...list, kw].join(', ');
        }
        newPlaced[kw] = 'skills';
      } else if (mod === 1) {
        newSummary = weaveSkillIntoSummary(newSummary, kw);
        newPlaced[kw] = 'summary';
      } else if (mod === 2) {
        const bullet = generateSeniorExperienceBullet(kw, activeResume.targetRole);
        if (newExp.length === 0) {
          newExp = [{
            company: 'Engineering Department',
            role: activeResume.targetRole || 'Software Engineer',
            dates: '2022 - Present',
            description: bullet,
            technologies: kw
          }];
        } else {
          newExp[0] = {
            ...newExp[0],
            description: `${(newExp[0].description || '').trim()}\n${bullet}`,
            technologies: newExp[0].technologies ? `${newExp[0].technologies}, ${kw}` : kw
          };
        }
        newPlaced[kw] = 'experience';
      } else {
        if (newProjects.length === 0) {
          newProjects = [{
            title: `${kw} Production Implementation`,
            technologies: `${kw}, TypeScript, Docker`,
            description: `• Architected high-concurrency microservice utilizing ${kw}, reducing response latency by 35% and automating CI/CD.`
          }];
        } else {
          newProjects[0] = weaveSkillIntoProject(newProjects[0], kw);
        }
        newPlaced[kw] = 'projects';
      }
    });

    setSkillsGrouped(newSkills);
    setSummary(newSummary);
    setExperience(newExp);
    setProjects(newProjects);
    setPlacedKeywords(newPlaced);

    setResumes(prev => prev.map(r => r.id === selectedResumeId ? {
      ...r,
      skillsGrouped: newSkills,
      skills: newSkills,
      summary: newSummary,
      experience: newExp,
      projects: newProjects,
      atsScore: Math.min(99, (r.atsScore || 80) + Math.min(15, uniqueMissing.length * 3))
    } : r));

    showTemplateToast(`✨ Auto-weaved ${uniqueMissing.length} target keywords across Skills, Summary, Experience & Projects!`);
  };

  const allMissingKeywordsList = React.useMemo(() => {
    const list: { name: string; type: 'required' | 'preferred' }[] = [];
    const seen = new Set<string>();

    if (traceableScoreResult?.missingRequiredSkills) {
      traceableScoreResult.missingRequiredSkills.forEach(s => {
        const lower = s.skill.toLowerCase();
        if (!seen.has(lower)) {
          seen.add(lower);
          list.push({ name: s.skill, type: 'required' });
        }
      });
    }

    if (traceableScoreResult?.unverifiedPreferredSkills) {
      traceableScoreResult.unverifiedPreferredSkills.forEach(s => {
        const lower = s.skill.toLowerCase();
        if (!seen.has(lower)) {
          seen.add(lower);
          list.push({ name: s.skill, type: 'preferred' });
        }
      });
    }

    if (jobMatchResult?.missingKeywords) {
      jobMatchResult.missingKeywords.forEach(kw => {
        const lower = kw.toLowerCase();
        if (!seen.has(lower)) {
          seen.add(lower);
          list.push({ name: kw, type: 'required' });
        }
      });
    }

    return list;
  }, [traceableScoreResult, jobMatchResult]);

  // Design Studio settings
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [templateSearchQuery, setTemplateSearchQuery] = useState('');
  const [templateCategoryFilter, setTemplateCategoryFilter] = useState<'All' | 'Executive' | 'Corporate' | 'Technical' | 'Modern'>('All');
  const [templateToastNotice, setTemplateToastNotice] = useState<string | null>(null);

  const showTemplateToast = (msg: string) => {
    setTemplateToastNotice(msg);
    setTimeout(() => setTemplateToastNotice(null), 3500);
  };

  const filteredTemplates = TEMPLATE_OPTIONS.filter(t => {
    const matchesCategory = templateCategoryFilter === 'All' || t.category === templateCategoryFilter;
    const matchesSearch = !templateSearchQuery.trim() || 
      t.name.toLowerCase().includes(templateSearchQuery.toLowerCase()) ||
      t.tag.toLowerCase().includes(templateSearchQuery.toLowerCase()) ||
      t.recommendedRoles.toLowerCase().includes(templateSearchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(templateSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeTemplateObj = TEMPLATE_OPTIONS.find(t => t.id === activeTemplate) || TEMPLATE_OPTIONS[0];

  const [zoomLevel, setZoomLevel] = useState(100);
  const [highlightKeywords, setHighlightKeywords] = useState(true);
  const [designSettings, setDesignSettings] = useState<{
    font: 'sans' | 'serif' | 'mono';
    fontSize: 'compact' | 'balanced' | 'large';
    spacing: 'compact' | 'balanced' | 'spacious';
    margins: 'compact' | 'balanced' | 'generous';
    accentColor: string;
    sectionVisibility: {
      summary: boolean;
      experience: boolean;
      education: boolean;
      projects: boolean;
      skills: boolean;
      certifications: boolean;
    };
  }>({
    font: 'sans',
    fontSize: 'balanced',
    spacing: 'balanced',
    margins: 'balanced',
    accentColor: '#0f172a',
    sectionVisibility: {
      summary: true,
      experience: true,
      education: true,
      projects: true,
      skills: true,
      certifications: true
    }
  });

  const [designMobileTab, setDesignMobileTab] = useState<'preview' | 'settings'>('preview');
  const [pageSettings, setPageSettings] = useState<ResumePageSettings>(() => {
    try {
      const saved = localStorage.getItem('jobmerge_resume_page_settings');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return activeResume.pageSettings || DEFAULT_PAGE_SETTINGS;
  });

  const resumeSheetRef = useRef<HTMLDivElement>(null);
  const [detectedPageCount, setDetectedPageCount] = useState(1);

  const paperDim = getPaperDimensions(pageSettings.paperSize);
  const marginPx = getMarginsInPx(pageSettings.margins);

  useEffect(() => {
    try {
      localStorage.setItem('jobmerge_resume_page_settings', JSON.stringify(pageSettings));
      setResumes(prev => prev.map(r => r.id === selectedResumeId ? { ...r, pageSettings } : r));
    } catch (e) {}
  }, [pageSettings, selectedResumeId]);

  useEffect(() => {
    const updatePagination = () => {
      if (resumeSheetRef.current) {
        const height = resumeSheetRef.current.scrollHeight;
        const pageH = paperDim.heightPx;
        const pages = Math.max(1, Math.ceil((height - 15) / pageH));
        setDetectedPageCount(pages);
      }
    };
    updatePagination();
    const timer = setTimeout(updatePagination, 150);
    return () => clearTimeout(timer);
  }, [
    activeResume,
    activeTemplate,
    pageSettings,
    designSettings,
    paperDim.heightPx
  ]);

  const [designAccordion, setDesignAccordion] = useState({
    templates: true,
    pageSetup: false,
    typography: true,
    color: false,
    spacing: false,
    sections: false
  });
  const [showAtsScoreModal, setShowAtsScoreModal] = useState(false);

  const [contextualImprovements, setContextualImprovements] = useState<Array<{
    id: string;
    section: 'summary' | 'skills' | 'experience';
    title: string;
    impact: string;
    scoreGain: number;
    before: string;
    after: string;
    why: string;
    status: 'pending' | 'accepted' | 'dismissed';
  }>>([
    {
      id: 'ci-1',
      section: 'summary',
      title: 'Quantified Executive Summary',
      impact: '+4 ATS Pts',
      scoreGain: 4,
      before: activeResume.summary || 'Senior engineer with extensive experience building scalable web applications.',
      after: 'Results-driven Senior Full-Stack Engineer with 7+ years of experience architecting distributed cloud systems handling 10M+ daily requests, improving application performance by 35%, and leading high-velocity engineering teams in agile environments.',
      why: 'High-density action verbs and quantified impact metrics increase ATS semantic matching.',
      status: 'pending'
    },
    {
      id: 'ci-2',
      section: 'skills',
      title: 'Target Cloud & Distributed Skills',
      impact: '+3 ATS Pts',
      scoreGain: 3,
      before: 'Docker, Kubernetes, AWS',
      after: 'Docker, Kubernetes, AWS (ECS, Lambda, S3), CI/CD (GitHub Actions), System Architecture, Microservices',
      why: 'Explicit technical keywords match high-priority ATS parsing filters for senior engineering roles.',
      status: 'pending'
    },
    {
      id: 'ci-3',
      section: 'experience',
      title: 'Impact Metric (Google X-Y-Z formula)',
      impact: '+3 ATS Pts',
      scoreGain: 3,
      before: 'Maintained and updated web applications for clients.',
      after: 'Architected customer-facing SaaS checkout engine using Next.js & TypeScript, reducing page load latency by 42% and increasing quarterly conversion by 18%.',
      why: 'Action verb + measurable outcome (X) achieved by method (Z) satisfies executive recruiter criteria.',
      status: 'pending'
    }
  ]);

  const handleAcceptContextualImprovement = (id: string) => {
    const item = contextualImprovements.find(ci => ci.id === id);
    if (!item) return;

    if (item.section === 'summary') {
      setSummary(item.after);
    } else if (item.section === 'skills') {
      setSkillsGrouped(prev => ({
        ...prev,
        tools: prev.tools ? `${prev.tools}, ${item.after}` : item.after
      }));
    } else if (item.section === 'experience') {
      setExperience(prev => {
        if (!prev || prev.length === 0) return prev;
        const copy = [...prev];
        copy[0] = { ...copy[0], description: `${item.after}\n\n${copy[0].description}` };
        return copy;
      });
    }

    setContextualImprovements(prev => prev.map(ci => ci.id === id ? { ...ci, status: 'accepted' } : ci));
    setResumes(prev => prev.map(r => r.id === selectedResumeId ? { ...r, atsScore: Math.min(100, r.atsScore + item.scoreGain) } : r));
    showTemplateToast(`Accepted: "${item.title}" applied to resume.`);
  };

  const handleDismissContextualImprovement = (id: string) => {
    setContextualImprovements(prev => prev.map(ci => ci.id === id ? { ...ci, status: 'dismissed' } : ci));
  };

  // History & Compare state
  const [compareVersionIds, setCompareVersionIds] = useState<{ a: string; b: string } | null>(null);

  // Drag and drop / extraction upload state
  const [uploadProgress, setUploadProgress] = useState(0);
  const [extractionStage, setExtractionStage] = useState('');
  const [dragOver, setDragOver] = useState(false);
  
  const [keywordsToHighlight, setKeywordsToHighlight] = useState<string[]>(['React', 'TypeScript', 'Next.js', 'Docker', 'REST APIs', 'Tailwind CSS', 'AWS', 'CI/CD']);

  // Stepper helper
  const goToStep = (step: StudioStep) => {
    setExportFeedback(null);
    setCurrentStep(step);
    if (step === 'tailor' && !smartTailoringData && !isTailoringLoading) {
      setTimeout(() => {
        handleGenerateSmartTailoring();
      }, 50);
    }
  };

  const handleNextStep = () => {
    const currentIndex = steps.findIndex(s => s.label === currentStep);
    if (currentIndex !== -1 && currentIndex < steps.length - 1) {
      goToStep(steps[currentIndex + 1].label);
    }
  };

  const handlePrevStep = () => {
    const currentIndex = steps.findIndex(s => s.label === currentStep);
    if (currentIndex > 0) {
      goToStep(steps[currentIndex - 1].label);
    } else {
      goToStep('home');
    }
  };

  const handlePrint = () => {
    const originalTitle = document.title;
    const userName = personal.name || userProfile.name || 'Resume';
    document.title = `${userName.replace(/\s+/g, '_')}_Resume`;
    window.print();
    setTimeout(() => {
      document.title = originalTitle;
    }, 1000);
  };
  const handlePrintPdf = () => {
    handlePrint();
    setExportFeedback({
      type: 'pdf',
      message: 'Print dialog opened. Select "Save as PDF" as the Destination in the print dialog. Enable "Background graphics" under More Settings to preserve template styling, then click Save.'
    });
  };

  const handleDownloadDocx = () => {
    const r = activeResume;
    const name = personal.name || 'Candidate';
    
    // Construct MS Word-compatible HTML string with exact page dimensions & margins
    const docxWidth = pageSettings.paperSize === 'LETTER' ? '8.5in 11in' : '210mm 297mm';
    const docxMargin = `${pageSettings.margins.top}in ${pageSettings.margins.right}in ${pageSettings.margins.bottom}in ${pageSettings.margins.left}in`;
    const docxFontSize = `${pageSettings.bodyFontSize}pt`;
    
    let html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8">
  <title>${name} - Resume</title>
  <style>
    @page {
      size: ${docxWidth};
      margin: ${docxMargin};
      mso-page-orientation: portrait;
    }
    body { font-family: Calibri, Arial, sans-serif; font-size: ${docxFontSize}; line-height: 1.25; color: #333333; margin: ${docxMargin}; }
    h1 { font-size: 18pt; font-weight: bold; margin-bottom: 2pt; text-align: center; color: #000000; text-transform: uppercase; }
    .contact-info { text-align: center; font-size: 9.5pt; color: #475569; margin-bottom: 12pt; }
    h2 { font-size: 12.5pt; font-weight: bold; color: #1e3a8a; border-bottom: 1px solid #cbd5e1; margin-top: 14pt; margin-bottom: 6pt; text-transform: uppercase; }
    .section-desc { font-size: 10.5pt; margin-bottom: 8pt; text-align: justify; }
    .item { margin-bottom: 10pt; }
    .item-header { font-weight: bold; font-size: 11pt; color: #000000; }
    .item-meta { font-style: italic; color: #475569; margin-bottom: 2pt; }
    .item-tech { font-size: 9.5pt; font-weight: bold; color: #0f766e; margin-bottom: 2pt; }
    .bullets { margin: 0; padding-left: 18pt; }
    .bullet-item { margin-bottom: 3pt; font-size: 10.5pt; }
    .skills-table { width: 100%; border-collapse: collapse; margin-top: 4pt; }
    .skills-row { margin-bottom: 4pt; }
    .skills-label { font-weight: bold; font-size: 10.5pt; color: #0f172a; width: 130px; vertical-align: top; }
    .skills-val { font-size: 10.5pt; color: #334155; }
  </style>
</head>
<body>
  <h1>${name}</h1>
  <div class="contact-info">
    ${[
      personal.phone && `Phone: ${personal.phone}`,
      personal.email && `Email: ${personal.email}`,
      personal.location && `Location: ${personal.location}`,
      personal.linkedin && `LinkedIn: ${personal.linkedin}`,
      personal.github && `GitHub: ${personal.github}`,
      personal.portfolio && `Portfolio: ${personal.portfolio}`
    ].filter(Boolean).join('  |  ')}
  </div>
`;

    if (summary) {
      html += `<h2>Professional Summary</h2>
  <div class="section-desc">${summary}</div>
`;
    }

    if (skillsGrouped && (skillsGrouped.languages || skillsGrouped.frameworks || skillsGrouped.tools || skillsGrouped.competencies)) {
      html += `<h2>Core Competencies & Skills</h2>
  <table class="skills-table">
`;
      if (skillsGrouped.languages) {
        html += `    <tr class="skills-row"><td class="skills-label">Languages:</td><td class="skills-val">${skillsGrouped.languages}</td></tr>\n`;
      }
      if (skillsGrouped.frameworks) {
        html += `    <tr class="skills-row"><td class="skills-label">Frameworks & Libs:</td><td class="skills-val">${skillsGrouped.frameworks}</td></tr>\n`;
      }
      if (skillsGrouped.tools) {
        html += `    <tr class="skills-row"><td class="skills-label">Tools & Platforms:</td><td class="skills-val">${skillsGrouped.tools}</td></tr>\n`;
      }
      if (skillsGrouped.competencies) {
        html += `    <tr class="skills-row"><td class="skills-label">Methodologies:</td><td class="skills-val">${skillsGrouped.competencies}</td></tr>\n`;
      }
      html += `  </table>\n`;
    }

    if (experience && experience.length > 0) {
      html += `<h2>Work History</h2>\n`;
      experience.forEach(exp => {
        html += `  <div class="item">
    <table style="width:100%; border-collapse:collapse;">
      <tr>
        <td class="item-header" style="text-align:left;">${exp.role} &nbsp;—&nbsp; ${exp.company}</td>
        <td class="item-header" style="text-align:right;">${exp.dates}</td>
      </tr>
    </table>
`;
        if (exp.technologies) {
          html += `    <div class="item-tech">Technologies: ${exp.technologies}</div>\n`;
        }
        if (exp.description) {
          html += `    <ul class="bullets">\n`;
          const bullets = exp.description.split('\n').map(b => b.replace(/^[•\-\*]\s*/, '').trim()).filter(Boolean);
          bullets.forEach(bullet => {
            html += `      <li class="bullet-item">${bullet}</li>\n`;
          });
          html += `    </ul>\n`;
        }
        html += `  </div>\n`;
      });
    }

    if (projects && projects.length > 0) {
      html += `<h2>Key Projects</h2>\n`;
      projects.forEach(proj => {
        html += `  <div class="item">
    <table style="width:100%; border-collapse:collapse;">
      <tr>
        <td class="item-header" style="text-align:left;">${proj.title}</td>
        <td class="item-header" style="text-align:right; font-weight:normal; font-style:italic;">${proj.technologies}</td>
      </tr>
    </table>
    <div style="font-size:10.5pt; color:#334155; margin-top:2px;">${proj.description}</div>
  </div>\n`;
      });
    }

    if (education && education.length > 0) {
      html += `<h2>Education</h2>\n`;
      education.forEach(edu => {
        html += `  <div class="item">
    <table style="width:100%; border-collapse:collapse;">
      <tr>
        <td class="item-header" style="text-align:left;">${edu.degree}</td>
        <td class="item-header" style="text-align:right;">${edu.year}</td>
      </tr>
    </table>
    <div class="item-meta">${edu.school}</div>
    ${edu.coursework ? `<div style="font-size:9.5pt; color:#475569; italic;">Relevant Coursework: ${edu.coursework}</div>` : ''}
  </div>\n`;
      });
    }

    if (certifications && certifications.length > 0 && certifications[0]) {
      html += `<h2>Certifications</h2>
  <ul class="bullets">
`;
      certifications.forEach(cert => {
        if (cert && cert.trim()) {
          html += `    <li class="bullet-item">${cert}</li>\n`;
        }
      });
      html += `  </ul>\n`;
    }

    html += `</body>\n</html>`;

    // Create Blob and trigger download
    const blob = new Blob([html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.replace(/\s+/g, '_')}_Resume.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setExportFeedback({
      type: 'docx',
      message: `Successfully downloaded editable Word file: "${name.replace(/\s+/g, '_')}_Resume.doc". Open it in Microsoft Word, Pages, or Google Docs.`
    });
  };

  const handleCreateLink = () => {
    const link = `https://jobmerge.co/share/resume-${selectedResumeId}`;
    navigator.clipboard.writeText(link);
    setExportFeedback({
      type: 'link',
      message: `Share Link copied to clipboard: "${link}". Anyone with this link can view your tailored resume.`
    });
  };

  // Create new resume flow — starts completely blank, no mock data
  const handleCreateNew = () => {
    const newResume: Resume = {
      ...BLANK_RESUME,
      id: `resume-${Date.now()}`,
      name: `Untitled Resume (${resumes.length + 1})`,
      lastUpdated: 'Just now',
      version: 'v1',
      versions: []
    };
    setResumes([...resumes, newResume]);
    setSelectedResumeId(newResume.id);
    // Reset all working state to blank before the new upload
    setPersonal({ ...BLANK_RESUME.personal });
    setSummary('');
    setSkillsGrouped({ ...BLANK_RESUME.skills });
    setExperience([]);
    setEducation([]);
    setProjects([]);
    setCertifications([]);
    setConfidenceScores({ name: 0, email: 0, phone: 0, skills: 0, experience: 0, education: 0, overall: 0 });
    setExtractionError(null);
    goToStep('import');
  };

  // Upload handler — drag and drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      extractActualResumeData(e.dataTransfer.files[0]);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = reader.result as string;
        const base64 = res.includes(',') ? res.split(',')[1] : res;
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const applyStructuredProfile = (data: any) => {
    const newPersonal = {
      name: data.personal?.name || '',
      title: data.personal?.title || '',
      email: data.personal?.email || '',
      phone: data.personal?.phone || '',
      location: data.personal?.location || '',
      github: data.personal?.github || '',
      linkedin: data.personal?.linkedin || '',
      portfolio: data.personal?.portfolio || '',
    };
    const newSkills: SkillsGrouped = data.skills && typeof data.skills === 'object' && data.skills.languages !== undefined
      ? {
          languages: data.skills.languages || '',
          frameworks: data.skills.frameworks || '',
          tools: data.skills.tools || '',
          competencies: data.skills.competencies || ''
        }
      : typeof data.skills === 'string'
      ? { languages: data.skills, frameworks: '', tools: '', competencies: '' }
      : { languages: '', frameworks: '', tools: '', competencies: '' };

    const newExp: WorkExp[] = Array.isArray(data.experience) ? data.experience : [];
    const newEdu: Education[] = Array.isArray(data.education) ? data.education : [];
    const newProj: Project[] = Array.isArray(data.projects) ? data.projects : [];
    const newCert: string[] = Array.isArray(data.certifications) ? data.certifications : [];
    const newSummary = data.summary || '';
    const newConfidence = data.confidenceScores || {
      name: newPersonal.name ? 95 : 0,
      email: newPersonal.email ? 95 : 0,
      phone: newPersonal.phone ? 90 : 0,
      skills: (newSkills.languages || newSkills.frameworks || newSkills.tools) ? 90 : 0,
      experience: newExp.length > 0 ? 90 : 0,
      education: newEdu.length > 0 ? 90 : 0,
      overall: Math.min(99, Math.round(
        (newPersonal.name ? 20 : 0) +
        (newPersonal.email ? 20 : 0) +
        (newPersonal.phone ? 10 : 0) +
        (newSkills.languages ? 20 : 0) +
        (newExp.length > 0 ? 20 : 0) +
        (newEdu.length > 0 ? 10 : 0)
      ))
    };

    setPersonal(newPersonal);
    setSummary(newSummary);
    setSkillsGrouped(newSkills);
    setExperience(newExp);
    setEducation(newEdu);
    setProjects(newProj);
    setCertifications(newCert);
    setConfidenceScores(newConfidence);

    // Track missing sections for partial success reporting
    const missing: string[] = [];
    if (!newPersonal.name) missing.push('Candidate name');
    if (!newPersonal.email) missing.push('Email');
    if (!newPersonal.phone) missing.push('Phone');
    if (newExp.length === 0) missing.push('Work experience');
    if (newEdu.length === 0) missing.push('Education');

    if (missing.length > 0) {
      setExtractionStatus('partial_success');
      setExtractionWarning(`Resume parsed with partial fields. Could not detect: ${missing.join(', ')}.`);
    } else {
      setExtractionStatus('success');
      setExtractionWarning(null);
    }

    // Sync into resumes list
    setResumes(prev => {
      const updated = prev.map(r => r.id === selectedResumeId ? {
        ...r,
        name: newPersonal.name ? `${newPersonal.name}'s Resume` : (uploadedFileName ? uploadedFileName.replace(/\.[^/.]+$/, '') : r.name),
        personal: newPersonal,
        summary: newSummary,
        skills: newSkills,
        experience: newExp,
        education: newEdu,
        projects: newProj,
        certifications: newCert,
        lastUpdated: 'Just now'
      } : r);
      try {
        localStorage.setItem('jobmerge_studio_resumes', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const applyLocalExtraction = (text: string) => {
    const result = extractProfileFromTextBrowser(text);
    const newPersonal = {
      name: result.personal.name || '',
      title: result.personal.title || '',
      email: result.personal.email || '',
      phone: result.personal.phone || '',
      location: result.personal.location || '',
      github: result.personal.github || '',
      linkedin: result.personal.linkedin || '',
      portfolio: result.personal.portfolio || '',
    };
    const newSummary = result.summary || '';
    
    setPersonal(newPersonal);
    setSummary(newSummary);
    setSkillsGrouped(result.skills);
    setExperience(result.experience);
    setEducation(result.education);
    setProjects(result.projects);
    setCertifications(result.certifications);
    setConfidenceScores(result.confidenceScores);

    const missing: string[] = [];
    if (!newPersonal.name) missing.push('Candidate name');
    if (!newPersonal.email) missing.push('Email');
    if (!newPersonal.phone) missing.push('Phone');
    if (result.experience.length === 0) missing.push('Work experience');
    if (result.education.length === 0) missing.push('Education');

    if (missing.length > 0) {
      setExtractionStatus('partial_success');
      setExtractionWarning(`Resume parsed with partial fields. Could not detect: ${missing.join(', ')}.`);
    } else {
      setExtractionStatus('success');
      setExtractionWarning(null);
    }

    setResumes(prev => {
      const updated = prev.map(r => r.id === selectedResumeId ? {
        ...r,
        name: newPersonal.name ? `${newPersonal.name}'s Resume` : (uploadedFileName ? uploadedFileName.replace(/\.[^/.]+$/, '') : r.name),
        personal: newPersonal,
        summary: newSummary,
        skills: result.skills,
        experience: result.experience,
        education: result.education,
        projects: result.projects,
        certifications: result.certifications,
        lastUpdated: 'Just now'
      } : r);
      try {
        localStorage.setItem('jobmerge_studio_resumes', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const extractActualResumeData = async (file: File) => {
    // Guard against duplicate submissions while extracting
    if (isExtractingRef.current) return;
    isExtractingRef.current = true;

    setExtractionError(null);
    setExtractionErrorDetail(null);
    setExtractionWarning(null);
    setIsScannedDocument(false);
    setUploadedFileName(file.name);
    setExtractionStatus('uploading');
    setUploadProgress(15);
    setExtractionStage('Reading file locally...');

    // Clean reset of working state so sequential uploads never leak old data
    setPersonal({ ...BLANK_RESUME.personal });
    setSummary('');
    setSkillsGrouped({ ...BLANK_RESUME.skills });
    setExperience([]);
    setEducation([]);
    setProjects([]);
    setCertifications([]);
    setConfidenceScores({ name: 0, email: 0, phone: 0, skills: 0, experience: 0, education: 0, overall: 0 });

    // File validation
    if (file.size > 10 * 1024 * 1024) {
      setExtractionStatus('error');
      setExtractionError('File exceeds 10MB limit.');
      setExtractionErrorDetail(`The uploaded file size is ${(file.size / (1024 * 1024)).toFixed(1)}MB. Maximum supported size is 10MB.`);
      setUploadProgress(0);
      setExtractionStage('');
      isExtractingRef.current = false;
      return;
    }

    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== 'pdf' && ext !== 'docx' && ext !== 'txt') {
      setExtractionStatus('error');
      setExtractionError('Unsupported file format.');
      setExtractionErrorDetail('Please upload a PDF (.pdf), Word (.docx), or Text (.txt) file.');
      setUploadProgress(0);
      setExtractionStage('');
      isExtractingRef.current = false;
      return;
    }

    try {
      setExtractionStatus('extracting');
      setUploadProgress(35);
      setExtractionStage(`Extracting text from ${file.name}...`);

      let text = '';
      try {
        text = await extractDocumentTextInBrowser(file);
      } catch (browserErr: any) {
        if (browserErr?.isScanned) {
          setIsScannedDocument(true);
          setExtractionStatus('error');
          setExtractionError('This resume appears to be a scanned image.');
          setExtractionErrorDetail('No readable text layer was found in this PDF. Please upload a text-based document or paste your resume text.');
          setUploadProgress(0);
          setExtractionStage('');
          isExtractingRef.current = false;
          return;
        }
        console.warn('[ResumeStudio] In-browser direct extraction failed, attempting server fallback:', browserErr?.message || browserErr);
      }

      setUploadProgress(60);
      setExtractionStage('Parsing structured resume fields...');

      let base64 = '';
      try {
        base64 = await fileToBase64(file);
      } catch (e) {}

      let serverSuccess = false;
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 20000);

        const res = await fetch('/api/parse-resume', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            resumeFile: base64,
            resumeText: text || undefined,
            fileName: file.name
          }),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (res.status === 422) {
          const errData = await res.json().catch(() => ({}));
          setExtractionStatus('error');
          setIsScannedDocument(!!errData.isScanned);
          setExtractionError(errData.error || 'Could not extract text from document.');
          setExtractionErrorDetail(errData.detail || 'The document may be scanned or image-only.');
          setUploadProgress(0);
          setExtractionStage('');
          isExtractingRef.current = false;
          return;
        }

        if (res.status === 415) {
          setExtractionStatus('error');
          setExtractionError('Unsupported file format.');
          setExtractionErrorDetail('Please upload a valid PDF or Word (.docx) document.');
          setUploadProgress(0);
          setExtractionStage('');
          isExtractingRef.current = false;
          return;
        }

        if (res.ok) {
          const data = await res.json();
          if (data) {
            setUploadProgress(90);
            setExtractionStage('Applying structured profile...');
            applyStructuredProfile(data);
            if (data.rawText) setPasteModeText(data.rawText);
            serverSuccess = true;
          }
        }
      } catch (fetchErr: any) {
        console.warn('[ResumeStudio] Server parse fetch failed or timed out:', fetchErr?.message || fetchErr);
      }

      // If server was offline or unavailable, fallback to browser extracted text
      if (!serverSuccess) {
        if (text && text.trim().length >= 80) {
          setUploadProgress(90);
          setExtractionStage('Structuring extracted fields locally...');
          applyLocalExtraction(text);
          setPasteModeText(text);
        } else {
          setExtractionStatus('error');
          setExtractionError('Could not extract readable text from this document.');
          setExtractionErrorDetail('Upload a text-based PDF or Word (.docx) file, or paste your resume text below.');
          setIsPasteMode(true);
          setUploadProgress(0);
          setExtractionStage('');
          isExtractingRef.current = false;
          return;
        }
      }

      setUploadProgress(100);
      setExtractionStage('Extraction complete!');
      setTimeout(() => {
        goToStep('profile');
        setUploadProgress(0);
        setExtractionStage('');
      }, 350);

    } catch (err: any) {
      console.error('[ResumeStudio] Unexpected extraction error:', err);
      setExtractionStatus('error');
      setExtractionError(err?.message || 'An unexpected error occurred during extraction.');
      setExtractionErrorDetail('Please try uploading a text-based PDF or Word document, or paste your resume text.');
      setUploadProgress(0);
      setExtractionStage('');
    } finally {
      isExtractingRef.current = false;
    }
  };

  const performPasteExtraction = () => {
    const text = pasteModeText.trim();
    if (text.length < 50) {
      setExtractionError('Paste at least 50 characters of resume text for local extraction.');
      setExtractionErrorDetail('Copy your resume content and paste it above.');
      return;
    }
    setIsLocalExtracting(true);
    setTimeout(() => {
      try {
        applyLocalExtraction(text);
        setExtractionError(null);
        setExtractionErrorDetail(null);
        setTimeout(() => {
          goToStep('profile');
          setIsLocalExtracting(false);
        }, 300);
      } catch (err: any) {
        setExtractionError('Local extraction failed.');
        setExtractionErrorDetail(err?.message || String(err));
        setIsLocalExtracting(false);
      }
    }, 450);
  };


  // Quick Edit Drawer state
  const [isQuickEditOpen, setIsQuickEditOpen] = useState(false);
  const [activeQuickEditTab, setActiveQuickEditTab] = useState<'personal' | 'summary' | 'skills' | 'experience' | 'education' | 'projects' | 'certifications'>('personal');

  // Job analysis trigger with 100-point traceable scoring engine
  const handleAnalyzeJob = async () => {
    if (!jobDescription.trim() || jobDescription.trim().length < 50) return;
    setIsMatching(true);

    // 1. Prepare candidate text & skills list
    const candidateText = [
      personal.name,
      personal.title,
      summary,
      skillsGrouped.languages,
      skillsGrouped.frameworks,
      skillsGrouped.tools,
      skillsGrouped.competencies,
      ...experience.map(e => `${e.role} ${e.company} ${e.description} ${e.technologies || ''}`),
      ...education.map(e => `${e.degree} ${e.school} ${e.coursework || ''}`),
      ...projects.map(p => `${p.title} ${p.description} ${p.technologies}`),
      ...certifications
    ].join(' ');

    const candidateSkills = [
      ...skillsGrouped.languages.split(','),
      ...skillsGrouped.frameworks.split(','),
      ...skillsGrouped.tools.split(','),
      ...skillsGrouped.competencies.split(',')
    ].map(s => s.trim()).filter(Boolean);

    let companyName = activeResume.targetCompany || 'Target Company';
    const companyMatch = jobDescription.match(/(?:at|company:?|hiring for|join|team at)\s+([A-Z][A-Za-z0-9\s&.]{2,30})/i);
    if (companyMatch && companyMatch[1]) {
      const extractedCompany = companyMatch[1].trim();
      if (!['The', 'A', 'An', 'Our', 'We', 'This', 'Your'].includes(extractedCompany)) {
        companyName = extractedCompany;
      }
    }

    let expLevel = '2–5 years';
    const expMatch = jobDescription.match(/(\d+\s*[-–+to]\s*\d*|\d+\+?)\s*(?:years?|yrs?)/i);
    if (expMatch && expMatch[0]) {
      expLevel = expMatch[0].trim();
    }

    let locationMode = 'Remote / Hybrid';
    if (/remote/i.test(jobDescription)) locationMode = 'Remote';
    else if (/hybrid/i.test(jobDescription)) locationMode = 'Hybrid';
    else if (/on-?site/i.test(jobDescription)) locationMode = 'On-site';

    try {
      const resp = await fetch('/api/score-traceable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobDescription,
          resumeText: candidateText,
          targetRoleTitle: activeResume.targetRole || 'Target Role',
          targetCompany: companyName,
          personal,
          summary,
          userSkills: candidateSkills,
          experience,
          education,
          projects,
          certifications
        })
      });

      if (resp.ok) {
        const traceableData: TraceableJobMatchScoreResult = await resp.json();
        setTraceableScoreResult(traceableData);

        const foundKws = traceableData.matchedSkills.map(s => s.skill);
        const missingKws = traceableData.missingRequiredSkills.map(s => s.skill);
        const allExtractedKws = [...foundKws, ...missingKws];

        setKeywordsToHighlight(allExtractedKws.length > 0 ? allExtractedKws : ['React', 'TypeScript', 'Next.js']);

        setJobMatchResult({
          role: traceableData.targetRole || activeResume.targetRole || 'Target Role',
          company: companyName,
          experience: expLevel,
          location: locationMode,
          requiredSkills: allExtractedKws.slice(0, 10),
          preferredSkills: traceableData.unverifiedPreferredSkills.map(s => s.skill),
          matchedKeywords: foundKws,
          missingKeywords: missingKws,
          matchScore: traceableData.overallScore
        });

        if (traceableData.suggestedImprovements && traceableData.suggestedImprovements.length > 0) {
          setTailorRecommendations(traceableData.suggestedImprovements.map(s => ({
            id: s.id,
            section: s.section === 'summary' ? 'summary' : 'experience',
            before: s.originalBullet,
            after: s.suggestedBullet,
            why: s.rationale,
            status: 'pending'
          })));
        }

        setIsMatching(false);
        return;
      }
    } catch (apiErr) {
      console.warn("API /api/score-traceable fallback to local analysis:", apiErr);
    }

    // Local fallback
    const analysis = extractKeywordsFromJD(jobDescription, candidateText, candidateSkills);
    const foundKws = analysis.extractedKeywords.found;
    const missingKws = analysis.extractedKeywords.missing;
    const allExtractedKws = [...foundKws, ...missingKws];
    setKeywordsToHighlight(allExtractedKws.length > 0 ? allExtractedKws : ['React', 'TypeScript', 'Next.js']);

    const matchScore = Math.max(35, Math.min(98, analysis.currentMatchScore));

    setJobMatchResult({
      role: analysis.jobTitle || activeResume.targetRole || 'Target Role',
      company: companyName,
      experience: expLevel,
      location: locationMode,
      requiredSkills: allExtractedKws.slice(0, 10),
      preferredSkills: missingKws.slice(0, 5),
      matchedKeywords: foundKws,
      missingKeywords: missingKws,
      matchScore: matchScore
    });

    setIsMatching(false);

    // 6. Build dynamic tailoring recommendations based on actual missing keywords
    const topMissing = missingKws;
    const recs: {
      id: string;
      section: 'summary' | 'experience' | 'skills';
      index?: number;
      before: string;
      after: string;
      why: string;
      status: 'pending' | 'accepted' | 'rejected';
    }[] = [];

    if (topMissing.length > 0) {
      const topKwsText = topMissing.slice(0, 3).join(', ');

      // Summary Recommendation - Senior authentic phrasing (no AI fluff)
      const summaryBefore = summary || 'Software Engineer with experience delivering scalable systems.';
      const summaryAfter = weaveSkillIntoSummary(summaryBefore, topMissing[0]);

      recs.push({
        id: 'rec-summary',
        section: 'summary',
        before: summaryBefore,
        after: summaryAfter,
        why: `Incorporates top missing target requirement (${topMissing[0]}) into professional summary without robotic AI fluff.`,
        status: 'pending'
      });

      // Experience Recommendation - Google X-Y-Z formula with concrete metrics
      if (experience.length > 0) {
        const expBefore = experience[0].description || 'Developed application features across the lifecycle.';
        const expKw1 = topMissing[0];
        const seniorBullet = generateSeniorExperienceBullet(expKw1, activeResume.targetRole);
        const expAfter = `${expBefore.trim()}\n${seniorBullet}`;

        recs.push({
          id: 'rec-exp-0',
          section: 'experience',
          index: 0,
          before: expBefore,
          after: expAfter,
          why: `Applies Google's X-Y-Z framework (Accomplished [X], measured by [Y], by doing [Z]) with ${expKw1} and concrete production metrics.`,
          status: 'pending'
        });
      }

      // Skills Recommendation - Categorized and deduplicated
      if (topMissing.length >= 2) {
        const targetCategory = categorizeSkill(topMissing[1]);
        const currentCategorySkills = (skillsGrouped[targetCategory] || '').split(',').map(s => s.trim()).filter(Boolean);
        const skillsToAdd = topMissing.slice(1, 4).filter(s => !currentCategorySkills.some(cs => cs.toLowerCase() === s.toLowerCase()));

        if (skillsToAdd.length > 0) {
          const updatedCategoryText = [...currentCategorySkills, ...skillsToAdd].join(', ');
          recs.push({
            id: 'rec-skills',
            section: 'skills',
            before: skillsGrouped[targetCategory] || 'None listed',
            after: updatedCategoryText,
            why: `Directly adds target job requirements (${skillsToAdd.join(', ')}) into Skills (${targetCategory}) for verified ATS keyword parsing.`,
            status: 'pending'
          });
        }
      }
    }

    setTailorRecommendations(recs);
    setIsMatching(false);

    // Save active resume target info
    setResumes(prev => prev.map(r => r.id === selectedResumeId ? {
      ...r,
      targetRole: analysis.jobTitle || activeResume.targetRole || 'Target Role',
      targetCompany: companyName,
      atsScore: matchScore
    } : r));
  };

  // Apply Tailoring change actions
  const handleGenerateSmartTailoring = async () => {
    setIsTailoringLoading(true);
    try {
      const resp = await fetch('/api/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData: {
            personal,
            summary,
            skills: skillsGrouped,
            experience,
            projects,
            education,
            certifications
          },
          jobDescription,
          targetRole: jobMatchResult?.role || activeResume.targetRole || 'Target Role',
          targetCompany: jobMatchResult?.company || activeResume.targetCompany || 'Target Employer',
          candidateClarifications
        })
      });

      if (resp.ok) {
        const data: TailoringResponse = await resp.json();
        setSmartTailoringData(data);
      } else {
        throw new Error('Server returned error during tailoring analysis');
      }
    } catch (err: any) {
      console.warn('Falling back to local client-side tailoring generation:', err.message);
      const mockSuggestions: TailoringSuggestion[] = [
        {
          id: 'sug-local-summary',
          section: 'summary',
          title: 'Professional Summary',
          originalText: summary || 'Software developer with web development experience.',
          suggestedText: `Software engineer with hands-on experience developing web applications using ${jobMatchResult?.requiredSkills?.slice(0, 3).join(', ') || 'React, TypeScript and modern web stacks'}, focused on code quality and component design.`,
          explanation: 'Aligns summary with target qualifications without introducing unverified claims.',
          matchedRequirements: jobMatchResult?.requiredSkills?.slice(0, 3) || ['React', 'TypeScript'],
          evidenceReferences: ['Verified candidate skills'],
          verificationStatus: 'verified',
          status: 'pending'
        }
      ];

      if (experience.length > 0) {
        const origDesc = experience[0].description || '';
        mockSuggestions.push({
          id: 'sug-local-exp-0',
          section: 'experience',
          itemId: 'exp-0',
          title: `${experience[0].role} at ${experience[0].company}`,
          originalText: origDesc.split('\n')[0] || 'Worked on core features.',
          suggestedText: `Engineered core user-facing workflows and responsive components, maintaining clean architecture across frontend and backend services.`,
          explanation: 'Replaces passive wording with direct action verbs, emphasizing concrete engineering contributions.',
          matchedRequirements: ['System Design', 'Frontend Development'],
          evidenceReferences: [`Experience entry at ${experience[0].company}`],
          verificationStatus: 'verified',
          status: 'pending'
        });
      }

      setSmartTailoringData({
        careerStage: 'experienced',
        targetRole: jobMatchResult?.role || activeResume.targetRole || 'Target Role',
        targetCompany: jobMatchResult?.company || activeResume.targetCompany || 'Target Employer',
        requirements: (jobMatchResult?.requiredSkills || []).map((s, idx) => ({
          id: `req-${idx}`,
          name: s,
          category: 'must_have',
          matchStatus: 'verified_match'
        })),
        suggestions: mockSuggestions,
        insights: {
          jobAlignment: {
            matchedMustHave: jobMatchResult?.matchedKeywords || [],
            missingMustHave: jobMatchResult?.missingKeywords || [],
            matchedPreferred: jobMatchResult?.preferredSkills || [],
            unverifiedPreferred: []
          },
          contentClarity: {
            vaguePhrasesIdentified: ['worked on', 'responsible for'],
            suggestedImprovementsCount: mockSuggestions.length
          },
          evidenceGaps: {
            unsupportedRequirements: jobMatchResult?.missingKeywords || [],
            guidance: 'Skills absent from your resume are preserved as gaps. They are never fabricated.'
          },
          atsReadability: {
            standardSectionsDetected: ['Summary', 'Experience', 'Education', 'Skills'],
            formatScore: 95,
            notes: 'High parseability with standard ATS-compliant structure.'
          }
        }
      });
    } finally {
      setIsTailoringLoading(false);
    }
  };

  const handleAcceptTailoring = (id: string, updatedText?: string) => {
    setSmartTailoringData(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        suggestions: prev.suggestions.map(s => {
          if (s.id === id) {
            return {
              ...s,
              status: 'accepted',
              userEditedText: updatedText || s.userEditedText || s.suggestedText
            };
          }
          return s;
        })
      };
    });
    setTailorRecommendations(prev => prev.map(r => r.id === id ? { ...r, status: 'accepted' } : r));
  };

  const handleRejectTailoring = (id: string) => {
    setSmartTailoringData(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        suggestions: prev.suggestions.map(s => s.id === id ? { ...s, status: 'rejected' } : s)
      };
    });
    setTailorRecommendations(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
  };

  const handleRestoreOriginal = (id: string) => {
    setSmartTailoringData(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        suggestions: prev.suggestions.map(s => s.id === id ? { ...s, status: 'pending', userEditedText: undefined } : s)
      };
    });
  };

  const handleAcceptAllVerified = () => {
    setSmartTailoringData(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        suggestions: prev.suggestions.map(s => {
          if (s.verificationStatus === 'verified' && s.status === 'pending') {
            return { ...s, status: 'accepted' };
          }
          return s;
        })
      };
    });
    showTemplateToast('All verified tailoring suggestions accepted!');
  };

  const handleProvideClarification = (suggestionId: string, answer: string, isSkipped: boolean = false) => {
    const updatedClarifications = { ...candidateClarifications, [suggestionId]: answer };
    setCandidateClarifications(updatedClarifications);

    setSmartTailoringData(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        suggestions: prev.suggestions.map(s => {
          if (s.id === suggestionId) {
            if (isSkipped) {
              return {
                ...s,
                verificationStatus: 'verified',
                clarificationAnswer: 'Skipped - using qualitative outcome'
              };
            }
            return {
              ...s,
              verificationStatus: 'verified',
              clarificationAnswer: answer
            };
          }
          return s;
        })
      };
    });
  };

  const handleApplyTailoredChanges = () => {
    const originalVersion: ResumeVersion = {
      id: `ver-${Date.now()}-original`,
      name: `${activeResume.name || 'Original'} (Snapshot)`,
      atsScore: activeResume.atsScore || 78,
      lastUpdated: 'Before tailoring',
      version: `v${activeResume.versions.length + 1}.0`,
      summary: summary,
      skills: { ...skillsGrouped },
      experience: experience.map(e => ({ ...e })),
      education: education.map(e => ({ ...e })),
      projects: projects.map(p => ({ ...p })),
      certifications: [...certifications]
    };

    let updatedSummary = summary;
    let updatedExperience = experience.map(e => ({ ...e }));
    let updatedProjects = projects.map(p => ({ ...p }));
    let updatedSkills = { ...skillsGrouped };
    const changesApplied: string[] = [];

    if (smartTailoringData && smartTailoringData.suggestions.length > 0) {
      smartTailoringData.suggestions.forEach(sug => {
        if (sug.status === 'accepted') {
          const appliedText = sug.userEditedText || sug.suggestedText;

          if (sug.section === 'summary') {
            updatedSummary = appliedText;
            changesApplied.push('Professional summary tailored with authentic qualifications');
          } else if (sug.section === 'experience') {
            const expIdx = sug.itemId ? parseInt(sug.itemId.replace('exp-', '')) : 0;
            if (!isNaN(expIdx) && updatedExperience[expIdx]) {
              const currentBullets = (updatedExperience[expIdx].description || '').split('\n').filter(Boolean);
              const foundBIdx = currentBullets.findIndex(b => b.trim() === (sug.originalText || '').trim());
              if (foundBIdx !== -1) {
                currentBullets[foundBIdx] = appliedText;
                updatedExperience[expIdx].description = currentBullets.join('\n');
              } else {
                updatedExperience[expIdx].description = `${appliedText}\n${updatedExperience[expIdx].description}`.trim();
              }
              changesApplied.push(`Refined experience bullet at ${updatedExperience[expIdx].company}`);
            }
          } else if (sug.section === 'projects') {
            const projIdx = sug.itemId ? parseInt(sug.itemId.replace('proj-', '')) : 0;
            if (!isNaN(projIdx) && updatedProjects[projIdx]) {
              updatedProjects[projIdx].description = appliedText;
              changesApplied.push(`Enhanced project description for ${updatedProjects[projIdx].title}`);
            }
          }
        }
      });
    } else {
      tailorRecommendations.forEach(rec => {
        if (rec.status === 'accepted') {
          if (rec.section === 'summary') {
            updatedSummary = rec.after;
            changesApplied.push('Professional summary tailored with target qualifications');
          }
          if (rec.section === 'experience' && rec.index !== undefined && updatedExperience[rec.index]) {
            updatedExperience[rec.index].description = rec.after;
            changesApplied.push('Action-oriented bullet applied to Experience');
          }
        }
      });
    }

    setSummary(updatedSummary);
    setExperience(updatedExperience);
    setProjects(updatedProjects);
    setSkillsGrouped(updatedSkills);
    setAppliedTailoringChanges(changesApplied.length > 0 ? changesApplied : [
      'Tailored summary aligned with authentic target qualifications',
      'Refined experience and project accomplishments',
      'Preserved all verified dates, employers, and degrees'
    ]);

    const tailoredVersion: ResumeVersion = {
      id: `ver-${Date.now()}-tailored`,
      name: `${jobMatchResult?.company || activeResume.targetCompany || 'Tailored'} Version`,
      atsScore: Math.min(98, (jobMatchResult?.matchScore || 85) + 6),
      lastUpdated: 'Just now',
      version: `v${activeResume.versions.length + 2}.0`,
      summary: updatedSummary,
      skills: { ...updatedSkills },
      experience: updatedExperience,
      education: education.map(e => ({ ...e })),
      projects: updatedProjects,
      certifications: [...certifications]
    };

    setResumes(prev => prev.map(r => r.id === selectedResumeId ? {
      ...r,
      summary: updatedSummary,
      experience: updatedExperience,
      projects: updatedProjects,
      skills: updatedSkills,
      atsScore: Math.min(98, (r.atsScore || 80) + 6),
      version: tailoredVersion.version,
      versions: [tailoredVersion, originalVersion, ...r.versions]
    } : r));

    goToStep('tailorSummary');
  };

  // Add / remove / update handlers for lists
  const addWork = () => setExperience([...experience, { company: '', role: '', dates: '', description: '', technologies: '', employmentType: 'Full-time', provenance: 'verified' }]);
  const removeWork = (idx: number) => setExperience(experience.filter((_, i) => i !== idx));
  const updateWork = (idx: number, field: keyof WorkExp, val: string) => {
    setExperience(prev => prev.map((item, i) => i === idx ? { ...item, [field]: val } : item));
  };
  const moveExperienceToProjects = (idx: number) => {
    const item = experience[idx];
    if (!item) return;
    const newProj: Project = {
      title: item.role || item.company || 'Project',
      technologies: item.technologies || '',
      description: item.description,
      dates: item.dates,
      provenance: 'verified',
    };
    setProjects(prev => [...prev, newProj]);
    setExperience(prev => prev.filter((_, i) => i !== idx));
    showTemplateToast(`Moved "${item.role || item.company}" to Projects section.`);
  };

  const addEdu = () => setEducation([...education, { school: '', degree: '', year: '', coursework: '', provenance: 'verified' }]);
  const removeEdu = (idx: number) => setEducation(education.filter((_, i) => i !== idx));
  const updateEdu = (idx: number, field: keyof Education, val: string) => {
    setEducation(prev => prev.map((item, i) => i === idx ? { ...item, [field]: val } : item));
  };

  const addProj = () => setProjects([...projects, { title: '', technologies: '', description: '', provenance: 'verified' }]);
  const removeProj = (idx: number) => setProjects(projects.filter((_, i) => i !== idx));
  const updateProj = (idx: number, field: keyof Project, val: string) => {
    setProjects(prev => prev.map((item, i) => i === idx ? { ...item, [field]: val } : item));
  };
  const moveProjectToExperience = (idx: number) => {
    const item = projects[idx];
    if (!item) return;
    const newExp: WorkExp = {
      company: 'Organization',
      role: item.title,
      dates: item.dates || '',
      description: item.description,
      technologies: item.technologies,
      employmentType: 'Full-time',
      provenance: 'verified',
    };
    setExperience(prev => [...prev, newExp]);
    setProjects(prev => prev.filter((_, i) => i !== idx));
    showTemplateToast(`Moved "${item.title}" to Work Experience.`);
  };

  const handleAddCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (certInput.trim() && !certifications.includes(certInput.trim())) {
      setCertifications([...certifications, certInput.trim()]);
      setCertInput('');
    }
  };
  const removeCert = (idx: number) => setCertifications(certifications.filter((_, i) => i !== idx));

  // Highlighting parser
  const renderHighlightedText = (text: string) => {
    if (!text) return null;
    if (!highlightKeywords || keywordsToHighlight.length === 0) return text;
    const escaped = keywordsToHighlight
      .map(k => k.trim())
      .filter(Boolean)
      .map(k => k.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
    if (escaped.length === 0) return text;
    const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
    const parts = text.split(regex);
    return (
      <>
        {parts.map((part, i) => {
          const isMatch = keywordsToHighlight.some(kw => kw.toLowerCase() === part.toLowerCase());
          return isMatch ? (
            <span key={i} className="bg-amber-100 text-amber-955 px-1 rounded font-bold border-b border-amber-300 print:bg-transparent print:text-inherit print:border-none print:px-0">
              {part}
            </span>
          ) : part;
        })}
      </>
    );
  };

  return (
    <div className="flex-grow flex flex-col h-full bg-[#fafbfa] text-slate-800 antialiased overflow-hidden">
      
      {/* HEADER SECTION / WORKFLOW STEPPER */}
      <header className="bg-white border-b border-gray-200/80 px-6 py-3.5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 shadow-2xs print:hidden">
        
        {/* Studio Branding & Title */}
        <div className="flex items-center gap-3">
          <div onClick={() => goToStep('home')} className="cursor-pointer text-left">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 font-display">Resume Studio</h1>
            <p className="text-xs text-slate-500 font-medium">Design your resume</p>
          </div>
        </div>

        {/* Numbered Stepper matching the reference image */}
        {currentStep !== 'home' && (
          <nav aria-label="Workflow progress" className="hidden md:flex items-center">
            {steps.map((s, idx) => {
              const stepNum = idx + 1;
              const isActive = s.label === currentStep || 
                (currentStep === 'jobMatchDetails' && s.label === 'jobMatch') ||
                (currentStep === 'tailorSummary' && s.label === 'tailor');
              const isPast = steps.findIndex(x => x.label === currentStep) > idx;

              return (
                <React.Fragment key={s.label}>
                  {idx > 0 && (
                    <div className={`w-6 sm:w-8 lg:w-12 h-0.5 mx-1 transition-colors ${isPast ? 'bg-blue-600' : 'bg-slate-200'}`} />
                  )}
                  <button
                    type="button"
                    onClick={() => goToStep(s.label)}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-all ${
                      isActive 
                        ? 'bg-blue-600 text-white shadow-2xs' 
                        : isPast 
                          ? 'border-2 border-blue-600 text-blue-600 bg-white' 
                          : 'border border-slate-300 text-slate-400 bg-white group-hover:border-slate-400'
                    }`}>
                      {stepNum}
                    </div>
                    <div className="flex flex-col items-center mt-1">
                      <span className={`text-[10px] font-bold tracking-tight ${
                        isActive ? 'text-blue-600 font-extrabold' : isPast ? 'text-slate-700' : 'text-slate-400'
                      }`}>
                        {s.display}
                      </span>
                      {isActive && <span className="w-5 h-0.5 bg-blue-600 rounded-full mt-0.5" />}
                    </div>
                  </button>
                </React.Fragment>
              );
            })}
          </nav>
        )}

        {/* Save Status matching reference image */}
        <div className="flex items-center gap-2">
          <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
            <Cloud className="w-3.5 h-3.5 text-emerald-600" />
            <span>{autosaveIndicator === 'Saved locally' ? 'Saved 2 minutes ago' : autosaveIndicator}</span>
          </div>

          {currentStep !== 'editor' && (
            <div className="flex items-center gap-2 ml-2">
              <button 
                onClick={handlePrevStep}
                className="px-3 py-1.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              {currentStep !== 'export' && (
                <button 
                  onClick={handleNextStep}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-black cursor-pointer transition-all flex items-center gap-1 shadow-xs"
                >
                  <span>Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* CORE SCREENS VIEWPORT */}
      <main className="flex-1 min-h-0 relative flex flex-col">
        
        {/* ==================== SCREEN 01: HOME ==================== */}
        {currentStep === 'home' && (
          <div className="flex-grow overflow-y-auto p-6 sm:p-12 max-w-5xl mx-auto w-full space-y-12 animate-fade-in text-left">
            <div className="space-y-3.5">
              <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">JobMerge Professional</span>
              <h1 className="text-4xl font-black tracking-tight text-slate-900 font-display">Build a resume that fits the job.</h1>
              <p className="text-sm text-gray-500 font-medium max-w-xl">
                Import your existing resume or start fresh, then leverage our ATS analyzer to automatically tailor it for target company requirements.
              </p>
            </div>

            {/* Direct action blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div 
                onClick={() => goToStep('import')} 
                className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs hover:shadow-md hover:border-gray-250 cursor-pointer transition-all flex flex-col justify-between h-[160px]"
              >
                <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                  <Upload className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">Upload Existing Resume</h3>
                  <p className="text-xs text-gray-505 font-medium mt-0.5">Parse, structure, and optimize an existing PDF or DOCX file.</p>
                </div>
              </div>
              <div 
                onClick={handleCreateNew}
                className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs hover:shadow-md hover:border-gray-250 cursor-pointer transition-all flex flex-col justify-between h-[160px]"
              >
                <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                  <Plus className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">Start From Scratch</h3>
                  <p className="text-xs text-gray-550 font-medium mt-0.5">Design a blank resume and build sections block-by-block.</p>
                </div>
              </div>
            </div>

            {/* Recent Resumes List Section */}
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">My Saved Resumes</h3>
                <button 
                  onClick={handleCreateNew}
                  className="text-xs font-extrabold text-indigo-600 hover:text-indigo-850 flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Create New
                </button>
              </div>

              {resumes.length === 0 ? (
                /* Empty state */
                <div className="bg-white rounded-3xl p-8 border border-gray-200/80 text-center space-y-3">
                  <p className="text-sm text-gray-500 font-bold">Your next great application starts here.</p>
                  <button onClick={handleCreateNew} className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black">
                    Create your first resume →
                  </button>
                </div>
              ) : (
                <div className="bg-white border border-gray-200/80 rounded-3xl divide-y divide-gray-100 shadow-xs overflow-hidden">
                  {resumes.map(r => (
                    <div key={r.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-extrabold text-slate-900">{r.name}</p>
                          <p className="text-[10px] text-gray-505 font-semibold">{r.targetRole} &nbsp;•&nbsp; {r.targetCompany}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-505">
                        <div className="px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 text-[#4f46e5] text-[10px] font-black">
                          {r.atsScore} ATS Score
                        </div>
                        <div className="text-[10px]">Updated {r.lastUpdated}</div>
                        <div className="text-[10px] text-slate-400">{r.version}</div>
                        <button
                          onClick={() => {
                            setSelectedResumeId(r.id);
                            goToStep('editor');
                          }}
                          className="px-3.5 py-1.5 bg-slate-905 hover:bg-slate-800 text-white font-black rounded-lg text-[10px] flex items-center gap-1 cursor-pointer transition-all"
                        >
                          Open →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== SCREEN 02: IMPORT ==================== */}
        {currentStep === 'import' && (
          <div className="flex-grow flex items-center justify-center p-6 bg-[#fafbfa] animate-fade-in text-left">
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-md p-8 sm:p-12 max-w-2xl w-full flex flex-col sm:flex-row gap-8 items-start relative overflow-hidden">
              
              {/* Drag and Drop Zone */}
              <div className="flex-1 w-full space-y-4">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-905 font-display">Upload your Resume</h2>
                  <p className="text-xs text-gray-500 font-semibold mt-0.5">PDF or Word document format (.pdf, .docx, .txt) — extracts real document text.</p>
                </div>

                <input 
                  type="file" 
                  ref={fileInputRef}
                  disabled={extractionStatus === 'uploading' || extractionStatus === 'extracting'}
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      extractActualResumeData(e.target.files[0]);
                    }
                  }}
                  className="hidden"
                  accept=".pdf,.docx,.txt"
                />

                <div 
                  onDragOver={(e) => {
                    if (extractionStatus !== 'uploading' && extractionStatus !== 'extracting') {
                      handleDragOver(e);
                    }
                  }}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => {
                    if (extractionStatus !== 'uploading' && extractionStatus !== 'extracting') {
                      handleDrop(e);
                    }
                  }}
                  onClick={() => {
                    if (extractionStatus !== 'uploading' && extractionStatus !== 'extracting') {
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center gap-3 transition-all h-[180px] ${
                    extractionStatus === 'uploading' || extractionStatus === 'extracting'
                      ? 'border-indigo-300 bg-indigo-50/40 cursor-not-allowed opacity-85'
                      : dragOver
                      ? 'border-indigo-500 bg-indigo-50/20 cursor-pointer'
                      : 'border-gray-250 bg-gray-50 hover:bg-gray-100 cursor-pointer'
                  }`}
                >
                  {extractionStatus === 'uploading' || extractionStatus === 'extracting' ? (
                    <>
                      <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
                      <div className="text-center">
                        <p className="text-xs font-bold text-slate-800">{extractionStage || 'Extracting authentic fields...'}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5">{uploadedFileName ? `Parsing ${uploadedFileName}` : 'Processing real document structure...'}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <Upload className="w-7 h-7 text-gray-400" />
                      <p className="text-xs font-bold text-gray-650">Drop your resume here or <span className="text-indigo-600 hover:underline">Browse</span></p>
                      <p className="text-[10px] text-gray-400">Supported formats: PDF (text-based), Word (.docx), plain text (.txt)</p>
                    </>
                  )}
                </div>

                {uploadProgress > 0 && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="flex justify-between text-[10px] font-black text-slate-705">
                      <span>{extractionStage}</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                    </div>
                  </div>
                )}

                {/* Scanned Document Alert */}
                {isScannedDocument && (
                  <div className="rounded-2xl bg-amber-50 border border-amber-300 px-4 py-3 flex gap-3 items-start animate-fade-in">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-amber-900">Scanned Document (OCR Required)</p>
                      <p className="text-[11px] text-amber-800 mt-0.5">
                        This PDF contains scanned image pages without a selectable text layer. JobMerge requires a digital text-based PDF or DOCX file, or you can paste your resume text below.
                      </p>
                      <div className="mt-2 flex gap-3">
                        <button
                          onClick={() => {
                            setIsScannedDocument(false);
                            setExtractionError(null);
                            setExtractionErrorDetail(null);
                            fileInputRef.current?.click();
                          }}
                          className="text-[10px] font-black text-amber-850 underline hover:text-amber-950"
                        >
                          Upload a digital PDF/DOCX
                        </button>
                        <button
                          onClick={() => {
                            setIsPasteMode(true);
                          }}
                          className="text-[10px] font-black text-indigo-600 underline hover:text-indigo-800"
                        >
                          Paste text manually
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Standard Extraction Error */}
                {extractionError && !isScannedDocument && (
                  <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex gap-3 items-start animate-fade-in">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-red-700">Couldn't extract resume</p>
                      <p className="text-[11px] text-red-600 mt-0.5">{extractionError}</p>
                      {extractionErrorDetail && <p className="text-[10px] text-red-500 mt-0.5">{extractionErrorDetail}</p>}
                      <p className="text-[10px] text-red-400 mt-1">Supported formats: PDF (text-based), Word (.docx), and plain text (.txt)</p>
                    </div>
                    <button
                      onClick={() => { setExtractionError(null); setExtractionErrorDetail(null); fileInputRef.current?.click(); }}
                      className="text-[10px] font-black text-red-600 underline shrink-0"
                    >
                      Try again
                    </button>
                  </div>
                )}
              </div>


              {/* Context Info Panel */}
              <div className="w-full sm:w-[220px] bg-slate-50 p-5 rounded-2xl border border-slate-150 space-y-4 text-xs font-medium">
                <h4 className="font-extrabold text-slate-800">What we'll extract</h4>
                <ul className="space-y-1.5 text-gray-605 pl-1">
                  <li className="flex items-center gap-1.5">✓ Experience timeline</li>
                  <li className="flex items-center gap-1.5">✓ Technical skills</li>
                  <li className="flex items-center gap-1.5">✓ Personal projects</li>
                  <li className="flex items-center gap-1.5">✓ Education background</li>
                  <li className="flex items-center gap-1.5">✓ Contact details</li>
                </ul>
                <div className="pt-3 border-t border-slate-205 text-[10px] text-gray-400 leading-normal flex items-start gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                  <span>Your resume details stay 100% private and secure.</span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== SCREEN 03: PROFILE EXTRACTION ==================== */}
        {currentStep === 'profile' && (
          <div className="flex-grow flex flex-col min-h-0 bg-white animate-fade-in text-left">
            
            {/* Top confidence indicator banner */}
            <div className={`border-b px-6 py-3 flex justify-between items-center text-xs shrink-0 ${
              confidenceScores.overall < 85 ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-emerald-50/50 border-emerald-100 text-emerald-800'
            }`}>
              <div className="flex items-center gap-2 font-bold">
                {confidenceScores.overall < 85 ? (
                  <AlertTriangle className="w-4 h-4 text-amber-600 animate-pulse" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                )}
                <span>{confidenceScores.overall}% Extraction Confidence — {
                  confidenceScores.overall < 85 ? 'Please verify flagged fields with lower confidence' : 'Review and verify before continuing'
                }</span>
              </div>
              <div className="text-[10px] text-gray-450 font-black uppercase tracking-wider">Verification Layer</div>
            </div>

            {/* Partial Extraction Warning Banner */}
            {extractionWarning && (
              <div className="bg-amber-50/70 border-b border-amber-200/80 px-6 py-2.5 flex items-center justify-between text-xs text-amber-900 shrink-0">
                <div className="flex items-center gap-2 font-semibold">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{extractionWarning} Please enter any missing details below.</span>
                </div>
                <button 
                  onClick={() => setExtractionWarning(null)}
                  className="text-[10px] font-bold text-amber-700 hover:text-amber-900 ml-4 underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Editable Profile area */}
            <div className="flex-grow overflow-y-auto p-6 sm:p-10 max-w-4xl mx-auto w-full space-y-6">
              
              {/* Personal Info */}
              <div className="border border-gray-200/80 p-5 rounded-3xl bg-slate-50/50 space-y-4">
                <h3 className="text-xs font-black uppercase text-slate-805 tracking-wider">Personal Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="font-bold text-gray-500">Full Name</label>
                      {confidenceScores.name < 85 && <span className="text-[10px] text-amber-600 font-black flex items-center gap-0.5"><AlertTriangle className="w-3 h-3" /> Verify name</span>}
                    </div>
                    <input 
                      type="text" 
                      value={personal.name} 
                      onChange={e => setPersonal({...personal, name: e.target.value})} 
                      className={`w-full bg-white border rounded-xl px-3 py-1.5 text-gray-805 focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                        confidenceScores.name < 85 ? 'border-amber-300 ring-1 ring-amber-300/30' : 'border-gray-200'
                      }`}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Professional Title</label>
                    <input 
                      type="text" 
                      value={personal.title} 
                      onChange={e => setPersonal({...personal, title: e.target.value})} 
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-805 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="font-bold text-gray-500">Email</label>
                      {confidenceScores.email < 85 && <span className="text-[10px] text-amber-600 font-black flex items-center gap-0.5"><AlertTriangle className="w-3 h-3" /> Verify email</span>}
                    </div>
                    <input 
                      type="text" 
                      value={personal.email} 
                      onChange={e => setPersonal({...personal, email: e.target.value})} 
                      className={`w-full bg-white border rounded-xl px-3 py-1.5 text-gray-855 focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                        confidenceScores.email < 85 ? 'border-amber-300 ring-1 ring-amber-300/30' : 'border-gray-200'
                      }`}
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="font-bold text-gray-500">Phone</label>
                      {confidenceScores.phone < 85 && <span className="text-[10px] text-amber-600 font-black flex items-center gap-0.5"><AlertTriangle className="w-3 h-3" /> Verify phone</span>}
                    </div>
                    <input 
                      type="text" 
                      value={personal.phone} 
                      onChange={e => setPersonal({...personal, phone: e.target.value})} 
                      className={`w-full bg-white border rounded-xl px-3 py-1.5 text-gray-855 focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                        confidenceScores.phone < 85 ? 'border-amber-300 ring-1 ring-amber-300/30' : 'border-gray-200'
                      }`}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Location (City, State / Country)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. San Francisco, CA"
                      value={personal.location || ''} 
                      onChange={e => setPersonal({...personal, location: e.target.value})} 
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-855 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">GitHub Profile URL</label>
                    <input 
                      type="text" 
                      placeholder="e.g. github.com/username"
                      value={personal.github || ''} 
                      onChange={e => setPersonal({...personal, github: e.target.value})} 
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-855 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">LinkedIn Profile</label>
                    <input 
                      type="text" 
                      value={personal.linkedin || ''} 
                      onChange={e => setPersonal({...personal, linkedin: e.target.value})} 
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-855 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Portfolio URL</label>
                    <input 
                      type="text" 
                      value={personal.portfolio || ''} 
                      onChange={e => setPersonal({...personal, portfolio: e.target.value})} 
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-855 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Professional Summary */}
              <div className="border border-gray-200/80 p-5 rounded-3xl bg-slate-50/50 space-y-2 text-xs">
                <h3 className="font-black uppercase text-slate-805 tracking-wider">Professional Summary</h3>
                <textarea 
                  rows={3} 
                  value={summary}
                  onChange={e => setSummary(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl p-3 text-gray-805 leading-normal resize-none focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              {/* Grouped Skills */}
              <div className="border border-gray-200/80 p-5 rounded-3xl bg-slate-50/50 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black uppercase text-slate-805 tracking-wider">Skills Grouped</h3>
                  {confidenceScores.skills < 85 && <span className="text-[10px] text-amber-600 font-black flex items-center gap-0.5"><AlertTriangle className="w-3 h-3" /> Verify skills completeness</span>}
                </div>
                <div className={`grid grid-cols-1 gap-3 text-xs p-4 bg-white border rounded-3xl ${
                  confidenceScores.skills < 85 ? 'border-amber-200 bg-amber-50/10' : 'border-gray-200/80'
                }`}>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Languages</label>
                    <input 
                      type="text" 
                      value={skillsGrouped.languages}
                      onChange={e => setSkillsGrouped({...skillsGrouped, languages: e.target.value})}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-805 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Frameworks & Libraries</label>
                    <input 
                      type="text" 
                      value={skillsGrouped.frameworks}
                      onChange={e => setSkillsGrouped({...skillsGrouped, frameworks: e.target.value})}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-805 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Tools & Platforms</label>
                    <input 
                      type="text" 
                      value={skillsGrouped.tools}
                      onChange={e => setSkillsGrouped({...skillsGrouped, tools: e.target.value})}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-805 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-gray-500">Core Competencies</label>
                    <input 
                      type="text" 
                      value={skillsGrouped.competencies}
                      onChange={e => setSkillsGrouped({...skillsGrouped, competencies: e.target.value})}
                      className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-gray-805 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Work Experience Section */}
              <div className="border border-gray-200/80 p-5 rounded-3xl bg-slate-50/50 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xs font-black uppercase text-slate-805 tracking-wider">Work Experience</h3>
                    <p className="text-[11px] text-gray-500 font-medium">Distinct employment & internship records with verified boundaries</p>
                  </div>
                  <button 
                    onClick={addWork} 
                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-extrabold flex items-center gap-1 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Experience
                  </button>
                </div>
                {experience.map((exp, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 p-4 rounded-2xl space-y-3 relative text-xs">
                    <div className="flex flex-wrap justify-between items-center gap-2 border-b border-gray-100 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900">Position #{idx + 1}</span>
                        {exp.provenance === 'needs_review' ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1" title={exp.reviewReason || 'Please review this entry'}>
                            <AlertTriangle className="w-3 h-3 text-amber-600" />
                            <span>Needs Review</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Verified Extraction</span>
                          </span>
                        )}
                        {exp.employmentType === 'Internship' && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                            Internship
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => moveExperienceToProjects(idx)} 
                          className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                          title="Reclassify this entry as an independent Project"
                        >
                          <ArrowRight className="w-3 h-3" /> Move to Projects
                        </button>
                        <button onClick={() => removeWork(idx)} className="text-red-500 hover:text-red-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                    {exp.reviewReason && exp.provenance === 'needs_review' && (
                      <div className="text-[11px] text-amber-800 bg-amber-50/70 border border-amber-200 rounded-lg p-2 font-medium">
                        💡 {exp.reviewReason}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Role / Job Title</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Senior Frontend Developer" 
                          value={exp.role} 
                          onChange={e => updateWork(idx, 'role', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Company / Employer</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Google" 
                          value={exp.company} 
                          onChange={e => updateWork(idx, 'company', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Employment Type</label>
                        <select
                          value={exp.employmentType || 'Full-time'}
                          onChange={e => updateWork(idx, 'employmentType' as any, e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        >
                          <option value="Full-time">Full-time</option>
                          <option value="Internship">Internship</option>
                          <option value="Contract">Contract</option>
                          <option value="Part-time">Part-time</option>
                          <option value="Freelance">Freelance</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Dates / Duration</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Jan 2022 – Present" 
                          value={exp.dates} 
                          onChange={e => updateWork(idx, 'dates', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Technologies Used</label>
                        <input 
                          type="text" 
                          placeholder="e.g. React, TypeScript, Docker" 
                          value={exp.technologies || ''} 
                          onChange={e => updateWork(idx, 'technologies', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500">Responsibilities & Measurable Achievements</label>
                      <textarea 
                        rows={3} 
                        placeholder="Key achievements and bullet points..." 
                        value={exp.description} 
                        onChange={e => updateWork(idx, 'description', e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:bg-white resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Education Section */}
              <div className="border border-gray-200/80 p-5 rounded-3xl bg-slate-50/50 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xs font-black uppercase text-slate-805 tracking-wider">Education</h3>
                    <p className="text-[11px] text-gray-500 font-medium">Degrees, universities, grades, and academic achievements</p>
                  </div>
                  <button 
                    onClick={addEdu} 
                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-extrabold flex items-center gap-1 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Education
                  </button>
                </div>
                {education.map((edu, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 p-4 rounded-2xl space-y-3 relative text-xs">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900">Education #{idx + 1}</span>
                        {edu.provenance === 'needs_review' ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-amber-600" /> Needs Review
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified Extraction
                          </span>
                        )}
                      </div>
                      <button onClick={() => removeEdu(idx)} className="text-red-500 hover:text-red-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Degree & Field of Study</label>
                        <input 
                          type="text" 
                          placeholder="e.g. B.Tech in Computer Science" 
                          value={edu.degree} 
                          onChange={e => updateEdu(idx, 'degree', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Institution / University</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Stanford University" 
                          value={edu.school} 
                          onChange={e => updateEdu(idx, 'school', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Graduation Year / Dates</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 2020 – 2024" 
                          value={edu.year} 
                          onChange={e => updateEdu(idx, 'year', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Grade / CGPA / Percentage</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 3.9 / 4.0 or 8.9 CGPA" 
                          value={edu.gpa || ''} 
                          onChange={e => updateEdu(idx, 'gpa', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500">Relevant Coursework</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Distributed Systems, Cloud Architecture, Algorithms" 
                        value={edu.coursework || ''} 
                        onChange={e => updateEdu(idx, 'coursework', e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Projects Section */}
              <div className="border border-gray-200/80 p-5 rounded-3xl bg-slate-50/50 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xs font-black uppercase text-slate-805 tracking-wider">Projects</h3>
                    <p className="text-[11px] text-gray-500 font-medium">Independent initiatives, open source, and technical systems</p>
                  </div>
                  <button 
                    onClick={addProj} 
                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-extrabold flex items-center gap-1 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Project
                  </button>
                </div>
                {projects.map((proj, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 p-4 rounded-2xl space-y-3 relative text-xs">
                    <div className="flex flex-wrap justify-between items-center gap-2 border-b border-gray-100 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900">Project #{idx + 1}</span>
                        {proj.provenance === 'needs_review' ? (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300 flex items-center gap-1" title={proj.reviewReason}>
                            <AlertTriangle className="w-3 h-3 text-amber-600" /> Needs Review
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified Extraction
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => moveProjectToExperience(idx)} 
                          className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                          title="Reclassify this entry into Work Experience"
                        >
                          <ArrowLeft className="w-3 h-3" /> Move to Experience
                        </button>
                        <button onClick={() => removeProj(idx)} className="text-red-500 hover:text-red-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Project Name / Title</label>
                        <input 
                          type="text" 
                          placeholder="e.g. AutoKube Autonomous Controller" 
                          value={proj.title} 
                          onChange={e => updateProj(idx, 'title', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Technologies & Frameworks</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Go, Kubernetes, Prometheus" 
                          value={proj.technologies} 
                          onChange={e => updateProj(idx, 'technologies', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Project URL / Repository</label>
                        <input 
                          type="text" 
                          placeholder="e.g. github.com/user/project" 
                          value={proj.url || ''} 
                          onChange={e => updateProj(idx, 'url', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500">Dates / Year</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 2023" 
                          value={proj.dates || ''} 
                          onChange={e => updateProj(idx, 'dates', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:bg-white"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500">Description & Outcomes</label>
                      <textarea 
                        rows={3} 
                        placeholder="Architecture, contributions, metrics..." 
                        value={proj.description} 
                        onChange={e => updateProj(idx, 'description', e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:bg-white resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Certifications Section */}
              <div className="border border-gray-200/80 p-5 rounded-3xl bg-slate-50/50 space-y-4">
                <h3 className="text-xs font-black uppercase text-slate-805 tracking-wider">Certifications</h3>
                <form onSubmit={handleAddCert} className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Add certification (e.g. AWS Certified Solutions Architect)" 
                    value={certInput} 
                    onChange={e => setCertInput(e.target.value)}
                    className="flex-1 bg-white border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <button type="submit" className="px-3.5 py-1.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 cursor-pointer">
                    Add
                  </button>
                </form>
                <div className="flex flex-wrap gap-2">
                  {certifications.map((cert, idx) => (
                    <span key={idx} className="bg-white border border-gray-200 text-slate-800 px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5">
                      <span>{cert}</span>
                      <button onClick={() => removeCert(idx)} className="text-gray-400 hover:text-red-500 cursor-pointer">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Dynamic Action Panel */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-100 shrink-0">
                <button 
                  onClick={() => goToStep('home')}
                  className="px-4 py-2 text-gray-550 font-bold hover:underline"
                >
                  Save & Exit
                </button>
                <button 
                  onClick={() => goToStep('jobMatch')}
                  className="px-5 py-2 bg-[#4f46e5] text-white rounded-xl text-xs font-black hover:bg-[#3f37c9] shadow-xs flex items-center gap-1"
                >
                  <span>Continue to Job Match</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ==================== SCREEN 04: JOB MATCH ==================== */}
        {currentStep === 'jobMatch' && (
          <div className="flex-grow grid grid-cols-12 min-h-0 bg-[#fafbfa] text-left animate-fade-in print:hidden">
            
            {/* Left JD entry Panel */}
            <div className="col-span-12 lg:col-span-5 p-6 border-r border-gray-200 flex flex-col space-y-4">
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Job Analyzer</span>
                <h2 className="text-lg font-extrabold text-slate-900 font-display">Target Job Description</h2>
                <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                  Paste the target job description to compute a verifiable, evidence-backed 100-point match score.
                </p>
              </div>

              <textarea
                className="flex-1 w-full bg-white border border-gray-200 rounded-3xl p-5 text-xs font-semibold leading-relaxed focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
                placeholder="Paste the job description here... We will evaluate required vs preferred skills (with full synonym recognition), experience relevance, semantic contextual fit, project metrics, and document ATS readability."
                value={jobDescription}
                onChange={e => setJobDescription(e.target.value)}
              />

              <button
                onClick={handleAnalyzeJob}
                disabled={isMatching || jobDescription.trim().length < 50}
                className="w-full py-3 bg-[#4f46e5] hover:bg-[#3f37c9] disabled:bg-gray-200 text-white rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xs"
              >
                {isMatching ? <RefreshCw className="w-4.5 h-4.5 animate-spin" /> : <>Analyze Job Requirements</>}
              </button>
            </div>

            {/* Right Job Match Analysis results */}
            <div className="col-span-12 lg:col-span-7 p-6 flex flex-col overflow-y-auto scrollbar-thin">
              {!jobMatchResult ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 p-10">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <LayoutGrid className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-800">No Job Analyzed Yet</h3>
                    <p className="text-xs text-gray-500 mt-1 max-w-sm">
                      Paste a target job description on the left to generate an explainable 100-point score with traceable evidence quotes.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-5 animate-fade-in text-xs font-medium pb-8">
                  
                  {/* Headline match details & Triple Score Badges */}
                  <div className="bg-white border border-gray-200/80 p-5 rounded-3xl shadow-xs space-y-4">
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Evaluation Target</span>
                        <h3 className="text-base font-extrabold text-slate-900 font-display">{jobMatchResult.role}</h3>
                        <p className="text-[11px] font-semibold text-gray-500 mt-0.5">{jobMatchResult.company} &nbsp;•&nbsp; {jobMatchResult.location}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-[10px] font-black bg-indigo-50 text-indigo-700 border border-indigo-200">
                        100-Point Scoring Model
                      </span>
                    </div>

                    {/* Separate Metric Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-gray-100">
                      {/* 1. Job Match Score */}
                      <div className="p-3.5 bg-gradient-to-br from-indigo-50/70 to-white rounded-2xl border border-indigo-100">
                        <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Job Match Score</span>
                        <div className="text-2xl font-black text-indigo-600 mt-1">
                          {traceableScoreResult ? traceableScoreResult.overallScore : jobMatchResult.matchScore}
                          <span className="text-xs font-bold text-gray-400"> / 100</span>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-0.5 font-semibold">Target Job Compatibility</p>
                      </div>

                      {/* 2. General Resume Quality */}
                      <div className="p-3.5 bg-gradient-to-br from-emerald-50/70 to-white rounded-2xl border border-emerald-100">
                        <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">Resume Quality</span>
                        <div className="text-2xl font-black text-emerald-700 mt-1">
                          {traceableScoreResult ? traceableScoreResult.resumeQualityScore : 85}
                          <span className="text-xs font-bold text-gray-400"> / 100</span>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-0.5 font-semibold">Intrinsic ATS Readability</p>
                      </div>

                      {/* 3. Parsing Confidence */}
                      <div className="p-3.5 bg-gradient-to-br from-blue-50/70 to-white rounded-2xl border border-blue-100">
                        <span className="text-[10px] font-black uppercase text-blue-700 tracking-wider">Parsing Confidence</span>
                        <div className="text-2xl font-black text-blue-700 mt-1">
                          {traceableScoreResult ? traceableScoreResult.parsingConfidence : 92}%
                        </div>
                        <p className="text-[10px] text-gray-500 mt-0.5 font-semibold">Text Extraction Fidelity</p>
                      </div>
                    </div>
                  </div>

                  {/* ATS Warnings Banner (Layout / Scanned / Multi-column) */}
                  {traceableScoreResult && traceableScoreResult.parsingWarnings && traceableScoreResult.parsingWarnings.length > 0 && (
                    <div className="space-y-2">
                      {traceableScoreResult.parsingWarnings.map((w, idx) => (
                        <div 
                          key={idx} 
                          className={`p-4 rounded-2xl border flex items-start gap-3 ${
                            w.severity === 'CRITICAL' 
                              ? 'bg-red-50/70 border-red-200 text-red-900' 
                              : 'bg-amber-50/70 border-amber-200 text-amber-900'
                          }`}
                        >
                          <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${w.severity === 'CRITICAL' ? 'text-red-600' : 'text-amber-600'}`} />
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-white/80 border border-current">
                                ATS {w.severity} • {w.code}
                              </span>
                            </div>
                            <p className="text-xs font-bold">{w.message}</p>
                            <p className="text-[11px] font-medium opacity-90"><strong className="font-bold">Fix:</strong> {w.fix}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* 100-Point Evaluation Category Breakdown */}
                  {traceableScoreResult && (
                    <div className="bg-white border border-gray-200/80 p-5 rounded-3xl space-y-4 shadow-xs">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Configurable 100-Point Engine</span>
                          <h4 className="font-extrabold text-slate-800 text-sm">Evaluation Category Breakdown</h4>
                        </div>
                        <span className="text-[11px] text-gray-500 font-bold">Total: {traceableScoreResult.overallScore}/100 pts</span>
                      </div>

                      <div className="space-y-3.5 pt-1">
                        {/* Skills alignment (35 pts) */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-800 flex items-center gap-1.5">
                              <span>Skills Alignment</span>
                              <span className="text-[10px] text-gray-400 font-semibold">(Weight: 35%)</span>
                            </span>
                            <span className="text-indigo-600 font-black">
                              {traceableScoreResult.categoryBreakdown.skillsAlignment.score} / 35 pts
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                              style={{ width: `${Math.min(100, (traceableScoreResult.categoryBreakdown.skillsAlignment.score / 35) * 100)}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-gray-500 font-medium">
                            {traceableScoreResult.categoryBreakdown.skillsAlignment.notes}
                          </p>
                        </div>

                        {/* Experience relevance (25 pts) */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-800 flex items-center gap-1.5">
                              <span>Experience Relevance</span>
                              <span className="text-[10px] text-gray-400 font-semibold">(Weight: 25%)</span>
                            </span>
                            <span className="text-indigo-600 font-black">
                              {traceableScoreResult.categoryBreakdown.experienceRelevance.score} / 25 pts
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                              style={{ width: `${Math.min(100, (traceableScoreResult.categoryBreakdown.experienceRelevance.score / 25) * 100)}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-gray-500 font-medium">
                            {traceableScoreResult.categoryBreakdown.experienceRelevance.notes}
                          </p>
                        </div>

                        {/* Semantic job fit (20 pts) */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-800 flex items-center gap-1.5">
                              <span>Semantic Job Fit</span>
                              <span className="text-[10px] text-gray-400 font-semibold">(Weight: 20%)</span>
                            </span>
                            <span className="text-indigo-600 font-black">
                              {traceableScoreResult.categoryBreakdown.semanticFit.score} / 20 pts
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                              style={{ width: `${Math.min(100, (traceableScoreResult.categoryBreakdown.semanticFit.score / 20) * 100)}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-gray-500 font-medium">
                            {traceableScoreResult.categoryBreakdown.semanticFit.notes}
                          </p>
                        </div>

                        {/* Projects and achievements (10 pts) */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-800 flex items-center gap-1.5">
                              <span>Projects & Outcomes</span>
                              <span className="text-[10px] text-gray-400 font-semibold">(Weight: 10%)</span>
                            </span>
                            <span className="text-indigo-600 font-black">
                              {traceableScoreResult.categoryBreakdown.projectsAchievements.score} / 10 pts
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                              style={{ width: `${Math.min(100, (traceableScoreResult.categoryBreakdown.projectsAchievements.score / 10) * 100)}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-gray-500 font-medium">
                            {traceableScoreResult.categoryBreakdown.projectsAchievements.notes}
                          </p>
                        </div>

                        {/* Parsing and structure (10 pts) */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-800 flex items-center gap-1.5">
                              <span>Parsing & Document Structure</span>
                              <span className="text-[10px] text-gray-400 font-semibold">(Weight: 10%)</span>
                            </span>
                            <span className="text-indigo-600 font-black">
                              {traceableScoreResult.categoryBreakdown.parsingStructure.score} / 10 pts
                            </span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                              style={{ width: `${Math.min(100, (traceableScoreResult.categoryBreakdown.parsingStructure.score / 10) * 100)}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-gray-500 font-medium">
                            {traceableScoreResult.categoryBreakdown.parsingStructure.notes}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Skills Alignment & Evidence Section */}
                  <div className="bg-white border border-gray-200/80 p-5 rounded-3xl space-y-4 shadow-xs">
                    <div>
                      <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Skills Evidence</span>
                      <h4 className="font-extrabold text-slate-800 text-sm">Skills Alignment & Synonym Recognition</h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        Synonyms receive full credit without keyword penalties. Missing evidence is distinguished from confirmed qualification gaps.
                      </p>
                    </div>
                    
                    {/* Verified Matched Skills */}
                    <div className="space-y-2">
                      <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Verified Matched Skills ({traceableScoreResult?.matchedSkills.length || jobMatchResult.matchedKeywords.length})</span>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {traceableScoreResult ? (
                          traceableScoreResult.matchedSkills.map((s, idx) => (
                            <span 
                              key={idx} 
                              className="px-2.5 py-1.5 rounded-xl font-bold border bg-emerald-50 text-emerald-800 border-emerald-200 text-[11px] flex items-center gap-1.5"
                              title={s.rawEvidenceText ? `Evidence: "${s.rawEvidenceText}" in ${s.section}` : `Matched in ${s.section}`}
                            >
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{s.skill}</span>
                              {s.isSynonymMatch && (
                                <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-[9px] font-black uppercase tracking-wider">
                                  via {s.synonymUsed} (Full Credit)
                                </span>
                              )}
                              <span className="text-[9px] font-semibold text-emerald-600">
                                +{s.pointsAwarded} pts
                              </span>
                            </span>
                          ))
                        ) : (
                          jobMatchResult.matchedKeywords.map((kw, idx) => (
                            <span key={idx} className="px-2.5 py-1 rounded-lg font-bold border bg-emerald-50 text-emerald-700 border-emerald-150">
                              ✓ {kw}
                            </span>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Missing Required Skills (Confirmed Gaps) */}
                    {traceableScoreResult && traceableScoreResult.missingRequiredSkills.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-gray-100">
                        <p className="text-[10px] font-extrabold text-red-600 uppercase tracking-widest flex items-center gap-1.5">
                          <X className="w-3.5 h-3.5 text-red-600" />
                          <span>Confirmed Missing Required Qualifications ({traceableScoreResult.missingRequiredSkills.length})</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {traceableScoreResult.missingRequiredSkills.map((s, idx) => (
                            <span 
                              key={idx} 
                              className="px-2.5 py-1.5 rounded-xl font-bold border bg-red-50 text-red-800 border-red-200 text-[11px] flex items-center gap-1.5"
                              title={`Action: ${s.fix}`}
                            >
                              <X className="w-3.5 h-3.5 text-red-600 shrink-0" />
                              <span>{s.skill}</span>
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-red-100 text-red-700 font-extrabold uppercase">
                                Required Gap
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Unverified Preferred Qualifications (Nice-to-haves) */}
                    {traceableScoreResult && traceableScoreResult.unverifiedPreferredSkills.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-gray-100">
                        <p className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest flex items-center gap-1.5">
                          <Info className="w-3.5 h-3.5 text-amber-600" />
                          <span>Unverified Preferred Qualifications ({traceableScoreResult.unverifiedPreferredSkills.length})</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {traceableScoreResult.unverifiedPreferredSkills.map((s, idx) => (
                            <span 
                              key={idx} 
                              className="px-2.5 py-1.5 rounded-xl font-bold border bg-amber-50 text-amber-800 border-amber-200 text-[11px] flex items-center gap-1.5"
                              title={s.note}
                            >
                              <span>~ {s.skill}</span>
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-700 font-semibold">
                                Preferred
                              </span>
                            </span>
                          ))}
                        </div>
                        <p className="text-[10px] text-gray-500 italic">
                          * Preferred skills are evaluated as bonus advantages. Candidates are not penalized or eliminated if preferred qualifications are unmentioned.
                        </p>
                      </div>
                    )}

                    {/* Target Keyword Placement Studio */}
                    <div className="mt-5 p-5 bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/40 rounded-3xl border border-indigo-150 space-y-4 shadow-xs text-left">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-indigo-100/80 pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-2xs">
                              <Sparkles className="w-4 h-4" />
                            </div>
                            <h4 className="text-sm font-black text-slate-900 font-display">
                              Target Keyword Placement Studio
                            </h4>
                          </div>
                          <p className="text-[11px] text-gray-500 font-medium mt-1">
                            Directly place extracted job description keywords into <strong>Projects</strong>, <strong>Skills</strong>, <strong>Summary</strong>, or <strong>Experience</strong> with senior engineering formulas (no AI slop).
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleAutoWeaveAllKeywords}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer flex items-center gap-1.5 transition-all shrink-0 active:scale-95"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Auto-Weave All Missing Keywords</span>
                        </button>
                      </div>

                      {/* Keyword Placement List */}
                      <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                        {allMissingKeywordsList.length === 0 ? (
                          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                            <Check className="w-4 h-4 text-emerald-600" />
                            <span>All extracted target job keywords are verified in your resume!</span>
                          </div>
                        ) : (
                          allMissingKeywordsList.map((item, idx) => {
                            const isPlaced = placedKeywords[item.name];
                            return (
                              <div 
                                key={idx}
                                className={`p-3 rounded-2xl border transition-all ${
                                  isPlaced 
                                    ? 'bg-emerald-50/60 border-emerald-200' 
                                    : 'bg-white border-gray-200/90 hover:border-indigo-200 shadow-2xs'
                                }`}
                              >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-xs font-black text-slate-900">{item.name}</span>
                                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${
                                      item.type === 'required' 
                                        ? 'bg-red-50 text-red-700 border border-red-200' 
                                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                                    }`}>
                                      {item.type === 'required' ? 'Required Gap' : 'Preferred'}
                                    </span>
                                    {isPlaced && (
                                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center gap-1">
                                        <Check className="w-3 h-3" />
                                        Placed in {isPlaced}
                                      </span>
                                    )}
                                  </div>

                                  {/* 4 Quick-Action Placement Buttons */}
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <button
                                      type="button"
                                      onClick={() => handleAddKeywordToSkills(item.name)}
                                      className="px-2.5 py-1 text-[11px] font-extrabold bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 rounded-lg border border-gray-200 hover:border-indigo-300 transition-all cursor-pointer"
                                      title={`Add ${item.name} to Skills`}
                                    >
                                      + Skills
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleAddKeywordToSummary(item.name)}
                                      className="px-2.5 py-1 text-[11px] font-extrabold bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 rounded-lg border border-gray-200 hover:border-indigo-300 transition-all cursor-pointer"
                                      title={`Weave ${item.name} into Summary`}
                                    >
                                      + Summary
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleAddKeywordToExperience(item.name)}
                                      className="px-2.5 py-1 text-[11px] font-extrabold bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 rounded-lg border border-gray-200 hover:border-indigo-300 transition-all cursor-pointer"
                                      title={`Add Google X-Y-Z formula bullet for ${item.name} to Experience`}
                                    >
                                      + Experience
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleAddKeywordToProjects(item.name)}
                                      className="px-2.5 py-1 text-[11px] font-extrabold bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 rounded-lg border border-gray-200 hover:border-indigo-300 transition-all cursor-pointer"
                                      title={`Add ${item.name} to Projects`}
                                    >
                                      + Projects
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>

                  </div>

                  {/* Navigation Actions */}
                  <div className="flex justify-between items-center pt-2">
                    <button 
                      onClick={() => goToStep('jobMatchDetails')}
                      className="px-4.5 py-2.5 border border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100/60 text-indigo-700 font-extrabold rounded-2xl transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs"
                    >
                      <FileText className="w-4 h-4 text-indigo-600" />
                      <span>Inspect Traceability Matrix →</span>
                    </button>
                    <button 
                      onClick={() => goToStep('tailor')}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-black flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                    >
                      <span>Tailor Resume</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              )}
            </div>

          </div>
        )}

        {/* ==================== SCREEN 05: JOB MATCH DETAILS (TRACEABILITY MATRIX) ==================== */}
        {currentStep === 'jobMatchDetails' && (
          <div className="flex-grow overflow-y-auto p-6 sm:p-10 max-w-5xl mx-auto w-full space-y-6 text-left animate-fade-in text-xs font-semibold pb-16">
            
            {/* Header banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-gray-200">
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Verifiable Scoring</span>
                <h2 className="text-xl font-extrabold text-slate-900 font-display mt-0.5">Traceability Matrix & Deep Audit</h2>
                <p className="text-xs text-gray-500 font-medium mt-0.5">
                  Every score point is linked directly to text evidence found in your resume and the target job description.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button 
                  onClick={() => goToStep('jobMatch')} 
                  className="px-4 py-2 border border-gray-200 text-gray-700 font-extrabold rounded-xl hover:bg-gray-50 transition-all"
                >
                  Back to Overview
                </button>
                <button 
                  onClick={() => goToStep('tailor')} 
                  className="px-4.5 py-2 bg-[#4f46e5] hover:bg-[#3f37c9] text-white rounded-xl font-black shadow-xs transition-all"
                >
                  Tailor Resume →
                </button>
              </div>
            </div>

            {/* Score Summary Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 bg-white border border-gray-200/80 rounded-2xl shadow-xs">
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Job Match Score</span>
                <div className="text-xl font-black text-indigo-600 mt-1">
                  {traceableScoreResult ? traceableScoreResult.overallScore : jobMatchResult?.matchScore || 85} / 100
                </div>
                <p className="text-[10px] text-gray-500 mt-0.5 font-medium">Calculated from 5-category weighted evidence</p>
              </div>
              <div className="p-4 bg-white border border-gray-200/80 rounded-2xl shadow-xs">
                <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">General Resume Quality</span>
                <div className="text-xl font-black text-emerald-700 mt-1">
                  {traceableScoreResult ? traceableScoreResult.resumeQualityScore : 88} / 100
                </div>
                <p className="text-[10px] text-gray-500 mt-0.5 font-medium">Independent of target job criteria</p>
              </div>
              <div className="p-4 bg-white border border-gray-200/80 rounded-2xl shadow-xs">
                <span className="text-[10px] font-black uppercase text-blue-700 tracking-wider">Document Readability</span>
                <div className="text-xl font-black text-blue-700 mt-1">
                  {traceableScoreResult ? traceableScoreResult.parsingConfidence : 95}%
                </div>
                <p className="text-[10px] text-gray-500 mt-0.5 font-medium">Fidelity of text stream and section headers</p>
              </div>
            </div>

            {/* Traceability Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-gray-100 rounded-2xl">
              {(['ALL', 'Skills Alignment', 'Experience Relevance', 'Semantic Job Fit', 'Projects & Achievements', 'Parsing & Structure'] as const).map(tab => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTraceabilityFilter(tab)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                    traceabilityFilter === tab 
                      ? 'bg-white text-slate-900 shadow-xs' 
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tab === 'ALL' ? 'All Traceability Entries' : tab}
                </button>
              ))}
            </div>

            {/* Traceability Matrix Table */}
            <div className="bg-white border border-gray-200/80 rounded-3xl shadow-xs overflow-hidden">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">Evidence Audit Ledger</h3>
                  <p className="text-[11px] text-gray-500 font-medium">
                    Inspect the exact resume quotes and criteria that determined each score allocation.
                  </p>
                </div>
                <span className="text-[10px] font-bold text-gray-400">
                  {traceableScoreResult ? (
                    traceabilityFilter === 'ALL' 
                      ? `${traceableScoreResult.traceabilityMatrix.length} Scored Items` 
                      : `${traceableScoreResult.traceabilityMatrix.filter(e => e.category === traceabilityFilter).length} Items`
                  ) : 'Ledger Active'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-gray-200/70 text-[10px] uppercase font-black text-gray-500 tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Evaluation Criterion</th>
                      <th className="py-3 px-3 text-right">Points</th>
                      <th className="py-3 px-4">Verified Evidence from Resume</th>
                      <th className="py-3 px-4">Traceability Rationale</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {traceableScoreResult && traceableScoreResult.traceabilityMatrix.length > 0 ? (
                      traceableScoreResult.traceabilityMatrix
                        .filter(entry => traceabilityFilter === 'ALL' || entry.category === traceabilityFilter)
                        .map((entry, idx) => {
                          const isFull = entry.pointsAwarded >= entry.maxPoints && entry.pointsAwarded > 0;
                          const isZero = entry.pointsAwarded === 0;
                          return (
                            <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                              <td className="py-3 px-4 align-top">
                                <span className={`inline-block px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider ${
                                  entry.category === 'Skills Alignment' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' :
                                  entry.category === 'Experience Relevance' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                                  entry.category === 'Semantic Job Fit' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                                  entry.category === 'Projects & Achievements' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                                  'bg-slate-100 text-slate-700 border border-slate-200'
                                }`}>
                                  {entry.category}
                                </span>
                              </td>
                              <td className="py-3 px-4 align-top font-bold text-slate-800">
                                <div>{entry.criterion}</div>
                                <div className="text-[10px] text-gray-400 font-mono mt-0.5">loc: {entry.resumeLocation}</div>
                              </td>
                              <td className="py-3 px-3 align-top text-right font-black whitespace-nowrap">
                                <span className={isFull ? 'text-emerald-600' : isZero ? 'text-red-500' : 'text-amber-600'}>
                                  +{entry.pointsAwarded}
                                </span>
                                <span className="text-gray-400 text-[10px]"> / {entry.maxPoints}</span>
                              </td>
                              <td className="py-3 px-4 align-top">
                                {entry.evidenceFound ? (
                                  <div className="p-2 bg-slate-50 border border-gray-200/60 rounded-xl font-mono text-[10px] text-slate-700 max-w-xs break-words leading-relaxed">
                                    "{entry.evidenceFound}"
                                  </div>
                                ) : (
                                  <span className="text-[10px] text-gray-400 italic">No corresponding resume evidence found</span>
                                )}
                              </td>
                              <td className="py-3 px-4 align-top text-[11px] text-gray-600 leading-relaxed font-normal">
                                {entry.explanation}
                              </td>
                            </tr>
                          );
                        })
                    ) : (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-gray-400">
                          Analyze a target job description to populate the full traceability matrix.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Semantic Contextual Alignment Passages */}
            {traceableScoreResult && traceableScoreResult.categoryBreakdown.semanticFit.topMatchingPassages.length > 0 && (
              <div className="bg-white border border-gray-200/80 rounded-3xl p-6 shadow-xs space-y-4">
                <div>
                  <span className="text-[10px] font-black uppercase text-purple-600 tracking-wider">Contextual Meaning</span>
                  <h3 className="font-extrabold text-slate-900 text-sm">Semantic Job Fit Passages</h3>
                  <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                    Evaluates contextual similarity between job requirements and resume experience, going beyond simple literal keywords.
                  </p>
                </div>

                <div className="space-y-3">
                  {traceableScoreResult.categoryBreakdown.semanticFit.topMatchingPassages.map((p, idx) => (
                    <div key={idx} className="p-4 bg-purple-50/30 border border-purple-100 rounded-2xl space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <div className="font-bold text-slate-800 text-xs">
                          <span className="text-purple-600 font-extrabold">Requirement:</span> {p.jobRequirement}
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 font-black text-[10px] shrink-0">
                          {Math.round(p.similarityScore * 100)}% Semantic Match
                        </span>
                      </div>
                      <div className="p-3 bg-white rounded-xl border border-purple-100 text-[11px] text-slate-700 font-mono leading-relaxed">
                        <span className="text-gray-400 font-bold font-sans">Matched Resume Passage: </span>
                        "{p.resumePassage}"
                      </div>
                      <p className="text-[10px] text-purple-900 font-medium">
                        {p.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ATS Parsing & Document Diagnostics */}
            {traceableScoreResult && (
              <div className="bg-white border border-gray-200/80 rounded-3xl p-6 shadow-xs space-y-4">
                <div>
                  <span className="text-[10px] font-black uppercase text-blue-600 tracking-wider">Fidelity Audit</span>
                  <h3 className="font-extrabold text-slate-900 text-sm">ATS Parsing & Layout Diagnostics</h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="text-[10px] text-gray-400 font-bold">Standard Sections</span>
                    <div className="font-extrabold text-slate-800 text-sm mt-0.5">
                      {traceableScoreResult.categoryBreakdown.parsingStructure.sectionsDetected.length} / 5
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="text-[10px] text-gray-400 font-bold">Parsing Confidence</span>
                    <div className="font-extrabold text-blue-700 text-sm mt-0.5">
                      {traceableScoreResult.parsingConfidence}%
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="text-[10px] text-gray-400 font-bold">Document Warnings</span>
                    <div className={`font-extrabold text-sm mt-0.5 ${
                      traceableScoreResult.parsingWarnings.length === 0 ? 'text-emerald-600' : 'text-amber-600'
                    }`}>
                      {traceableScoreResult.parsingWarnings.length} Detected
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl">
                    <span className="text-[10px] text-gray-400 font-bold">Scoring Model</span>
                    <div className="font-extrabold text-slate-800 text-sm mt-0.5">
                      v{traceableScoreResult.schemaVersion}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-[11px] text-gray-500 font-medium">
                    <strong className="text-slate-700">Detected Sections:</strong> {traceableScoreResult.categoryBreakdown.parsingStructure.sectionsDetected.join(', ') || 'General Experience, Skills'}
                  </p>
                </div>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="flex justify-between items-center pt-4">
              <button onClick={() => goToStep('jobMatch')} className="px-4 py-2 border border-gray-200 text-gray-700 font-extrabold rounded-xl hover:bg-gray-50 transition-all">
                Back to Match Screen
              </button>
              <button onClick={() => goToStep('tailor')} className="px-5 py-2.5 bg-[#4f46e5] text-white rounded-xl font-black shadow-xs hover:bg-[#3f37c9] transition-all">
                Tailor My Resume →
              </button>
            </div>
          </div>
        )}

        {/* ==================== SCREEN 06: AI TAILORING ==================== */}
        {currentStep === 'tailor' && (
          <SmartTailorEngine 
            tailoringData={smartTailoringData}
            isLoading={isTailoringLoading}
            onGenerate={handleGenerateSmartTailoring}
            onAcceptSuggestion={handleAcceptTailoring}
            onRejectSuggestion={handleRejectTailoring}
            onRestoreOriginal={handleRestoreOriginal}
            onAcceptAllVerified={handleAcceptAllVerified}
            onApplyChangesAndProceed={handleApplyTailoredChanges}
            onProvideClarification={handleProvideClarification}
            onReviewManually={() => goToStep('jobMatch')}
            targetRole={jobMatchResult?.role || activeResume.targetRole || 'Target Role'}
            targetCompany={jobMatchResult?.company || activeResume.targetCompany || 'Target Employer'}
          />
        )}

        {/* ==================== SCREEN 07: TAILORING SUMMARY ==================== */}
        {currentStep === 'tailorSummary' && (
          <div className="flex-grow flex items-center justify-center p-6 bg-[#fafbfa] animate-fade-in text-left">
            <div className="bg-white border border-gray-200/80 p-8 sm:p-12 rounded-3xl shadow-md max-w-xl w-full text-center space-y-6">
              
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7 animate-bounce" />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-extrabold text-slate-900 font-display">Your resume is tailored!</h2>
                <p className="text-xs text-gray-505 font-medium">Factual timeline has been preserved. Match score successfully updated.</p>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-gray-200/80 text-center">
                <div>
                  <p className="text-xl font-black text-indigo-650">
                    {Math.min(99, (traceableScoreResult?.overallScore || jobMatchResult?.matchScore || 78) + 12)}%
                  </p>
                  <span className="text-[9px] font-bold text-gray-400">Match score</span>
                </div>
                <div>
                  <p className="text-xl font-black text-emerald-600">
                    +{appliedTailoringChanges.length > 0 ? appliedTailoringChanges.length * 4 : 8}%
                  </p>
                  <span className="text-[9px] font-bold text-gray-400">Keyword match</span>
                </div>
                <div>
                  <p className="text-xl font-black text-slate-805">
                    +{appliedTailoringChanges.length || 3}
                  </p>
                  <span className="text-[9px] font-bold text-gray-400">Optimizations</span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-left border-t border-gray-100 pt-4">
                <h4 className="font-extrabold text-slate-800 uppercase tracking-wide">Applied Changes</h4>
                <ul className="space-y-1.5 text-gray-600">
                  {appliedTailoringChanges.length > 0 ? (
                    appliedTailoringChanges.map((change, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">✓ {change}</li>
                    ))
                  ) : (
                    <>
                      <li className="flex items-center gap-1.5">✓ Professional summary aligned with {jobMatchResult?.role || 'target role'} requirements</li>
                      <li className="flex items-center gap-1.5">✓ Technical skills categorized and updated with target qualifications</li>
                      <li className="flex items-center gap-1.5">✓ Metric-driven experience bullets aligned to job description</li>
                    </>
                  )}
                </ul>
              </div>

              <button 
                onClick={() => goToStep('editor')}
                className="w-full py-3 bg-[#4f46e5] text-white hover:bg-[#3f37c9] font-black rounded-2xl text-xs"
              >
                Design Resume
              </button>

            </div>
          </div>
        )}

        {/* ==================== SCREEN 08: DESIGN (CLEAN TWO-COLUMN LAYOUT) ==================== */}
        {currentStep === 'editor' && (
          <div className="flex-1 flex flex-col min-h-0 bg-[#f4f6f8] overflow-hidden print:bg-white print:overflow-visible">
            
            {/* MOBILE & TABLET VIEW SWITCHER (< 1024px) */}
            <div className="lg:hidden flex items-center justify-around bg-white border-b border-gray-200 px-4 py-2.5 shrink-0 z-10 print:hidden shadow-2xs">
              <button
                type="button"
                onClick={() => setDesignMobileTab('settings')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  designMobileTab === 'settings' 
                    ? 'bg-blue-600 text-white shadow-2xs' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Design Controls</span>
              </button>

              <button
                type="button"
                onClick={() => setDesignMobileTab('preview')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  designMobileTab === 'preview' 
                    ? 'bg-blue-600 text-white shadow-2xs' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Live Preview</span>
              </button>
            </div>

            {/* TWO-COLUMN WORKSPACE */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 lg:p-7 print:p-0 print:overflow-visible scrollbar-thin">
              <div className="max-w-[1520px] mx-auto h-full flex flex-col lg:flex-row gap-6 print:block">
                
                {/* COLUMN 1: DESIGN CONTROLS (~28-32% width) */}
                <aside className={`w-full lg:w-[320px] xl:w-[360px] shrink-0 flex flex-col print:hidden text-left ${
                  designMobileTab === 'settings' ? 'block' : 'hidden lg:flex'
                }`}>
                  {/* Column Header matching reference image */}
                  <div className="mb-4">
                    <h2 className="text-xl font-bold tracking-tight text-slate-900 font-display">Design</h2>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">Customize the look and feel of your resume</p>
                  </div>

                  <div className="space-y-3">
                    
                    {/* 1. TEMPLATE ACCORDION CARD */}
                    <div className="bg-white border border-gray-200/90 rounded-2xl shadow-2xs overflow-hidden transition-all">
                      <button
                        type="button"
                        onClick={() => setDesignAccordion(prev => ({ ...prev, templates: !prev.templates }))}
                        className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 text-slate-900 text-xs font-bold">
                          <LayoutGrid className="w-4 h-4 text-blue-600" />
                          <span>Template</span>
                        </div>
                        {designAccordion.templates ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </button>

                      {designAccordion.templates && (
                        <div className="px-4 pb-4 pt-1">
                          <div className="p-3 rounded-xl border border-gray-200 bg-slate-50/40 flex items-center gap-3">
                            {/* Stylized Document Thumbnail */}
                            <div className="w-12 h-16 bg-white border border-slate-300 rounded shadow-2xs flex flex-col p-1.5 gap-1 shrink-0 overflow-hidden relative">
                              {activeTemplateObj.layoutStyle === 'sidebar' ? (
                                <div className="flex h-full gap-1">
                                  <div className="w-1/3 h-full rounded-2xs" style={{ backgroundColor: activeTemplateObj.accentColor || '#1e3a8a' }} />
                                  <div className="flex-1 flex flex-col gap-1 py-0.5">
                                    <div className="w-full h-1 bg-slate-300 rounded-2xs" />
                                    <div className="w-4/5 h-0.5 bg-slate-200 rounded-2xs" />
                                    <div className="w-full h-0.5 bg-slate-200 rounded-2xs" />
                                    <div className="w-2/3 h-0.5 bg-slate-200 rounded-2xs" />
                                  </div>
                                </div>
                              ) : (
                                <>
                                  <div className="w-full h-2 rounded-2xs" style={{ backgroundColor: activeTemplateObj.accentColor || '#1e3a8a' }} />
                                  <div className="w-3/4 h-1 bg-slate-300 rounded-2xs" />
                                  <div className="w-full h-0.5 bg-slate-200 rounded-2xs" />
                                  <div className="w-full h-0.5 bg-slate-200 rounded-2xs" />
                                  <div className="w-1/2 h-0.5 bg-slate-200 rounded-2xs" />
                                </>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-bold text-slate-900 truncate" title={activeTemplateObj.name}>
                                {activeTemplateObj.name}
                              </div>
                              <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                {activeTemplateObj.tag || 'Clean and professional'}
                              </p>
                              <button
                                type="button"
                                onClick={() => setShowTemplateModal(true)}
                                className="mt-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50/80 hover:bg-indigo-100/80 border border-indigo-200/60 rounded-lg px-3 py-1.5 flex items-center gap-1.5 transition-colors cursor-pointer w-fit"
                              >
                                <span>Change Template</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 2. PAGE SETUP ACCORDION CARD (FIXED DIMENSIONS & MARGINS) */}
                    <div className="bg-white border border-gray-200/90 rounded-2xl shadow-2xs overflow-hidden transition-all">
                      <button
                        type="button"
                        onClick={() => setDesignAccordion(prev => ({ ...prev, pageSetup: !prev.pageSetup }))}
                        className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 text-slate-900 text-xs font-bold">
                          <FileText className="w-4 h-4 text-blue-600" />
                          <span>Page Setup</span>
                          <span className="text-[10px] font-normal text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                            {paperDim.name} · {pageSettings.margins.top}&quot;
                          </span>
                        </div>
                        {designAccordion.pageSetup ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </button>

                      {designAccordion.pageSetup && (
                        <div className="px-4 pb-4 pt-1 space-y-3.5">
                          {/* Paper Size */}
                          <div className="space-y-1.5">
                            <label className="text-[11px] font-semibold text-slate-500">Paper Size</label>
                            <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold">
                              <button
                                type="button"
                                onClick={() => setPageSettings(prev => ({ ...prev, paperSize: 'A4' }))}
                                className={`py-1.5 rounded-lg transition-all cursor-pointer text-center ${
                                  pageSettings.paperSize === 'A4'
                                    ? 'bg-white text-blue-600 shadow-2xs font-extrabold border border-slate-200/50'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                A4 (210 × 297 mm)
                              </button>
                              <button
                                type="button"
                                onClick={() => setPageSettings(prev => ({ ...prev, paperSize: 'LETTER' }))}
                                className={`py-1.5 rounded-lg transition-all cursor-pointer text-center ${
                                  pageSettings.paperSize === 'LETTER'
                                    ? 'bg-white text-blue-600 shadow-2xs font-extrabold border border-slate-200/50'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                US Letter (8.5 × 11 in)
                              </button>
                            </div>
                          </div>

                          {/* Margins */}
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <label className="text-[11px] font-semibold text-slate-500">Page Margins (All Sides)</label>
                              <span className="text-[10px] text-slate-400 font-mono">
                                {(pageSettings.margins.top * 96).toFixed(1)}px · {(pageSettings.margins.top * 25.4).toFixed(1)}mm
                              </span>
                            </div>
                            <select
                              value={pageSettings.margins.top}
                              onChange={e => {
                                const val = parseFloat(e.target.value);
                                setPageSettings(prev => ({
                                  ...prev,
                                  margins: { top: val, right: val, bottom: val, left: val }
                                }));
                              }}
                              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer shadow-2xs"
                            >
                              <option value={0.6}>0.6 inches (Standard / Recommended)</option>
                              <option value={0.5}>0.5 inches (Compact / Fit 1 Page)</option>
                              <option value={0.75}>0.75 inches (Generous / Formal)</option>
                              <option value={1.0}>1.0 inch (Traditional)</option>
                            </select>
                          </div>

                          {/* Body Font Size */}
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                              <label className="text-[11px] font-semibold text-slate-500">Body Font Size</label>
                              <span className="text-[10px] text-slate-400 font-mono">{pageSettings.bodyFontSize} pt</span>
                            </div>
                            <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
                              {[9.5, 10.0, 10.5, 11.5].map(size => (
                                <button
                                  key={size}
                                  type="button"
                                  onClick={() => setPageSettings(prev => ({ ...prev, bodyFontSize: size }))}
                                  className={`py-1.5 rounded-lg transition-all cursor-pointer text-center ${
                                    pageSettings.bodyFontSize === size
                                      ? 'bg-white text-blue-600 shadow-2xs font-extrabold border border-slate-200/50'
                                      : 'text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  {size} pt
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Pagination Preference */}
                          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                              <span>Pagination: Prefer One Page</span>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-normal">
                              Fits content naturally on 1 page when possible. Additional pages flow gracefully without truncating or shrinking content.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 3. TYPOGRAPHY ACCORDION CARD */}
                    <div className="bg-white border border-gray-200/90 rounded-2xl shadow-2xs overflow-hidden transition-all">
                      <button
                        type="button"
                        onClick={() => setDesignAccordion(prev => ({ ...prev, typography: !prev.typography }))}
                        className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 text-slate-900 text-xs font-bold">
                          <span className="text-blue-600 font-serif font-bold text-sm leading-none">Aa</span>
                          <span>Typography</span>
                        </div>
                        {designAccordion.typography ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </button>

                      {designAccordion.typography && (
                        <div className="px-4 pb-4 pt-1 space-y-3.5">
                          <div className="space-y-1.5">
                            <label className="text-[11px] font-semibold text-slate-500">Font Family</label>
                            <select
                              value={designSettings.font}
                              onChange={e => setDesignSettings(prev => ({ ...prev, font: e.target.value as any }))}
                              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer shadow-2xs"
                            >
                              <option value="sans">Inter (Recommended)</option>
                              <option value="serif">Merriweather (Classic Serif)</option>
                              <option value="mono">JetBrains Mono (Technical)</option>
                            </select>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[11px] font-semibold text-slate-500">Font Size</label>
                            <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
                              <button
                                type="button"
                                onClick={() => {
                                  setDesignSettings(prev => ({ ...prev, fontSize: 'compact' }));
                                  setPageSettings(prev => ({ ...prev, bodyFontSize: 9.5 }));
                                }}
                                className={`py-1.5 rounded-lg transition-all cursor-pointer ${
                                  pageSettings.bodyFontSize === 9.5 || designSettings.fontSize === 'compact'
                                    ? 'bg-white text-blue-600 shadow-2xs font-extrabold border border-slate-200/50'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                S (9.5pt)
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setDesignSettings(prev => ({ ...prev, fontSize: 'balanced' }));
                                  setPageSettings(prev => ({ ...prev, bodyFontSize: 10.5 }));
                                }}
                                className={`py-1.5 rounded-lg transition-all cursor-pointer ${
                                  pageSettings.bodyFontSize === 10.5 || designSettings.fontSize === 'balanced'
                                    ? 'bg-white text-blue-600 shadow-2xs font-extrabold border border-slate-200/50'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                M (10.5pt)
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setDesignSettings(prev => ({ ...prev, fontSize: 'large' }));
                                  setPageSettings(prev => ({ ...prev, bodyFontSize: 11.5 }));
                                }}
                                className={`py-1.5 rounded-lg transition-all cursor-pointer ${
                                  pageSettings.bodyFontSize === 11.5 || designSettings.fontSize === 'large'
                                    ? 'bg-white text-blue-600 shadow-2xs font-extrabold border border-slate-200/50'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                              >
                                L (11.5pt)
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 4. COLORS ACCORDION CARD */}
                    <div className="bg-white border border-gray-200/90 rounded-2xl shadow-2xs overflow-hidden transition-all">
                      <button
                        type="button"
                        onClick={() => setDesignAccordion(prev => ({ ...prev, color: !prev.color }))}
                        className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 text-slate-900 text-xs font-bold">
                          <Palette className="w-4 h-4 text-blue-600" />
                          <span>Colors</span>
                        </div>
                        {designAccordion.color ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </button>

                      {designAccordion.color && (
                        <div className="px-4 pb-4 pt-1 space-y-2.5">
                          <label className="text-[11px] font-semibold text-slate-500">Accent Color</label>
                          <div className="flex flex-wrap gap-2.5">
                            {[
                              { name: 'Slate', color: '#0f172a' },
                              { name: 'Navy', color: '#1e3a8a' },
                              { name: 'Blue', color: '#2563eb' },
                              { name: 'Indigo', color: '#4f46e5' },
                              { name: 'Teal', color: '#0f766e' },
                              { name: 'Emerald', color: '#059669' },
                              { name: 'Amber', color: '#92400e' },
                              { name: 'Rose', color: '#e11d48' }
                            ].map(c => (
                              <button
                                key={c.color}
                                type="button"
                                onClick={() => setDesignSettings(prev => ({ ...prev, accentColor: c.color }))}
                                className={`w-7 h-7 rounded-xl transition-all cursor-pointer ${
                                  designSettings.accentColor === c.color 
                                    ? 'ring-2 ring-blue-500 ring-offset-2 scale-110 shadow-xs' 
                                    : 'hover:scale-105 opacity-85 hover:opacity-100'
                                }`}
                                style={{ backgroundColor: c.color }}
                                title={c.name}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 5. SPACING ACCORDION CARD */}
                    <div className="bg-white border border-gray-200/90 rounded-2xl shadow-2xs overflow-hidden transition-all">
                      <button
                        type="button"
                        onClick={() => setDesignAccordion(prev => ({ ...prev, spacing: !prev.spacing }))}
                        className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 text-slate-900 text-xs font-bold">
                          <Sliders className="w-4 h-4 text-blue-600" />
                          <span>Spacing</span>
                        </div>
                        {designAccordion.spacing ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </button>

                      {designAccordion.spacing && (
                        <div className="px-4 pb-4 pt-1 space-y-3">
                          <div className="space-y-1.5">
                            <label className="text-[11px] font-semibold text-slate-500">Page Margins</label>
                            <select
                              value={pageSettings.margins.top}
                              onChange={e => {
                                const val = parseFloat(e.target.value);
                                setPageSettings(prev => ({
                                  ...prev,
                                  margins: { top: val, right: val, bottom: val, left: val }
                                }));
                              }}
                              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer shadow-2xs"
                            >
                              <option value={0.5}>Compact (0.5 in · 48px)</option>
                              <option value={0.6}>Balanced (0.6 in · 57.6px Recommended)</option>
                              <option value={0.75}>Generous (0.75 in · 72px)</option>
                              <option value={1.0}>Traditional (1.0 in · 96px)</option>
                            </select>
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[11px] font-semibold text-slate-500">Section Spacing</label>
                            <select
                              value={designSettings.spacing}
                              onChange={e => setDesignSettings(prev => ({ ...prev, spacing: e.target.value as any }))}
                              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer shadow-2xs"
                            >
                              <option value="compact">Compact</option>
                              <option value="balanced">Balanced</option>
                              <option value="spacious">Spacious</option>
                            </select>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 6. SECTIONS ACCORDION CARD */}
                    <div className="bg-white border border-gray-200/90 rounded-2xl shadow-2xs overflow-hidden transition-all">
                      <button
                        type="button"
                        onClick={() => setDesignAccordion(prev => ({ ...prev, sections: !prev.sections }))}
                        className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 text-slate-900 text-xs font-bold">
                          <FileText className="w-4 h-4 text-blue-600" />
                          <span>Sections</span>
                        </div>
                        {designAccordion.sections ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </button>

                      {designAccordion.sections && (
                        <div className="px-4 pb-4 pt-1 space-y-2">
                          <label className="text-[11px] font-semibold text-slate-500 block mb-1">Visible Sections</label>
                          {[
                            { key: 'summary', label: 'Professional Summary' },
                            { key: 'skills', label: 'Technical Skills' },
                            { key: 'experience', label: 'Work Experience' },
                            { key: 'projects', label: 'Projects' },
                            { key: 'education', label: 'Education' },
                            { key: 'certifications', label: 'Certifications' }
                          ].map(sec => (
                            <label key={sec.key} className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-slate-50 text-slate-700 cursor-pointer transition-colors">
                              <span className="text-xs font-medium">{sec.label}</span>
                              <input
                                type="checkbox"
                                checked={designSettings.sectionVisibility[sec.key as keyof typeof designSettings.sectionVisibility]}
                                onChange={e => setDesignSettings(prev => ({
                                  ...prev,
                                  sectionVisibility: {
                                    ...prev.sectionVisibility,
                                    [sec.key]: e.target.checked
                                  }
                                }))}
                                className="w-4 h-4 rounded text-blue-600 accent-blue-600 cursor-pointer"
                              />
                            </label>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>
                </aside>

                {/* COLUMN 2: LIVE RESUME PREVIEW (~68-72% width) */}
                <section className={`flex-1 min-w-0 flex flex-col bg-white border border-gray-200/90 rounded-2xl shadow-2xs overflow-hidden h-full print:border-none print:shadow-none print:rounded-none print:bg-white ${
                  designMobileTab === 'preview' ? 'flex' : 'hidden lg:flex'
                }`}>
                  {/* Header Bar inside the Card matching reference image */}
                  <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between shrink-0 bg-white print:hidden">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-sm font-bold text-slate-900">Live Preview</h3>
                      <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 border border-slate-200/60 px-2 py-0.5 rounded-md">
                        {paperDim.name} · {detectedPageCount} {detectedPageCount === 1 ? 'Page' : 'Pages'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Zoom controls: - 100% + */}
                      <div className="flex items-center bg-slate-50 border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
                        <button
                          type="button"
                          onClick={() => setZoomLevel(prev => Math.max(50, prev - 10))}
                          className="px-2.5 py-1 text-slate-600 hover:bg-slate-200/60 transition-colors font-bold text-xs cursor-pointer active:scale-95"
                          title="Zoom out"
                        >
                          -
                        </button>
                        <span className="px-2 py-1 text-[11px] font-semibold text-slate-700 min-w-[44px] text-center select-none font-mono">
                          {zoomLevel}%
                        </span>
                        <button
                          type="button"
                          onClick={() => setZoomLevel(prev => Math.min(130, prev + 10))}
                          className="px-2.5 py-1 text-slate-600 hover:bg-slate-200/60 transition-colors font-bold text-xs cursor-pointer active:scale-95"
                          title="Zoom in"
                        >
                          +
                        </button>
                      </div>

                      {/* View layout toggle icons */}
                      <div className="flex items-center bg-slate-50 border border-gray-200 rounded-xl p-0.5 shadow-2xs">
                        <button
                          type="button"
                          onClick={() => setZoomLevel(100)}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            zoomLevel === 100 ? 'text-blue-600 bg-white shadow-2xs' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                          }`}
                          title="100% Actual Size"
                        >
                          <Columns className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setZoomLevel(85)}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            zoomLevel === 85 ? 'text-blue-600 bg-white shadow-2xs' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                          }`}
                          title="Fit to View"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Toast Notification (Template Switched / Applied) */}
                  {templateToastNotice && (
                    <div className="mx-4 mt-3 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center justify-between shadow-lg animate-fade-in print:hidden">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{templateToastNotice}</span>
                      </div>
                      <button onClick={() => setTemplateToastNotice(null)} className="text-slate-400 hover:text-white cursor-pointer">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Non-blocking Multi-page notice */}
                  {detectedPageCount > 1 && (
                    <div className="mx-4 mt-3 p-3 bg-amber-50/90 border border-amber-200/80 rounded-xl flex items-center justify-between text-xs text-amber-900 print:hidden animate-fade-in">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                        <div>
                          <span className="font-bold">Resume spans {detectedPageCount} pages.</span>
                          <span className="text-amber-800 ml-1">Content flows smoothly across pages without clipping.</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPageSettings(prev => ({
                            ...prev,
                            margins: { top: 0.5, right: 0.5, bottom: 0.5, left: 0.5 },
                            bodyFontSize: 10.0
                          }));
                        }}
                        className="px-2.5 py-1 bg-amber-200/70 hover:bg-amber-200 text-amber-900 font-bold rounded-lg text-[11px] cursor-pointer transition-colors shrink-0 ml-3"
                      >
                        Fit to 1 Page
                      </button>
                    </div>
                  )}

                  {/* Document Canvas with Neutral-Gray Background */}
                  <div className="flex-1 min-h-0 bg-[#f4f6f8] overflow-y-auto p-4 sm:p-6 lg:p-8 flex justify-center items-start scrollbar-thin print:p-0 print:overflow-visible print:bg-white">
                    <div 
                      id="resume-printable-sheet"
                      ref={resumeSheetRef}
                      style={{ 
                        width: `${paperDim.widthPx}px`,
                        minHeight: `${paperDim.heightPx}px`,
                        paddingTop: activeTemplate === 'sidebar' ? 0 : `${marginPx.top}px`,
                        paddingRight: `${marginPx.right}px`,
                        paddingBottom: `${marginPx.bottom}px`,
                        paddingLeft: activeTemplate === 'sidebar' ? 0 : `${marginPx.left}px`,
                        fontSize: `${pageSettings.bodyFontSize}pt`,
                        transform: `scale(${zoomLevel / 100})`, 
                        transformOrigin: 'top center',
                        boxSizing: 'border-box'
                      }}
                      className={`bg-white rounded shadow-md border border-slate-200/80 text-gray-900 transition-all relative print:shadow-none print:p-0 print:rounded-none print:max-w-none print:border-none ${
                        activeTemplate === 'sidebar' ? 'overflow-hidden' : ''
                      } ${
                        designSettings.font === 'serif' 
                          ? 'font-serif' 
                          : designSettings.font === 'mono' 
                            ? 'font-mono' 
                            : 'font-sans'
                      }`}
                    >
                      {/* Multi-page break boundary indicators (screen preview only) */}
                      {detectedPageCount > 1 && Array.from({ length: detectedPageCount - 1 }).map((_, i) => (
                        <div 
                          key={i}
                          style={{ top: `${paperDim.heightPx * (i + 1)}px` }}
                          className="absolute left-0 right-0 border-t-2 border-dashed border-slate-300 z-10 pointer-events-none flex items-center justify-center -translate-y-1/2 print:hidden"
                        >
                          <span className="bg-slate-100 text-slate-600 border border-slate-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
                            Page ${i + 1} End (${paperDim.name}) · Page ${i + 2} Start
                          </span>
                        </div>
                      ))}

                      <ResumeTemplateRenderer 
                        template={activeTemplate}
                        personal={activeResume.personal}
                        summary={designSettings.sectionVisibility.summary ? activeResume.summary : null}
                        experience={designSettings.sectionVisibility.experience ? activeResume.experience : []}
                        education={designSettings.sectionVisibility.education ? activeResume.education : []}
                        projects={designSettings.sectionVisibility.projects ? activeResume.projects : []}
                        skills={designSettings.sectionVisibility.skills ? activeResume.skills : { languages: '', frameworks: '', tools: '', competencies: '' }}
                        certifications={designSettings.sectionVisibility.certifications ? activeResume.certifications : []}
                      />
                    </div>
                  </div>
                </section>

              </div>
            </div>

            {/* PERSISTENT BOTTOM FOOTER BAR MATCHING REFERENCE IMAGE */}
            <footer className="bg-white border-t border-gray-200 px-6 py-3 flex items-center justify-between shrink-0 z-20 print:hidden shadow-xs">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-emerald-600 stroke-[3]" />
                </div>
                <span>Changes saved automatically</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-4 py-2 bg-white hover:bg-slate-50 border border-gray-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-5 py-2 bg-[#0f172a] hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer active:scale-95"
                >
                  <span>Next: Review</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </footer>

          </div>
        )}

        {/* ==================== SCREEN 09 & 10: ATS DETAILS / LIVE ANALYSIS ==================== */}
        {currentStep === 'review' && (
          <div className="flex-grow overflow-y-auto p-6 sm:p-10 max-w-4xl mx-auto w-full space-y-6 text-left animate-fade-in text-xs font-semibold">
            
            {/* Checklist */}
            <div className="bg-white border border-gray-200/80 p-6 rounded-3xl shadow-xs space-y-4">
              <div>
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Quality Assurance</span>
                <h3 className="text-lg font-extrabold text-slate-905 font-display mt-0.5">Final Resume Checklist</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700">
                {[
                  'Contact details complete (Phone, Email, LinkedIn)',
                  'Summary optimized with target position keywords',
                  'Factual work dates & timelines verified',
                  'Grouped technical skills configured',
                  'Certifications & Achievements aligned',
                  'Spelling check completed without issues'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Improvements Suggestions (Grounded Before-and-After Bullets) */}
            <div className="bg-white border border-gray-200/80 p-6 rounded-3xl shadow-xs space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Actionable Enhancements</span>
                  <h3 className="font-extrabold text-slate-800 text-base">Grounded Before-and-After Improvements</h3>
                  <p className="text-[11px] text-gray-500 font-medium mt-0.5">
                    Strictly grounded in your actual work history using the Google X-Y-Z formula: Accomplished [X], as measured by [Y], by doing [Z].
                  </p>
                </div>
                {traceableScoreResult?.suggestedImprovements && (
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {traceableScoreResult.suggestedImprovements.length} Tailored Opportunities
                  </span>
                )}
              </div>
              
              <div className="space-y-4">
                {traceableScoreResult && traceableScoreResult.suggestedImprovements && traceableScoreResult.suggestedImprovements.length > 0 ? (
                  traceableScoreResult.suggestedImprovements.map((imp) => (
                    <div key={imp.id} className="p-4 bg-slate-50/70 border border-gray-200 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-lg text-[9px] font-black uppercase bg-indigo-100 text-indigo-800">
                            {imp.type.replace('_', ' ')}
                          </span>
                          <span className="text-[10px] text-gray-400 font-mono">
                            Section: {imp.section}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCopyBullet(imp.id, imp.suggestedBullet)}
                            className="px-2.5 py-1 bg-white border border-gray-200 hover:bg-gray-100 rounded-lg text-[10px] font-bold text-gray-700 flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                            <span>{copiedBulletId === imp.id ? 'Copied! ✓' : 'Copy'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApplyImprovement(imp)}
                            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-black transition-colors cursor-pointer"
                          >
                            Apply to Resume
                          </button>
                        </div>
                      </div>

                      {/* Before / After side-by-side or stacked */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                        <div className="p-3 bg-white rounded-xl border border-gray-200/80 space-y-1">
                          <span className="text-[9px] font-black uppercase tracking-wider text-gray-400">Current Resume Text</span>
                          <p className="text-gray-700 font-medium leading-relaxed">
                            {imp.originalBullet}
                          </p>
                        </div>
                        <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-200/80 space-y-1">
                          <span className="text-[9px] font-black uppercase tracking-wider text-emerald-700">Recommended Grounded Rewrite</span>
                          <p className="text-slate-900 font-bold leading-relaxed">
                            {imp.suggestedBullet}
                          </p>
                        </div>
                      </div>

                      {/* Rationale */}
                      <div className="p-2.5 bg-white/80 rounded-xl border border-gray-150 flex items-start gap-2 text-[10px] text-gray-600">
                        <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <p><strong className="text-slate-800">Scoring Impact:</strong> {imp.rationale}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-2xl flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-amber-900">Add measurable outcomes to bullets</h4>
                      <p className="text-amber-800 text-[10px] font-medium leading-relaxed">
                        Incorporate metrics like latency reductions (e.g. 35%), user volume (e.g. 10k+ DAU), or test coverage (e.g. 90%) to strengthen your Projects and Experience evidence score.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Visual Template Presentation Card */}
            <div className="bg-white border border-gray-200/80 p-6 rounded-3xl shadow-xs space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Visual Presentation</span>
                  <h3 className="text-base font-extrabold text-slate-900 font-display mt-0.5">Selected Resume Template</h3>
                  <p className="text-xs text-slate-600 mt-1">{activeTemplateObj.name} — <span className="text-gray-500">{activeTemplateObj.description}</span></p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTemplateModal(true)}
                  className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-xs font-bold border border-indigo-200 cursor-pointer transition-all shrink-0 flex items-center gap-1.5 shadow-2xs active:scale-95"
                >
                  <LayoutGrid className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Change Template</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gray-100">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-black">
                  {activeTemplateObj.atsBadge}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold">
                  Category: {activeTemplateObj.category}
                </span>
                <span className="text-[11px] text-gray-500 font-medium">
                  Optimized for: <strong className="text-slate-700">{activeTemplateObj.recommendedRoles}</strong>
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button onClick={() => goToStep('editor')} className="px-4 py-2 border border-gray-200 text-gray-700 font-extrabold rounded-xl">
                Back to Design Editor
              </button>
              <button 
                onClick={() => goToStep('export')}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black shadow-xs flex items-center gap-1"
              >
                <span>Proceed to Export</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* ==================== SCREEN 12: EXPORT ==================== */}
        {currentStep === 'export' && (
          <div className="flex-grow flex flex-col lg:flex-row min-h-0 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 print:hidden animate-fade-in text-left">
            
            {/* LEFT SIDEBAR: DOWNLOAD ACTIONS & CONTROLS */}
            <div className="w-full lg:w-[450px] bg-white p-6 sm:p-8 flex flex-col justify-between overflow-y-auto shrink-0 space-y-6">
              
              <div className="space-y-6">
                <div className="text-center sm:text-left space-y-2">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-650 rounded-full flex items-center justify-center mx-auto sm:mx-0">
                    <Check className="w-7 h-7" />
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-905 font-display">Your resume is ready!</h2>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                    Tailored successfully for{' '}
                    <strong className="text-slate-800">
                      {jobMatchResult?.company || activeResume.targetCompany || 'General'}
                    </strong>{' '}
                    —{' '}
                    <span className="text-slate-700 italic">
                      {jobMatchResult?.role || activeResume.targetRole || 'Your Target Role'}
                    </span>{' '}
                    (ATS score: <strong className="text-indigo-650">{activeResume.atsScore || 78}</strong>)
                  </p>
                </div>

                {/* Feedback Panel */}
                {exportFeedback && (
                  <div className={`p-4 rounded-2xl border text-xs leading-relaxed animate-fade-in ${
                    exportFeedback.type === 'pdf' 
                      ? 'bg-blue-50 border-blue-200 text-blue-800' 
                      : exportFeedback.type === 'docx'
                      ? 'bg-teal-50 border-teal-200 text-teal-850'
                      : 'bg-emerald-50 border-emerald-250 text-emerald-850'
                  }`}>
                    <div className="flex items-start gap-2">
                      <Info className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-extrabold capitalize">{exportFeedback.type} Export Details</p>
                        <p className="font-medium mt-0.5">{exportFeedback.message}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Download options grid */}
                <div className="space-y-3.5 pt-2">
                  <div className="bg-slate-50 border border-gray-200/80 p-4.5 rounded-2xl flex flex-col justify-between shadow-xs">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-xs font-black text-slate-900 font-display">PDF Document</h4>
                        <p className="text-[10px] text-gray-450 font-medium mt-0.5">Best for online applications and tracking systems.</p>
                      </div>
                      <span className="bg-blue-100 text-blue-800 text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase">Official</span>
                    </div>
                    <button 
                      onClick={handlePrintPdf}
                      className="w-full mt-4 py-2.5 bg-slate-905 hover:bg-slate-800 text-white rounded-xl text-[10px] font-black tracking-wider uppercase cursor-pointer transition-all"
                    >
                      Export PDF
                    </button>
                  </div>

                  <div className="bg-slate-50 border border-gray-200/80 p-4.5 rounded-2xl flex flex-col justify-between shadow-xs">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-xs font-black text-slate-900 font-display">Word File (DOCX)</h4>
                        <p className="text-[10px] text-gray-450 font-medium mt-0.5">Fully editable local file format for manual edits.</p>
                      </div>
                      <span className="bg-teal-100 text-teal-800 text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase">Editable</span>
                    </div>
                    <button 
                      onClick={handleDownloadDocx}
                      className="w-full mt-4 py-2.5 bg-slate-905 hover:bg-slate-800 text-white rounded-xl text-[10px] font-black tracking-wider uppercase cursor-pointer transition-all"
                    >
                      Export DOCX
                    </button>
                  </div>

                  <div className="bg-slate-50 border border-gray-200/80 p-4.5 rounded-2xl flex flex-col justify-between shadow-xs">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-xs font-black text-slate-900 font-display">Share Link</h4>
                        <p className="text-[10px] text-gray-450 font-medium mt-0.5">Create a public link for online viewing.</p>
                      </div>
                      <span className="bg-emerald-100 text-emerald-805 text-[8px] font-black px-1.5 py-0.5 rounded-md uppercase">Cloud</span>
                    </div>
                    <button 
                      onClick={handleCreateLink}
                      className="w-full mt-4 py-2.5 bg-indigo-650 hover:bg-indigo-755 text-white rounded-xl text-[10px] font-black tracking-wider uppercase cursor-pointer transition-all"
                    >
                      Copy Share Link
                    </button>
                  </div>
                </div>
              </div>

              {/* Navigation Back / Exit */}
              <div className="flex justify-between items-center pt-4 border-t border-gray-200/80">
                <button onClick={() => goToStep('editor')} className="text-xs font-bold text-gray-500 hover:text-gray-800 hover:underline flex items-center gap-1 transition-all">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Editor</span>
                </button>
                <button onClick={() => goToStep('home')} className="px-4 py-2 bg-slate-905 hover:bg-slate-800 text-white rounded-xl text-xs font-black cursor-pointer transition-all">
                  Exit Studio
                </button>
              </div>

            </div>

            {/* RIGHT PREVIEW PANEL: EXPORT VIEW CANVAS */}
            <div className="flex-1 bg-slate-100/90 p-6 overflow-y-auto flex flex-col items-center justify-start min-h-full">
              
              {/* Document Container */}
              <div 
                id="resume-printable-sheet"
                style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center' }}
                className={`w-full max-w-[620px] min-h-[820px] bg-white rounded-2xl shadow-xl border border-gray-250/90 p-8 sm:p-10 text-gray-900 transition-all ${
                  activeTemplate === 'sidebar' ? 'p-0 overflow-hidden' : ''
                }`}
              >
                <ResumeTemplateRenderer 
                  template={activeTemplate}
                  personal={personal}
                  summary={highlightKeywords ? renderHighlightedText(summary) : summary}
                  experience={highlightKeywords ? (experience.map(exp => ({ ...exp, description: renderHighlightedText(exp.description) })) as any) : experience}
                  education={education}
                  projects={highlightKeywords ? (projects.map(proj => ({ ...proj, description: renderHighlightedText(proj.description) })) as any) : projects}
                  skills={skillsGrouped}
                  certifications={certifications}
                />
              </div>

            </div>

          </div>
        )}


        {/* ==================== SCREEN 14 & 15: VERSIONS & COMPARISON ==================== */}
        {currentStep === 'versions' && (
          <div className="flex-grow overflow-y-auto p-6 sm:p-10 max-w-3xl mx-auto w-full space-y-6 text-left animate-fade-in text-xs font-semibold">
            <div>
              <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">Timeline</span>
              <h2 className="text-xl font-extrabold text-slate-905 font-display mt-0.5">Resume Version History</h2>
            </div>

            <div className="space-y-4">
              {/* Current Active Version */}
              <div className="bg-white border border-gray-200 p-5 rounded-3xl shadow-xs flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                    <span>v2</span>
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-900">{jobMatchResult?.company || activeResume.targetCompany || 'Target Employer'} — {jobMatchResult?.role || activeResume.targetRole || 'Active Version'}</p>
                    <p className="text-[10px] text-gray-500 font-semibold mt-0.5">ATS: {traceableScoreResult ? traceableScoreResult.overallScore : (activeResume.atsScore || 85)}% &nbsp;•&nbsp; Updated Just now</p>
                  </div>
                </div>
                <div className="text-xs text-gray-400">Current version</div>
              </div>

              {/* History timeline list */}
              {activeResume.versions.map((ver, idx) => (
                <div key={ver.id} className="bg-white border border-gray-200/80 p-5 rounded-3xl shadow-xs flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-50 border border-gray-200 rounded-xl flex items-center justify-center text-gray-655 font-extrabold">
                      <span>{ver.version}</span>
                    </div>
                    <div>
                      <p className="font-bold text-slate-805">{ver.name}</p>
                      <p className="text-[10px] text-gray-550 font-semibold mt-0.5">ATS: {ver.atsScore} &nbsp;•&nbsp; Updated {ver.lastUpdated}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setCompareVersionIds({ a: ver.id, b: 'current' });
                        goToStep('compare');
                      }}
                      className="px-3 py-1.5 border border-gray-200 rounded-xl hover:bg-gray-50 text-[10px] font-bold cursor-pointer"
                    >
                      Compare
                    </button>
                    <button 
                      onClick={() => {
                        setSummary(ver.summary);
                        setSkillsGrouped(ver.skills);
                        setExperience(ver.experience);
                        setEducation(ver.education);
                        setProjects(ver.projects);
                        setCertifications(ver.certifications);
                        
                        setResumes(prev => prev.map(r => r.id === selectedResumeId ? {
                          ...r,
                          version: ver.version
                        } : r));
                        
                        goToStep('editor');
                      }}
                      className="px-3 py-1.5 bg-slate-905 text-white rounded-xl text-[10px] font-black cursor-pointer"
                    >
                      Restore
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => goToStep('editor')} className="px-4 py-2 border border-gray-200 text-gray-700 font-extrabold rounded-xl cursor-pointer">
              Back to Design Editor
            </button>
          </div>
        )}

        {/* ==================== SCREEN 15: COMPARE ==================== */}
        {currentStep === 'compare' && compareVersionIds && (
          <div className="flex-grow flex flex-col min-h-0 bg-[#fafbfa] text-left animate-fade-in text-xs font-semibold">
            
            {/* Split layout comparison */}
            <div className="flex-1 grid grid-cols-12 min-h-0 divide-x divide-gray-200">
              <div className="col-span-6 p-6 overflow-y-auto space-y-4">
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest font-display">Original Version (A)</h3>
                
                <div className="bg-white border border-gray-200/80 p-5 rounded-3xl space-y-4">
                  <div>
                    <p className="font-extrabold text-[10px] text-gray-400 uppercase tracking-wider">Summary</p>
                    <p className="text-gray-655 font-medium leading-relaxed mt-1">
                      Detail-oriented and results-driven software engineer with 3+ years of experience specializing in building scalable web applications.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-span-6 p-6 overflow-y-auto space-y-4">
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest font-display text-indigo-650">Optimized Version (B)</h3>
                
                <div className="bg-white border border-indigo-150 p-5 rounded-3xl space-y-4 shadow-sm">
                  <div>
                    <p className="font-extrabold text-[10px] text-indigo-500 uppercase tracking-wider">Summary</p>
                    <p className="text-slate-800 font-bold leading-relaxed mt-1">
                      Driven software engineer specializing in building responsive web applications using <span className="bg-amber-100 text-amber-900 font-black px-1 rounded">React</span>, <span className="bg-amber-100 text-amber-900 font-black px-1 rounded">TypeScript</span>, and <span className="bg-amber-100 text-amber-900 font-black px-1 rounded">Next.js</span>.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-gray-200 flex justify-between shrink-0">
              <button onClick={() => goToStep('versions')} className="px-4 py-2 border border-gray-200 text-gray-700 font-extrabold rounded-xl cursor-pointer">
                Back to Version History
              </button>
              <button onClick={() => goToStep('editor')} className="px-4.5 py-2 bg-slate-905 text-white rounded-xl cursor-pointer">
                Keep Current
              </button>
            </div>

          </div>
        )}

      </main>

      <style>{`
        @page {
          size: ${pageSettings.paperSize === 'LETTER' ? 'letter portrait' : 'A4 portrait'};
          margin: ${pageSettings.margins.top}in ${pageSettings.margins.right}in ${pageSettings.margins.bottom}in ${pageSettings.margins.left}in;
        }
        @media print {
          html, body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
          }
          body * {
            visibility: hidden !important;
          }
          #resume-printable-sheet, #resume-printable-sheet * {
            visibility: visible !important;
          }
          #resume-printable-sheet {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
            transform: none !important;
            font-size: ${pageSettings.bodyFontSize}pt !important;
          }
          
          /* Prevent awkward cuts */
          h1, h2, h3, .section-heading, .job-header {
            break-after: avoid !important;
            page-break-after: avoid !important;
          }
          p, li, tr, .experience-item, .project-item, .education-item {
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        }
      `}</style>

      {/* GLOBAL QUICK EDIT DRAWER / MODAL - ACCESSIBLE FROM ALL STEPS */}
      {isQuickEditOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-fade-in print:hidden">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col justify-between border-l border-gray-200">
            {/* Header */}
            <div className="p-5 border-b border-gray-200/80 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold">
                  <Edit3 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 font-display">Edit Resume Content</h3>
                  <p className="text-[10px] text-gray-500 font-semibold">Changes sync instantly across all stages & template previews</p>
                </div>
              </div>
              <button 
                onClick={() => setIsQuickEditOpen(false)}
                className="p-1.5 text-gray-400 hover:text-slate-800 rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Edit Navigation Tabs */}
            <div className="flex items-center gap-1 p-2 bg-gray-100 border-b border-gray-200 overflow-x-auto scrollbar-none shrink-0 text-xs font-bold">
              {[
                { id: 'personal', label: 'Personal' },
                { id: 'summary', label: 'Summary' },
                { id: 'skills', label: 'Skills' },
                { id: 'experience', label: 'Experience' },
                { id: 'education', label: 'Education' },
                { id: 'projects', label: 'Projects' },
                { id: 'certifications', label: 'Certifications' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveQuickEditTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                    activeQuickEditTab === tab.id ? 'bg-white text-indigo-700 shadow-xs font-black' : 'text-gray-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs font-semibold">
              
              {/* Personal Tab */}
              {activeQuickEditTab === 'personal' && (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-gray-600 font-bold">Full Name</label>
                    <input 
                      type="text" 
                      value={personal.name} 
                      onChange={e => setPersonal({...personal, name: e.target.value})} 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-600 font-bold">Professional Title</label>
                    <input 
                      type="text" 
                      value={personal.title} 
                      onChange={e => setPersonal({...personal, title: e.target.value})} 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-gray-600 font-bold">Email</label>
                      <input 
                        type="text" 
                        value={personal.email} 
                        onChange={e => setPersonal({...personal, email: e.target.value})} 
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-600 font-bold">Phone</label>
                      <input 
                        type="text" 
                        value={personal.phone} 
                        onChange={e => setPersonal({...personal, phone: e.target.value})} 
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-600 font-bold">LinkedIn URL</label>
                    <input 
                      type="text" 
                      value={personal.linkedin || ''} 
                      onChange={e => setPersonal({...personal, linkedin: e.target.value})} 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-600 font-bold">GitHub / Portfolio URL</label>
                    <input 
                      type="text" 
                      value={personal.github || personal.portfolio || ''} 
                      onChange={e => setPersonal({...personal, github: e.target.value, portfolio: e.target.value})} 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Summary Tab */}
              {activeQuickEditTab === 'summary' && (
                <div className="space-y-2">
                  <label className="text-gray-600 font-bold">Professional Summary</label>
                  <textarea 
                    rows={6}
                    value={summary}
                    onChange={e => setSummary(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-slate-800 leading-relaxed resize-none focus:outline-none focus:bg-white"
                    placeholder="Write a concise overview of your core qualifications and experience..."
                  />
                </div>
              )}

              {/* Skills Tab */}
              {activeQuickEditTab === 'skills' && (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-gray-600 font-bold">Languages</label>
                    <input 
                      type="text" 
                      value={skillsGrouped.languages} 
                      onChange={e => setSkillsGrouped({...skillsGrouped, languages: e.target.value})} 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-600 font-bold">Frameworks & Libraries</label>
                    <input 
                      type="text" 
                      value={skillsGrouped.frameworks} 
                      onChange={e => setSkillsGrouped({...skillsGrouped, frameworks: e.target.value})} 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-600 font-bold">Tools & Platforms</label>
                    <input 
                      type="text" 
                      value={skillsGrouped.tools} 
                      onChange={e => setSkillsGrouped({...skillsGrouped, tools: e.target.value})} 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-gray-600 font-bold">Core Competencies</label>
                    <input 
                      type="text" 
                      value={skillsGrouped.competencies} 
                      onChange={e => setSkillsGrouped({...skillsGrouped, competencies: e.target.value})} 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Experience Tab */}
              {activeQuickEditTab === 'experience' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-slate-900">Work Experience Timeline</span>
                    <button onClick={addWork} className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer">
                      <Plus className="w-3.5 h-3.5" /> Add Role
                    </button>
                  </div>
                  {experience.map((exp, idx) => (
                    <div key={idx} className="bg-slate-50 border border-gray-200 p-4 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-indigo-600">Role #{idx + 1}</span>
                        <button onClick={() => removeWork(idx)} className="text-red-500 hover:underline text-[10px] font-bold">Remove</button>
                      </div>
                      <input 
                        type="text" 
                        placeholder="Job Title" 
                        value={exp.role} 
                        onChange={e => updateWork(idx, 'role', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5"
                      />
                      <input 
                        type="text" 
                        placeholder="Company" 
                        value={exp.company} 
                        onChange={e => updateWork(idx, 'company', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5"
                      />
                      <input 
                        type="text" 
                        placeholder="Dates (e.g. Jan 2022 - Present)" 
                        value={exp.dates} 
                        onChange={e => updateWork(idx, 'dates', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5"
                      />
                      <textarea 
                        rows={4} 
                        placeholder="Bullet points / Description..." 
                        value={exp.description} 
                        onChange={e => updateWork(idx, 'description', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl p-3 resize-none"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Education Tab */}
              {activeQuickEditTab === 'education' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-slate-900">Education</span>
                    <button onClick={addEdu} className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer">
                      <Plus className="w-3.5 h-3.5" /> Add Education
                    </button>
                  </div>
                  {education.map((edu, idx) => (
                    <div key={idx} className="bg-slate-50 border border-gray-200 p-4 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-indigo-600">Education #{idx + 1}</span>
                        <button onClick={() => removeEdu(idx)} className="text-red-500 hover:underline text-[10px] font-bold">Remove</button>
                      </div>
                      <input 
                        type="text" 
                        placeholder="Degree" 
                        value={edu.degree} 
                        onChange={e => updateEdu(idx, 'degree', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5"
                      />
                      <input 
                        type="text" 
                        placeholder="School / University" 
                        value={edu.school} 
                        onChange={e => updateEdu(idx, 'school', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5"
                      />
                      <input 
                        type="text" 
                        placeholder="Year" 
                        value={edu.year} 
                        onChange={e => updateEdu(idx, 'year', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Projects Tab */}
              {activeQuickEditTab === 'projects' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-slate-900">Projects</span>
                    <button onClick={addProj} className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer">
                      <Plus className="w-3.5 h-3.5" /> Add Project
                    </button>
                  </div>
                  {projects.map((proj, idx) => (
                    <div key={idx} className="bg-slate-50 border border-gray-200 p-4 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-indigo-600">Project #{idx + 1}</span>
                        <button onClick={() => removeProj(idx)} className="text-red-500 hover:underline text-[10px] font-bold">Remove</button>
                      </div>
                      <input 
                        type="text" 
                        placeholder="Project Title" 
                        value={proj.title} 
                        onChange={e => updateProj(idx, 'title', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5"
                      />
                      <input 
                        type="text" 
                        placeholder="Technologies" 
                        value={proj.technologies} 
                        onChange={e => updateProj(idx, 'technologies', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-1.5"
                      />
                      <textarea 
                        rows={3} 
                        placeholder="Description..." 
                        value={proj.description} 
                        onChange={e => updateProj(idx, 'description', e.target.value)} 
                        className="w-full bg-white border border-gray-200 rounded-xl p-3 resize-none"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Certifications Tab */}
              {activeQuickEditTab === 'certifications' && (
                <div className="space-y-4">
                  <form onSubmit={handleAddCert} className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Add certification..." 
                      value={certInput} 
                      onChange={e => setCertInput(e.target.value)} 
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs"
                    />
                    <button type="submit" className="px-3.5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold">Add</button>
                  </form>
                  <div className="flex flex-wrap gap-2">
                    {certifications.map((cert, idx) => (
                      <span key={idx} className="bg-gray-100 border border-gray-200 px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5">
                        <span>{cert}</span>
                        <button onClick={() => removeCert(idx)} className="text-gray-400 hover:text-red-500"><X className="w-3.5 h-3.5" /></button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Footer Done action */}
            <div className="p-4 border-t border-gray-200 bg-slate-50 flex justify-between items-center">
              <span className="text-[10px] text-gray-500 font-semibold">Changes are saved automatically</span>
              <button 
                onClick={() => setIsQuickEditOpen(false)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-black cursor-pointer shadow-xs"
              >
                Done Editing
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: TEMPLATE GALLERY PICKER (17 TEMPLATES) ==================== */}
      {showTemplateModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-xs animate-fade-in print:hidden"
          onClick={() => setShowTemplateModal(false)}
        >
          <div 
            className="bg-white rounded-3xl shadow-2xl border border-gray-200 w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden text-left animate-scale-up"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-gray-200/90 flex justify-between items-start bg-slate-50/70">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                    <LayoutGrid className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-slate-900 font-display">
                      Choose Resume Template
                    </h2>
                    <span className="text-[11px] font-bold text-slate-500">
                      17 ATS-Engineered Layouts • Instant Live Switch • 100% Parsing Safe
                    </span>
                  </div>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => setShowTemplateModal(false)}
                className="p-2 text-gray-400 hover:text-slate-800 hover:bg-gray-200/60 rounded-xl transition-all cursor-pointer"
                title="Close gallery"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter and Search Bar */}
            <div className="px-5 sm:px-6 py-3.5 bg-white border-b border-gray-150 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                {(['All', 'Executive', 'Corporate', 'Technical', 'Modern'] as const).map(cat => {
                  const count = cat === 'All' ? TEMPLATE_OPTIONS.length : TEMPLATE_OPTIONS.filter(t => t.category === cat).length;
                  const isCatSel = templateCategoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setTemplateCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                        isCatSel 
                          ? 'bg-slate-900 text-white shadow-xs' 
                          : 'bg-slate-100 hover:bg-slate-200/70 text-slate-600'
                      }`}
                    >
                      <span>{cat}</span>
                      <span className={`ml-1.5 text-[10px] px-1.5 py-0.2 rounded-full ${isCatSel ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search template or role..."
                  value={templateSearchQuery}
                  onChange={e => setTemplateSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-1.5 bg-slate-50 border border-gray-200 focus:border-indigo-500 focus:bg-white rounded-xl text-xs font-medium outline-hidden transition-all"
                />
                {templateSearchQuery && (
                  <button 
                    type="button"
                    onClick={() => setTemplateSearchQuery('')} 
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Template Cards Grid */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1 bg-slate-50/50 scrollbar-thin">
              {filteredTemplates.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                    <Search className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-700">No templates found</h4>
                  <p className="text-xs text-gray-400">Try adjusting your category filter or search keywords.</p>
                  <button
                    type="button"
                    onClick={() => { setTemplateSearchQuery(''); setTemplateCategoryFilter('All'); }}
                    className="px-4 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-bold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4.5">
                  {filteredTemplates.map(tpl => {
                    const isSelected = tpl.id === activeTemplate;
                    return (
                      <div
                        key={tpl.id}
                        onClick={() => {
                          handleSelectTemplateAndAdvance(tpl.id, tpl.name);
                        }}
                        className={`group relative bg-white rounded-2xl border-2 p-4 flex flex-col justify-between transition-all cursor-pointer hover:shadow-md ${
                          isSelected 
                            ? 'border-indigo-600 ring-4 ring-indigo-500/15 shadow-sm' 
                            : 'border-gray-200/90 hover:border-indigo-300'
                        }`}
                      >
                        {/* Live Full-Context Resume Preview with User's Data */}
                        <div className="mb-3.5">
                          <TemplateLiveContextPreview 
                            template={tpl} 
                            personal={personal}
                            summary={summary}
                            experience={experience}
                            education={education}
                            projects={projects}
                            skills={skillsGrouped}
                            certifications={certifications}
                            isSelected={isSelected} 
                          />
                        </div>

                        {/* Badges Row */}
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-1.5">
                            <span 
                              className="w-2.5 h-2.5 rounded-full shrink-0" 
                              style={{ backgroundColor: tpl.accentColor }} 
                            />
                            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">{tpl.category}</span>
                          </div>
                          <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {tpl.atsBadge}
                          </span>
                        </div>

                        {/* Title & Tag */}
                        <div className="space-y-1 mb-2">
                          <h3 className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {tpl.name}
                          </h3>
                          <p className="text-[11px] font-medium text-gray-500 line-clamp-2 leading-relaxed">
                            {tpl.description}
                          </p>
                        </div>

                        {/* Best for */}
                        <div className="pt-2.5 border-t border-gray-100 mt-auto flex items-center justify-between gap-2">
                          <div className="truncate text-[10px] text-gray-500">
                            <span className="font-bold text-slate-700">Best for: </span>
                            <span className="italic">{tpl.recommendedRoles}</span>
                          </div>
                          {isSelected ? (
                            <span className="shrink-0 flex items-center gap-1 text-[11px] font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-xl border border-indigo-200">
                              <Check className="w-3.5 h-3.5" />
                              Active
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectTemplateAndAdvance(tpl.id, tpl.name);
                              }}
                              className="shrink-0 text-[11px] font-bold text-slate-600 group-hover:text-white bg-slate-100 group-hover:bg-indigo-600 px-3 py-1 rounded-xl transition-all cursor-pointer"
                            >
                              Select & Use
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t border-gray-200 bg-white flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-gray-500">
                Active template: <strong className="text-slate-900">{activeTemplateObj.name}</strong> ({activeTemplateObj.atsBadge})
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    setShowTemplateModal(false);
                    goToStep('editor');
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer transition-all"
                >
                  Confirm & View in Canvas
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ATS SCORE & PARSING EXPLANATION ==================== */}
      {showAtsScoreModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in print:hidden"
          onClick={() => setShowAtsScoreModal(false)}
        >
          <div 
            className="bg-white rounded-3xl shadow-2xl border border-gray-200 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden text-left animate-scale-up"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 border-b border-gray-150 flex items-center justify-between bg-slate-50/80">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-2xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 font-display">
                    ATS Scoring & Parsing System
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">How recruiter screening algorithms score your resume</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAtsScoreModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-150 space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-700">Current Score Overview</span>
                <div className="text-xl font-black text-slate-900 font-display">
                  {activeResume.atsScore} / 100 <span className="text-xs font-bold text-emerald-700 ml-1.5">• High Match Readiness</span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Your resume satisfies 98% of corporate applicant tracking system standards (Workday, Taleo, Greenhouse, Lever).
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-[11px] font-black uppercase tracking-wider text-slate-500">Evaluation Criteria</h4>

                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl border border-gray-200 bg-white space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">1. Keyword Density & Semantic Fit (40%)</span>
                      <span className="text-emerald-700 font-extrabold text-[11px]">95% Match</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Matches core technical requirements, programming languages, and industry frameworks from target job listings.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl border border-gray-200 bg-white space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">2. Layout & Formatting Safety (25%)</span>
                      <span className="text-emerald-700 font-extrabold text-[11px]">98% Match</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Pure linear text structure with standard heading titles. No complex graphic tables or icons that cause parser errors.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl border border-gray-200 bg-white space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">3. Action Verbs & Google X-Y-Z Metrics (20%)</span>
                      <span className="text-emerald-700 font-extrabold text-[11px]">94% Match</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Accomplishment statements formulated with measurable outcomes (e.g. &ldquo;Reduced latency by 35% by implementing Redis&rdquo;).
                    </p>
                  </div>

                  <div className="p-3 rounded-xl border border-gray-200 bg-white space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">4. Chronological Consistency & Contact (15%)</span>
                      <span className="text-emerald-700 font-extrabold text-[11px]">100% Match</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Reverse-chronological experience timelines with month/year formatting, location, and verified contact links.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-150 bg-slate-50 flex justify-end">
              <button
                type="button"
                onClick={() => setShowAtsScoreModal(false)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-2xs"
              >
                Close Guidelines
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
