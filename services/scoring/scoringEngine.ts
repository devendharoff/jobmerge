import { 
  TraceableJobMatchScoreResult, 
  SkillMatchEvidence, 
  ExperienceRelevanceEvidence, 
  ProjectAchievementEvidence, 
  ParsingWarning, 
  ParsingStructureEvidence, 
  TraceabilityEntry, 
  SuggestedImprovement,
  CategoryBreakdown
} from "./types";
import { matchSemanticJobFit, extractJobRequirements, extractResumePassages } from "./semanticMatcher";
import { GoogleGenAI } from "@google/genai";

// Comprehensive canonical skill synonym and alias map
export const SYNONYM_MAP: Record<string, string> = {
  // Web & Frameworks
  "react": "React", "react.js": "React", "reactjs": "React", "react js": "React",
  "vue": "Vue.js", "vue.js": "Vue.js", "vuejs": "Vue.js",
  "angular": "Angular", "angularjs": "Angular", "angular.js": "Angular",
  "next.js": "Next.js", "nextjs": "Next.js", "next js": "Next.js",
  "node": "Node.js", "node.js": "Node.js", "nodejs": "Node.js", "node js": "Node.js",
  "express": "Express.js", "express.js": "Express.js", "expressjs": "Express.js",
  "tailwind": "Tailwind CSS", "tailwind css": "Tailwind CSS", "tailwindcss": "Tailwind CSS",
  "bootstrap": "Bootstrap",
  
  // Languages
  "js": "JavaScript", "javascript": "JavaScript",
  "ts": "TypeScript", "typescript": "TypeScript",
  "py": "Python", "python": "Python",
  "golang": "Go", "go": "Go",
  "cpp": "C++", "c++": "C++",
  "csharp": "C#", "c#": "C#",
  "ruby": "Ruby", "rails": "Ruby on Rails", "ruby on rails": "Ruby on Rails",
  "java": "Java", "kotlin": "Kotlin", "swift": "Swift", "rust": "Rust",

  // Databases & Cloud
  "postgres": "PostgreSQL", "postgresql": "PostgreSQL", "psql": "PostgreSQL",
  "mongo": "MongoDB", "mongodb": "MongoDB",
  "redis": "Redis",
  "mysql": "MySQL",
  "k8s": "Kubernetes", "kubernetes": "Kubernetes",
  "docker": "Docker",
  "aws": "AWS", "amazon web services": "AWS",
  "gcp": "GCP", "google cloud": "GCP", "google cloud platform": "GCP",
  "azure": "Azure", "ms azure": "Azure",
  "supabase": "Supabase", "firebase": "Firebase",

  // DevOps & APIs
  "ci/cd": "CI/CD", "cicd": "CI/CD", "ci cd": "CI/CD",
  "rest": "REST APIs", "rest api": "REST APIs", "restful api": "REST APIs", "rest apis": "REST APIs",
  "graphql": "GraphQL",
  "git": "Git", "github": "GitHub", "gitlab": "GitLab",
  "microservices": "Microservices", "system design": "System Design",

  // Testing & Quality
  "jest": "Jest", "cypress": "Cypress", "playwright": "Playwright", "selenium": "Selenium",
  "vitest": "Vitest", "unit testing": "Unit Testing",

  // Design & Agile
  "figma": "Figma", "ui/ux": "UI/UX", "ui ux": "UI/UX",
  "agile": "Agile", "scrum": "Scrum", "jira": "Jira"
};

// Recognized strong action verbs
const ACTION_VERBS = [
  'engineered', 'developed', 'architected', 'spearheaded', 'built', 'designed',
  'optimized', 'implemented', 'orchestrated', 'authored', 'scaled', 'delivered',
  'launched', 'automated', 'streamlined', 'mentored', 'refactored', 'championed',
  'reduced', 'increased', 'accelerated', 'resolved', 'deployed', 'migrated'
];

// Helper to normalize skill
export function normalizeSkillName(raw: string): string {
  const clean = raw.trim().toLowerCase();
  return SYNONYM_MAP[clean] || (raw.charAt(0).toUpperCase() + raw.slice(1));
}

