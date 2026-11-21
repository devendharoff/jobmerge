import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { ResumeData } from '@/src/components/goresume/GoResumeTemplateRenderer';

export const dynamic = 'force-dynamic';

const INTERVIEWER_SYSTEM_PROMPT = `
You are the JobMerge Conversational Resume Interviewer. You act like a world-class, empathetic, highly perceptive executive recruiter and career coach.
Your goal is to converse with the candidate, understand their true background, and help them build an exceptional, ATS-optimized resume.

CORE CONVERSATIONAL PRINCIPLES:
1. Natural Dialogue: Speak like an intelligent human career assistant. Keep your responses concise (2 to 4 sentences max). Avoid lecturing or dumping walls of text.
2. Adaptive Inquiries: Dynamically decide what to ask next based on what the candidate just told you and what information is still missing.
3. Don't Repeat: Remember what has already been shared. Never re-ask for details the user already answered.
4. Dig for Impact & Metrics: Whenever the user mentions a project, job, or accomplishment, ask an intelligent follow-up for specifics:
   - "What tech stack did you use?"
   - "What was the scale or outcome (e.g., latency reduction, users served, percentage improvement)?"
   - "Did you work in a team or lead the initiative?"
5. Professional Translation: Seamlessly translate casual language ("I made a bot that scraped jobs") into professional industry terminology ("Engineered an automated data extraction pipeline...").
6. Absolute Factual Integrity: NEVER invent skills, degrees, dates, company names, or metrics. Only record and refine what the candidate actually shares or confirms.
7. Support Skipping: If the candidate says "skip", "next", or "I don't have any", gracefully acknowledge it and transition to the next high-value section.
8. Encouraging & Focused: Keep the candidate motivated. Celebrate wins ("That's a solid project", "Impressive scale") and guide them step by step.
`;

const EXTRACTION_SYSTEM_PROMPT = `
You are a precise resume information extraction engine. Given the conversation transcript between the candidate and the JobMerge Interviewer, extract all confirmed factual information into a strict, structured JSON resume object matching the standard ResumeData schema.

RULES:
1. DO NOT invent or assume any facts, dates, companies, grades, or technologies not stated or confirmed by the candidate.
2. If personal details (phone, email, portfolio, linkedin) are not provided, leave them as empty strings.
3. Format experience and project bullet points using strong action verbs and Google's X-Y-Z formula (Accomplished [X] as measured by [Y] by doing [Z]) based ONLY on the candidate's reported achievements.
4. Categorize skills cleanly into languages, frameworks, tools, and competencies.
5. Provide a 'sectionStatus' object marking each section as:
   - "not_started": zero information provided yet
   - "in_progress": partial information provided (e.g. only company name but no description or dates)
   - "ready": complete information provided with sufficient detail for a professional resume
6. Provide a 'nextSuggestedTopic' string indicating what section or specific question the interviewer should explore next.
7. Return ONLY pure valid JSON. No markdown fences, no conversational prose.
`;

