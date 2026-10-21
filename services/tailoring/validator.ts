import { TailoringSuggestion, VerificationStatus } from './types.js';

/**
 * Extracts numbers, dollar figures, and percentages from text.
 */
export function extractMetricsFromText(text: string): string[] {
  if (!text) return [];
  // Match things like 35%, $50k, 15,000, 2x, 10M, 40+
  const matches = text.match(/(?:\$\s*\d+(?:[.,]\d+)*(?:\s*[kKmMbB])?|\b\d+(?:[.,]\d+)*\s*(?:%|x|k|m|b|ms|s|gb|tb|\+)?|\b\d+\s*users\b|\b\d+\s*engineers\b)/gi) || [];
  return matches.map(m => m.trim().toLowerCase());
}

/**
 * Common technical keywords and frameworks list for detecting hallucinations.
 */
const NOTABLE_TECH_KEYWORDS = [
  'react', 'angular', 'vue', 'next.js', 'nuxt', 'svelte', 'typescript', 'javascript',
  'python', 'java', 'c++', 'c#', 'go', 'golang', 'rust', 'ruby', 'php', 'swift', 'kotlin',
  'node.js', 'express', 'django', 'fastapi', 'flask', 'spring', 'asp.net',
  'postgresql', 'mysql', 'mongodb', 'redis', 'cassandra', 'dynamodb', 'elasticsearch',
  'aws', 'gcp', 'azure', 'docker', 'kubernetes', 'terraform', 'ci/cd', 'github actions',
  'graphql', 'rest', 'grpc', 'kafka', 'rabbitmq', 'microservices', 'tailwind', 'webpack'
];

/**
 * Checks if a specific technology token appears in the source context.
 */
export function isTechEvidenced(tech: string, sourceText: string): boolean {
  if (!tech || !sourceText) return false;
  const lowerSource = sourceText.toLowerCase();
  const lowerTech = tech.toLowerCase().trim();
  
  if (lowerSource.includes(lowerTech)) return true;

  // Handle common aliases
  if (lowerTech === 'k8s' && lowerSource.includes('kubernetes')) return true;
  if (lowerTech === 'kubernetes' && lowerSource.includes('k8s')) return true;
  if (lowerTech === 'postgres' && lowerSource.includes('postgresql')) return true;
  if (lowerTech === 'postgresql' && lowerSource.includes('postgres')) return true;
  if (lowerTech === 'ts' && lowerSource.includes('typescript')) return true;
  if (lowerTech === 'js' && lowerSource.includes('javascript')) return true;
  if (lowerTech === 'react.js' && lowerSource.includes('react')) return true;
  if (lowerTech === 'nextjs' && lowerSource.includes('next.js')) return true;

  return false;
}

/**
 * Validates a single suggestion against candidate verified source text and candidate clarifications.
 */
export function validateSuggestionIntegrity(
  suggestion: TailoringSuggestion,
  candidateFullSourceText: string,
  candidateClarifications: Record<string, string> = {}
): {
  status: VerificationStatus;
  reasons: string[];
  question?: string;
} {
  const reasons: string[] = [];
  const lowerSource = candidateFullSourceText.toLowerCase();
  const lowerSuggested = suggestion.suggestedText.toLowerCase();
  const lowerOriginal = (suggestion.originalText || '').toLowerCase();

  // 1. Check for invented metrics
  const originalMetrics = extractMetricsFromText(lowerOriginal);
  const suggestedMetrics = extractMetricsFromText(lowerSuggested);

  const candidateAnswer = candidateClarifications[suggestion.id];

  const unevidencedMetrics: string[] = [];
  for (const m of suggestedMetrics) {
    // If the metric was already in the original text, or exists in verified candidate background, it is valid
    const cleanNum = m.replace(/[^0-9]/g, '');
    if (cleanNum && cleanNum.length > 0) {
      const inOriginal = originalMetrics.some(om => om.includes(cleanNum));
      const inCandidateBg = lowerSource.includes(cleanNum);
      const inClarification = candidateAnswer && candidateAnswer.toLowerCase().includes(cleanNum);

      if (!inOriginal && !inCandidateBg && !inClarification) {
        unevidencedMetrics.push(m);
      }
    }
  }

  if (unevidencedMetrics.length > 0) {
    // If candidate has not answered clarification yet, mark as needs_clarification
    if (!candidateAnswer) {
      return {
        status: 'needs_clarification',
        reasons: [`Contains measurable metric (${unevidencedMetrics.join(', ')}) not found in the original resume.`],
        question: `Did you measure any specific performance improvement or metrics (e.g., ${unevidencedMetrics[0]}) in this work?`
      };
    } else if (candidateAnswer.trim().toLowerCase() === 'skip' || candidateAnswer.trim().toLowerCase() === 'no') {
      // User declined or stated no metric: unsupported if metric remains
      reasons.push(`Contains unverified metric (${unevidencedMetrics.join(', ')}).`);
    }
  }

  // 2. Check for invented technologies/frameworks
  const inventedTech: string[] = [];
  for (const tech of NOTABLE_TECH_KEYWORDS) {
    const escapedTech = tech.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const presentInSuggested = new RegExp(`(^|[^a-zA-Z0-9+#])${escapedTech}([^a-zA-Z0-9+#]|$)`, 'i').test(lowerSuggested);
    const presentInOriginal = new RegExp(`(^|[^a-zA-Z0-9+#])${escapedTech}([^a-zA-Z0-9+#]|$)`, 'i').test(lowerOriginal);
    const presentInSource = isTechEvidenced(tech, lowerSource);

    if (presentInSuggested && !presentInOriginal && !presentInSource) {
      // Tech is introduced in suggested bullet but was never mentioned by candidate
      inventedTech.push(tech);
    }
  }

  if (inventedTech.length > 0) {
    reasons.push(`Introduced technologies not evidenced in your resume: ${inventedTech.join(', ')}.`);
  }

  // 3. Check for exaggerated leadership/seniority claims
  const leadershipTerms = ['led a team', 'managed a team', 'directed engineering', 'head of engineering', 'spearheaded organization', 'chief architect'];
  for (const term of leadershipTerms) {
    if (lowerSuggested.includes(term) && !lowerOriginal.includes(term) && !lowerSource.includes(term)) {
      reasons.push(`Introduced unverified leadership scope ("${term}").`);
    }
  }

  // 4. Check for robotic AI buzzwords and empty inflation
  const bannedCorporateFluff = [
    'synergistic', 'leveraged synergies', 'dynamic go-getter',
    'passionate results-oriented rockstar', 'ninja developer', 'spearheaded paradigm shifts',
    'game-changing disruptor'
  ];
  for (const fluff of bannedCorporateFluff) {
    if (lowerSuggested.includes(fluff)) {
      reasons.push(`Contains inflated buzzword ("${fluff}").`);
    }
  }

  if (reasons.length > 0) {
    return {
      status: 'unsupported',
      reasons
    };
  }

  return {
    status: 'verified',
    reasons: []
  };
}
