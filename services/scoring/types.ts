export interface SkillMatchEvidence {
  skill: string;
  normalizedSkill: string;
  isPreferred: boolean;
  isRequired: boolean;
  foundInResume: boolean;
  isSynonymMatch: boolean;
  synonymUsed?: string;
  rawEvidenceText: string;
  section: string;
  pointsAwarded: number;
  pointsMax: number;
}

export interface ExperienceRelevanceEvidence {
  roleTitle: string;
  targetRoleMatch: string;
  company: string;
  tenureMonths: number;
  dates: string;
  relevanceScore: number; // 0-1
  evidenceBullets: string[];
  responsibilitiesMatched: string[];
}

export interface SemanticFitPassage {
  resumePassage: string;
  jobRequirement: string;
  similarityScore: number; // 0-1
  section: string;
  explanation: string;
}

export interface ProjectAchievementEvidence {
  title: string;
  description: string;
  actionVerbs: string[];
  quantifiedMetrics: string[];
  relevanceToJD: string;
  hasMeasurableOutcome: boolean;
}

export interface ParsingWarning {
  code: 'COLUMN_DETECTED' | 'TABLE_FORMAT' | 'MISSING_SECTION' | 'LOW_CHAR_COUNT' | 'UNREADABLE_DOC' | 'SCANNED_IMAGE' | 'UNRECOGNIZED_DATES';
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  message: string;
  fix: string;
}

export interface ParsingStructureEvidence {
  textQuality: 'clean' | 'fair' | 'degraded' | 'scanned_image';
  charCount: number;
  wordCount: number;
  sectionsDetected: string[];
  missingStandardSections: string[];
  multiColumnDetected: boolean;
  tablesDetected: boolean;
  isScannedPdf: boolean;
  parsingConfidence: number; // 0-100
  warnings: ParsingWarning[];
  notes: string;
}

export interface TraceabilityEntry {
  category: 'Skills Alignment' | 'Experience Relevance' | 'Semantic Job Fit' | 'Projects & Achievements' | 'Parsing & Structure';
  criterion: string;
  pointsAwarded: number;
  maxPoints: number;
  evidenceFound: string;
  resumeLocation: string;
  explanation: string;
}

export interface SuggestedImprovement {
  id: string;
  section: 'summary' | 'experience' | 'skills' | 'projects';
  type: 'QUANTIFY_METRIC' | 'ACTION_VERB' | 'HIGHLIGHT_EXPERIENCE' | 'KEYWORD_INTEGRATION';
  originalBullet: string;
  suggestedBullet: string;
  rationale: string;
  missingRequirementAddressed?: string;
}

export interface CategoryBreakdown {
  skillsAlignment: {
    score: number; // 0-35
    maxScore: number; // 35
    weight: string; // '35%'
    matchedSkills: SkillMatchEvidence[];
    missingRequired: Array<{ skill: string; category?: string; fix: string }>;
    unverifiedPreferred: Array<{ skill: string; category?: string; note: string }>;
    notes: string;
  };
  experienceRelevance: {
    score: number; // 0-25
    maxScore: number; // 25
    weight: string; // '25%'
    detectedYearsOfExperience: number;
    requiredYearsOfExperience?: number;
    meetsExperienceRequirement: boolean;
    matchedRoles: ExperienceRelevanceEvidence[];
    notes: string;
  };
  semanticFit: {
    score: number; // 0-20
    maxScore: number; // 20
    weight: string; // '20%'
    topMatchingPassages: SemanticFitPassage[];
    averageSimilarity: number;
    notes: string;
  };
  projectsAchievements: {
    score: number; // 0-10
    maxScore: number; // 10
    weight: string; // '10%'
    actionVerbCount: number;
    quantifiedMetricCount: number;
    verifiedProjects: ProjectAchievementEvidence[];
    notes: string;
  };
  parsingStructure: {
    score: number; // 0-10
    maxScore: number; // 10
    weight: string; // '10%'
    parsingConfidence: number; // 0-100
    sectionsDetected: string[];
    missingStandardSections: string[];
    warnings: ParsingWarning[];
    notes: string;
  };
}

export interface TraceableJobMatchScoreResult {
  schemaVersion: '1.0.0';
  calculatedAt: string;
  // Job-specific compatibility
  overallScore: number; // 0-100 (Job Match Score)
  // General resume quality & ATS readability (kept strictly separate!)
  resumeQualityScore: number; // 0-100
  // Parsing confidence (kept strictly separate!)
  parsingConfidence: number; // 0-100
  targetRole: string;
  targetCompany?: string;
  categoryBreakdown: CategoryBreakdown;
  matchedSkills: SkillMatchEvidence[];
  missingRequiredSkills: Array<{ skill: string; importance: 'high' | 'medium'; fix: string }>;
  unverifiedPreferredSkills: Array<{ skill: string; note: string }>;
  parsingWarnings: ParsingWarning[];
  suggestedImprovements: SuggestedImprovement[];
  traceabilityMatrix: TraceabilityEntry[];
  summary: string;
  scoreFormulaExplanation?: string;
  scoreDisclaimer?: string;
  demonstratedSkillsCount?: number;
  skillsOnlyCount?: number;
  metadata: {
    engineVersion: string;
    modelUsed: string;
    hasAiEnhancements: boolean;
  };
}
