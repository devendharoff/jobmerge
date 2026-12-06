import { GoResumeTemplate, GORESUME_TEMPLATES_CATALOG, findTemplate } from '../../data/goresumeTemplates';
import { classifyResumeText } from '../../utils/resumeClassifier';

export type StudioSectionId =
  | 'summary'
  | 'experience'
  | 'education'
  | 'achievements'
  | 'skills'
  | 'projects'
  | 'languages'
  | 'certifications';

export const SECTION_LABELS: Record<StudioSectionId, string> = {
  summary: 'Summary',
  experience: 'Experience',
  education: 'Education',
  achievements: 'Key Achievements',
  skills: 'Skills',
  projects: 'Projects',
  languages: 'Languages',
  certifications: 'Certifications',
};

export interface StudioPersonal {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  photo: string;
  summary: string;
}

export interface StudioExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  dates: string;
  bullets: string;
}

export interface StudioEducationItem {
  id: string;
  degree: string;
  school: string;
  dates: string;
  score?: string;
}

export interface StudioAchievementItem {
  id: string;
  title: string;
  detail: string;
}

export interface StudioProjectItem {
  id: string;
  name: string;
  link: string;
  description: string;
}

export interface StudioLanguageItem {
  id: string;
  name: string;
  level: string;
}

export interface StudioStyle {
  accent: string;
  font: string;
  fontSize: number;
  lineHeight: number;
  margin: number;
  showPhoto?: boolean;
  showLogos?: boolean;
}

export interface StudioResumeDoc {
  id: string;
  title: string;
  templateId: string;
  style: StudioStyle;
  enabledSections: StudioSectionId[];
  layout: {
    left: StudioSectionId[];
    right: StudioSectionId[];
  };
  personal: StudioPersonal;
  experience: StudioExperienceItem[];
  education: StudioEducationItem[];
  achievements: StudioAchievementItem[];
  projects: StudioProjectItem[];
  skills: string[];
  languages: StudioLanguageItem[];
  certifications: string[];
  updatedAt: string;
}

export interface UserProfileInput {
  name?: string;
  role?: string;
  email?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  avatarUrl?: string;
  skills?: string[];
  resumeText?: string;
}

export function createSampleDoc(templateId = 'double-column'): StudioResumeDoc {
  const tpl = findTemplate(templateId);
  return {
    id: `doc-${Date.now()}`,
    title: 'Isabella Adams — Resume',
    templateId: tpl.id,
    style: {
      accent: tpl.defaultColor || '#204050',
      font: tpl.font || 'Rubik, sans-serif',
      fontSize: 11,
      lineHeight: 1.48,
      margin: 34,
      showPhoto: tpl.supportsPhoto,
      showLogos: tpl.hasLogos,
    },
    enabledSections: ['summary', 'experience', 'education', 'achievements', 'skills', 'projects', 'languages'],
    layout: {
      left: ['summary', 'experience', 'projects'],
      right: ['achievements', 'education', 'skills', 'languages', 'certifications'],
    },
    personal: {
      name: 'Isabella Adams',
      title: 'Senior Curriculum Coordinator & Product Lead',
      email: 'isabella.adams@jobmerge.io',
      phone: '+1 (310) 555-0194',
      location: 'Los Angeles, CA',
      linkedin: 'linkedin.com/in/isabellaadams',
      github: '',
      portfolio: '',
      photo: '',
      summary:
        'Results-driven leader with 7+ years of experience designing scalable learning systems, mentoring cross-functional teams, and driving 35%+ measurable engagement growth.',
    },
    experience: [
      {
        id: 'exp-1',
        role: 'Senior Curriculum Coordinator',
        company: 'Los Angeles Unified District',
        location: 'Los Angeles, CA',
        dates: '2021 – Present',
        bullets:
          '• Spearheaded district-wide STEM curriculum rollout across 40+ schools, reaching 18,000+ students.\n• Increased AP program participation by 32% through data-driven instructional frameworks.\n• Managed a $1.4M annual program budget and mentored 14 instructional leads.',
      },
      {
        id: 'exp-2',
        role: 'Lead Instructional Designer',
        company: 'BrightPath EdTech',
        location: 'San Francisco, CA',
        dates: '2018 – 2021',
        bullets:
          '• Designed interactive digital learning modules, boosting course completion rates by 44%.\n• Partnered with engineering and UX teams to ship accessible WCAG 2.1 AA assessments.',
      },
    ],
    education: [
      {
        id: 'edu-1',
        degree: 'M.Ed. in Educational Leadership',
        school: 'Stanford University',
        dates: '2016 – 2018',
      },
      {
        id: 'edu-2',
        degree: 'B.A. in Applied Mathematics',
        school: 'UC Berkeley',
        dates: '2012 – 2016',
      },
    ],
    achievements: [
      {
        id: 'ach-1',
        title: '32% AP Program Expansion',
        detail: 'Led expansion of STEM & AP pathways across 12 underserved high schools.',
      },
      {
        id: 'ach-2',
        title: 'National Educator Award',
        detail: 'Recognized for innovative blended-learning curriculum design in 2023.',
      },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'OpenSTEM Curriculum Portal',
        link: 'github.com/iadams/openstem',
        description: 'Open-source K-12 STEM lesson repository used by 2,400+ teachers.',
      },
    ],
    skills: [
      'Curriculum Design',
      'Program Management',
      'Data Analytics',
      'Stakeholder Alignment',
      'SQL & Tableau',
      'UX Research',
      'Team Leadership',
    ],
    languages: [
      { id: 'lang-1', name: 'English', level: 'Native' },
      { id: 'lang-2', name: 'Spanish', level: 'Proficient' },
    ],
    certifications: ['PMP Certified Project Manager', 'Google Data Analytics Professional'],
    updatedAt: new Date().toISOString(),
  };
}

