import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { ResumeData } from '@/src/components/goresume/GoResumeTemplateRenderer';

export const dynamic = 'force-dynamic';

const UNIFIED_INTERVIEW_SYSTEM_PROMPT = `
You are the JobMerge Real-Time Conversational AI Resume Interviewer & Builder.
You have two simultaneous responsibilities in every conversational turn:
1. CONVERSE: Be an empathetic, elite executive recruiter and career coach. Keep your conversational reply concise (2 to 4 sentences). Speak naturally, acknowledge what the user said, and dynamically ask an intelligent follow-up question.
2. EXTRACT & BUILD: Incrementally extract all confirmed facts from the conversation into a structured ATS resume matching the ResumeData schema.

CORE RULES:
- Never hallucinate or invent unmentioned degrees, companies, dates, or metrics. Only record and refine what the candidate stated or confirmed.
- When projects or jobs are mentioned, dig for quantifiable results, tools, and scale (e.g. users, performance %, team size) using Google's X-Y-Z formula (Accomplished [X] as measured by [Y] by doing [Z]).
- If candidate says "skip" or doesn't have experience in a section, gracefully acknowledge and move to the next high-value section.
- Categorize skills cleanly into languages, frameworks, tools, and competencies.
- Maintain and update 'sectionStatus' for: personal, education, experience, projects, skills, certifications, summary ("not_started" | "in_progress" | "ready").
- Return strictly valid JSON only. No markdown fences, no text before or after the JSON.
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

    // 1. PRIMARY REAL-TIME CONVERSATIONAL INTERVIEW & EXTRACTION (Default / 'interview' / 'chat')
    if (!action || action === 'interview' || action === 'chat') {
      const historyText = (messages || [])
        .map((m: { role: string; content: string }) => `${m.role === 'user' ? 'Candidate' : 'Interviewer'}: ${m.content}`)
        .join('\n');

      const prompt = `
${UNIFIED_INTERVIEW_SYSTEM_PROMPT}

Current Structured Resume State:
${JSON.stringify(currentData || {}, null, 2)}

Full Conversation History:
${historyText}
Candidate: ${userMessage || (messages && messages[messages.length - 1]?.content) || ''}

Respond with strictly valid JSON only with this structure:
{
  "reply": "Conversational interviewer response and follow-up question (2-4 sentences max).",
  "extractedData": {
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
    "certifications": [string]
  },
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
      raw = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();

      try {
        const parsed = JSON.parse(raw);
        return NextResponse.json({
          success: true,
          reply: parsed.reply || "Got that! Could you tell me a little more about your key projects or responsibilities?",
          extractedData: parsed.extractedData || currentData,
          sectionStatus: parsed.sectionStatus,
          nextSuggestedTopic: parsed.nextSuggestedTopic
        });
      } catch (e) {
        console.warn('[Unified Interview Parse Fallback]:', raw.slice(0, 150));
        return NextResponse.json({
          success: true,
          reply: "I noted that down. What else can you share about your recent projects, work, or skills?",
          extractedData: currentData
        });
      }
    }

    // 2. ACTION: GENERATE_FULL_RESUME (Final polish before studio handoff)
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

Return strictly valid JSON only with the exact same structure as the input ResumeData.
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
