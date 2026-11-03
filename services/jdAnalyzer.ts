import { SYNONYM_MAP, normalizeSkillName, findSkillEvidenceInText } from './scoring/scoringEngine';

export interface ExtractedJDKeywords {
  found: string[];
  missing: string[];
  priority: string[];
}

export interface CategorizedKeywords {
  requiredTechnicalSkills: string[];
  preferredTechnicalSkills: string[];
  programmingLanguagesAndFrameworks: string[];
  toolsAndPlatforms: string[];
  softSkills: string[];
  qualificationsAndCertifications: string[];
  experienceRequirements: string[];
  responsibilitiesAndTerminology: string[];
}

export interface DetailedKeywordMatch {
  rawKeyword: string;
  normalizedKeyword: string;
  category: 
    | 'required_technical'
    | 'preferred_technical'
    | 'programming_languages_frameworks'
    | 'tools_platforms'
    | 'soft_skills'
    | 'qualifications_certifications'
    | 'experience_requirements'
    | 'responsibilities_terminology';
  importance: 'critical' | 'high' | 'medium' | 'low';
  isRequired: boolean;
  matchType: 'exact' | 'semantic' | 'none';
  synonymUsed?: string;
  demonstratedInExperience: boolean;
  evidenceSnippet?: string;
  sectionFound?: string;
}

export interface JDAnalysisResult {
  // Backward compatible fields
  extractedKeywords: ExtractedJDKeywords;
  currentMatchScore: number;
  projectedMatchScore: number;
  jobTitle: string;
  
  // Phase 1 Rich Intelligence fields
  categorizedKeywords: CategorizedKeywords;
  detailedMatches: DetailedKeywordMatch[];
  matchedRequiredCount: number;
  totalRequiredCount: number;
  matchedPreferredCount: number;
  totalPreferredCount: number;
  recommendations: string[];
}

// ── 1. KNOWN VOCABULARIES & DICTIONARIES ──────────────────────────────────────

const PROGRAMMING_LANGUAGES_AND_FRAMEWORKS = [
  // Web & Frontend
  'React', 'React.js', 'Next.js', 'Vue', 'Vue.js', 'Nuxt', 'Angular', 'AngularJS',
  'Svelte', 'SvelteKit', 'HTML', 'HTML5', 'CSS', 'CSS3', 'Tailwind CSS', 'Tailwind',
  'Bootstrap', 'Sass', 'SCSS', 'Redux', 'Redux Toolkit', 'MobX', 'Zustand',
  
  // Core Languages
  'TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'C#', '.NET', 'Go', 'Golang',
  'Rust', 'Ruby', 'Ruby on Rails', 'PHP', 'Swift', 'Kotlin', 'Dart', 'Scala', 'R',
  
  // Backend Frameworks
  'Node.js', 'Node', 'Express', 'Express.js', 'FastAPI', 'Django', 'Flask',
  'Spring', 'Spring Boot', 'NestJS', 'ASP.NET', 'GraphQL', 'REST APIs', 'REST', 'gRPC'
];

const TOOLS_AND_PLATFORMS = [
  // Cloud & Infrastructure
  'AWS', 'Amazon Web Services', 'AWS S3', 'S3', 'AWS Lambda', 'EC2', 'GCP', 'Google Cloud',
  'Azure', 'Microsoft Azure', 'Firebase', 'Supabase', 'Cloudflare',
  
  // Containers & DevOps
  'Docker', 'Kubernetes', 'K8s', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions',
  'GitLab CI', 'CI/CD', 'Git', 'GitHub', 'GitLab', 'Linux', 'Unix', 'Bash', 'Shell',
  
  // Databases
  'PostgreSQL', 'Postgres', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'DynamoDB',
  'SQLite', 'Oracle', 'SQL Server', 'Snowflake', 'BigQuery', 'Cassandra',
  
  // Testing & Quality
  'Jest', 'Cypress', 'Playwright', 'Selenium', 'Vitest', 'Mocha', 'Chai', 'JUnit', 'PyTest',
  
  // Design, PM & Marketing Tools
  'Figma', 'Jira', 'Confluence', 'Linear', 'Postman', 'Swagger', 'Google Analytics',
  'Google Ads', 'Facebook Ads', 'HubSpot', 'Salesforce', 'SAP', 'Oracle Financials', 'Bloomberg', 'Bloomberg Terminal',
  'Excel', 'Power BI', 'Tableau'
];

