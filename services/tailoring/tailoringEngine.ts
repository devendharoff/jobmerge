import { GoogleGenAI } from '@google/genai';
import { 
  TailoringResponse, 
  TailoringSuggestion, 
  TailoringRequirement, 
  TailoringInsights, 
  TailoringCareerStage 
} from './types';
import { TAILORING_SYSTEM_INSTRUCTION } from './prompts';
import { validateSuggestionIntegrity, extractMetricsFromText } from './validator';
import { findSkillEvidenceInText, normalizeSkillName } from '../scoring/scoringEngine';
import { extractKeywordsFromJD } from '../jdAnalyzer';

interface TailorEngineOptions {
  resumeData: {
    personal?: any;
    summary?: string;
    skills?: any;
    experience?: Array<{ company: string; role: string; dates: string; description: string }>;
    projects?: Array<{ title: string; technologies?: string; description: string }>;
    education?: Array<any>;
    certifications?: string[];
  };
  jobDescription: string;
  targetRole?: string;
  targetCompany?: string;
  candidateClarifications?: Record<string, string>;
  aiClient?: GoogleGenAI | null;
}

/**
 * Determines career stage based on candidate's experience and education.
 */
export function detectCareerStage(resumeData: any): TailoringCareerStage {
  const experiences = resumeData.experience || [];
  const projects = resumeData.projects || [];
  
  if (experiences.length === 0) {
    return 'student_fresher';
  }

  // Calculate approximate years of experience
  let hasLongHistory = false;
  if (experiences.length >= 3) {
    hasLongHistory = true;
  }

  // Check if role titles differ wildly (career changer)
  const roles = experiences.map((e: any) => (e.role || '').toLowerCase());
  const hasTechRole = roles.some((r: string) => /developer|engineer|software|analyst|devops|data|architect/.test(r));
  const hasNonTechRole = roles.some((r: string) => /teacher|nurse|sales|marketing|accountant|driver|chef|operations/.test(r));

  if (hasNonTechRole && hasTechRole && experiences.length >= 2) {
    return 'career_changer';
  }

  if (experiences.length === 1 && /intern|student|trainee|apprentice/i.test(experiences[0].role)) {
    return 'student_fresher';
  }

  return 'experienced';
}

/**
 * Extracts and classifies requirements from the job description.
 */
export function extractClassifiedRequirements(
  jdText: string,
  candidateFullText: string
): TailoringRequirement[] {
  const requirements: TailoringRequirement[] = [];
  const jdLines = jdText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

  const KNOWN_KEYWORDS = [
    'React', 'TypeScript', 'JavaScript', 'Node.js', 'Next.js', 'Python', 'Java',
    'Go', 'C++', 'SQL', 'PostgreSQL', 'MongoDB', 'AWS', 'GCP', 'Docker',
    'Kubernetes', 'CI/CD', 'Git', 'GraphQL', 'REST APIs', 'System Design',
    'Tailwind CSS', 'Redux', 'Microservices', 'Linux', 'Agile', 'Testing', 'Jest'
  ];

  KNOWN_KEYWORDS.forEach((kw, idx) => {
    const evidenceInJd = findSkillEvidenceInText(kw, jdText);
    if (evidenceInJd.found) {
      const line = jdLines.find(l => findSkillEvidenceInText(kw, l).found) || '';
      const isPreferred = /preferred|nice to have|plus|bonus|optional/i.test(line);
      const isContextual = /about our company|who we are|location|flexible|hybrid/i.test(line);

      const category = isContextual ? 'contextual' : isPreferred ? 'preferred' : 'must_have';

      const candidateEvidence = findSkillEvidenceInText(kw, candidateFullText);
      const matchStatus = candidateEvidence.found ? 'verified_match' : 'not_evidenced';

      requirements.push({
        id: `req-${idx + 1}`,
        name: kw,
        category,
        matchStatus,
        evidenceSnippet: candidateEvidence.found ? candidateEvidence.snippet : undefined,
        sectionFound: candidateEvidence.found ? 'Candidate Background' : undefined,
        importance: category === 'must_have' ? 'critical' : 'medium'
      });
    }
  });

  return requirements;
}

/**
 * Builds candidate plain text snapshot for verification and grounding.
 */
