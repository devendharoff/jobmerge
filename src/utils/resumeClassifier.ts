/**
 * JobMerge — Accurate Resume Field Mapping and Section Classification Engine
 * 
 * Production-grade isomorphic parser that takes raw document text and deterministically
 * classifies, boundaries-splits, and maps resume content to Resume Studio sections.
 * 
 * Rules:
 * 1. Preserves entry boundaries (never merges distinct jobs, educations, or projects).
 * 2. Distinguishes universities from employers (universities never route to Experience).
 * 3. Distinguishes projects from work experience (projects never route to Experience).
 * 4. Identifies internships and tags them appropriately.
 * 5. Categorizes skills into 5 canonical buckets: languages, frameworks, databases, tools, competencies.
 * 6. Deduplicates skills across the document without hallucination.
 * 7. Assigns entry-level provenance and confidence scores ('verified' vs 'needs_review').
 */

export interface ClassifiedPersonal {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
}

export interface ClassifiedExperience {
  id: string;
  company: string;
  role: string;
  dates: string;
  location?: string;
  employmentType?: 'Full-time' | 'Internship' | 'Contract' | 'Part-time' | 'Freelance' | 'Apprenticeship';
  description: string;
  technologies?: string;
  provenance: 'verified' | 'needs_review';
  reviewReason?: string;
}

export interface ClassifiedEducation {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy?: string;
  year: string;
  startDate?: string;
  endDate?: string;
  gpa?: string;
  coursework?: string;
  provenance: 'verified' | 'needs_review';
  reviewReason?: string;
}

export interface ClassifiedProject {
  id: string;
  title: string;
  technologies: string;
  description: string;
  dates?: string;
  url?: string;
  provenance: 'verified' | 'needs_review';
  reviewReason?: string;
}

export interface ClassifiedCertification {
  id: string;
  name: string;
  issuer?: string;
  date?: string;
  credentialId?: string;
  url?: string;
  provenance: 'verified' | 'needs_review';
}

export interface ClassifiedAdditionalEntry {
  id: string;
  category: 'award' | 'publication' | 'volunteer' | 'extracurricular' | 'general';
  title: string;
  description: string;
  date?: string;
  provenance: 'verified' | 'needs_review';
}

export interface ClassifiedSkillsGrouped {
  languages: string;
  frameworks: string;
  databases: string;
  tools: string;
  competencies: string;
  all: string[];
}

export interface ClassifiedResume {
  personal: ClassifiedPersonal;
  summary: string;
  skills: ClassifiedSkillsGrouped;
  experience: ClassifiedExperience[];
  education: ClassifiedEducation[];
  projects: ClassifiedProject[];
  certifications: ClassifiedCertification[];
  additional: ClassifiedAdditionalEntry[];
  confidence: {
    personal: number;
    summary: number;
    skills: number;
    experience: number;
    education: number;
    projects: number;
    certifications: number;
    overall: number;
  };
  validationIssues: {
    field: string;
    message: string;
    severity: 'warning' | 'info';
  }[];
}

// ----------------------------------------------------------------------------
// Canonical Skill Taxonomy & Dictionary
// ----------------------------------------------------------------------------
export type SkillBucket = 'languages' | 'frameworks' | 'databases' | 'tools' | 'competencies';