const SOFT_SKILLS = [
  'Leadership', 'Communication', 'Written Communication', 'Verbal Communication',
  'Cross-Functional Collaboration', 'Collaboration', 'Problem Solving', 'Critical Thinking',
  'Mentorship', 'Mentoring', 'Teamwork', 'Agile', 'Scrum', 'Time Management',
  'Stakeholder Management', 'Adaptability', 'Ownership', 'Analytical Skills', 'Attention to Detail'
];

const QUALIFICATIONS_AND_CERTIFICATIONS = [
  "Bachelor's Degree", "Master's Degree", "PhD", "Computer Science Degree", "B.S. in Computer Science",
  "M.S. in Computer Science", "AWS Certified", "AWS Solutions Architect", "CKA", "PMP",
  "Scrum Master", "CISSP", "CompTIA", "CPA", "GAAP", "GAAP Compliance"
];

const COMMON_RESPONSIBILITIES_AND_TERMINOLOGY = [
  'A/B Testing', 'CI/CD Pipelines', 'Automated Testing', 'Unit Tests', 'Unit Testing',
  'Code Review', 'System Design', 'Microservices', 'Distributed Systems', 'Architecture',
  'Performance Optimization', 'Database Indexing', 'API Design', 'Security Compliance',
  'SEO', 'PPC', 'Content Strategy', 'Email Marketing', 'Lead Generation',
  'Customer Acquisition Cost', 'CAC', 'ROI Analysis', 'Budgeting', 'Financial Modeling',
  'Forecasting', 'Valuation', 'Variance Analysis'
];

// Stop-phrases that should never be emitted as standalone keywords
const DISALLOWED_PHRASE_PATTERNS = [
  /^for /i, /^in /i, /^with /i, /^and /i, /^of /i, /^at /i, /^to /i, /^on /i,
  /^an? /i, /^the /i, /^via /i, /^our /i, /^your /i, /^their /i,
  / and$/i, / or$/i, / for$/i, / in$/i, / with$/i, / on$/i, / at$/i, / to$/i,
  /proficiency in/i, /familiarity with/i, /experience with/i, /knowledge of/i,
  /ability to/i, /responsible for/i, /proven track record/i, /years of/i, /working with/i
];

function isCleanKeyword(kw: string): boolean {
  const trimmed = kw.trim();
  if (trimmed.length < 2 || trimmed.length > 40) return false;
  if (/^\d+$/.test(trimmed)) return false;
  for (const pat of DISALLOWED_PHRASE_PATTERNS) {
    if (pat.test(trimmed)) return false;
  }
  return true;
}

// ── 2. SECTION CLASSIFIER FOR JOB DESCRIPTIONS ────────────────────────────────

interface JDSectionClassification {
  line: string;
  isRequirement: boolean;
  isPreferred: boolean;
  isResponsibility: boolean;
}

