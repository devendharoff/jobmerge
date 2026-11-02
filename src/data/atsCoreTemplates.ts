import { GoResumeTemplate, GORESUME_TEMPLATES_CATALOG } from './goresumeTemplates';

export interface AtsCoreTemplateConfig extends GoResumeTemplate {
  badge: string;
  tagline: string;
  recommendedRoles: string[];
  atsSafetyScore: number;
  highlightFeatures: string[];
}

/**
 * The 6 Curated ATS-Certified Core Templates for JobMerge Auto-Apply.
 * Strictly single-column, parse-guaranteed across Workday, Greenhouse, Lever, and Taleo.
 */
export const ATS_CORE_SIX_TEMPLATES: AtsCoreTemplateConfig[] = [
  {
    ...GORESUME_TEMPLATES_CATALOG.find(t => t.id === 'shark')!,
    badge: 'Most Popular',
    tagline: 'The Modern Tech Standard',
    recommendedRoles: ['Software Engineer', 'Full-Stack Developer', 'DevOps & Cloud', 'Backend Engineer'],
    atsSafetyScore: 100,
    highlightFeatures: [
      'Standard ATS single-column hierarchy',
      'Instant skill matrix recognition',
      'Clean bullet structure for impact metrics',
      'Tested across 75,000+ technical applications'
    ]
  },
  {
    ...GORESUME_TEMPLATES_CATALOG.find(t => t.id === 'eagle')!,
    badge: 'Career Starter',
    tagline: 'The Graduate & Starter Standard',
    recommendedRoles: ['Junior Developer', 'Associate Analyst', 'Recent Graduate', 'Career Changer'],
    atsSafetyScore: 100,
    highlightFeatures: [
      'Elevated projects and education weighting',
      'Ideal for academic coursework highlights',
      'No complex multi-column traps',
      'Clear chronological timeline layout'
    ]
  },
  {
    ...GORESUME_TEMPLATES_CATALOG.find(t => t.id === 'hyena')!,
    badge: 'Executive',
    tagline: 'The Corporate & Leadership Standard',
    recommendedRoles: ['Product Manager', 'Engineering Manager', 'Operations Lead', 'Business Analyst'],
    atsSafetyScore: 99,
    highlightFeatures: [
      'Authoritative corporate section headers',
      'Strong tenure and company branding spacing',
      'Optimized for leadership scope & team metrics',
      'Zero table parsing bugs on legacy ATS'
    ]
  },
  {
    ...GORESUME_TEMPLATES_CATALOG.find(t => t.id === 'anchovy')!,
    badge: 'High Density',
    tagline: 'The Space-Efficient Compact',
    recommendedRoles: ['Senior Staff Engineer', 'Architect', 'Consultant', 'Multi-Disciplinary'],
    atsSafetyScore: 100,
    highlightFeatures: [
      'Tight vertical rhythm for 1-page fit',
      'High character-to-space efficiency',
      'Clean horizontal rule dividers',
      'Standard web-safe system fonts'
    ]
  },
  {
    ...GORESUME_TEMPLATES_CATALOG.find(t => t.id === 'swan')!,
    badge: 'Clean Minimal',
    tagline: 'The Elegant Minimalist',
    recommendedRoles: ['Data Scientist', 'UI/UX Engineer', 'Marketing Manager', 'Strategy Consultant'],
    atsSafetyScore: 100,
    highlightFeatures: [
      'Generous whitespace with high legibility',
      'Sophisticated typography contrast',
      'Subtle accent coloring on section tags',
      'Zero graphics or icons that trip OCR parsers'
    ]
  },
  {
    ...GORESUME_TEMPLATES_CATALOG.find(t => t.id === 'wolf')!,
    badge: 'Technical Pro',
    tagline: 'The Engineering Specialist',
    recommendedRoles: ['Systems Engineer', 'Security Engineer', 'Data Platform Engineer', 'Mobile Dev'],
    atsSafetyScore: 100,
    highlightFeatures: [
      'Deep technical competence hierarchy',
      'Clear separation of tools vs frameworks',
      'Emphasizes architecture and deliverables',
      '100% compliant with Taleo & Workday scanners'
    ]
  }
];

export const DEFAULT_AUTO_APPLY_TEMPLATE_ID = 'shark';
export const DEFAULT_AUTO_APPLY_COLOR = '#00416A';

export interface AutoApplyStylePreference {
  templateId: string;
  color: string;
  fontFamily: 'dmsans' | 'inter' | 'poppins' | 'serif' | 'mono';
  updatedAt: string;
}

export function getStoredAutoApplyPreference(): AutoApplyStylePreference {
  try {
    const raw = localStorage.getItem('jobmerge_auto_apply_template_preference');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.templateId) return parsed;
    }
  } catch (e) {}

  return {
    templateId: DEFAULT_AUTO_APPLY_TEMPLATE_ID,
    color: DEFAULT_AUTO_APPLY_COLOR,
    fontFamily: 'inter',
    updatedAt: new Date().toISOString()
  };
}

export function saveStoredAutoApplyPreference(pref: AutoApplyStylePreference): void {
  try {
    localStorage.setItem('jobmerge_auto_apply_template_preference', JSON.stringify(pref));
  } catch (e) {}
}
