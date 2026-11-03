import { GoogleGenAI } from '@google/genai';
import {
  SUMMARY_ENHANCEMENT_SYSTEM_INSTRUCTION,
  BULLET_ENHANCEMENT_SYSTEM_INSTRUCTION,
  PROJECT_STRUCTURING_SYSTEM_INSTRUCTION
} from './prompts.js';

export interface SummaryVariant {
  id: 'impact' | 'technical' | 'executive';
  title: string;
  text: string;
  highlights: string[];
}

export interface BulletEnhancementResult {
  original: string;
  enhancedBullets: Array<{ id: string; text: string; actionVerb: string; focusArea: string }>;
  appliedText: string;
}

export interface ProjectStructureResult {
  problemArchitecture: string;
  keyImplementation: string;
  demonstratedResult: string;
  formattedDescription: string;
}

/**
 * Generates 3 grounded, authentic resume summary variants without halluncinating metrics.
 */
export async function generateGroundedSummaryVariants(
  input: {
    currentSummary?: string;
    targetRole?: string;
    experiences?: Array<{ role?: string; company?: string; dates?: string; description?: string }>;
    skills?: string[] | Record<string, string>;
    education?: Array<{ degree?: string; school?: string }>;
  },
  aiClient: GoogleGenAI | null
): Promise<{ variants: SummaryVariant[] }> {
  const role = input.targetRole || input.experiences?.[0]?.role || 'Software Professional';
  
  // Flatten skills into clean array
  let skillsList: string[] = [];
  if (Array.isArray(input.skills)) {
    skillsList = input.skills.filter(Boolean);
  } else if (typeof input.skills === 'object' && input.skills !== null) {
    Object.values(input.skills).forEach(val => {
      if (typeof val === 'string') {
        val.split(/[,•\n]+/).forEach(s => {
          const c = s.trim();
          if (c && !skillsList.includes(c)) skillsList.push(c);
        });
      }
    });
  }

  const topSkillsStr = skillsList.slice(0, 6).join(', ') || 'modern software engineering principles';
  const companies = (input.experiences || []).map(e => e.company).filter(Boolean).slice(0, 3).join(', ');

  // 1. Try Live Gemini if available
  if (aiClient) {
    try {
      const userPrompt = `Generate 3 grounded resume summaries for:
Candidate Role: ${role}
Candidate Top Skills: ${topSkillsStr}
Verified Work History Companies: ${companies || 'Demonstrated technical projects'}
Current Draft: ${input.currentSummary || 'None provided'}`;

      const response = await aiClient.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
        contents: [userPrompt],
        config: {
          systemInstruction: SUMMARY_ENHANCEMENT_SYSTEM_INSTRUCTION,
          responseMimeType: "application/json"
        }
      });

      const raw = (response.text || '').replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.variants) && parsed.variants.length > 0) {
        return { variants: parsed.variants };
      }
    } catch (err: any) {
      console.warn('[SectionEnhancer] Live Gemini summary generation fallback triggered:', err.message);
    }
  }

  // 2. Deterministic Rule-Based Grounded Fallback (100% Zero Hallucination)
  const variants: SummaryVariant[] = [
    {
      id: 'impact',
      title: 'Impact & Results',
      text: `${role} specializing in ${topSkillsStr}. Proven track record delivering robust features, optimizing application performance, and maintaining dependable production workflows. Committed to high-quality code and engineering excellence.`,
      highlights: ['Results-driven delivery', 'Production reliability', 'Performance optimization']
    },
    {
      id: 'technical',
      title: 'Technical Depth',
      text: `Hands-on ${role} with deep technical proficiency across ${topSkillsStr}. Experienced in architecting scalable solutions, implementing maintainable codebases, and collaborating across multidisciplinary teams to solve complex technical challenges.`,
      highlights: ['Scalable architecture', 'Modern tech stack', 'Clean maintainable code']
    },
    {
      id: 'executive',
      title: 'Modern & Concise',
      text: `Collaborative ${role} focused on building high-utility software products. Combines strong domain skills in ${topSkillsStr} with agile execution to deliver measurable value and reliable user experiences.`,
      highlights: ['Collaborative execution', 'Agile delivery', 'User-centric impact']
    }
  ];

  return { variants };
}

/**
 * Enhances raw experience or project notes into polished Google X-Y-Z bullet points without inventing numbers.
 */
