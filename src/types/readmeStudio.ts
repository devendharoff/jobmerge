export type ReadmeThemeCategory = 'original' | 'developer' | 'aesthetic' | 'seasonal' | 'holiday';

export interface ReadmeTheme {
  id: string;
  name: string;
  color: string;
  description: string;
  category: ReadmeThemeCategory;
  free?: boolean;
  bgDark: string;
  cardBg: string;
  border: string;
  text: string;
  textMuted: string;
  badgeBg: string;
  statsTheme: string;
  glowColor: string;
}

export type ReadmeTemplateCategory = 'creative' | 'technical' | 'recruiter' | 'open-source' | 'reference' | 'all';

export type ReadmeSectionId = 
  | 'header' 
  | 'about' 
  | 'skills' 
  | 'projects' 
  | 'stats' 
  | 'heatmap' 
  | 'architecture' 
  | 'highlights'
  | 'connect';

export interface ReadmeTemplate {
  id: string;
  label: string;
  description: string;
  category: 'creative' | 'technical' | 'recruiter' | 'open-source' | 'reference' | string;
  pricing?: 'free' | 'paid';
  previewMode?: string;
  previewAsset?: string;
  saves?: number;
  likes?: number;
  trend?: number;
  animated?: boolean;
  source?: string;
  availableInStudio?: boolean;
  sections: ReadmeSectionId[] | string[];
  theme: string;
  sectionStyle?: string;
  style?: string;
  goal?: string;
  structure?: string;
  tone?: string;
  motionStyle?: string;
  markdown?: string;
}

export interface ReadmeProjectItem {
  id: string;
  name: string;
  description: string;
  url: string;
  repo?: string;
  stars?: number;
  forks?: number;
  language?: string;
  tech: string[];
}

export interface ReadmeArchitectureDiagram {
  enabled: boolean;
  repoName: string;
  explanation: string;
  mermaidSyntax: string;
}

export interface ReadmeLanguageStat {
  name: string;
  color: string;
  percentage: number;
}

export interface ReadmeProfileData {
  username: string;
  fullName: string;
  title: string;
  bio: string;
  company: string;
  location: string;
  avatarUrl: string;
  followers?: number;
  following?: number;
  totalContributions?: number;
  totalStars?: number;
  totalRepos?: number;
  languages?: ReadmeLanguageStat[];
  skills: string[];
  currentFocus: string;
  learning: string;
  achievements: string[];
  projects: ReadmeProjectItem[];
  architectureDiagram?: ReadmeArchitectureDiagram;
  markdownMap?: Record<string, string>;
  socials: {
    github?: string;
    linkedin?: string;
    portfolio?: string;
    email?: string;
    twitter?: string;
  };
  enabledSections: Record<ReadmeSectionId, boolean>;
  statsConfig: {
    showStatsCard: boolean;
    showStreak: boolean;
    showTopLanguages: boolean;
    showHeatmap: boolean;
    compactStats: boolean;
  };
}
