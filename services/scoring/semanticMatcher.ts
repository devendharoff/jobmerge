import { SemanticFitPassage } from "./types.js";
import { GoogleGenAI } from "@google/genai";

// Stopwords for local semantic matcher
const STOPWORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can', 'did', 'do',
  'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'has', 'have', 'having',
  'he', 'her', 'here', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'i', 'if', 'in', 'into', 'is', 'it',
  'its', 'itself', 'just', 'me', 'more', 'most', 'my', 'myself', 'no', 'nor', 'not', 'of', 'off', 'on', 'once',
  'only', 'or', 'other', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'she', 'should', 'so', 'some',
  'such', 'than', 'that', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 'these', 'they',
  'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'we', 'were', 'what', 'when',
  'where', 'which', 'while', 'who', 'whom', 'why', 'with', 'would', 'you', 'your', 'yours', 'yourself', 'yourselves'
]);

// Tokenizes text into normalized content terms and n-grams
function extractFeatureVector(text: string): Map<string, number> {
  const vector = new Map<string, number>();
  const clean = text.toLowerCase().replace(/[^a-z0-9+#.-]/g, ' ');
  const tokens = clean.split(/\s+/).filter(t => t.length > 1 && !STOPWORDS.has(t));

  // Unigram weights
  for (const token of tokens) {
    const w = vector.get(token) || 0;
    vector.set(token, w + 1);
  }

  // Bigram weights
  for (let i = 0; i < tokens.length - 1; i++) {
    const bigram = `${tokens[i]}_${tokens[i + 1]}`;
    const w = vector.get(bigram) || 0;
    vector.set(bigram, w + 1.5);
  }

  // Normalize vector (L2 norm)
  let sumSq = 0;
  for (const val of vector.values()) {
    sumSq += val * val;
  }
  const norm = Math.sqrt(sumSq) || 1;

  const normalized = new Map<string, number>();
  for (const [key, val] of vector.entries()) {
    normalized.set(key, val / norm);
  }

  return normalized;
}

// Compute cosine similarity between two feature vectors
function computeCosineSimilarity(v1: Map<string, number>, v2: Map<string, number>): number {
  let dotProduct = 0;
  for (const [key, val1] of v1.entries()) {
    const val2 = v2.get(key);
    if (val2) {
      dotProduct += val1 * val2;
    }
  }
  return Math.min(1.0, Math.max(0.0, dotProduct));
}

// Compute contextual match between requirement and candidate passage
function computeContextualMatch(reqText: string, passageText: string): number {
  const cleanReq = reqText.toLowerCase().replace(/[^a-z0-9+#.-]/g, ' ');
  const reqTokens = cleanReq.split(/\s+/).filter(t => t.length > 1 && !STOPWORDS.has(t));
  if (reqTokens.length === 0) return 0;

  const cleanPass = passageText.toLowerCase().replace(/[^a-z0-9+#.-]/g, ' ');
  const passTokens = new Set(cleanPass.split(/\s+/).filter(t => t.length > 1 && !STOPWORDS.has(t)));

  let matchedReqTokens = 0;
  for (const t of reqTokens) {
    if (passTokens.has(t)) {
      matchedReqTokens++;
    } else {
      // Partial prefix/suffix or plural matching
      for (const pt of passTokens) {
        if (pt.startsWith(t) || t.startsWith(pt)) {
          matchedReqTokens += 0.8;
          break;
        }
      }
    }
  }

  // Token coverage ratio (how much of the requirement is directly satisfied by this passage)
  const coverageRatio = Math.min(1.0, matchedReqTokens / reqTokens.length);

  // Vector cosine similarity
  const v1 = extractFeatureVector(reqText);
  const v2 = extractFeatureVector(passageText);
  const cos = computeCosineSimilarity(v1, v2);

  // Blended metric: 60% requirement coverage + 40% cosine similarity
  return Math.min(1.0, (coverageRatio * 0.6) + (cos * 0.4));
}

// Splits JD into atomic requirement statements
export function extractJobRequirements(jdText: string): string[] {
  const lines = jdText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const requirements: string[] = [];

  for (const line of lines) {
    // Look for bullet points or numbered lists or responsibility markers
    const cleaned = line.replace(/^[•\-\*–\d\.)\]\s]+/, '').trim();
    if (cleaned.length < 15 || cleaned.length > 250) continue;

    // Filter out common header words
    const lower = cleaned.toLowerCase();
    if (
      lower.startsWith('about us') || 
      lower.startsWith('who we are') || 
      lower.startsWith('benefits') || 
      lower.startsWith('equal opportunity') ||
      lower.startsWith('compensation') ||
      lower.startsWith('job summary') ||
      lower === 'requirements:' ||
      lower === 'responsibilities:' ||
      lower === 'qualifications:'
    ) {
      continue;
    }

    requirements.push(cleaned);
  }

  // If no bullet-like lines were found, split by sentences
  if (requirements.length < 3) {
    const sentences = jdText.split(/(?<=[.!?])\s+/);
    for (const s of sentences) {
      const clean = s.trim();
      if (clean.length >= 20 && clean.length <= 250 && !clean.toLowerCase().includes('equal opportunity')) {
        requirements.push(clean);
      }
    }
  }

  return requirements.slice(0, 15);
}

// Extracts candidate passages from structured or raw resume
export function extractResumePassages(resume: {
  summary?: string;
  experience?: Array<{ role?: string; company?: string; description?: string }>;
  projects?: Array<{ title?: string; description?: string }>;
  rawText?: string;
}): Array<{ passage: string; section: string }> {
  const passages: Array<{ passage: string; section: string }> = [];

  // Summary
  if (resume.summary && resume.summary.trim().length >= 20) {
    passages.push({ passage: resume.summary.trim(), section: 'Summary' });
  }

  // Experience bullets
  if (resume.experience && Array.isArray(resume.experience)) {
    for (const exp of resume.experience) {
      const rolePrefix = exp.role ? `${exp.role} at ${exp.company || 'Company'}: ` : '';
      if (exp.description) {
        const bullets = exp.description.split(/\n|•|;|(?<=[.!?])\s+/).map(b => b.trim()).filter(b => b.length >= 20);
        for (const b of bullets) {
          passages.push({ passage: `${rolePrefix}${b}`, section: 'Work Experience' });
        }
      }
    }
  }

  // Project bullets
  // Project bullets
  if (resume.projects && Array.isArray(resume.projects)) {
    for (const p of resume.projects) {
      const prefix = p.title ? `Project ${p.title}: ` : '';
      if (p.description) {
        const bullets = p.description.split(/\n|•|;|(?<=[.!?])\s+/).map(b => b.trim()).filter(b => b.length >= 20);
        for (const b of bullets) {
          passages.push({ passage: `${prefix}${b}`, section: 'Projects' });
        }
      }
    }
  }

  // Also parse bullets & informative lines from rawText so full content is always indexed
  if (resume.rawText) {
    const rawLines = resume.rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    for (const line of rawLines) {
      const clean = line.replace(/^[•\-\*–\d\.)\]\s]+/, '').trim();
      if (clean.length >= 25 && clean.length <= 250) {
        // Only add if not already captured
        const isDuplicate = passages.some(p => p.passage.includes(clean) || clean.includes(p.passage));
        if (!isDuplicate) {
          passages.push({ passage: clean, section: 'Resume Text' });
        }
      }
    }
  }

  return passages;
}

// Match job requirements against resume passages using semantic similarity
export async function matchSemanticJobFit(
  jobRequirements: string[],
  resumePassages: Array<{ passage: string; section: string }>,
  aiClient?: GoogleGenAI | null
): Promise<{
  score: number; // 0-20 points
  averageSimilarity: number; // 0-1
  topMatches: SemanticFitPassage[];
  notes: string;
}> {
  if (jobRequirements.length === 0 || resumePassages.length === 0) {
    return {
      score: 5,
      averageSimilarity: 0.25,
      topMatches: [],
      notes: "Insufficient text provided in either job description or resume to execute contextual semantic matching."
    };
  }

  // 1. Try Gemini API Embeddings if client available
  let useGeminiEmbeddings = false;
  let requirementEmbeddings: number[][] = [];
  let passageEmbeddings: number[][] = [];

  if (aiClient) {
    try {
      // Test with top 5 requirements and top 10 passages to conserve quota and ensure low latency
      const sampleReqs = jobRequirements.slice(0, 5);
      const samplePassages = resumePassages.slice(0, 10).map(p => p.passage);

      const reqEmbedPromises = sampleReqs.map(text => 
        aiClient.models.embedContent({
          model: "text-embedding-004",
          contents: text
        })
      );
      const passEmbedPromises = samplePassages.map(text => 
        aiClient.models.embedContent({
          model: "text-embedding-004",
          contents: text
        })
      );

      const reqResponses = await Promise.all(reqEmbedPromises);
      const passResponses = await Promise.all(passEmbedPromises);

      requirementEmbeddings = reqResponses.map((r: any) => r.embedding?.values || r.embeddings?.[0]?.values || []);
      passageEmbeddings = passResponses.map((p: any) => p.embedding?.values || p.embeddings?.[0]?.values || []);

      if (requirementEmbeddings.length > 0 && passageEmbeddings.length > 0 && requirementEmbeddings[0].length > 0) {
        useGeminiEmbeddings = true;
      }
    } catch (embErr: any) {
      // Fallback seamlessly to local deterministic vector matcher
      useGeminiEmbeddings = false;
    }
  }

  // Match each requirement to the best resume passage
  const matches: SemanticFitPassage[] = [];
  const passageVectors = resumePassages.map(p => ({
    passage: p.passage,
    section: p.section,
    vector: extractFeatureVector(p.passage)
  }));

  for (let rIdx = 0; rIdx < jobRequirements.length; rIdx++) {
    const reqText = jobRequirements[rIdx];
    let bestSimilarity = 0;
    let bestPassage = resumePassages[0]?.passage || '';
    let bestSection = resumePassages[0]?.section || 'Experience';

    if (useGeminiEmbeddings && rIdx < requirementEmbeddings.length) {
      const rVec = requirementEmbeddings[rIdx];
      for (let pIdx = 0; pIdx < passageEmbeddings.length; pIdx++) {
        const pVec = passageEmbeddings[pIdx];
        let dot = 0;
        let magA = 0;
        let magB = 0;
        for (let i = 0; i < rVec.length; i++) {
          dot += rVec[i] * pVec[i];
          magA += rVec[i] * rVec[i];
          magB += pVec[i] * pVec[i];
        }
        const cos = dot / (Math.sqrt(magA) * Math.sqrt(magB) || 1);
        if (cos > bestSimilarity) {
          bestSimilarity = cos;
          bestPassage = resumePassages[pIdx].passage;
          bestSection = resumePassages[pIdx].section;
        }
      }
    } else {
      // Local deterministic contextual & vector matcher
      for (const p of resumePassages) {
        const sim = computeContextualMatch(reqText, p.passage);
        if (sim > bestSimilarity) {
          bestSimilarity = sim;
          bestPassage = p.passage;
          bestSection = p.section;
        }
      }
    }

    if (bestSimilarity >= 0.15) {
      let explanation = "";
      if (bestSimilarity >= 0.60) {
        explanation = `High semantic alignment: Candidate demonstrated direct capability for this requirement in ${bestSection}.`;
      } else if (bestSimilarity >= 0.35) {
        explanation = `Moderate contextual overlap: Related responsibilities identified in ${bestSection}.`;
      } else {
        explanation = `Partial relevance: Some foundational terminology mentioned in ${bestSection}.`;
      }

      matches.push({
        jobRequirement: reqText,
        resumePassage: bestPassage,
        similarityScore: Math.round(bestSimilarity * 100) / 100,
        section: bestSection,
        explanation
      });
    }
  }

  // Sort matches by similarity descending
  matches.sort((a, b) => b.similarityScore - a.similarityScore);
  const topMatches = matches.slice(0, 6);

  const avgSimilarity = topMatches.length > 0
    ? topMatches.reduce((acc, m) => acc + m.similarityScore, 0) / topMatches.length
    : 0.2;

  // Scale score to 20 points (weight = 20)
  // An average similarity of 0.35+ reflects strong alignment across technical requirements
  const rawScore = Math.round(avgSimilarity * 42);
  const score = Math.max(4, Math.min(20, rawScore));

  const notes = score >= 16
    ? `Strong semantic harmony (${Math.round(avgSimilarity * 100)}% contextual overlap). Candidate resume passages closely reflect the core responsibilities outlined in the job description.`
    : score >= 11
    ? `Moderate contextual fit (${Math.round(avgSimilarity * 100)}% overlap). Candidate experience has applicable parallels, though several specific job workflows lack corresponding evidence.`
    : `Low contextual similarity (${Math.round(avgSimilarity * 100)}% overlap). Significant divergence between the job's stated responsibilities and the candidate's documented project and work evidence.`;

  return {
    score,
    averageSimilarity: Math.round(avgSimilarity * 100) / 100,
    topMatches,
    notes
  };
}