export async function enhanceExperienceBulletPoints(
  input: {
    rawText: string;
    role?: string;
    company?: string;
    skillsUsed?: string;
    context?: 'experience' | 'project';
  },
  aiClient: GoogleGenAI | null
): Promise<BulletEnhancementResult> {
  const cleanRaw = (input.rawText || '').trim();
  if (!cleanRaw) {
    return {
      original: '',
      enhancedBullets: [],
      appliedText: ''
    };
  }

  // 1. Try Live Gemini if available
  if (aiClient) {
    try {
      const prompt = `Transform the following raw ${input.context || 'experience'} bullet text:
Text to improve: "${cleanRaw}"
Context Role: ${input.role || 'Software Engineer'}
Employer / Project: ${input.company || 'Technical Project'}
Tools or Skills: ${input.skillsUsed || 'General Stack'}`;

      const response = await aiClient.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
        contents: [prompt],
        config: {
          systemInstruction: BULLET_ENHANCEMENT_SYSTEM_INSTRUCTION,
          responseMimeType: "application/json"
        }
      });

      const raw = (response.text || '').replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.enhancedBullets) && parsed.enhancedBullets.length > 0) {
        const joined = parsed.appliedText || parsed.enhancedBullets.map((b: any) => `• ${b.text}`).join('\n');
        return {
          original: cleanRaw,
          enhancedBullets: parsed.enhancedBullets,
          appliedText: joined
        };
      }
    } catch (err: any) {
      console.warn('[SectionEnhancer] Live Gemini bullet generation fallback triggered:', err.message);
    }
  }

  // 2. Deterministic Rule-Based Grounded Fallback
  // Split raw text by existing bullets, periods, or newlines
  const rawLines = cleanRaw
    .split(/[\n•\r]+/)
    .map(l => l.trim())
    .filter(l => l.length > 5);

  const actionVerbs = ['Engineered', 'Developed', 'Architected', 'Implemented', 'Refactored', 'Streamlined'];
  const bullets = (rawLines.length > 0 ? rawLines : [cleanRaw]).slice(0, 4).map((line, idx) => {
    const verb = actionVerbs[idx % actionVerbs.length];
    // Strip informal starting words like "worked on", "helped", "did"
    let cleanedLine = line
      .replace(/^(worked on|responsible for|helped to|helped with|did|handled|assisted with|was doing)\s+/i, '')
      .replace(/^(i\s+|we\s+)/i, '');
    
    // Capitalize first letter
    cleanedLine = cleanedLine.charAt(0).toLowerCase() + cleanedLine.slice(1);
    const bulletText = `${verb} ${cleanedLine}.`;

    return {
      id: `fb-b-${idx + 1}`,
      text: bulletText,
      actionVerb: verb,
      focusArea: 'Engineering Implementation'
    };
  });

  return {
    original: cleanRaw,
    enhancedBullets: bullets,
    appliedText: bullets.map(b => `• ${b.text}`).join('\n')
  };
}

/**
 * Structures raw project notes into Problem, Implementation, and Outcome.
 */
export async function structureProjectDescription(
  input: {
    title: string;
    technologies?: string;
    rawDescription: string;
  },
  aiClient: GoogleGenAI | null
): Promise<ProjectStructureResult> {
  const cleanDesc = (input.rawDescription || '').trim();
  const tech = (input.technologies || '').trim() || 'Modern Technologies';

  if (aiClient && cleanDesc) {
    try {
      const prompt = `Structure this technical project description into Problem & Architecture, Key Implementation, and Demonstrated Result:
Project Title: ${input.title}
Technologies Used: ${tech}
Project Overview: "${cleanDesc}"`;

      const response = await aiClient.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
        contents: [prompt],
        config: {
          systemInstruction: PROJECT_STRUCTURING_SYSTEM_INSTRUCTION,
          responseMimeType: "application/json"
        }
      });

      const raw = (response.text || '').replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(raw);
      if (parsed.problemArchitecture && parsed.keyImplementation) {
        const formatted = parsed.formattedDescription || 
          `• Architected ${input.title} utilizing ${tech} to ${parsed.problemArchitecture.toLowerCase()}.\n• Engineered ${parsed.keyImplementation.toLowerCase()}.\n• Deployed functional solution delivering ${parsed.demonstratedResult.toLowerCase()}.`;
        
        return {
          problemArchitecture: parsed.problemArchitecture,
          keyImplementation: parsed.keyImplementation,
          demonstratedResult: parsed.demonstratedResult || 'functional production-grade system',
          formattedDescription: formatted
        };
      }
    } catch (err: any) {
      console.warn('[SectionEnhancer] Project structuring fallback triggered:', err.message);
    }
  }

  // Deterministic Fallback
  const problem = `solved core requirements by developing ${input.title}`;
  const impl = `implemented end-to-end features utilizing ${tech}`;
  const outcome = `delivered verified functional system with clean maintainable code`;
  const formattedDescription = `• Architected ${input.title} using ${tech} to build a reliable solution.\n• Implemented core workflow modules, API integrations, and intuitive responsive interfaces.\n• Successfully deployed verified solution ensuring solid architectural structure and maintainability.`;

  return {
    problemArchitecture: problem,
    keyImplementation: impl,
    demonstratedResult: outcome,
    formattedDescription
  };
}

/**
 * Extracts evidenced skill keywords from free-form text.
 */
export function extractEvidencedSkills(text: string): string[] {
  if (!text) return [];
  const knownKeywords = [
    'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js', 'Express',
    'Python', 'Django', 'FastAPI', 'Java', 'Spring', 'Go', 'Golang',
    'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes',
    'AWS', 'GCP', 'Azure', 'GraphQL', 'REST APIs', 'Tailwind CSS', 'Redux',
    'CI/CD', 'Git', 'Linux', 'Jest', 'Cypress', 'System Design'
  ];

  const found: string[] = [];
  const lower = text.toLowerCase();

  knownKeywords.forEach(kw => {
    const kwLower = kw.toLowerCase();
    const regex = new RegExp(`\\b${kwLower.replace('.', '\\.')}\\b`, 'i');
    if (regex.test(lower)) {
      found.push(kw);
    }
  });

  return found;
}
