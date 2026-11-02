export type VerificationStatus = 'verified' | 'needs_clarification' | 'unsupported';
export type TailoringStatus = 'pending' | 'accepted' | 'rejected';
export type TailoringCareerStage = 'student_fresher' | 'experienced' | 'career_changer';
export type RequirementCategory = 'must_have' | 'preferred' | 'contextual';
export type RequirementMatchStatus = 'verified_match' | 'partial_match' | 'not_evidenced';

export interface TailoringRequirement {
  id: string;
  name: string;
  category: RequirementCategory;
  matchStatus: RequirementMatchStatus;
  evidenceSnippet?: string;
  sectionFound?: string;
  importance?: 'critical' | 'high' | 'medium' | 'low';
}

export interface TailoringSuggestion {
  id: string;
  section: 'summary' | 'experience' | 'projects' | 'skills';
  itemId?: string; // e.g. "exp-0", "proj-1", "skills-tools"
  title?: string;
  originalText: string;
  suggestedText: string;
  userEditedText?: string;
  explanation: string;
  matchedRequirements: string[];
  evidenceReferences: string[];
  verificationStatus: VerificationStatus;
  status: TailoringStatus;
  clarificationQuestion?: string;
  clarificationAnswer?: string;
  unsupportedReasons?: string[];
}

export interface TailoringInsights {
  jobAlignment: {
    matchedMustHave: string[];
    missingMustHave: string[];
    matchedPreferred: string[];
    unverifiedPreferred: string[];
  };
  contentClarity: {
    vaguePhrasesIdentified: string[];
    suggestedImprovementsCount: number;
  };
  evidenceGaps: {
    unsupportedRequirements: string[];
    guidance: string;
  };
  atsReadability: {
    standardSectionsDetected: string[];
    formatScore: number;
    notes: string;
  };
}

export interface TailoringResponse {
  careerStage: TailoringCareerStage;
  targetRole: string;
  targetCompany: string;
  requirements: TailoringRequirement[];
  suggestions: TailoringSuggestion[];
  insights: TailoringInsights;
  tailoredSkills?: string[];
  matchScoreBefore?: number;
  matchScoreAfter?: number;
}

export interface CandidateClarificationInput {
  suggestionId: string;
  question: string;
  answer?: string;
  skipped?: boolean;
}