function classifyJDLines(jdText: string): JDSectionClassification[] {
  const rawLines = jdText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let currentSection: 'header' | 'requirements' | 'preferred' | 'responsibilities' | 'general' = 'general';

  return rawLines.map(line => {
    const lower = line.toLowerCase();

    // Check section header changes
    if (/^(minimum|basic|key|core)?\s*(requirements?|required|qualifications?|what you'?ll need|who you are|must have)/i.test(lower)) {
      currentSection = 'requirements';
    } else if (/^(preferred|nice to have|bonus|desired|plus|what makes you stand out)/i.test(lower)) {
      currentSection = 'preferred';
    } else if (/^(responsibilities|what you'?ll do|duties|role overview|day to day)/i.test(lower)) {
      currentSection = 'responsibilities';
    } else if (/^(about us|company overview|benefits|perks|compensation)/i.test(lower)) {
      currentSection = 'general';
    }

    // Line-level cues override section if explicit
    const lineHasPreferredCue = /preferred|nice to have|\bplus\b|\bbonus\b|\boptional\b/i.test(lower);
    const lineHasRequiredCue = /must have|\brequired\b|\bessential\b|\bmandatory\b/i.test(lower);

    const isPreferred = lineHasPreferredCue || (!lineHasRequiredCue && currentSection === 'preferred');
    const isRequirement = lineHasRequiredCue || (!lineHasPreferredCue && currentSection === 'requirements');
    const isResponsibility = currentSection === 'responsibilities';

    return {
      line,
      isRequirement,
      isPreferred,
      isResponsibility
    };
  });
}

// ── 3. MAIN ANALYZER IMPLEMENTATION ───────────────────────────────────────────

export function extractKeywordsFromJD(
  jobDescription: string,
  candidateResumeText: string = '',
  candidateSkillsList: string[] = [],
  candidateExperienceBullets: string[] = []
): JDAnalysisResult {
  if (!jobDescription || jobDescription.trim().length < 20) {
    return {
      extractedKeywords: { found: [], missing: [], priority: [] },
      currentMatchScore: 0,
      projectedMatchScore: 0,
      jobTitle: 'Target Role',
      categorizedKeywords: {
        requiredTechnicalSkills: [],
        preferredTechnicalSkills: [],
        programmingLanguagesAndFrameworks: [],
        toolsAndPlatforms: [],
        softSkills: [],
        qualificationsAndCertifications: [],
        experienceRequirements: [],
        responsibilitiesAndTerminology: []
      },
      detailedMatches: [],
      matchedRequiredCount: 0,
      totalRequiredCount: 0,
      matchedPreferredCount: 0,
      totalPreferredCount: 0,
      recommendations: ['Provide a complete job description to extract target requirements.']
    };
  }

  const jdText = jobDescription.trim();
  const classifiedLines = classifyJDLines(jdText);
  const candidateFullText = [
    candidateResumeText,
    ...(candidateSkillsList || []),
    ...(candidateExperienceBullets || [])
  ].join(' ');
  const candidateExperienceText = (candidateExperienceBullets || []).join(' ');

  // Candidate terms collection with deduplication
  const detectedKeywordsMap = new Map<string, DetailedKeywordMatch>();

  function registerMatch(
    rawKeyword: string,
    category: DetailedKeywordMatch['category'],
    importance: DetailedKeywordMatch['importance'],
    isRequired: boolean
  ) {
    if (!isCleanKeyword(rawKeyword)) return;

    const normalized = normalizeSkillName(rawKeyword);
    const key = normalized.toLowerCase();

    // Check if already registered
    if (detectedKeywordsMap.has(key)) {
      const existing = detectedKeywordsMap.get(key)!;
      // Upgrade priority if this instance is required
      if (isRequired && !existing.isRequired) {
        existing.isRequired = true;
        existing.importance = 'critical';
        if (existing.category === 'preferred_technical') {
          existing.category = 'required_technical';
        }
      }
      return;
    }

    // Check presence in candidate text
    const evidence = findSkillEvidenceInText(rawKeyword, candidateFullText);
    const inExperience = candidateExperienceText ? findSkillEvidenceInText(rawKeyword, candidateExperienceText).found : false;

    let matchType: 'exact' | 'semantic' | 'none' = 'none';
    if (evidence.found) {
      matchType = evidence.isSynonym ? 'semantic' : 'exact';
    }

    let sectionFound: string | undefined = undefined;
    if (evidence.found) {
      if (inExperience || /experience|engineer|developer|lead|architect/i.test(evidence.snippet || '')) {
        sectionFound = 'Work Experience';
      } else if (/project/i.test(evidence.snippet || '')) {
        sectionFound = 'Projects';
      } else {
        sectionFound = 'Skills & Competencies';
      }
    }

    detectedKeywordsMap.set(key, {
      rawKeyword,
      normalizedKeyword: normalized,
      category,
      importance,
      isRequired,
      matchType,
      synonymUsed: evidence.synonymUsed,
      demonstratedInExperience: inExperience,
      evidenceSnippet: evidence.snippet,
      sectionFound
    });
  }

  // 3.1 Scan Known Curated Vocabularies against classified lines
  const allVocabularies: Array<{
    list: string[];
    category: DetailedKeywordMatch['category'];
    defaultImportance: DetailedKeywordMatch['importance'];
  }> = [
    { list: PROGRAMMING_LANGUAGES_AND_FRAMEWORKS, category: 'programming_languages_frameworks', defaultImportance: 'high' },
    { list: TOOLS_AND_PLATFORMS, category: 'tools_platforms', defaultImportance: 'high' },
    { list: SOFT_SKILLS, category: 'soft_skills', defaultImportance: 'medium' },
    { list: QUALIFICATIONS_AND_CERTIFICATIONS, category: 'qualifications_certifications', defaultImportance: 'high' },
    { list: COMMON_RESPONSIBILITIES_AND_TERMINOLOGY, category: 'responsibilities_terminology', defaultImportance: 'medium' }
  ];

  for (const vocab of allVocabularies) {
    for (const term of vocab.list) {
      // Check if term is in JD
      const checkInJD = findSkillEvidenceInText(term, jdText);
      if (checkInJD.found) {
        // Find which line it appeared on
        const lineMatch = classifiedLines.find(cl => findSkillEvidenceInText(term, cl.line).found);
        const isPreferred = lineMatch ? lineMatch.isPreferred : false;
        const isRequired = lineMatch ? lineMatch.isRequirement : true;

        const cat: DetailedKeywordMatch['category'] = isPreferred
          ? 'preferred_technical'
          : (isRequired ? 'required_technical' : vocab.category);

        registerMatch(
          term,
          cat,
          isRequired ? 'critical' : (isPreferred ? 'medium' : vocab.defaultImportance),
          isRequired && !isPreferred
        );
      }
    }
  }

  // 3.2 Extract Experience Requirements (e.g., "5+ years", "3-5 years")
  const expRegex = /(\b\d{1,2}\+?\s*(?:-\s*\d{1,2})?\s*(?:years?|yrs?)(?:\s+of)?(?:\s+[a-zA-Z0-9+#.-]+){0,4})/gi;
  let expMatch: RegExpExecArray | null;
  while ((expMatch = expRegex.exec(jdText)) !== null) {
    const rawExp = expMatch[1].trim();
    if (isCleanKeyword(rawExp)) {
      registerMatch(rawExp, 'experience_requirements', 'high', true);
    }
  }

  // 3.3 Dynamic Keyword Extraction for Domain-Specific terms
  // Identify capitalized terms or multi-word tokens in JD bullets that aren't stop words
  for (const cl of classifiedLines) {
    const lineWords = cl.line.match(/\b[A-Za-z0-9+#.-]{2,}\b/g) || [];
    // Scan unigrams that look like technologies (capitalized, acronyms, c++, c#)
    lineWords.forEach((word: string) => {
      const isTechPattern = /^[A-Z][A-Za-z0-9+#.-]*$/.test(word) || /^[A-Z]{2,5}$/.test(word) || ['c++', 'c#', 'ai', 'ml', 'bi'].includes(word.toLowerCase());
      const lower = word.toLowerCase();
      const STOP_WORDS = new Set([
        'the', 'and', 'for', 'with', 'our', 'you', 'are', 'who', 'what', 'have', 'from', 'this', 'that',
        'team', 'work', 'join', 'role', 'about', 'able', 'will', 'must', 'each', 'more', 'most', 'very',
        'candidate', 'position', 'company', 'experience', 'requirements', 'qualifications', 'looking',
        'seeking', 'responsibility', 'responsibilities', 'strong', 'skills', 'degree', 'years', 'plus'
      ]);

      if (isTechPattern && !STOP_WORDS.has(lower) && !detectedKeywordsMap.has(lower) && word.length >= 3) {
        registerMatch(word, cl.isPreferred ? 'preferred_technical' : 'required_technical', cl.isPreferred ? 'medium' : 'high', !cl.isPreferred);
      }
    });

    // Scan bigrams & trigrams in requirement / responsibility lines
    for (let i = 0; i < lineWords.length - 1; i++) {
      const w1 = lineWords[i];
      const w2 = lineWords[i + 1];
      const bigram = `${w1} ${w2}`;
      
      // Known multi-word domain terms
      if (/^[A-Z]/.test(w1) && /^[A-Z]/.test(w2) && isCleanKeyword(bigram)) {
        const lowerBigram = bigram.toLowerCase();
        if (!detectedKeywordsMap.has(lowerBigram)) {
          registerMatch(bigram, cl.isPreferred ? 'preferred_technical' : 'responsibilities_terminology', 'medium', cl.isRequirement);
        }
      }
    }
  }

  // 3.4 Assemble Arrays and Categorization Buckets
  const allDetailed = Array.from(detectedKeywordsMap.values());

  const categorizedKeywords: CategorizedKeywords = {
    requiredTechnicalSkills: [],
    preferredTechnicalSkills: [],
    programmingLanguagesAndFrameworks: [],
    toolsAndPlatforms: [],
    softSkills: [],
    qualificationsAndCertifications: [],
    experienceRequirements: [],
    responsibilitiesAndTerminology: []
  };

  const foundSet = new Set<string>();
  const missingSet = new Set<string>();
  let matchedRequired = 0;
  let totalRequired = 0;
  let matchedPreferred = 0;
  let totalPreferred = 0;

  for (const item of allDetailed) {
    const isFound = item.matchType !== 'none';
    const displayKeyword = item.rawKeyword;

    if (isFound) {
      foundSet.add(displayKeyword);
    } else {
      missingSet.add(displayKeyword);
    }

    if (item.isRequired) {
      totalRequired++;
      if (isFound) matchedRequired++;
      categorizedKeywords.requiredTechnicalSkills.push(displayKeyword);
    } else {
      totalPreferred++;
      if (isFound) matchedPreferred++;
      categorizedKeywords.preferredTechnicalSkills.push(displayKeyword);
    }

    if (item.category === 'programming_languages_frameworks') {
      categorizedKeywords.programmingLanguagesAndFrameworks.push(displayKeyword);
    } else if (item.category === 'tools_platforms') {
      categorizedKeywords.toolsAndPlatforms.push(displayKeyword);
    } else if (item.category === 'soft_skills') {
      categorizedKeywords.softSkills.push(displayKeyword);
    } else if (item.category === 'qualifications_certifications') {
      categorizedKeywords.qualificationsAndCertifications.push(displayKeyword);
    } else if (item.category === 'experience_requirements') {
      categorizedKeywords.experienceRequirements.push(displayKeyword);
    } else if (item.category === 'responsibilities_terminology') {
      categorizedKeywords.responsibilitiesAndTerminology.push(displayKeyword);
    }
  }

  const found = Array.from(foundSet);
  const missing = Array.from(missingSet);

  // 3.5 Calculate Transparent Overall Match Score (Required 75% + Preferred 25%)
  let currentMatchScore = 0;
  if (totalRequired > 0 || totalPreferred > 0) {
    const reqRatio = totalRequired > 0 ? (matchedRequired / totalRequired) : 1;
    const prefRatio = totalPreferred > 0 ? (matchedPreferred / totalPreferred) : 1;
    currentMatchScore = Math.round((reqRatio * 75) + (prefRatio * 25));
  } else {
    currentMatchScore = (found.length + missing.length) > 0 
      ? Math.round((found.length / (found.length + missing.length)) * 100) 
      : 50;
  }
  currentMatchScore = Math.min(100, Math.max(0, currentMatchScore));

  const priority = missing.filter(k => {
    const item = allDetailed.find(d => d.rawKeyword === k);
    return item?.isRequired || item?.importance === 'critical' || item?.importance === 'high';
  }).slice(0, 10);

  const projectedMatchScore = Math.min(98, currentMatchScore + Math.min(30, priority.length * 4));

  // Extract Job Title
  const lines = jdText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let jobTitle = 'Target Role';
  if (lines.length > 0) {
    const firstLine = lines[0].replace(/^[^a-zA-Z0-9]+/, '');
    if (firstLine.length >= 4 && firstLine.length <= 80 && !firstLine.toLowerCase().includes('about us') && !firstLine.toLowerCase().includes('job description')) {
      jobTitle = firstLine;
    } else if (lines.length > 1) {
      const secondLine = lines[1].replace(/^[^a-zA-Z0-9]+/, '');
      if (secondLine.length >= 4 && secondLine.length <= 80) {
        jobTitle = secondLine;
      }
    }
  }

  // Recommendations
  const recommendations: string[] = [];
  if (missing.length > 0) {
    const topMissing = missing.slice(0, 3).join(', ');
    recommendations.push(`Target role emphasizes ${topMissing}. If you possess experience with these, highlight concrete projects or past contributions.`);
  }
  const semanticMatches = allDetailed.filter(d => d.matchType === 'semantic');
  if (semanticMatches.length > 0) {
    const sample = semanticMatches[0];
    recommendations.push(`Align terminology: You used '${sample.synonymUsed}' which maps to required '${sample.rawKeyword}'. Mirroring the employer's exact phrasing helps recruiter keyword searches.`);
  }
  const expGaps = allDetailed.filter(d => d.category === 'experience_requirements' && d.matchType === 'none');
  if (expGaps.length > 0) {
    recommendations.push(`Review experience requirements: Target role mentions '${expGaps[0].rawKeyword}'. Ensure your career timeline clearly surfaces total years in relevant roles.`);
  }

  return {
    extractedKeywords: {
      found,
      missing,
      priority
    },
    currentMatchScore,
    projectedMatchScore,
    jobTitle,
    categorizedKeywords,
    detailedMatches: allDetailed,
    matchedRequiredCount: matchedRequired,
    totalRequiredCount: totalRequired,
    matchedPreferredCount: matchedPreferred,
    totalPreferredCount: totalPreferred,
    recommendations
  };
}