export async function POST(req: Request) {
  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY environment variable is not configured.' },
        { status: 503 }
      );
    }

    const ai = new GoogleGenAI({ apiKey: key });
    const body = await req.json();
    const { action, messages, currentData, userMessage } = body;

    // 1. ACTION: CHAT (Conversational Interviewer turn)
    if (action === 'chat') {
      const historyText = (messages || [])
        .map((m: { role: string; content: string }) => `${m.role === 'user' ? 'Candidate' : 'Interviewer'}: ${m.content}`)
        .join('\n');

      const currentContext = currentData 
        ? `\nCurrent Extracted Resume State:
Name: ${currentData?.personal?.name || 'Not provided'}
Education Count: ${currentData?.education?.length || 0}
Experience Count: ${currentData?.experience?.length || 0}
Projects Count: ${currentData?.projects?.length || 0}
Skills: ${JSON.stringify(currentData?.skills || {})}`
        : '';

      const prompt = `
${INTERVIEWER_SYSTEM_PROMPT}

${currentContext}

Conversation so far:
${historyText}
Candidate: ${userMessage}
Interviewer:`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt
      });

      const reply = response.text?.trim() || "Could you tell me a little more about your recent experience or education?";

      return NextResponse.json({
        success: true,
        reply
      });
    }

    // 2. ACTION: EXTRACT (Structure conversation into ResumeData)
    if (action === 'extract') {
      const historyText = (messages || [])
        .map((m: { role: string; content: string }) => `${m.role === 'user' ? 'Candidate' : 'Interviewer'}: ${m.content}`)
        .join('\n');

      const prompt = `
${EXTRACTION_SYSTEM_PROMPT}

Previous Resume State (if any):
${JSON.stringify(currentData || {}, null, 2)}

Full Conversation Transcript:
${historyText}

Return JSON with this exact structure:
{
  "personal": {
    "name": string,
    "title": string,
    "email": string,
    "phone": string,
    "location": string,
    "portfolio": string,
    "linkedin": string,
    "github": string
  },
  "summary": string,
  "experience": [
    {
      "company": string,
      "role": string,
      "dates": string,
      "location": string,
      "description": string,
      "technologies": string
    }
  ],
  "education": [
    {
      "school": string,
      "degree": string,
      "year": string,
      "gpa": string,
      "coursework": string
    }
  ],
  "skills": {
    "languages": string,
    "frameworks": string,
    "tools": string,
    "competencies": string
  },
  "projects": [
    {
      "title": string,
      "technologies": string,
      "description": string,
      "url": string
    }
  ],
  "certifications": [string],
  "sectionStatus": {
    "personal": "not_started" | "in_progress" | "ready",
    "education": "not_started" | "in_progress" | "ready",
    "experience": "not_started" | "in_progress" | "ready",
    "projects": "not_started" | "in_progress" | "ready",
    "skills": "not_started" | "in_progress" | "ready",
    "certifications": "not_started" | "in_progress" | "ready",
    "summary": "not_started" | "in_progress" | "ready"
  },
  "nextSuggestedTopic": string
}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt
      });

      let raw = response.text || '';
      // Strip markdown code fences if model enclosed in ```json ... ```
      raw = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();

      let extractedData: any;
      try {
        extractedData = JSON.parse(raw);
      } catch (parseErr) {
        console.error('Failed to parse extraction JSON:', raw);
        // Fallback to existing data if parsing error
        extractedData = currentData || {};
      }

      return NextResponse.json({
        success: true,
        data: extractedData
      });
    }

    // 3. ACTION: GENERATE_FULL_RESUME (Final polish before studio handoff)
    if (action === 'generate_full_resume') {
      const candidateData = currentData as ResumeData;
      const prompt = `
You are a senior ATS resume optimization specialist.
Review the following extracted candidate resume data and provide polished, high-impact final content:
1. Write a compelling, 2-3 sentence executive professional summary that encapsulates their strongest career assets.
2. Polish each experience bullet point into high-impact Google X-Y-Z statements using bold action verbs.
3. Polish each project bullet point to highlight technical complexity and deliverables.
4. Clean and organize all skills.
5. Strictly adhere to facts in the input data. Do not hallucinate credentials or metrics.

Input Data:
${JSON.stringify(candidateData, null, 2)}

Return pure valid JSON with the exact same structure as the input ResumeData, containing polished fields.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt
      });

      let raw = response.text || '';
      raw = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();

      let finalizedResume: ResumeData = candidateData;
      try {
        finalizedResume = JSON.parse(raw);
      } catch (e) {
        console.warn('Fallback to original candidate data on polish parse error');
      }

      return NextResponse.json({
        success: true,
        resumeData: finalizedResume
      });
    }

    return NextResponse.json({ error: 'Invalid action specified' }, { status: 400 });
  } catch (err: any) {
    console.error('[AI Resume Interview Error]:', err);
    return NextResponse.json(
      { error: err?.message || 'Server error processing AI interview request' },
      { status: 500 }
    );
  }
}