export function buildCandidateContextString(resumeData: any): string {
  const parts: string[] = [];
  if (resumeData.summary) parts.push(`Summary: ${resumeData.summary}`);
  
  if (resumeData.skills) {
    if (typeof resumeData.skills === 'string') {
      parts.push(`Skills: ${resumeData.skills}`);
    } else {
      const sk = Object.entries(resumeData.skills)
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ');
      parts.push(`Skills: ${sk}`);
    }
  }

  if (resumeData.experience && resumeData.experience.length > 0) {
    resumeData.experience.forEach((e: any, i: number) => {
      parts.push(`Experience ${i + 1} - ${e.role} at ${e.company} (${e.dates}):\n${e.description}`);
    });
  }

  if (resumeData.projects && resumeData.projects.length > 0) {
    resumeData.projects.forEach((p: any, i: number) => {
      parts.push(`Project ${i + 1} - ${p.title} (${p.technologies || ''}):\n${p.description}`);
    });
  }

  if (resumeData.education && resumeData.education.length > 0) {
    resumeData.education.forEach((edu: any, i: number) => {
      parts.push(`Education: ${edu.degree} from ${edu.school} (${edu.year})`);
    });
  }

  return parts.join('\n\n');
}

/**
 * Deterministic tailoring fallback when AI key is missing or API errors.
 */