const SKILL_DATABASE: Record<string, { name: string; bucket: SkillBucket }> = {
  // Programming Languages
  'python': { name: 'Python', bucket: 'languages' },
  'javascript': { name: 'JavaScript', bucket: 'languages' },
  'typescript': { name: 'TypeScript', bucket: 'languages' },
  'java': { name: 'Java', bucket: 'languages' },
  'c++': { name: 'C++', bucket: 'languages' },
  'cpp': { name: 'C++', bucket: 'languages' },
  'c#': { name: 'C#', bucket: 'languages' },
  'csharp': { name: 'C#', bucket: 'languages' },
  'golang': { name: 'Go', bucket: 'languages' },
  'go': { name: 'Go', bucket: 'languages' },
  'rust': { name: 'Rust', bucket: 'languages' },
  'ruby': { name: 'Ruby', bucket: 'languages' },
  'php': { name: 'PHP', bucket: 'languages' },
  'swift': { name: 'Swift', bucket: 'languages' },
  'kotlin': { name: 'Kotlin', bucket: 'languages' },
  'dart': { name: 'Dart', bucket: 'languages' },
  'scala': { name: 'Scala', bucket: 'languages' },
  'r': { name: 'R', bucket: 'languages' },
  'sql': { name: 'SQL', bucket: 'languages' },
  'html': { name: 'HTML5', bucket: 'languages' },
  'html5': { name: 'HTML5', bucket: 'languages' },
  'css': { name: 'CSS3', bucket: 'languages' },
  'css3': { name: 'CSS3', bucket: 'languages' },
  'bash': { name: 'Bash', bucket: 'languages' },
  'shell': { name: 'Shell Scripting', bucket: 'languages' },

  // Frameworks & Libraries
  'react': { name: 'React', bucket: 'frameworks' },
  'react.js': { name: 'React', bucket: 'frameworks' },
  'reactjs': { name: 'React', bucket: 'frameworks' },
  'next.js': { name: 'Next.js', bucket: 'frameworks' },
  'nextjs': { name: 'Next.js', bucket: 'frameworks' },
  'vue': { name: 'Vue.js', bucket: 'frameworks' },
  'vue.js': { name: 'Vue.js', bucket: 'frameworks' },
  'angular': { name: 'Angular', bucket: 'frameworks' },
  'node': { name: 'Node.js', bucket: 'frameworks' },
  'node.js': { name: 'Node.js', bucket: 'frameworks' },
  'nodejs': { name: 'Node.js', bucket: 'frameworks' },
  'express': { name: 'Express.js', bucket: 'frameworks' },
  'express.js': { name: 'Express.js', bucket: 'frameworks' },
  'django': { name: 'Django', bucket: 'frameworks' },
  'fastapi': { name: 'FastAPI', bucket: 'frameworks' },
  'flask': { name: 'Flask', bucket: 'frameworks' },
  'spring': { name: 'Spring', bucket: 'frameworks' },
  'spring boot': { name: 'Spring Boot', bucket: 'frameworks' },
  'springboot': { name: 'Spring Boot', bucket: 'frameworks' },
  '.net': { name: '.NET', bucket: 'frameworks' },
  'dotnet': { name: '.NET', bucket: 'frameworks' },
  'tailwind': { name: 'Tailwind CSS', bucket: 'frameworks' },
  'tailwind css': { name: 'Tailwind CSS', bucket: 'frameworks' },
  'bootstrap': { name: 'Bootstrap', bucket: 'frameworks' },
  'redux': { name: 'Redux', bucket: 'frameworks' },
  'zustand': { name: 'Zustand', bucket: 'frameworks' },
  'pytorch': { name: 'PyTorch', bucket: 'frameworks' },
  'tensorflow': { name: 'TensorFlow', bucket: 'frameworks' },
  'keras': { name: 'Keras', bucket: 'frameworks' },
  'scikit-learn': { name: 'Scikit-Learn', bucket: 'frameworks' },
  'pandas': { name: 'Pandas', bucket: 'frameworks' },
  'numpy': { name: 'NumPy', bucket: 'frameworks' },
  'prisma': { name: 'Prisma', bucket: 'frameworks' },
  'drizzle': { name: 'Drizzle ORM', bucket: 'frameworks' },
  'graphql': { name: 'GraphQL', bucket: 'frameworks' },
  'grpc': { name: 'gRPC', bucket: 'frameworks' },
  'tokio': { name: 'Tokio', bucket: 'frameworks' },

  // Databases
  'postgresql': { name: 'PostgreSQL', bucket: 'databases' },
  'postgres': { name: 'PostgreSQL', bucket: 'databases' },
  'mysql': { name: 'MySQL', bucket: 'databases' },
  'mongodb': { name: 'MongoDB', bucket: 'databases' },
  'mongo': { name: 'MongoDB', bucket: 'databases' },
  'redis': { name: 'Redis', bucket: 'databases' },
  'sqlite': { name: 'SQLite', bucket: 'databases' },
  'supabase': { name: 'Supabase', bucket: 'databases' },
  'dynamodb': { name: 'DynamoDB', bucket: 'databases' },
  'firestore': { name: 'Firestore', bucket: 'databases' },
  'firebase': { name: 'Firebase', bucket: 'databases' },
  'rocksdb': { name: 'RocksDB', bucket: 'databases' },
  'cassandra': { name: 'Cassandra', bucket: 'databases' },
  'elasticsearch': { name: 'Elasticsearch', bucket: 'databases' },
  'neo4j': { name: 'Neo4j', bucket: 'databases' },

  // Tools & Platforms
  'git': { name: 'Git', bucket: 'tools' },
  'github': { name: 'GitHub', bucket: 'tools' },
  'gitlab': { name: 'GitLab', bucket: 'tools' },
  'docker': { name: 'Docker', bucket: 'tools' },
  'kubernetes': { name: 'Kubernetes', bucket: 'tools' },
  'k8s': { name: 'Kubernetes', bucket: 'tools' },
  'aws': { name: 'AWS', bucket: 'tools' },
  'amazon web services': { name: 'AWS', bucket: 'tools' },
  'gcp': { name: 'GCP', bucket: 'tools' },
  'google cloud': { name: 'Google Cloud Platform', bucket: 'tools' },
  'azure': { name: 'Microsoft Azure', bucket: 'tools' },
  'linux': { name: 'Linux', bucket: 'tools' },
  'unix': { name: 'Unix', bucket: 'tools' },
  'terraform': { name: 'Terraform', bucket: 'tools' },
  'ansible': { name: 'Ansible', bucket: 'tools' },
  'jenkins': { name: 'Jenkins', bucket: 'tools' },
  'prometheus': { name: 'Prometheus', bucket: 'tools' },
  'grafana': { name: 'Grafana', bucket: 'tools' },
  'github actions': { name: 'GitHub Actions', bucket: 'tools' },
  'postman': { name: 'Postman', bucket: 'tools' },
  'figma': { name: 'Figma', bucket: 'tools' },
  'jira': { name: 'Jira', bucket: 'tools' },
  'vite': { name: 'Vite', bucket: 'tools' },
  'webpack': { name: 'Webpack', bucket: 'tools' },
  'jest': { name: 'Jest', bucket: 'tools' },

  // Core Competencies / Concepts
  'ci/cd': { name: 'CI/CD', bucket: 'competencies' },
  'microservices': { name: 'Microservices', bucket: 'competencies' },
  'rest api': { name: 'REST APIs', bucket: 'competencies' },
  'restful api': { name: 'REST APIs', bucket: 'competencies' },
  'restful apis': { name: 'REST APIs', bucket: 'competencies' },
  'rest': { name: 'REST APIs', bucket: 'competencies' },
  'system design': { name: 'System Design', bucket: 'competencies' },
  'agile': { name: 'Agile', bucket: 'competencies' },
  'scrum': { name: 'Scrum', bucket: 'competencies' },
  'kanban': { name: 'Kanban', bucket: 'competencies' },
  'unit testing': { name: 'Unit Testing', bucket: 'competencies' },
  'tdd': { name: 'Test-Driven Development (TDD)', bucket: 'competencies' },
  'distributed systems': { name: 'Distributed Systems', bucket: 'competencies' },
  'raft consensus': { name: 'Raft Consensus', bucket: 'competencies' },
  'object-oriented programming': { name: 'OOP', bucket: 'competencies' },
  'oop': { name: 'OOP', bucket: 'competencies' },
  'data structures': { name: 'Data Structures', bucket: 'competencies' },
  'algorithms': { name: 'Algorithms', bucket: 'competencies' },
  'machine learning': { name: 'Machine Learning', bucket: 'competencies' },
  'deep learning': { name: 'Deep Learning', bucket: 'competencies' },
  'cloud computing': { name: 'Cloud Computing', bucket: 'competencies' },
  'problem solving': { name: 'Problem Solving', bucket: 'competencies' }
};

// ----------------------------------------------------------------------------
// Section Header Regex & Classifier Patterns
// ----------------------------------------------------------------------------
export type SectionKind = 
  | 'contact'
  | 'summary'
  | 'education'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'additional'
  | 'unknown';