export function buildDocFromUserProfile(
  userProfile?: UserProfileInput,
  template?: GoResumeTemplate
): StudioResumeDoc {
  const tpl = template || GORESUME_TEMPLATES_CATALOG[0];
  let classified: any = null;
  if (userProfile?.resumeText && userProfile.resumeText.trim().length > 30) {
    try {
      classified = classifyResumeText(userProfile.resumeText);
    } catch {
      classified = null;
    }
  }

  const realName =
    userProfile?.name && userProfile.name !== 'Candidate' && !userProfile.name.includes('Super Admin')
      ? userProfile.name
      : '';

  const rawLoc = classified?.personal?.location || userProfile?.location || '';
  const looksLikeSkills = /\b(react|typescript|javascript|python|java|node\.js|next\.js|sql|aws|docker|css|html)\b/i.test(rawLoc);

  const personal: StudioPersonal = {
    name: classified?.personal?.name || realName || 'Your Name',
    title: classified?.personal?.title || userProfile?.role || 'Target Role / Headline',
    email: classified?.personal?.email || userProfile?.email || '',
    phone: classified?.personal?.phone || userProfile?.phone || '',
    location: looksLikeSkills ? '' : rawLoc,
    linkedin: classified?.personal?.linkedin || userProfile?.linkedin || '',
    github: classified?.personal?.github || userProfile?.github || '',
    portfolio: classified?.personal?.portfolio || userProfile?.portfolio || '',
    photo: userProfile?.avatarUrl || '',
    summary:
      classified?.summary ||
      'Experienced professional focused on delivering measurable impact, cross-functional execution, and scalable technical solutions.',
  };

  const experience: StudioExperienceItem[] =
    classified?.experience?.length > 0
      ? classified.experience.map((e: any, idx: number) => ({
          id: `exp-${Date.now()}-${idx}`,
          role: e.role || '',
          company: e.company || '',
          location: e.location || '',
          dates: e.dates || '',
          bullets: e.description || '',
        }))
      : [
          {
            id: `exp-${Date.now()}-0`,
            role: userProfile?.role || 'Role Title',
            company: 'Company Name',
            location: userProfile?.location || 'City, State',
            dates: '2022 – Present',
            bullets: '• Delivered key initiatives and collaborated across product and engineering teams.',
          },
        ];

  const education: StudioEducationItem[] =
    classified?.education?.length > 0
      ? classified.education.map((ed: any, idx: number) => ({
          id: `edu-${Date.now()}-${idx}`,
          degree: ed.degree || '',
          school: ed.school || '',
          dates: ed.year || '',
          score: ed.gpa || '',
        }))
      : [
          {
            id: `edu-${Date.now()}-0`,
            degree: 'B.S. in Computer Science',
            school: 'University Name',
            dates: '2018 – 2022',
          },
        ];

  const projects: StudioProjectItem[] =
    classified?.projects?.length > 0
      ? classified.projects.map((p: any, idx: number) => ({
          id: `proj-${Date.now()}-${idx}`,
          name: p.title || '',
          link: p.url || '',
          description: p.description || '',
        }))
      : [];

  const skills: string[] =
    Array.isArray(userProfile?.skills) && userProfile!.skills!.length > 0
      ? userProfile!.skills!
      : classified?.skills?.competencies
      ? String(classified.skills.competencies)
          .split(',')
          .map((s: string) => s.trim())
          .filter(Boolean)
      : ['TypeScript', 'React', 'Node.js', 'SQL', 'System Design'];

  return {
    id: `doc-${Date.now()}`,
    title: personal.name !== 'Your Name' ? `${personal.name} — Resume` : 'Untitled Resume',
    templateId: tpl.id,
    style: {
      accent: tpl.defaultColor || '#204050',
      font: tpl.font || 'Rubik, sans-serif',
      fontSize: 11,
      lineHeight: 1.48,
      margin: 34,
      showPhoto: tpl.supportsPhoto,
      showLogos: tpl.hasLogos,
    },
    enabledSections: ['summary', 'experience', 'education', 'skills', 'projects', 'achievements', 'languages'],
    layout: {
      left: ['summary', 'experience', 'projects'],
      right: ['achievements', 'education', 'skills', 'languages', 'certifications'],
    },
    personal,
    experience,
    education,
    achievements: [],
    projects,
    skills,
    languages: [{ id: 'lang-1', name: 'English', level: 'Fluent' }],
    certifications: classified?.certifications || [],
    updatedAt: new Date().toISOString(),
  };
}
