import { UserProfile, JobApplication } from '../../types';

export type TargetPortal = 
  | 'LinkedIn' 
  | 'Indeed' 
  | 'ZipRecruiter' 
  | 'Glassdoor' 
  | 'Naukri' 
  | 'Unstop' 
  | 'Wellfound' 
  | 'Lever' 
  | 'Greenhouse';

export interface PortalConfig {
  name: string;
  badge: string;
  color: string;
  bg: string;
  logo: string;
  fallbackLogo: string;
  domain: string;
  supportsEasyApply: boolean;
}

export const PORTAL_CONFIGS: Record<TargetPortal, PortalConfig> = {
  LinkedIn: { 
    name: 'LinkedIn', 
    badge: 'Easy Apply', 
    color: 'text-[#FF5400] border-[#FF5400]/35', 
    bg: 'bg-[#F9E2E1]', 
    logo: '/assets/logos/job_websites/linkedin.png', 
    fallbackLogo: 'https://cdn.simpleicons.org/linkedin/0A66C2',
    domain: 'linkedin.com',
    supportsEasyApply: true
  },
  Indeed: { 
    name: 'Indeed', 
    badge: 'Easy Apply', 
    color: 'text-[#FF5400] border-[#FF5400]/35', 
    bg: 'bg-[#F9E2E1]', 
    logo: '/assets/logos/job_websites/indeed.png', 
    fallbackLogo: 'https://cdn.simpleicons.org/indeed/2164F3',
    domain: 'indeed.com',
    supportsEasyApply: true
  },
  ZipRecruiter: { 
    name: 'ZipRecruiter', 
    badge: '1-Click Apply', 
    color: 'text-emerald-600 border-emerald-200', 
    bg: 'bg-emerald-50', 
    logo: '/assets/logos/job_websites/ziprecruiter.png', 
    fallbackLogo: 'https://www.google.com/s2/favicons?sz=128&domain=ziprecruiter.com',
    domain: 'ziprecruiter.com',
    supportsEasyApply: true
  },
  Glassdoor: { 
    name: 'Glassdoor', 
    badge: 'Direct Apply', 
    color: 'text-emerald-700 border-emerald-300', 
    bg: 'bg-emerald-50', 
    logo: '/assets/logos/job_websites/glassdoor.png', 
    fallbackLogo: 'https://cdn.simpleicons.org/glassdoor/0CAA41',
    domain: 'glassdoor.com',
    supportsEasyApply: true
  },
  Naukri: { 
    name: 'Naukri.com', 
    badge: 'FastApply 🇮🇳', 
    color: 'text-sky-600 border-sky-200', 
    bg: 'bg-sky-50', 
    logo: 'https://www.google.com/s2/favicons?sz=128&domain=naukri.com', 
    fallbackLogo: 'https://cdn.simpleicons.org/naukri',
    domain: 'naukri.com',
    supportsEasyApply: true
  },
  Unstop: { 
    name: 'Unstop', 
    badge: 'Campus Drive', 
    color: 'text-[#FF5400] border-[#FF5400]/35', 
    bg: 'bg-[#F9E2E1]', 
    logo: 'https://www.google.com/s2/favicons?sz=128&domain=unstop.com', 
    fallbackLogo: 'https://unstop.com/favicon.ico',
    domain: 'unstop.com',
    supportsEasyApply: true
  },
  Wellfound: { 
    name: 'Wellfound', 
    badge: 'Startup Apply', 
    color: 'text-rose-600 border-rose-200', 
    bg: 'bg-rose-50', 
    logo: 'https://cdn.simpleicons.org/wellfound/000000', 
    fallbackLogo: 'https://www.google.com/s2/favicons?sz=128&domain=wellfound.com',
    domain: 'wellfound.com',
    supportsEasyApply: true
  },
  Lever: { 
    name: 'Lever.co', 
    badge: 'ATS Direct', 
    color: 'text-amber-600 border-amber-200', 
    bg: 'bg-amber-50', 
    logo: 'https://www.google.com/s2/favicons?sz=128&domain=lever.co', 
    fallbackLogo: 'https://www.google.com/s2/favicons?sz=128&domain=lever.co',
    domain: 'lever.co',
    supportsEasyApply: false
  },
  Greenhouse: { 
    name: 'Greenhouse.io', 
    badge: 'ATS Direct', 
    color: 'text-emerald-800 border-emerald-300', 
    bg: 'bg-emerald-50', 
    logo: 'https://www.google.com/s2/favicons?sz=128&domain=greenhouse.io', 
    fallbackLogo: 'https://www.google.com/s2/favicons?sz=128&domain=greenhouse.io',
    domain: 'greenhouse.io',
    supportsEasyApply: false
  },
};

export interface StrategyPreset {
  id: string;
  name: string;
  desc: string;
  titles: string[];
  location: string[];
  tags: string[];
  portal: TargetPortal;
  datePosted: string;
  candidateType?: 'student_intern' | 'fresher' | 'experienced';
}