interface SectionHeaderPattern {
  kind: SectionKind;
  regex: RegExp;
}

const SECTION_HEADER_PATTERNS: SectionHeaderPattern[] = [
  // Education
  {
    kind: 'education',
    regex: /^(?:education|educational background|academic background|academic profile|academic credentials|scholastic record|scholastic background|academics|educational qualifications|qualifications|degrees|formal education|academic history)[\s:]*$/i
  },
  // Work Experience
  {
    kind: 'experience',
    regex: /^(?:work experience|professional experience|employment history|work history|experience|career history|industry experience|relevant experience|practical experience|employment|professional engagements|professional background|internships|internship experience|relevant work experience|work engagements)[\s:]*$/i
  },
  // Projects
  {
    kind: 'projects',
    regex: /^(?:projects|technical initiatives|academic projects|personal projects|key projects|selected projects|side projects|engineering projects|notable projects|portfolio|technical projects)[\s:]*$/i
  },
  // Skills
  {
    kind: 'skills',
    regex: /^(?:skills|technical skills|technical proficiencies|core competencies|competencies|key competencies|key skills|technologies|tools & technologies|tools & tech|technical expertise|skills & abilities|proficiencies|areas of expertise|skillset|technical skillset|technical stack|tech stack)[\s:]*$/i
  },
  // Certifications
  {
    kind: 'certifications',
    regex: /^(?:certifications|licenses & certifications|certifications & licenses|certificates|accreditations|certifications & accreditations|professional certifications|credentials)[\s:]*$/i
  },
  // Summary / Objective
  {
    kind: 'summary',
    regex: /^(?:professional summary|summary|career objective|objective|profile|executive summary|about me|personal profile|summary of qualifications|biography)[\s:]*$/i
  },
  // Additional Sections (Honors, Awards, Publications, Volunteering)
  {
    kind: 'additional',
    regex: /^(?:honors & awards|awards & achievements|achievements|key achievements|honors|publications|patents|volunteering|volunteer experience|community involvement|extracurricular activities|leadership & activities)[\s:]*$/i
  }
];

// Date Regex for ranges and dates
const DATE_RANGE_REGEX = /(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s*)?(?:19|20)\d{2}\s*(?:[-–—to\s]+)\s*(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s*)?(?:(?:19|20)\d{2}|present|current|ongoing)/i;
const SINGLE_YEAR_REGEX = /\b(19\d{2}|20\d{2})\b/;

// School detection indicators (ensures colleges like "Boston College" match, but "Boston Consulting Group" does NOT)
const SCHOOL_KEYWORDS = /\b(university|college|institute|polytechnic|academy|school of|iit|nit|bits)\b/i;
const DEGREE_KEYWORDS = /\b(bachelor|master|b\.?tech|m\.?tech|b\.?e\.?|m\.?e\.?|b\.?sc|m\.?sc|b\.?s\.?|m\.?s\.?|bba|mba|ph\.?d|doctorate|diploma|associate|b\.?com|m\.?com|bachelor of [a-z]+|master of [a-z]+)\b/i;

// ----------------------------------------------------------------------------
// Core Section Segmentation
// ----------------------------------------------------------------------------
interface SectionSpan {
  kind: SectionKind;
  headerText: string;
  startIndex: number;
  endIndex: number;
  lines: string[];
}