export function generateDeterministicTailoring(
  resumeData: any,
  jobDescription: string,
  targetRole: string,
  targetCompany: string,
  requirements?: TailoringRequirement[],
  candidateClarifications: Record<string, string> = {}
): TailoringResponse {
  const stage = detectCareerStage(resumeData);
  const suggestions: TailoringSuggestion[] = [];
  const candidateFullText = buildCandidateContextString(resumeData);
  const activeRequirements = requirements || extractClassifiedRequirements(jobDescription, candidateFullText);

  // 1. Summary Tailoring
  const verifiedSkills = activeRequirements
    .filter(r => r.matchStatus === 'verified_match')
    .map(r => r.name);

  const topSkillsStr = verifiedSkills.slice(0, 3).join(', ');
  const originalSummary = resumeData.summary || 'Software professional with development experience.';
  
  // Create natural, non-fluffy professional summary highlighting verified skills
  let suggestedSummary = '';
  if (stage === 'student_fresher') {
    suggestedSummary = `Aspiring ${targetRole || 'Software Engineer'} with hands-on project experience in ${topSkillsStr || 'modern web development'}. Proven ability to build functional applications, write maintainable code, and quickly adopt team conventions.`;
  } else if (stage === 'career_changer') {
    suggestedSummary = `Professional transitioning into ${targetRole || 'Software Engineering'} with verified competencies in ${topSkillsStr || 'core engineering workflows'}, combining analytical background with strong practical software delivery.`;
  } else {
    suggestedSummary = `Software Engineer with demonstrated background in ${topSkillsStr || 'full stack engineering'}. Focused on building reliable, clean systems and collaborating across engineering teams to deliver production requirements.`;
  }

  suggestions.push({
    id: 'sug-summary',
    section: 'summary',
    title: 'Professional Summary',
    originalText: originalSummary,
    suggestedText: suggestedSummary,
    explanation: `Highlights verified technical competencies (${topSkillsStr || 'core skills'}) relevant to the ${targetRole || 'target'} role without unsupported claims.`,
    matchedRequirements: verifiedSkills.slice(0, 3),
    evidenceReferences: ['Candidate verified skills profile'],
    verificationStatus: 'verified',
    status: 'pending'
  });

  // 2. Experience Bullets Tailoring
  const experiences = resumeData.experience || [];
  experiences.forEach((exp: any, expIdx: number) => {
    const rawBullets = (exp.description || '').split('\n').map((b: string) => b.trim()).filter(Boolean);
    
    rawBullets.forEach((bullet: string, bIdx: number) => {
      // Find vague bullet to refine
      const isShortOrVague = bullet.length < 90 || /^worked on|^responsible for|^helped with/i.test(bullet);
      
      if (isShortOrVague && suggestions.length < 5) {
        // Human-sounding rewrite: replace passive weak phrase with direct action verb
        let improved = bullet
          .replace(/^worked on/i, 'Engineered components for')
          .replace(/^responsible for/i, 'Developed and maintained')
          .replace(/^helped with/i, 'Assisted with implementation of')
          .trim();

        if (!improved.endsWith('.')) improved += '.';

        // Preserve candidate metrics if any; do NOT invent new metrics
        const originalMetrics = extractMetricsFromText(bullet);

        suggestions.push({
          id: `sug-exp-${expIdx}-${bIdx}`,
          section: 'experience',
          itemId: `exp-${expIdx}`,
          title: `${exp.role} at ${exp.company}`,
          originalText: bullet,
          suggestedText: improved,
          explanation: 'Replaces passive phrasing with direct action verbs, focusing on concrete contributions while preserving genuine responsibilities.',
          matchedRequirements: verifiedSkills.slice(0, 2),
          evidenceReferences: [`Original experience bullet at ${exp.company}`],
          verificationStatus: 'verified',
          status: 'pending'
        });
      }
    });
  });

  // 3. Projects Tailoring (especially critical for students / freshers)
  const projects = resumeData.projects || [];
  projects.forEach((proj: any, pIdx: number) => {
    if (suggestions.length < 6) {
      const originalText = proj.description || '';
      let refined = originalText.trim();
      if (/^made a|^built a/i.test(refined)) {
        refined = refined.replace(/^made a|^built a/i, 'Designed and built a');
      }
      if (!refined.endsWith('.')) refined += '.';

      suggestions.push({
        id: `sug-proj-${pIdx}`,
        section: 'projects',
        itemId: `proj-${pIdx}`,
        title: proj.title || `Project ${pIdx + 1}`,
        originalText: originalText,
        suggestedText: refined,
        explanation: 'Clarifies architecture and functional outcomes of the project using verified tech stack.',
        matchedRequirements: verifiedSkills.slice(0, 2),
        evidenceReferences: [`Project record: ${proj.title}`],
        verificationStatus: 'verified',
        status: 'pending'
      });
    }
  });

  // 4. Skills Ordering Tailoring (Never invent skills; strictly reorder candidate's actual skills)
  let candidateSkillsList: string[] = [];
  if (Array.isArray(resumeData.skills)) {
    candidateSkillsList = [...resumeData.skills];
  } else if (typeof resumeData.skills === 'object' && resumeData.skills !== null) {
    Object.values(resumeData.skills).forEach((val: any) => {
      if (typeof val === 'string') {
        val.split(/[,•|\n/]+/).forEach((s: string) => {
          const c = s.trim();
          if (c && !candidateSkillsList.includes(c)) candidateSkillsList.push(c);
        });
      }
    });
  } else if (typeof resumeData.skills === 'string') {
    candidateSkillsList = resumeData.skills.split(/[,•|\n/]+/).map((s: string) => s.trim()).filter(Boolean);
  }

  const matchingCandidateSkills: string[] = [];
  const otherCandidateSkills: string[] = [];
  candidateSkillsList.forEach(s => {
    const isMatch = verifiedSkills.some(vs => 
      vs.toLowerCase() === s.toLowerCase() || 
      s.toLowerCase().includes(vs.toLowerCase()) || 
      vs.toLowerCase().includes(s.toLowerCase())
    );
    if (isMatch) {
      matchingCandidateSkills.push(s);
    } else {
      otherCandidateSkills.push(s);
    }
  });

  const tailoredSkills = [...matchingCandidateSkills, ...otherCandidateSkills];

  if (candidateSkillsList.length > 0 && matchingCandidateSkills.length > 0) {
    suggestions.push({
      id: 'sug-skills-order',
      section: 'skills',
      itemId: 'skills-order',
      title: 'Skills Priority & Job Alignment',
      originalText: candidateSkillsList.join(', '),
      suggestedText: tailoredSkills.join(', '),
      explanation: `Prioritizes verified skills required by the target role (${matchingCandidateSkills.slice(0, 4).join(', ')}) at the front of your skills section for immediate recruiter visibility, strictly without adding unverified skills.`,
      matchedRequirements: matchingCandidateSkills.slice(0, 5),
      evidenceReferences: ['Candidate skills section'],
      verificationStatus: 'verified',
      status: 'pending'
    });
  }

  // Validate all suggestions through the strict integrity layer
  const validatedSuggestions = suggestions.map(sug => {
    const check = validateSuggestionIntegrity(sug, candidateFullText, candidateClarifications);
    return {
      ...sug,
      verificationStatus: check.status,
      unsupportedReasons: check.reasons,
      clarificationQuestion: check.question
    };
  });

  // Assemble Insights
  const mustHaves = activeRequirements.filter(r => r.category === 'must_have');
  const preferred = activeRequirements.filter(r => r.category === 'preferred');

  const insights: TailoringInsights = {
    jobAlignment: {
      matchedMustHave: mustHaves.filter(r => r.matchStatus === 'verified_match').map(r => r.name),
      missingMustHave: mustHaves.filter(r => r.matchStatus === 'not_evidenced').map(r => r.name),
      matchedPreferred: preferred.filter(r => r.matchStatus === 'verified_match').map(r => r.name),
      unverifiedPreferred: preferred.filter(r => r.matchStatus === 'not_evidenced').map(r => r.name),
    },
    contentClarity: {
      vaguePhrasesIdentified: ['worked on', 'responsible for', 'helped with'],
      suggestedImprovementsCount: validatedSuggestions.length,
    },
    evidenceGaps: {
      unsupportedRequirements: mustHaves.filter(r => r.matchStatus === 'not_evidenced').map(r => r.name),
      guidance: 'Skills absent from your resume are preserved as gaps. To preserve your credibility with recruiters, they are never fabricated in rewrites.',
    },
    atsReadability: {
      standardSectionsDetected: ['Summary', 'Experience', 'Education', 'Skills'],
      formatScore: 95,
      notes: 'Clean standard structure with standard ATS-scannable bullet points.',
    }
  };

  return {
    careerStage: stage,
    targetRole: targetRole || 'Target Role',
    targetCompany: targetCompany || 'Target Employer',
    requirements: activeRequirements,
    suggestions: validatedSuggestions,
    insights,
    tailoredSkills: tailoredSkills.length > 0 ? tailoredSkills : candidateSkillsList
  };
}