export const STRATEGY_PRESETS: StrategyPreset[] = [
  {
    id: 'intern-student',
    name: '🎓 Internship & Student Co-op (India & Remote)',
    desc: 'Target Software, Web & Full Stack Internships for college students',
    titles: ['Software Engineering Intern', 'Frontend Intern', 'Web Development Intern', 'React Developer Intern'],
    location: ['Bengaluru', 'Remote', 'India'],
    tags: ['Internships', 'College Students', '30 jobs'],
    portal: 'LinkedIn',
    datePosted: 'Past week',
    candidateType: 'student_intern'
  },
  {
    id: 'fullstack-india',
    name: '🔥 Full-Stack Dev (India Remote / Tech Hubs)',
    desc: 'High-yield Bengaluru, Hyderabad & Remote Indian roles',
    titles: ['Software Engineer', 'Full Stack Developer', 'React Developer'],
    location: ['Bengaluru', 'India'],
    tags: ['India Remote', '50-100 jobs', 'Past week'],
    portal: 'LinkedIn',
    datePosted: 'Past week',
    candidateType: 'experienced'
  },
  {
    id: 'entry-tech',
    name: '🎓 Tech Graduate / Entry-Level (India)',
    desc: 'Focus on Entry, Associate & Junior Software Engineer roles',
    titles: ['Graduate Software Engineer', 'Junior Frontend Developer', 'Associate Developer'],
    location: ['Bengaluru', 'Hyderabad', 'Pune'],
    tags: ['Entry Level', 'India', '30 jobs'],
    portal: 'Indeed',
    datePosted: 'Past 24 hours',
    candidateType: 'fresher'
  },
  {
    id: 'design-uiux',
    name: '🎨 UI/UX Product Designer (India)',
    desc: 'Product & Visual Design positions across top Indian tech hubs',
    titles: ['Product Designer', 'UI/UX Designer', 'UX Engineer'],
    location: ['Bengaluru', 'Mumbai', 'Remote'],
    tags: ['Product Design', 'India', '30 jobs'],
    portal: 'Glassdoor',
    datePosted: 'Past month',
    candidateType: 'experienced'
  },
  {
    id: 'aiml-data',
    name: '🤖 AI / ML & Data Science (India & Global)',
    desc: 'Target Machine Learning & Data positions',
    titles: ['Machine Learning Engineer', 'Data Scientist', 'AI Developer'],
    location: ['Bengaluru', 'Hyderabad', 'India'],
    tags: ['AI / ML', 'India & Global', '50 jobs'],
    portal: 'LinkedIn',
    datePosted: 'Past week',
    candidateType: 'experienced'
  }
];

export interface AutoApplyPersona {
  candidateType: 'student_intern' | 'fresher' | 'experienced';
  graduationYear: string;
  isCurrentlyEnrolled: string;
  internshipAvailability: string;
  gpaScore: string;
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber: string;
  phoneCountryCode: string;
  currentCity: string;
  postalCode: string;
  streetAddress?: string;
  country?: string;
  jobTitle?: string;
  summary?: string;
  fluentLanguages?: string[];
  eligibleCountries?: string[];
  visaRequired?: 'yes' | 'no' | string;
  experienceYears: string;
  desiredSalary: string;
  desiredSalaryCurrency?: string;
  currentCtc: string;
  currentSalaryCurrency?: string;
  noticePeriod: string;
  workModelPreference?: 'remote' | 'hybrid' | 'onsite' | 'any';
  legallyAuthorized: string;
  requireVisa: string;
  comfortableCommute: string;
  willingToRelocate: string;
  educationLevel: string;
  englishProficiency: string;
  websiteUrl: string;
  linkedinUrl: string;
  targetResumeName: string;
  resumeFilename: string;
  popupDismissAction: 'discard' | 'save';
  resumeStrategy: 'single_master' | 'tailored_per_job';
  birthday?: string;
  gender?: 'male' | 'female' | 'non_binary' | 'prefer_not_to_say' | string;
  ethnicity?: string;
  disability?: 'yes' | 'no' | 'no-comment' | string;
  drivingLicense?: string;
  isVeteran?: 'yes' | 'no' | string;
  securityClearance?: string;
  screeningCompleted?: boolean;
}

export type AutoApplyState = 
  | 'idle'
  | 'initializing'
  | 'scanning'
  | 'evaluating'
  | 'extracting_jd'
  | 'analyzing_keywords'
  | 'tailoring_resume'
  | 'uploading_resume'
  | 'preparing_application'
  | 'filling_form'
  | 'submitting'
  | 'verifying_result'
  | 'syncing'
  | 'completed'
  | 'paused'
  | 'needs_user_input'
  | 'failed'
  | 'cancelled'
  | 'submission_unknown';

export interface AutoApplyStats {
  applied: number;
  failed: number;
  skipped: number;
  remaining: number;
}

export interface ActivityTimelineItem {
  id: string;
  timestamp: string;
  timeString: string;
  action: string;
  role: string;
  company: string;
  portal: TargetPortal;
  status: 'Success' | 'Processing' | 'Skipped' | 'Error';
  rawLog?: string;
  jobLink?: string;
}

export interface ApplicationRecord {
  id: string;
  jobId?: string;
  title: string;
  company: string;
  location: string;
  platform: TargetPortal;
  appliedOn: string;
  status: 'Applied' | 'Processing' | 'Viewed' | 'In Review' | 'Interview' | 'Failed' | 'Skipped';
  jobLink?: string;
  reason?: string;
  resumeUsed?: string;
  notes?: string;
  matchedScore?: number;
}

export type AutoApplyTab = 'overview' | 'configuration' | 'live' | 'history';