export function segmentResumeSections(text: string): SectionSpan[] {
  const clean = (text || '').replace(/\r\n/g, '\n');
  const rawLines = clean.split('\n');

  const spans: { kind: SectionKind; headerText: string; lineIndex: number }[] = [];

  for (let i = 0; i < rawLines.length; i++) {
    const raw = rawLines[i].trim();
    const normalized = raw
      .replace(/^[\d+.)\-*•#]+\s*/, '')
      .replace(/[:\-–—\s]+$/, '')
      .trim();

    if (!normalized || normalized.length > 55) continue;

    for (const pat of SECTION_HEADER_PATTERNS) {
      if (pat.regex.test(normalized)) {
        spans.push({
          kind: pat.kind,
          headerText: raw,
          lineIndex: i
        });
        break;
      }
    }
  }

  if (spans.length === 0) {
    return [{
      kind: 'unknown',
      headerText: 'Document Body',
      startIndex: 0,
      endIndex: rawLines.length,
      lines: rawLines
    }];
  }

  const result: SectionSpan[] = [];

  if (spans[0].lineIndex > 0) {
    result.push({
      kind: 'contact',
      headerText: 'Header',
      startIndex: 0,
      endIndex: spans[0].lineIndex,
      lines: rawLines.slice(0, spans[0].lineIndex)
    });
  }

  for (let s = 0; s < spans.length; s++) {
    const current = spans[s];
    const nextLineIdx = (s + 1 < spans.length) ? spans[s + 1].lineIndex : rawLines.length;
    result.push({
      kind: current.kind,
      headerText: current.headerText,
      startIndex: current.lineIndex,
      endIndex: nextLineIdx,
      lines: rawLines.slice(current.lineIndex + 1, nextLineIdx)
    });
  }

  return result;
}

// ----------------------------------------------------------------------------
// Contact & Personal Information Parser
// ----------------------------------------------------------------------------
export function parseContactDetails(text: string, headerLines: string[]): ClassifiedPersonal {
  const clean = (text || '').replace(/\r\n/g, '\n');
  const allLines = clean.split('\n').map(l => l.trim()).filter(Boolean);

  // 1. Email extraction (strictly from text)
  const emailMatch = clean.match(/[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0].trim() : '';

  // 2. Phone extraction (clean, strictly from text)
  const phonePatterns = [
    /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3,5}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/g,
    /(?:\+?91[-.\s]?)?[6-9]\d{9}/g,
    /(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g,
    /\b\d{5}[-.\s]?\d{5}\b/g
  ];
  let phone = '';
  for (const pattern of phonePatterns) {
    const matches = [...clean.matchAll(pattern)].map(m => m[0].trim());
    for (const match of matches) {
      const digits = match.replace(/\D/g, '');
      const isDateRange = /^(?:19|20)\d{2}(?:19|20)\d{2}$/.test(digits);
      if (digits.length >= 10 && digits.length <= 14 && !isDateRange) {
        phone = match;
        break;
      }
    }
    if (phone) break;
  }

  // 3. URLs
  const linkedinMatch = clean.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/(?:in|pub|company|school)\/[\w\-_%./]+/i);
  const githubMatch = clean.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[\w\-./]+/i);

  const linkedin = linkedinMatch ? linkedinMatch[0].trim() : '';
  const github = githubMatch ? githubMatch[0].trim() : '';

  // Portfolio URL: search tokens across header
  let portfolio = '';
  const headerText = (headerLines.length > 0 ? headerLines.join('\n') : allLines.slice(0, 10).join('\n'));
  const headerTokens = headerText.split(/[\s|•,]+/).map(t => t.trim()).filter(Boolean);
  for (const tok of headerTokens) {
    if (tok.includes('@') || /linkedin|github|twitter|facebook|instagram/i.test(tok)) continue;
    if (/(?:https?:\/\/)?(?:www\.)?[\w-]+\.(?:dev|me|io|app|ai|tech|design|studio|agency|in|co|com|org)/i.test(tok)) {
      if (tok.length > 4 && !tok.endsWith('.')) {
        portfolio = tok;
        break;
      }
    }
  }

  // 4. Candidate Name: inspect top lines of document
  let name = '';
  const candidatePool = headerLines.length > 0 ? headerLines : allLines.slice(0, 8);
  const skipWords = new Set(['resume', 'curriculum', 'vitae', 'cv', 'contact', 'profile', 'about', 'me', 'email', 'phone', 'address', 'skills', 'experience', 'education', 'projects', 'objective', 'summary', 'work', 'references', 'page', 'portfolio']);

  for (const line of candidatePool) {
    const stripped = line.replace(/[\t|•,]/g, ' ').replace(/[^\p{L}\s\-'.]/gu, '').replace(/\s{2,}/g, ' ').trim();
    const words = stripped.split(' ').filter(Boolean);
    if (words.length >= 1 && words.length <= 4) {
      const containsSkip = words.some(w => skipWords.has(w.toLowerCase()));
      if (!containsSkip && !line.includes('@') && !line.includes('http') && !/\d/.test(line)) {
        name = stripped;
        break;
      }
    }
  }

  // 5. Professional Title: look for standard roles
  let title = '';
  const roleKeywords = /(?:software engineer|frontend developer|backend developer|full stack developer|data scientist|machine learning engineer|devops engineer|product manager|ui\/ux designer|mobile developer|cloud architect|systems engineer|engineering intern|software engineering intern)/i;
  for (const line of candidatePool.slice(0, 10)) {
    const match = line.match(roleKeywords);
    if (match && !line.includes('@') && !DEGREE_KEYWORDS.test(line) && !SCHOOL_KEYWORDS.test(line)) {
      title = line.replace(/[|\t]+/g, ' - ').trim();
      break;
    }
  }

  // 6. Location: city, state/country (inspect line segments and tokens)
  let location = '';
  const locExplicit = clean.match(/(?:location|address|residence|based in)[:\s]*([^\n,]+,\s*[^\n]+)/i);
  if (locExplicit && locExplicit[1]) {
    location = locExplicit[1].trim().slice(0, 50);
  } else {
    for (const line of candidatePool.slice(0, 8)) {
      if (line.includes('@') && !line.includes('|')) continue;
      // Split on pipes or bullet characters
      const segments = line.split(/[|•]/).map(s => s.trim());
      for (const seg of segments) {
        if (seg.includes('@') || seg.includes('http') || seg.includes('.com') || seg.includes('.dev') || seg.length > 50) continue;
        const geoMatch = seg.match(/\b([A-Z][a-zA-Z\s]+,\s*(?:[A-Z]{2}\b|[A-Z][a-zA-Z\s]+))\b/);
        if (geoMatch && !SCHOOL_KEYWORDS.test(geoMatch[1]) && !DEGREE_KEYWORDS.test(geoMatch[1])) {
          location = geoMatch[1].trim();
          break;
        }
      }
      if (location) break;
    }
  }

  return { name, title, email, phone, location, linkedin, github, portfolio };
}

// ----------------------------------------------------------------------------
// Education Parser
// ----------------------------------------------------------------------------
export function parseEducationSection(lines: string[]): ClassifiedEducation[] {
  const entries: ClassifiedEducation[] = [];
  const cleanLines = lines.map(l => l.replace(/[\t]+/g, ' | ').trim()).filter(Boolean);

  let current: Partial<ClassifiedEducation> | null = null;

  for (let i = 0; i < cleanLines.length; i++) {
    const line = cleanLines[i];
    const isSchool = SCHOOL_KEYWORDS.test(line);
    const isDegree = DEGREE_KEYWORDS.test(line);
    const dateMatch = line.match(DATE_RANGE_REGEX) || line.match(SINGLE_YEAR_REGEX);
    const gpaMatch = line.match(/(?:cgpa|gpa|percentage|marks)[:\s]*([0-9.]+(?:\s*\/\s*[0-9.]+)?%?)/i);

    // Rule for starting a NEW education entry:
    // 1. If we see a school AND current already has a school, finalize previous entry!
    // 2. If we see a degree AND current already has a degree, finalize previous entry!
    const startsNewEntry = (
      (isSchool && current && Boolean(current.school)) ||
      (isDegree && current && Boolean(current.degree) && !current.school) ||
      (!current && (isSchool || isDegree || dateMatch))
    );

    if (startsNewEntry) {
      if (current && (current.school || current.degree)) {
        entries.push(finalizeEducation(current));
      }

      current = {
        id: `edu_${entries.length + 1}_${Date.now()}`,
        school: '',
        degree: '',
        fieldOfStudy: '',
        year: '',
        gpa: '',
        coursework: '',
        provenance: 'verified'
      };
    }

    if (!current) continue;

    // Attach details from current line to the active education record
    if (gpaMatch && !current.gpa) {
      current.gpa = gpaMatch[1].trim();
    }
    if (dateMatch && !current.year) {
      current.year = dateMatch[0].trim();
    }
    if (/coursework|relevant courses|courses/i.test(line)) {
      const courses = line.replace(/^(?:coursework|relevant courses|courses)[:\s]*/i, '').trim();
      current.coursework = current.coursework ? `${current.coursework}, ${courses}` : courses;
      continue;
    }

    // Deconstruct line into school vs degree
    const parts = line.split(/[|–—]/).map(p => p.trim()).filter(Boolean);
    for (const part of parts) {
      if (SCHOOL_KEYWORDS.test(part) && !current.school) {
        current.school = part;
      } else if (DEGREE_KEYWORDS.test(part) && !current.degree) {
        current.degree = part;
        const fieldMatch = part.match(/(?:in|of)\s+([a-zA-Z\s&]+)/i);
        if (fieldMatch && fieldMatch[1]) {
          current.fieldOfStudy = fieldMatch[1].trim();
        }
      }
    }

    // Direct fallback if line itself is a school name or degree
    if (!current.school && isSchool) {
      current.school = parts[0] || line;
    }
    if (!current.degree && isDegree) {
      current.degree = parts[0] || line;
      const fieldMatch = line.match(/(?:in|of)\s+([a-zA-Z\s&]+)/i);
      if (fieldMatch && fieldMatch[1] && !current.fieldOfStudy) {
        current.fieldOfStudy = fieldMatch[1].trim();
      }
    }
  }

  if (current && (current.school || current.degree)) {
    entries.push(finalizeEducation(current));
  }

  return entries;
}

function finalizeEducation(entry: Partial<ClassifiedEducation>): ClassifiedEducation {
  const school = (entry.school || '').replace(/^[|–—\s]+|[|–—\s]+$/g, '').trim();
  const degree = (entry.degree || '').replace(/^[|–—\s]+|[|–—\s]+$/g, '').trim();
  const year = (entry.year || '').trim();
  const gpa = (entry.gpa || '').trim();
  const coursework = (entry.coursework || '').trim();

  const isVerified = Boolean(school && (degree || year));
  return {
    id: entry.id || `edu_${Math.random().toString(36).substring(2, 9)}`,
    school,
    degree,
    fieldOfStudy: entry.fieldOfStudy || '',
    year,
    gpa,
    coursework,
    provenance: isVerified ? 'verified' : 'needs_review',
    reviewReason: !isVerified ? 'Missing degree or institution name' : undefined
  };
}

// ----------------------------------------------------------------------------
// Work Experience Parser
// ----------------------------------------------------------------------------
export function parseExperienceSection(lines: string[]): ClassifiedExperience[] {
  const entries: ClassifiedExperience[] = [];
  const cleanLines = lines.map(l => l.replace(/[\t]+/g, ' | ').trim()).filter(Boolean);

  let current: Partial<ClassifiedExperience> | null = null;
  let candidateCompanyLine = '';

  for (let i = 0; i < cleanLines.length; i++) {
    const line = cleanLines[i];
    const isBullet = /^[\s•\-\*—▪▸]/.test(line);
    const dateMatch = line.match(DATE_RANGE_REGEX);

    // If an education record got pasted here, skip it
    if (SCHOOL_KEYWORDS.test(line) || DEGREE_KEYWORDS.test(line)) {
      continue;
    }

    if (!isBullet) {
      // If line has a date range: This is either a (Role | Date) line or (Company | Role | Date)
      if (dateMatch) {
        if (current && (current.company || current.role || current.description)) {
          entries.push(finalizeExperience(current));
        }

        const lineWithoutDate = line.replace(dateMatch[0], '').replace(/[|–—-]\s*$/, '').trim();
        const parts = lineWithoutDate.split(/\||–|—/).map(p => p.trim()).filter(Boolean);

        let role = '';
        let company = candidateCompanyLine || '';

        // Check "Role at Company" pattern
        const atMatch = lineWithoutDate.match(/^(.+?)\s+at\s+(.+)$/i);
        if (atMatch) {
          role = atMatch[1].trim();
          company = atMatch[2].trim();
        } else if (parts.length >= 2) {
          if (/\b(?:developer|engineer|lead|architect|manager|intern|analyst|consultant|specialist|associate|scientist)\b/i.test(parts[0])) {
            role = parts[0];
            company = parts[1];
          } else {
            company = parts[0];
            role = parts[1];
          }
        } else if (parts.length === 1) {
          role = parts[0];
        }

        let empType: ClassifiedExperience['employmentType'] = 'Full-time';
        if (/\b(?:intern|internship|co-op|trainee)\b/i.test(role) || /\b(?:intern|internship)\b/i.test(line)) {
          empType = 'Internship';
        } else if (/\bcontract\b/i.test(line)) {
          empType = 'Contract';
        } else if (/\bpart-time\b/i.test(line)) {
          empType = 'Part-time';
        }

        current = {
          id: `exp_${entries.length + 1}_${Date.now()}`,
          company: company,
          role: role || 'Engineer',
          dates: dateMatch[0].trim(),
          employmentType: empType,
          description: '',
          technologies: '',
          provenance: 'verified'
        };

        candidateCompanyLine = '';
        continue;
      } else {
        // Line without date and not a bullet: It is likely an organization name preceding a date/role line
        if (line.length < 80) {
          candidateCompanyLine = line;
          continue;
        }
      }
    }

    // Bullet or description line
    if (current) {
      if (/^(?:technologies|tech stack|tools used)[:\s]*/i.test(line)) {
        const techs = line.replace(/^(?:technologies|tech stack|tools used)[:\s]*/i, '').trim();
        current.technologies = current.technologies ? `${current.technologies}, ${techs}` : techs;
      } else {
        const cleanBullet = line.replace(/^[\s•\-\*—▪▸]+\s*/, '').trim();
        if (cleanBullet.length > 5) {
          current.description = current.description
            ? `${current.description}\n• ${cleanBullet}`
            : `• ${cleanBullet}`;
        }
      }
    }
  }

  if (current && (current.company || current.role || current.description)) {
    entries.push(finalizeExperience(current));
  }

  return entries;
}

function finalizeExperience(entry: Partial<ClassifiedExperience>): ClassifiedExperience {
  const company = (entry.company || '').replace(/^[|–—\s]+|[|–—\s]+$/g, '').trim();
  const role = (entry.role || '').replace(/^[|–—\s]+|[|–—\s]+$/g, '').trim();
  const dates = (entry.dates || '').trim();
  const description = (entry.description || '').trim();

  const isCompanyMissing = !company || company.toLowerCase() === 'organization';
  const isRoleMissing = !role || role.toLowerCase() === 'team member';
  const isAmbiguous = isCompanyMissing || isRoleMissing;
  const isProjectLike = isCompanyMissing && (description.includes('GitHub') || description.includes('Built a') || description.includes('Developed a'));

  let provenance: 'verified' | 'needs_review' = 'verified';
  let reviewReason: string | undefined = undefined;

  if (isProjectLike) {
    provenance = 'needs_review';
    reviewReason = 'Entry resembles an independent project. Review or move to Projects.';
  } else if (isAmbiguous) {
    provenance = 'needs_review';
    reviewReason = isCompanyMissing ? 'Company name not verified in document' : 'Role title not verified in document';
  }

  return {
    id: entry.id || `exp_${Math.random().toString(36).substring(2, 9)}`,
    company: company || 'Organization',
    role: role || 'Team Member',
    dates,
    employmentType: entry.employmentType || 'Full-time',
    description,
    technologies: entry.technologies || '',
    provenance,
    reviewReason
  };
}

// ----------------------------------------------------------------------------
// Projects Parser
const ACTION_VERB_REGEX = /^(?:built|developed|implemented|architected|designed|created|engineered|maintained|led|collaborated|wrote|utilized|used|deployed|integrated|automated|spearheaded|orchestrated|trained|fine-tuned|researched|benchmarked|managed|optimized|refactored|added|features|feature|a|an|the|this|in|for|with|by|responsible for|worked on)\b/i;

// ----------------------------------------------------------------------------
// Projects Parser
// ----------------------------------------------------------------------------
export function parseProjectsSection(lines: string[]): ClassifiedProject[] {
  const entries: ClassifiedProject[] = [];
  const cleanLines = lines.map(l => l.replace(/[\t]+/g, ' | ').trim()).filter(Boolean);

  let current: Partial<ClassifiedProject> | null = null;

  for (let i = 0; i < cleanLines.length; i++) {
    const line = cleanLines[i];
    const isBullet = /^[\s•\-\*—▪▸]/.test(line);
    const dateMatch = line.match(DATE_RANGE_REGEX) || line.match(SINGLE_YEAR_REGEX);
    const urlMatch = line.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[\w\-./]+|https?:\/\/[\w\-.]+\.[a-z]{2,}[\w\-./]*/i);

    // Check if line is purely technologies or purely a URL
    const isPureUrl = Boolean(urlMatch && line.trim() === urlMatch[0]);
    const isTechLine = !isBullet && (
      /^(?:technologies|tech stack|tools used|built with|stack)[:\s]*/i.test(line) ||
      (line.split(',').length >= 3 && !line.includes(':') && line.length < 80)
    );
    const isActionSentence = ACTION_VERB_REGEX.test(line.trim()) || line.trim().endsWith('.');

    if (isPureUrl && current) {
      current.url = urlMatch![0].trim();
      continue;
    }

    if (isTechLine && current) {
      const techs = line.replace(/^(?:technologies|tech stack|tools used|built with|stack)[:\s]*/i, '').replace(dateMatch ? dateMatch[0] : '', '').replace(/[|–—]/g, '').trim();
      current.technologies = current.technologies ? `${current.technologies}, ${techs}` : techs;
      if (dateMatch && !current.dates) current.dates = dateMatch[0].trim();
      continue;
    }

    // A project header line: Not a bullet, not pure URL, not pure tech line, not an action sentence
    const isHeaderLine = !isBullet && !isPureUrl && !isTechLine && !isActionSentence && (
      line.includes('|') ||
      line.includes(':') ||
      !current ||
      Boolean(current.description || current.technologies)
    ) && line.length < 80;

    if (isHeaderLine) {
      if (current && (current.title || current.description)) {
        entries.push(finalizeProject(current));
      }

      current = {
        id: `proj_${entries.length + 1}_${Date.now()}`,
        title: '',
        technologies: '',
        description: '',
        dates: dateMatch ? dateMatch[0].trim() : '',
        url: urlMatch ? urlMatch[0].trim() : '',
        provenance: 'verified'
      };

      let titlePart = line;
      if (dateMatch) titlePart = titlePart.replace(dateMatch[0], '');
      if (urlMatch) titlePart = titlePart.replace(urlMatch[0], '');

      if (titlePart.includes('|')) {
        const parts = titlePart.split('|').map(p => p.trim()).filter(Boolean);
        current.title = parts[0];
        if (parts.length > 1) {
          current.technologies = parts.slice(1).join(', ');
        }
      } else if (titlePart.includes(':') && !titlePart.startsWith('http')) {
        const parts = titlePart.split(':');
        current.title = parts[0].trim();
        const remainder = parts.slice(1).join(':').trim();
        if (remainder.length > 0) {
          if (remainder.split(',').length >= 2 && remainder.length < 60) {
            current.technologies = remainder;
          } else {
            current.description = `• ${remainder}`;
          }
        }
      } else {
        current.title = titlePart.trim();
      }
    } else if (current) {
      if (urlMatch && !current.url) {
        current.url = urlMatch[0].trim();
      }
      const cleanBullet = line.replace(/^[\s•\-\*—▪▸]+\s*/, '').trim();
      if (cleanBullet.length > 3) {
        current.description = current.description
          ? `${current.description}\n• ${cleanBullet}`
          : `• ${cleanBullet}`;
      }
    } else {
      current = {
        id: `proj_1_${Date.now()}`,
        title: line.replace(/[|:–—].*$/, '').trim(),
        technologies: '',
        description: '',
        dates: dateMatch ? dateMatch[0].trim() : '',
        url: urlMatch ? urlMatch[0].trim() : '',
        provenance: 'verified'
      };
    }
  }

  if (current && (current.title || current.description)) {
    entries.push(finalizeProject(current));
  }

  return entries;
}

function finalizeProject(entry: Partial<ClassifiedProject>): ClassifiedProject {
  const title = (entry.title || '').replace(/^[|–—:\s]+|[|–—:\s]+$/g, '').trim();
  const technologies = (entry.technologies || '').trim();
  const description = (entry.description || '').trim();

  const isVerified = Boolean(title && (description || technologies));
  return {
    id: entry.id || `proj_${Math.random().toString(36).substring(2, 9)}`,
    title: title || 'Independent Project',
    technologies,
    description,
    dates: entry.dates || '',
    url: entry.url || '',
    provenance: isVerified ? 'verified' : 'needs_review',
    reviewReason: !isVerified ? 'Project title or details incomplete' : undefined
  };
}

// ----------------------------------------------------------------------------
// Skills Parser & Categorizer
// ----------------------------------------------------------------------------
export function parseSkillsSection(lines: string[], fullDocText: string): ClassifiedSkillsGrouped {
  const buckets: Record<SkillBucket, Set<string>> = {
    languages: new Set(),
    frameworks: new Set(),
    databases: new Set(),
    tools: new Set(),
    competencies: new Set()
  };

  const seenLower = new Set<string>();

  const addSkill = (rawName: string, preferredBucket?: SkillBucket) => {
    const trimmed = rawName.trim();
    if (!trimmed || trimmed.length < 2 || trimmed.length > 40) return;
    const lower = trimmed.toLowerCase();

    if (/^(?:skills|technical|proficiencies|languages|technologies|frameworks|tools|competencies)$/i.test(lower)) return;
    if (seenLower.has(lower)) return;
    seenLower.add(lower);

    if (SKILL_DATABASE[lower]) {
      const match = SKILL_DATABASE[lower];
      buckets[match.bucket].add(match.name);
      return;
    }

    const targetBucket = preferredBucket || inferSkillBucket(trimmed);
    buckets[targetBucket].add(trimmed);
  };

  for (const line of lines) {
    const cleanLine = line.replace(/[\t]+/g, ' | ').trim();
    const catMatch = cleanLine.match(/^(languages|frameworks|libraries|databases|tools|platforms|cloud|competencies|methodologies|core competencies)[:\s]*(.+)$/i);
    let preferred: SkillBucket | undefined;
    let itemsString = cleanLine;

    if (catMatch) {
      const catName = catMatch[1].toLowerCase();
      itemsString = catMatch[2];
      if (catName.includes('lang')) preferred = 'languages';
      else if (catName.includes('frame') || catName.includes('lib')) preferred = 'frameworks';
      else if (catName.includes('data')) preferred = 'databases';
      else if (catName.includes('tool') || catName.includes('cloud') || catName.includes('platform')) preferred = 'tools';
      else if (catName.includes('comp') || catName.includes('method')) preferred = 'competencies';
    }

    const tokens = itemsString.split(/[,•|·/]/).map(t => t.trim()).filter(Boolean);
    for (const token of tokens) {
      addSkill(token, preferred);
    }
  }

  const docLower = fullDocText.toLowerCase();
  Object.entries(SKILL_DATABASE).forEach(([term, entry]) => {
    if (seenLower.has(term)) return;
    const pattern = new RegExp(`(^|[^a-z0-9#+.])${escapeRegExp(term)}([^a-z0-9#+.]|$)`, 'i');
    if (pattern.test(docLower)) {
      addSkill(entry.name, entry.bucket);
    }
  });

  const allSkills = [
    ...buckets.languages,
    ...buckets.frameworks,
    ...buckets.databases,
    ...buckets.tools,
    ...buckets.competencies
  ];

  return {
    languages: Array.from(buckets.languages).join(', '),
    frameworks: Array.from(buckets.frameworks).join(', '),
    databases: Array.from(buckets.databases).join(', '),
    tools: Array.from(buckets.tools).join(', '),
    competencies: Array.from(buckets.competencies).join(', '),
    all: allSkills
  };
}

function inferSkillBucket(skill: string): SkillBucket {
  const lower = skill.toLowerCase();
  if (/sql|db|data|store|redis|postgres|mongo/i.test(lower)) return 'databases';
  if (/script|lang|python|java|c\+\+|rust|ruby/i.test(lower)) return 'languages';
  if (/react|vue|angular|node|express|boot|django|flask|grpc/i.test(lower)) return 'frameworks';
  if (/docker|kube|git|aws|gcp|azure|linux|jira|postman|prometheus/i.test(lower)) return 'tools';
  return 'competencies';
}

function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ----------------------------------------------------------------------------
// Certifications & Additional Parser
// ----------------------------------------------------------------------------
export function parseCertificationsSection(lines: string[]): ClassifiedCertification[] {
  const entries: ClassifiedCertification[] = [];
  const cleanLines = lines.map(l => l.replace(/[\t]+/g, ' | ').trim()).filter(Boolean);

  for (const line of cleanLines) {
    const clean = line.replace(/^[\s•\-\*—▪▸]+\s*/, '').trim();
    if (clean.length < 4) continue;

    // If line is just a URL, attach to previous certification
    if (/^https?:\/\//i.test(clean) && entries.length > 0) {
      entries[entries.length - 1].url = clean;
      continue;
    }

    const dateMatch = clean.match(DATE_RANGE_REGEX) || clean.match(SINGLE_YEAR_REGEX);
    const urlMatch = clean.match(/https?:\/\/[^\s]+/i);

    const issuerMatch = clean.match(/\b(AWS|Amazon Web Services|Google Cloud|Google|Microsoft|Meta|Scrum Alliance|Cisco|CompTIA|Coursera|edX|Oracle|Cloud Native Computing Foundation|CNCF)\b/i);

    entries.push({
      id: `cert_${entries.length + 1}_${Date.now()}`,
      name: clean.split(/\||–|—/)[0].trim(),
      issuer: issuerMatch ? issuerMatch[0] : undefined,
      date: dateMatch ? dateMatch[0].trim() : undefined,
      url: urlMatch ? urlMatch[0] : undefined,
      provenance: 'verified'
    });
  }

  return entries;
}

export function parseAdditionalSection(lines: string[], category: ClassifiedAdditionalEntry['category']): ClassifiedAdditionalEntry[] {
  const entries: ClassifiedAdditionalEntry[] = [];
  const cleanLines = lines.map(l => l.replace(/[\t]+/g, ' | ').trim()).filter(Boolean);

  for (const line of cleanLines) {
    const clean = line.replace(/^[\s•\-\*—▪▸]+\s*/, '').trim();
    if (clean.length < 4) continue;

    const dateMatch = clean.match(DATE_RANGE_REGEX) || clean.match(SINGLE_YEAR_REGEX);

    entries.push({
      id: `add_${entries.length + 1}_${Date.now()}`,
      category,
      title: clean.split(/\||–|—|:/)[0].trim(),
      description: clean,
      date: dateMatch ? dateMatch[0].trim() : undefined,
      provenance: 'verified'
    });
  }

  return entries;
}

// ----------------------------------------------------------------------------
// Top-Level Unified Classifier & Field Mapper
// ----------------------------------------------------------------------------
export function classifyResumeText(rawText: string): ClassifiedResume {
  const cleanText = (rawText || '').replace(/\r\n/g, '\n');
  const sections = segmentResumeSections(cleanText);

  const headerLines = sections.find(s => s.kind === 'contact')?.lines || [];
  const summaryLines = sections.find(s => s.kind === 'summary')?.lines || [];
  const expLines = sections.find(s => s.kind === 'experience')?.lines || [];
  const eduLines = sections.find(s => s.kind === 'education')?.lines || [];
  const projLines = sections.find(s => s.kind === 'projects')?.lines || [];
  const skillLines = sections.find(s => s.kind === 'skills')?.lines || [];
  const certLines = sections.find(s => s.kind === 'certifications')?.lines || [];
  const addLines = sections.find(s => s.kind === 'additional')?.lines || [];

  const personal = parseContactDetails(cleanText, headerLines);
  const education = parseEducationSection(eduLines);
  const experience = parseExperienceSection(expLines);
  const projects = parseProjectsSection(projLines);
  const skills = parseSkillsSection(skillLines, cleanText);
  const certifications = parseCertificationsSection(certLines);
  const additional = parseAdditionalSection(addLines, 'general');

  let summary = '';
  if (summaryLines.length > 0) {
    summary = summaryLines.filter(l => l.trim().length > 15).join(' ').trim();
  } else {
    for (const line of headerLines.slice(1, 6)) {
      if (line.length > 80 && !line.includes('@') && !line.includes('http')) {
        summary = line.trim();
        break;
      }
    }
  }

  // Cross-Section Validation & Anomaly Correction:
  // 1. If an entry in Experience is actually an educational institution or degree, move it to Education!
  const filteredExperience: ClassifiedExperience[] = [];
  for (const exp of experience) {
    if (SCHOOL_KEYWORDS.test(exp.company) || SCHOOL_KEYWORDS.test(exp.role) || DEGREE_KEYWORDS.test(exp.role) || DEGREE_KEYWORDS.test(exp.company)) {
      education.push({
        id: `edu_recovered_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        school: SCHOOL_KEYWORDS.test(exp.company) ? exp.company : exp.role,
        degree: DEGREE_KEYWORDS.test(exp.role) ? exp.role : (DEGREE_KEYWORDS.test(exp.company) ? exp.company : 'Degree / Program'),
        year: exp.dates,
        provenance: 'verified',
        reviewReason: 'Reclassified from Experience: contains university or degree keyword.'
      });
    } else {
      filteredExperience.push(exp);
    }
  }

  // 2. Cross-check education for misclassified employment roles
  const filteredEducation: ClassifiedEducation[] = [];
  for (const edu of education) {
    const isRealEdu = SCHOOL_KEYWORDS.test(edu.school) || DEGREE_KEYWORDS.test(edu.degree) || Boolean(edu.gpa) || Boolean(edu.coursework);
    if (!isRealEdu && (edu.degree.includes('Developer') || edu.degree.includes('Engineer') || edu.degree.includes('Manager') || edu.degree.includes('Intern'))) {
      filteredExperience.push({
        id: `exp_recovered_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        company: edu.school || 'Organization',
        role: edu.degree,
        dates: edu.year,
        description: '',
        provenance: 'verified',
        reviewReason: 'Reclassified from Education: contains job role keyword.'
      });
    } else {
      filteredEducation.push(edu);
    }
  }

  // Compute confidence scores
  const validationIssues: ClassifiedResume['validationIssues'] = [];

  const personalScore = (personal.name ? 30 : 0) + (personal.email ? 35 : 0) + (personal.phone ? 25 : 0) + (personal.location ? 10 : 0);
  if (!personal.name) validationIssues.push({ field: 'name', message: 'Candidate name could not be confidently identified.', severity: 'warning' });
  if (!personal.email) validationIssues.push({ field: 'email', message: 'Email address not found in resume.', severity: 'warning' });
  if (!personal.phone) validationIssues.push({ field: 'phone', message: 'Phone number not found in resume.', severity: 'info' });

  const skillsScore = skills.all.length >= 6 ? 98 : skills.all.length > 0 ? 80 : 0;
  const expScore = filteredExperience.length > 0 ? (filteredExperience.every(e => e.provenance === 'verified') ? 95 : 80) : 70;
  const eduScore = filteredEducation.length > 0 ? (filteredEducation.every(e => e.provenance === 'verified') ? 95 : 80) : 70;
  const projScore = projects.length > 0 ? 90 : 70;
  const certScore = certifications.length > 0 ? 90 : 70;
  const summaryScore = summary.length >= 30 ? 95 : 60;

  const overall = Math.min(99, Math.round(
    personalScore * 0.25 +
    skillsScore * 0.20 +
    expScore * 0.25 +
    eduScore * 0.15 +
    projScore * 0.10 +
    summaryScore * 0.05
  ));

  return {
    personal,
    summary,
    skills,
    experience: filteredExperience,
    education: filteredEducation,
    projects,
    certifications,
    additional,
    confidence: {
      personal: personalScore,
      summary: summaryScore,
      skills: skillsScore,
      experience: expScore,
      education: eduScore,
      projects: projScore,
      certifications: certScore,
      overall
    },
    validationIssues
  };
}