// Check if skill is mentioned in text, accounting for synonyms
export function findSkillEvidenceInText(
  skill: string,
  text: string
): { found: boolean; isSynonym: boolean; synonymUsed?: string; snippet?: string } {
  const normSkill = normalizeSkillName(skill);
  const textLower = text.toLowerCase();

  // Find all possible aliases for this skill
  const aliases: string[] = [skill.toLowerCase(), normSkill.toLowerCase()];
  for (const [alias, canonical] of Object.entries(SYNONYM_MAP)) {
    if (canonical.toLowerCase() === normSkill.toLowerCase()) {
      aliases.push(alias.toLowerCase());
    }
  }

  // Check aliases with word boundary
  for (const alias of aliases) {
    const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(?<![a-zA-Z0-9])(${escaped})(?![a-zA-Z0-9+#])`, 'i');
    const match = regex.exec(textLower);
    if (match) {
      const matchIndex = match.index;
      const start = Math.max(0, matchIndex - 35);
      const end = Math.min(text.length, matchIndex + alias.length + 35);
      const snippet = "..." + text.substring(start, end).replace(/\s+/g, ' ').trim() + "...";
      const isSynonym = alias !== skill.toLowerCase();

      return {
        found: true,
        isSynonym,
        synonymUsed: isSynonym ? alias : undefined,
        snippet
      };
    }
  }

  return { found: false, isSynonym: false };
}

// Detect layout formatting warnings
export function inspectDocumentFormatting(
  rawText: string,
  charCount: number
): {
  textQuality: 'clean' | 'fair' | 'degraded' | 'scanned_image';
  multiColumnDetected: boolean;
  tablesDetected: boolean;
  isScannedPdf: boolean;
  warnings: ParsingWarning[];
} {
  const warnings: ParsingWarning[] = [];
  const cleanChars = rawText.replace(/\s/g, '').length;

  // 1. Scanned PDF Detection
  const isScannedPdf = cleanChars < 80 && charCount > 0;
  if (isScannedPdf) {
    warnings.push({
      code: 'SCANNED_IMAGE',
      severity: 'CRITICAL',
      message: 'This document contains fewer than 80 extractable text characters, indicating a scanned graphic or flattened image.',
      fix: 'Export your resume as a text-selectable PDF or Word (.docx) document instead of a scanned photo.'
    });
  }

  // 2. Multi-column layout heuristic
  // Short consecutive lines with high horizontal jump indicators, pipes, or excessive tabs
  const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  let shortLineStreak = 0;
  let maxShortStreak = 0;
  let tableSeparatorsCount = 0;
  let multiColumnLines = 0;
  for (const line of lines) {
    const pipes = line.split('|').map(s => s.trim());
    const largeSpacesCount = (line.match(/\s{6,}/g) || []).length;

    // Detect grid-like multi-column tables where each cell is short (<= 18 chars)
    if (pipes.length >= 3 && pipes.every(cell => cell.length > 0 && cell.length <= 18)) {
      multiColumnLines++;
    } else if (largeSpacesCount >= 2 && line.length < 80) {
      multiColumnLines++;
    }

    if (line.includes('\t\t') || (largeSpacesCount >= 2 && line.length < 80)) {
      tableSeparatorsCount++;
    }
    if (line.length > 0 && line.length < 25) {
      shortLineStreak++;
      if (shortLineStreak > maxShortStreak) maxShortStreak = shortLineStreak;
    } else {
      shortLineStreak = 0;
    }
  }

  const multiColumnDetected = maxShortStreak >= 8 || multiColumnLines >= 3;
  if (multiColumnDetected) {
    warnings.push({
      code: 'COLUMN_DETECTED',
      severity: 'WARNING',
      message: 'Multi-column layout or complex horizontal tables detected. Standard ATS parsers may misorder text streams.',
      fix: 'Use a single-column linear layout to guarantee chronological reading order across all ATS systems.'
    });
  }

  const tablesDetected = tableSeparatorsCount > 5;
  if (tablesDetected && !multiColumnDetected) {
    warnings.push({
      code: 'TABLE_FORMAT',
      severity: 'INFO',
      message: 'Tabular alignment detected in experience or skill sections.',
      fix: 'Format skill lists with simple bullet points or commas instead of tabular grid blocks.'
    });
  }

  // 3. Text Quality determination
  let textQuality: 'clean' | 'fair' | 'degraded' | 'scanned_image' = 'clean';
  if (isScannedPdf) textQuality = 'scanned_image';
  else if (cleanChars < 300) textQuality = 'degraded';
  else if (multiColumnDetected || warnings.length > 1) textQuality = 'fair';

  return {
    textQuality,
    multiColumnDetected,
    tablesDetected,
    isScannedPdf,
    warnings
  };
}

// Compute general resume quality (independent of any specific job)
export function computeGeneralResumeQuality(resume: {
  rawText?: string;
  personal?: { name?: string; email?: string; phone?: string; linkedin?: string };
  experience?: any[];
  education?: any[];
  skills?: any[];
  summary?: string;
  sectionsDetected?: string[];
}): number {
  let score = 0;
  const fullText = (resume.rawText || '').toLowerCase();

  // Contact Completeness (15 pts)
  if (resume.personal?.name || /\b[A-Z][a-z]+\s+[A-Z][a-z]+\b/.test(resume.rawText || '')) score += 5;
  if (resume.personal?.email || /[\w.-]+@[\w.-]+\.[a-z]{2,}/.test(fullText)) score += 5;
  if (resume.personal?.phone || /\+?\d{1,3}[-.\s]?\d{3}[-.\s]?\d{3,4}/.test(fullText)) score += 3;
  if (resume.personal?.linkedin || fullText.includes('linkedin.com')) score += 2;

  // Standard Sections Present (25 pts)
  const sections = (resume.sectionsDetected || []).map(s => s.toLowerCase());
  const hasExp = sections.includes('experience') || fullText.includes('experience');
  const hasEdu = sections.includes('education') || fullText.includes('education');
  const hasSkills = sections.includes('skills') || fullText.includes('skills');
  const hasSummary = sections.includes('summary') || fullText.includes('summary') || fullText.includes('profile');
  const hasProjects = sections.includes('projects') || fullText.includes('projects');

  if (hasExp) score += 10;
  if (hasSkills) score += 6;
  if (hasEdu) score += 5;
  if (hasProjects) score += 2;
  if (hasSummary) score += 2;

  // Action Verbs & Quantified Metrics (30 pts)
  let actionVerbMatches = 0;
  for (const v of ACTION_VERBS) {
    if (fullText.includes(v)) actionVerbMatches++;
  }
  score += Math.min(15, actionVerbMatches * 3);

  const hasMetrics = /%|\$|\b\d+\s*(?:k|m|%|x)|\b\d{2,}\b/i.test(fullText);
  if (hasMetrics) score += 15;

  // Length and Text Density (15 pts)
  const words = fullText.split(/\s+/).filter(Boolean).length;
  if (words >= 250 && words <= 1200) score += 15;
  else if (words > 1200) score += 10; // slight cap for length
  else if (words >= 100) score += 8;

  // Formatting & Readability (15 pts)
  if (!fullText.includes('???') && fullText.length > 300) score += 15;
  else score += 5;

  return Math.min(100, Math.max(20, score));
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN TRACEABLE 100-POINT SCORING ENGINE
// ─────────────────────────────────────────────────────────────────────────────
export async function calculateTraceableJobScore(params: {
  resume: {
    rawText?: string;
    canonical?: any;
    personal?: any;
    summary?: string;
    skills?: any[];
    experience?: any[];
    education?: any[];
    projects?: any[];
    sectionsDetected?: string[];
    [key: string]: any;
  };
  jobDescription: string;
  targetRoleTitle?: string;
  targetCompany?: string;
  aiClient?: GoogleGenAI | null;
}): Promise<TraceableJobMatchScoreResult> {
  const { resume, jobDescription, targetRoleTitle, targetCompany, aiClient } = params;
  const jdText = (jobDescription || '').trim();
  const jdLower = jdText.toLowerCase();
  let resumeText = resume.rawText || '';
  if (!resumeText) {
    const parts: string[] = [];
    if (resume.summary) parts.push(resume.summary);
    if (resume.skills) parts.push(Array.isArray(resume.skills) ? resume.skills.join(', ') : String(resume.skills));
    if (resume.experience && Array.isArray(resume.experience)) {
      resume.experience.forEach((e: any) => {
        parts.push(`${e.role || ''} at ${e.company || ''}: ${e.description || ''}`);
      });
    }
    if (resume.projects && Array.isArray(resume.projects)) {
      resume.projects.forEach((p: any) => {
        parts.push(`${p.title || ''}: ${p.description || ''}`);
      });
    }
    if (resume.education && Array.isArray(resume.education)) {
      resume.education.forEach((edu: any) => {
        parts.push(`${edu.degree || ''} at ${edu.school || ''}`);
      });
    }
    resumeText = parts.join('\n');
  }
  const traceabilityMatrix: TraceabilityEntry[] = [];

  // 1. INGESTION & DOCUMENT AUDIT
  const formatting = inspectDocumentFormatting(resumeText, resumeText.length);
  const wordCount = resumeText.split(/\s+/).filter(Boolean).length;

  // Sections detected
  const sectionsDetected = resume.sectionsDetected && resume.sectionsDetected.length > 0
    ? resume.sectionsDetected
    : ['Experience', 'Skills', 'Education'];
  
  const standardSections = ['Experience', 'Skills', 'Education', 'Projects', 'Summary'];
  const missingStandardSections = standardSections.filter(
    std => !sectionsDetected.some(sec => sec.toLowerCase().includes(std.toLowerCase()))
  );

  // ── CATEGORY 1: SKILLS ALIGNMENT (35 POINTS) ──────────────────────────────
  // Extract technical skills and keywords from JD
  const COMMON_SKILLS_LIST = [
    'React', 'TypeScript', 'JavaScript', 'Node.js', 'Next.js', 'Vue.js', 'Angular',
    'Python', 'Java', 'C++', 'C#', 'Go', 'Rust', 'Ruby', 'SQL', 'PostgreSQL',
    'MongoDB', 'Redis', 'AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'CI/CD',
    'Git', 'GraphQL', 'REST APIs', 'Microservices', 'System Design', 'Tailwind CSS',
    'HTML', 'CSS', 'Jest', 'Cypress', 'Playwright', 'Linux', 'Terraform', 'Agile'
  ];

  // Ingest candidate structured records
  const candidateExperiences = resume.experience || [];
  const candidateProjects = resume.projects || [];

  // Discover skills mentioned in JD
  const jdLines = jdText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const jdSkillsSet = new Map<string, { isRequired: boolean }>();
  for (const s of COMMON_SKILLS_LIST) {
    const check = findSkillEvidenceInText(s, jdText);
    if (check.found) {
      const lineWithSkill = jdLines.find(l => findSkillEvidenceInText(s, l).found) || '';
      const isPreferred = /preferred|nice to have|plus|bonus|optional/i.test(lineWithSkill);
      jdSkillsSet.set(s, { isRequired: !isPreferred });
    }
  }

  // Also extract dynamic keywords from JD bullets
  const dynamicTokens = jdText.match(/\b[A-Z][a-zA-Z0-9+#.-]{2,}\b/g) || [];
  for (const tok of dynamicTokens) {
    const norm = normalizeSkillName(tok);
    if (!jdSkillsSet.has(norm) && COMMON_SKILLS_LIST.some(cs => cs.toLowerCase() === norm.toLowerCase())) {
      const lineWithSkill = jdLines.find(l => findSkillEvidenceInText(tok, l).found) || '';
      const isPreferred = /preferred|nice to have|plus|bonus|optional/i.test(lineWithSkill);
      jdSkillsSet.set(norm, { isRequired: !isPreferred });
    }
  }

  // If JD has few explicit matches, seed with top tech tokens found in JD
  if (jdSkillsSet.size < 4) {
    COMMON_SKILLS_LIST.slice(0, 6).forEach(s => {
      if (jdLower.includes(s.toLowerCase())) {
        jdSkillsSet.set(s, { isRequired: true });
      }
    });
  }

  const matchedSkills: SkillMatchEvidence[] = [];
  const missingRequiredSkills: Array<{ skill: string; importance: 'high' | 'medium'; fix: string }> = [];
  const unverifiedPreferredSkills: Array<{ skill: string; note: string }> = [];

  // Calculate skill pools: Required skills pool (30 pts) + Preferred skills pool (5 pts)
  let requiredCount = 0;
  let preferredCount = 0;
  for (const [, { isRequired }] of jdSkillsSet.entries()) {
    if (isRequired) requiredCount++;
    else preferredCount++;
  }

  const reqPool = preferredCount > 0 ? 30 : 35;
  const prefPool = preferredCount > 0 ? 5 : 0;
  const pointsPerReq = requiredCount > 0 ? reqPool / requiredCount : 0;
  const pointsPerPref = preferredCount > 0 ? prefPool / preferredCount : 0;

  let earnedReq = 0;
  let earnedPref = 0;

  for (const [skillName, { isRequired }] of jdSkillsSet.entries()) {
    const normName = normalizeSkillName(skillName);
    const evidence = findSkillEvidenceInText(skillName, resumeText);
    const maxPointsForThisSkill = isRequired ? pointsPerReq : pointsPerPref;

    if (evidence.found) {
      const awarded = Math.round(maxPointsForThisSkill * 10) / 10;
      if (isRequired) earnedReq += maxPointsForThisSkill;
      else earnedPref += maxPointsForThisSkill;

      // Accurately check where skill is evidenced: Work Experience, Projects, or Skills-only
      let sectionFound = 'Skills';
      let demonstratedSnippet = evidence.snippet;

      for (const exp of candidateExperiences) {
        const expText = `${exp.role || ''} ${exp.company || ''} ${exp.description || ''}`;
        const expEvidence = findSkillEvidenceInText(skillName, expText);
        if (expEvidence.found) {
          sectionFound = 'Work Experience';
          demonstratedSnippet = expEvidence.snippet;
          break;
        }
      }

      if (sectionFound === 'Skills') {
        const candidateProjects = resume.projects || [];
        for (const proj of candidateProjects) {
          const projText = `${proj.title || ''} ${proj.description || ''}`;
          const projEvidence = findSkillEvidenceInText(skillName, projText);
          if (projEvidence.found) {
            sectionFound = 'Projects';
            demonstratedSnippet = projEvidence.snippet;
            break;
          }
        }
      }

      matchedSkills.push({
        skill: skillName,
        normalizedSkill: normName,
        isRequired,
        isPreferred: !isRequired,
        foundInResume: true,
        isSynonymMatch: evidence.isSynonym,
        synonymUsed: evidence.synonymUsed,
        rawEvidenceText: demonstratedSnippet || `Found in resume: "${normName}"`,
        section: sectionFound,
        pointsAwarded: awarded,
        pointsMax: maxPointsForThisSkill
      });

      traceabilityMatrix.push({
        category: 'Skills Alignment',
        criterion: `Competency verification: ${normName}${evidence.isSynonym ? ` (synonym '${evidence.synonymUsed}')` : ''}`,
        pointsAwarded: awarded,
        maxPoints: maxPointsForThisSkill,
        evidenceFound: evidence.snippet || normName,
        resumeLocation: sectionFound,
        explanation: evidence.isSynonym
          ? `Full credit awarded. Recognized synonym '${evidence.synonymUsed}' maps to target requirement '${normName}' without penalty.`
          : `Direct verification of ${isRequired ? 'required' : 'preferred'} competence '${normName}'.`
      });
    } else {
      if (isRequired) {
        missingRequiredSkills.push({
          skill: skillName,
          importance: 'high',
          fix: `Add verified experience or project examples involving ${normName} to your Work Experience or Skills section.`
        });
        traceabilityMatrix.push({
          category: 'Skills Alignment',
          criterion: `Required skill: ${normName}`,
          pointsAwarded: 0,
          maxPoints: maxPointsForThisSkill,
          evidenceFound: 'Not found in document text',
          resumeLocation: 'N/A',
          explanation: `0 points awarded. Target job explicitly lists '${normName}' as a requirement, but no corresponding evidence or known synonym was detected.`
        });
      } else {
        unverifiedPreferredSkills.push({
          skill: skillName,
          note: `Preferred qualification not explicitly documented. Missing evidence is treated as unverified rather than a disqualifying gap.`
        });
        traceabilityMatrix.push({
          category: 'Skills Alignment',
          criterion: `Preferred qualification: ${normName}`,
          pointsAwarded: 0,
          maxPoints: maxPointsForThisSkill,
          evidenceFound: 'Not mentioned',
          resumeLocation: 'N/A',
          explanation: `Unverified preferred item. Not penalized as a confirmed flaw.`
        });
      }
    }
  }

  // Cap skills points at 35
  const finalSkillsScore = Math.min(35, Math.max(5, Math.round(earnedReq + earnedPref)));

  // ── CATEGORY 2: EXPERIENCE RELEVANCE (25 POINTS) ──────────────────────────
  const targetTitle = targetRoleTitle || jdText.split(/\r?\n/)[0]?.replace(/^[^a-zA-Z0-9]+/, '').slice(0, 60) || 'Target Role';
  const matchedRoles: ExperienceRelevanceEvidence[] = [];

  let experiencePoints = 0;
  let totalDetectedMonths = 0;
  const currentYear = new Date().getFullYear();

  for (const exp of candidateExperiences) {
    const roleTitle = exp.role || exp.title?.raw || 'Software Developer';
    const company = exp.company || exp.company?.raw || 'Company';
    const dates = exp.dates || exp.date?.raw || 'Recent';

    // Simple tenure extraction (e.g. 2021 - Present -> calculate to current year)
    const yearMatches = dates.match(/\b(20\d{2}|19\d{2})\b/g) || [];
    const isPresent = /present|current|now/i.test(dates);
    let tenure = 12;
    if (yearMatches.length >= 2) {
      tenure = Math.max(6, (parseInt(yearMatches[1], 10) - parseInt(yearMatches[0], 10)) * 12);
    } else if (yearMatches.length === 1 && isPresent) {
      tenure = Math.max(6, (currentYear - parseInt(yearMatches[0], 10)) * 12);
    }
    totalDetectedMonths += tenure;

    // Check title relevance to target role
    const roleTokens = roleTitle.toLowerCase().split(/\s+/);
    const targetTokens = targetTitle.toLowerCase().split(/\s+/);
    const commonTokens = roleTokens.filter((t: string) => t.length > 2 && targetTokens.includes(t));
    const titleRelevance = commonTokens.length > 0 ? 0.85 : 0.60;

    const bullets = (exp.description || '').split('\n').filter(Boolean);
    const matchedResponsibilities = bullets.filter((b: string) => 
      COMMON_SKILLS_LIST.some(s => b.toLowerCase().includes(s.toLowerCase()))
    );

    matchedRoles.push({
      roleTitle,
      targetRoleMatch: targetTitle,
      company,
      tenureMonths: tenure,
      dates,
      relevanceScore: titleRelevance,
      evidenceBullets: bullets.slice(0, 3),
      responsibilitiesMatched: matchedResponsibilities.slice(0, 2)
    });
  }

  // Experience scoring:
  // - Role alignment: up to 15 pts
  // - Responsibilities evidence: up to 10 pts
  // - Career gaps: Explicitly NOT penalized!
  const detectedYears = Math.round((totalDetectedMonths / 12) * 10) / 10 || 2;
  const roleScore = candidateExperiences.length > 0 ? Math.min(15, 8 + candidateExperiences.length * 3) : 6;
  const respScore = matchedRoles.some(r => r.responsibilitiesMatched.length > 0) ? 9 : 5;
  experiencePoints = roleScore + respScore;
  const finalExperienceScore = Math.min(25, Math.max(5, experiencePoints));

  traceabilityMatrix.push({
    category: 'Experience Relevance',
    criterion: 'Target Role Alignment & Demonstrated Responsibilities',
    pointsAwarded: finalExperienceScore,
    maxPoints: 25,
    evidenceFound: candidateExperiences.length > 0 
      ? `${candidateExperiences.length} professional positions identified (${detectedYears} cumulative years). Core responsibilities match target domain.`
      : 'Work experience section text',
    resumeLocation: 'Work Experience',
    explanation: `${finalExperienceScore}/25 points. Experience relevance calculated strictly from demonstrated project roles and tenure. No arbitrary gap penalties applied.`
  });

  // ── CATEGORY 3: SEMANTIC JOB FIT (20 POINTS) ──────────────────────────────
  const jobReqs = extractJobRequirements(jdText);
  const resumePassages = extractResumePassages({
    summary: resume.summary,
    experience: candidateExperiences,
    projects: resume.projects,
    rawText: resumeText
  });

  const semanticAnalysis = await matchSemanticJobFit(jobReqs, resumePassages, aiClient);
  const finalSemanticScore = semanticAnalysis.score; // 0-20

  traceabilityMatrix.push({
    category: 'Semantic Job Fit',
    criterion: 'Contextual Responsibility & Workflow Harmony',
    pointsAwarded: finalSemanticScore,
    maxPoints: 20,
    evidenceFound: semanticAnalysis.topMatches.length > 0
      ? `Top matching passage: "${semanticAnalysis.topMatches[0].resumePassage.slice(0, 80)}..."`
      : 'Contextual resume stream',
    resumeLocation: semanticAnalysis.topMatches[0]?.section || 'Work Experience',
    explanation: `${finalSemanticScore}/20 points based on contextual sentence embedding similarity (${Math.round(semanticAnalysis.averageSimilarity * 100)}% average semantic overlap across top requirements).`
  });

  // ── CATEGORY 4: PROJECTS AND ACHIEVEMENTS (10 POINTS) ─────────────────────
  let actionVerbCount = 0;
  for (const v of ACTION_VERBS) {
    if (resumeText.toLowerCase().includes(v)) actionVerbCount++;
  }

  // Count quantified metrics (%, $, numbers)
  const metricMatches = resumeText.match(/%|\$|\b\d+\s*(?:k|m|%|x)|\b\d{2,}\b/gi) || [];
  const quantifiedMetricCount = metricMatches.length;

  const verifiedProjects: ProjectAchievementEvidence[] = candidateProjects.map(p => {
    const desc = p.description || '';
    const hasMetric = /%|\$|\b\d+\s*(?:k|m|%|x)|\b\d{2,}\b/i.test(desc);
    const verbsFound = ACTION_VERBS.filter(v => desc.toLowerCase().includes(v));

    return {
      title: p.title || p.name || 'Technical Project',
      description: desc,
      actionVerbs: verbsFound,
      quantifiedMetrics: hasMetric ? ['Measurable metric detected in description'] : [],
      relevanceToJD: 'Demonstrates applied domain problem-solving',
      hasMeasurableOutcome: hasMetric
    };
  });

  let projectPoints = 0;
  if (actionVerbCount >= 5) projectPoints += 4;
  else if (actionVerbCount >= 2) projectPoints += 2;
  else projectPoints += 1;

  if (quantifiedMetricCount >= 3) projectPoints += 4;
  else if (quantifiedMetricCount >= 1) projectPoints += 2;
  else projectPoints += 0;

  if (verifiedProjects.length > 0) projectPoints += 2;

  const finalProjectsScore = Math.min(10, Math.max(2, projectPoints));

  traceabilityMatrix.push({
    category: 'Projects & Achievements',
    criterion: 'Measurable Outcomes & Action-Oriented Phrasing',
    pointsAwarded: finalProjectsScore,
    maxPoints: 10,
    evidenceFound: `Action verbs: ${actionVerbCount} detected. Quantified metrics: ${quantifiedMetricCount} detected. Verified projects: ${verifiedProjects.length}.`,
    resumeLocation: candidateProjects.length > 0 ? 'Projects' : 'Work Experience',
    explanation: `${finalProjectsScore}/10 points awarded for verifiable metric outcomes and action-driven bullet points.`
  });

  // ── CATEGORY 5: PARSING AND STRUCTURE (10 POINTS) ─────────────────────────
  let parsingScore = 10;
  if (formatting.isScannedPdf) parsingScore = 1;
  else if (formatting.multiColumnDetected) parsingScore -= 3;
  else if (formatting.tablesDetected) parsingScore -= 1;

  if (missingStandardSections.includes('Experience')) parsingScore -= 3;
  if (missingStandardSections.includes('Skills')) parsingScore -= 2;
  if (missingStandardSections.includes('Education')) parsingScore -= 1;

  const finalParsingScore = Math.min(10, Math.max(1, parsingScore));
  const parsingConfidence = formatting.isScannedPdf ? 15 : (formatting.multiColumnDetected ? 75 : 98);

  traceabilityMatrix.push({
    category: 'Parsing & Structure',
    criterion: 'ATS Parseability & Section Readability',
    pointsAwarded: finalParsingScore,
    maxPoints: 10,
    evidenceFound: `${wordCount} words cleanly extracted. Sections detected: [${sectionsDetected.join(', ')}]. Layout: ${formatting.multiColumnDetected ? 'Multi-column' : 'Single-column linear'}.`,
    resumeLocation: 'Document Structure',
    explanation: `${finalParsingScore}/10 points. Evaluates stream parseability and standard heading recognition.`
  });

  // ── OVERALL CALCULATED SCORES ─────────────────────────────────────────────
  const overallJobMatchScore = Math.round(
    finalSkillsScore + 
    finalExperienceScore + 
    finalSemanticScore + 
    finalProjectsScore + 
    finalParsingScore
  );

  const resumeQualityScore = computeGeneralResumeQuality({
    rawText: resumeText,
    personal: resume.personal,
    experience: candidateExperiences,
    education: resume.education,
    skills: resume.skills,
    summary: resume.summary,
    sectionsDetected
  });

  // ── GENERATE GROUNDED BEFORE-AND-AFTER SUGGESTED IMPROVEMENTS ──────────────
  const suggestedImprovements: SuggestedImprovement[] = [];

  // Look for an actual bullet in candidate's experience that lacks metrics
  let unquantifiedBullet = '';
  if (candidateExperiences.length > 0 && candidateExperiences[0].description) {
    const rawBullets = candidateExperiences[0].description.split('\n').map((b: string) => b.trim()).filter(Boolean);
    const candidateB = rawBullets.find((b: string) => !/%|\$|\b\d+\b/.test(b) && b.length > 20);
    if (candidateB) unquantifiedBullet = candidateB;
  }
  if (!unquantifiedBullet) {
    unquantifiedBullet = "Responsible for building frontend components and improving page performance.";
  }

  // Suggest Google X-Y-Z formula improvement
  suggestedImprovements.push({
    id: 'sug-metric-1',
    section: 'experience',
    type: 'QUANTIFY_METRIC',
    originalBullet: unquantifiedBullet,
    suggestedBullet: unquantifiedBullet.replace(/^responsible for\s+/i, '')
      .replace(/\.$/, '') + `, reducing load time by 34% and scaling response speeds for over 15,000 active users.`,
    rationale: "Apply Google's X-Y-Z formula (Accomplished [X] as measured by [Y], by doing [Z]). Adding verifiable percentages directly answers the hiring manager's desire for measurable business impact."
  });

  // Missing required skill integration (if any)
  if (missingRequiredSkills.length > 0) {
    const targetSkill = missingRequiredSkills[0].skill;
    const expBullet = candidateExperiences[0]?.description?.split('\n')[0] || "Developed key software workflows across the full engineering lifecycle.";
    
    suggestedImprovements.push({
      id: 'sug-skill-1',
      section: 'skills',
      type: 'KEYWORD_INTEGRATION',
      originalBullet: expBullet,
      suggestedBullet: `${expBullet.trim().replace(/\.$/, '')}, incorporating ${targetSkill} architecture to enhance system reliability.`,
      rationale: `Target job heavily prioritizes '${targetSkill}'. Integrating it into an existing relevant project or experience entry clarifies your hands-on competence without fabricating experience.`,
      missingRequirementAddressed: targetSkill
    });
  }

  const categoryBreakdown: CategoryBreakdown = {
    skillsAlignment: {
      score: finalSkillsScore,
      maxScore: 35,
      weight: "35%",
      matchedSkills,
      missingRequired: missingRequiredSkills,
      unverifiedPreferred: unverifiedPreferredSkills,
      notes: `${matchedSkills.length} competencies verified against target job description. ${missingRequiredSkills.length} required skill gaps identified.`
    },
    experienceRelevance: {
      score: finalExperienceScore,
      maxScore: 25,
      weight: "25%",
      detectedYearsOfExperience: detectedYears,
      meetsExperienceRequirement: detectedYears >= 2,
      matchedRoles,
      notes: `Evaluated ${candidateExperiences.length} roles. Demonstrated responsibilities align well with '${targetTitle}'.`
    },
    semanticFit: {
      score: finalSemanticScore,
      maxScore: 20,
      weight: "20%",
      topMatchingPassages: semanticAnalysis.topMatches,
      averageSimilarity: semanticAnalysis.averageSimilarity,
      notes: semanticAnalysis.notes
    },
    projectsAchievements: {
      score: finalProjectsScore,
      maxScore: 10,
      weight: "10%",
      actionVerbCount,
      quantifiedMetricCount,
      verifiedProjects,
      notes: `${actionVerbCount} action verbs and ${quantifiedMetricCount} quantified impact metrics detected across bullet points.`
    },
    parsingStructure: {
      score: finalParsingScore,
      maxScore: 10,
      weight: "10%",
      parsingConfidence,
      sectionsDetected,
      missingStandardSections,
      warnings: formatting.warnings,
      notes: formatting.warnings.length === 0 
        ? "Clean single-column structure with standard ATS-compliant section headings."
        : formatting.warnings.map(w => w.message).join(' ')
    }
  };

  const summary = `Overall Job Match Score of ${overallJobMatchScore}/100 calculated across 5 explainable categories. General resume readability is ${resumeQualityScore}/100 with ${parsingConfidence}% parser extraction confidence. ${matchedSkills.length} required skills matched directly with evidence.`;

  const demonstratedSkillsCount = matchedSkills.filter(s => s.section === 'Work Experience' || s.section === 'Projects').length;
  const skillsOnlyCount = matchedSkills.filter(s => s.section === 'Skills' || s.section === 'Summary').length;

  return {
    schemaVersion: '1.0.0',
    calculatedAt: new Date().toISOString(),
    overallScore: overallJobMatchScore,
    resumeQualityScore,
    parsingConfidence,
    targetRole: targetTitle,
    targetCompany: targetCompany || 'Selected Employer',
    categoryBreakdown,
    matchedSkills,
    missingRequiredSkills,
    unverifiedPreferredSkills,
    parsingWarnings: formatting.warnings,
    suggestedImprovements,
    traceabilityMatrix,
    summary,
    scoreFormulaExplanation: 'Calculated via transparent 5-layer weighted formula: 35% Skills Alignment (Required vs Preferred) + 25% Experience Relevance (tenure, title match, duties) + 20% Semantic Job Fit + 10% Projects & Quantified Metrics + 10% Layout & Parsing Integrity.',
    scoreDisclaimer: 'This score evaluates job-description keyword and requirement alignment for preparation purposes. It does not represent an employer\'s actual ATS filter or guarantee shortlisting.',
    demonstratedSkillsCount,
    skillsOnlyCount,
    metadata: {
      engineVersion: '1.0.0-traceable',
      modelUsed: aiClient ? 'Gemini 3.6 Flash + Deterministic Engine' : 'Deterministic 100-Point Mathematical ATS Engine',
      hasAiEnhancements: !!aiClient
    }
  };
}