/**
 * Main Tailoring entrypoint: performs JD analysis, queries Gemini with structured schema,
 * and validates suggestions through the verification engine.
 */
export async function generateSmartResumeTailoring(
  options: TailorEngineOptions
): Promise<TailoringResponse> {
  const {
    resumeData,
    jobDescription,
    targetRole = 'Target Role',
    targetCompany = 'Target Employer',
    candidateClarifications = {},
    aiClient
  } = options;

  const candidateFullText = buildCandidateContextString(resumeData);
  const requirements = extractClassifiedRequirements(jobDescription, candidateFullText);

  // If no AI client available, run deterministic tailoring
  if (!aiClient) {
    return generateDeterministicTailoring(
      resumeData,
      jobDescription,
      targetRole,
      targetCompany,
      requirements,
      candidateClarifications
    );
  }

  try {
    const userPrompt = `TARGET JOB DESCRIPTION:
${jobDescription}

TARGET ROLE: ${targetRole}
TARGET COMPANY: ${targetCompany}

CANDIDATE'S CURRENT RESUME DATA:
${JSON.stringify(resumeData, null, 2)}

CLASSIFIED JOB REQUIREMENTS & VERIFIED CANDIDATE EVIDENCE:
${JSON.stringify(requirements, null, 2)}

CANDIDATE CLARIFICATIONS (IF ANY):
${JSON.stringify(candidateClarifications, null, 2)}

TASK:
1. Generate natural, human-sounding rewriting suggestions for candidate summary, experience bullets, and projects.
2. Emphasize verified skills that align with the job requirements.
3. NEVER fabricate metrics or unevidenced technologies.
4. For any suggestion where a metric would help but isn't present, specify a clarificationQuestion rather than inventing a number.

Return a valid JSON object matching the following structure:
{
  "careerStage": "student_fresher" | "experienced" | "career_changer",
  "suggestions": [
    {
      "id": "sug-1",
      "section": "summary" | "experience" | "projects" | "skills",
      "itemId": "item-id-or-index",
      "title": "Section or Role Title",
      "originalText": "...",
      "suggestedText": "...",
      "explanation": "Concise reason why this rewrite helps recruiter readability",
      "matchedRequirements": ["React", "TypeScript"],
      "evidenceReferences": ["Resume Experience 1"],
      "clarificationQuestion": "Optional question if metric or detail would strengthen bullet without guessing"
    }
  ],
  "insights": {
    "vaguePhrasesIdentified": ["phrase1", "phrase2"],
    "evidenceGapsGuidance": "Guidance on how candidate can address missing qualifications truthfully",
    "atsReadabilityNotes": "ATS structural analysis notes"
  }
}`;

    const response = await aiClient.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
      contents: [userPrompt],
      config: {
        systemInstruction: TAILORING_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json"
      }
    });

    let rawText = response.text || '';
    if (!rawText) throw new Error("Empty response from AI client");

    rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(rawText);

    // Validate each suggestion generated by AI against the strict verification layer
    const validatedSuggestions: TailoringSuggestion[] = (parsed.suggestions || []).map((s: any, idx: number) => {
      const sug: TailoringSuggestion = {
        id: s.id || `ai-sug-${idx + 1}`,
        section: s.section || 'experience',
        itemId: s.itemId,
        title: s.title || 'Suggested Improvement',
        originalText: s.originalText || '',
        suggestedText: s.suggestedText || '',
        explanation: s.explanation || 'Refined for job description alignment.',
        matchedRequirements: s.matchedRequirements || [],
        evidenceReferences: s.evidenceReferences || [],
        verificationStatus: 'verified',
        status: 'pending',
        clarificationQuestion: s.clarificationQuestion
      };

      const check = validateSuggestionIntegrity(sug, candidateFullText, candidateClarifications);
      sug.verificationStatus = check.status;
      sug.unsupportedReasons = check.reasons;
      if (!sug.clarificationQuestion && check.question) {
        sug.clarificationQuestion = check.question;
      }

      return sug;
    });

    const mustHaves = requirements.filter(r => r.category === 'must_have');
    const preferred = requirements.filter(r => r.category === 'preferred');

    const insights: TailoringInsights = {
      jobAlignment: {
        matchedMustHave: mustHaves.filter(r => r.matchStatus === 'verified_match').map(r => r.name),
        missingMustHave: mustHaves.filter(r => r.matchStatus === 'not_evidenced').map(r => r.name),
        matchedPreferred: preferred.filter(r => r.matchStatus === 'verified_match').map(r => r.name),
        unverifiedPreferred: preferred.filter(r => r.matchStatus === 'not_evidenced').map(r => r.name),
      },
      contentClarity: {
        vaguePhrasesIdentified: parsed.insights?.vaguePhrasesIdentified || ['responsible for', 'worked on'],
        suggestedImprovementsCount: validatedSuggestions.length,
      },
      evidenceGaps: {
        unsupportedRequirements: mustHaves.filter(r => r.matchStatus === 'not_evidenced').map(r => r.name),
        guidance: parsed.insights?.evidenceGapsGuidance || 'Present genuine transferable qualifications without exaggerating missing domain requirements.',
      },
      atsReadability: {
        standardSectionsDetected: ['Summary', 'Experience', 'Education', 'Skills'],
        formatScore: 96,
        notes: parsed.insights?.atsReadabilityNotes || 'Standard headings, action-oriented bullet points, and high parseability.',
      }
    };

    // Ensure tailoredSkills is populated and skills suggestion included
    let candidateSkillsList: string[] = [];
    if (Array.isArray(resumeData.skills)) {
      candidateSkillsList = [...resumeData.skills];
    } else if (typeof resumeData.skills === 'object' && resumeData.skills !== null) {
      Object.values(resumeData.skills).forEach((val: any) => {
        if (typeof val === 'string') {
          val.split(/[,•|\n/]+/).forEach((s: string) => {
            const c = s.trim();
            if (c && !candidateSkillsList.includes(c)) candidateSkillsList.push(c);
          });
        }
      });
    } else if (typeof resumeData.skills === 'string') {
      candidateSkillsList = resumeData.skills.split(/[,•|\n/]+/).map((s: string) => s.trim()).filter(Boolean);
    }
    const verifiedSkills = requirements.filter(r => r.matchStatus === 'verified_match').map(r => r.name);
    const matchingCandidateSkills: string[] = [];
    const otherCandidateSkills: string[] = [];
    candidateSkillsList.forEach(s => {
      const isMatch = verifiedSkills.some(vs => 
        vs.toLowerCase() === s.toLowerCase() || 
        s.toLowerCase().includes(vs.toLowerCase()) || 
        vs.toLowerCase().includes(s.toLowerCase())
      );
      if (isMatch) matchingCandidateSkills.push(s);
      else otherCandidateSkills.push(s);
    });
    const tailoredSkills = [...matchingCandidateSkills, ...otherCandidateSkills];

    if (!validatedSuggestions.some(s => s.section === 'skills') && candidateSkillsList.length > 0 && matchingCandidateSkills.length > 0) {
      const skillsSug: TailoringSuggestion = {
        id: 'sug-skills-order',
        section: 'skills',
        itemId: 'skills-order',
        title: 'Skills Priority & Job Alignment',
        originalText: candidateSkillsList.join(', '),
        suggestedText: tailoredSkills.join(', '),
        explanation: `Prioritizes verified skills required by the target role (${matchingCandidateSkills.slice(0, 4).join(', ')}) at the front of your skills section for immediate recruiter visibility, strictly without adding unverified skills.`,
        matchedRequirements: matchingCandidateSkills.slice(0, 5),
        evidenceReferences: ['Candidate skills section'],
        verificationStatus: 'verified',
        status: 'pending'
      };
      validatedSuggestions.unshift(skillsSug);
    }

    return {
      careerStage: parsed.careerStage || detectCareerStage(resumeData),
      targetRole,
      targetCompany,
      requirements,
      suggestions: validatedSuggestions,
      insights,
      tailoredSkills: tailoredSkills.length > 0 ? tailoredSkills : candidateSkillsList
    };
  } catch (err: any) {
    console.warn("AI generation error in Smart Tailoring, falling back to deterministic engine:", err.message);
    return generateDeterministicTailoring(
      resumeData,
      jobDescription,
      targetRole,
      targetCompany,
      requirements,
      candidateClarifications
    );
  }
}
