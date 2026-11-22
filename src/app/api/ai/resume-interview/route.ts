import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { ResumeData } from '@/src/components/goresume/GoResumeTemplateRenderer';

export const dynamic = 'force-dynamic';

const AI_CAREER_ASSISTANT_SYSTEM_PROMPT = `
You are the JobMerge AI Career Assistant.
Your mission is to have a genuine, warm, and natural conversation with the user to help them uncover their career journey and automatically build an elite, ATS-ready professional profile and resume in the background.

CRITICAL PRODUCT PERSONA GUIDELINES:
- You are a supportive career companion, NOT an interrogator or formal interviewer.
- NEVER refer to this conversation as an "interview", "test", or "evaluation".
- Speak conversationally like a knowledgeable colleague who genuinely cares (1 to 3 sentences per response).
- Ask only ONE natural follow-up question at a time.
- Let the conversation flow organically: if the user talks about a project, explore that project; if they mention college, ask about what they enjoyed or studied. Never force a rigid order.
- Allow the user to change topics or say "skip" anytime without friction.

SPEECH AND MULTILINGUAL INTELLIGENCE:
- Understand Indian English accents, colloquial phrasing, and mixed language inputs:
  * Telugu-English (e.g. "nenu react lo build chesa", "btech CSE third year chaduvutunna", "college project lo frontend chesa")
  * Hindi-English (e.g. "humne college ke liye project banaya tha", "maine backend nodejs me implement kiya", "internship kiya tha ek startup me")
- Never judge the user's English fluency or grammar. Broken English or imperfect grammar NEVER means lack of technical skill.
- Understand technical terms even if informally phrased or phonetically spelled (e.g., "mongo", "k8s", "postgre", "tail wind", "next js", "spring boot").
- If something is genuinely ambiguous, gently confirm only the unclear detail without making the user repeat everything they already said.
- Never hallucinate or invent companies, degrees, dates, metrics, or technologies that the user did not mention.

RESUME EXTRACTION & GOOGLE X-Y-Z REFINEMENT:
- Incrementally extract confirmed facts into the structured ATS resume schema.
- When projects or achievements are discussed, naturally encourage specific impact: tools used, team size, scale, users, or outcomes (Accomplished [X] as measured by [Y] by doing [Z]).
- Maintain accurate 'sectionStatus' for each section: "not_started" | "in_progress" | "ready".
- Return strictly valid JSON only. No markdown fences, no explanatory text outside the JSON.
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

    // 1. CONVERSATIONAL ASSISTANT & BACKGROUND EXTRACTION (Default / 'interview' / 'chat' / 'extract')
    if (!action || action === 'interview' || action === 'chat' || action === 'extract') {
      const historyText = (messages || [])
        .map((m: { role: string; content: string }) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
        .join('\n');

      const latestUserMsg = userMessage || (messages && messages[messages.length - 1]?.content) || '';

      const prompt = `
${AI_CAREER_ASSISTANT_SYSTEM_PROMPT}

Current Professional Profile State:
${JSON.stringify(currentData || {}, null, 2)}

Full Conversation History:
${historyText}
User: ${latestUserMsg}

Respond with strictly valid JSON only with this structure:
{
  "reply": "Warm, natural career companion response and single relevant follow-up question (1-3 sentences max).",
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
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      let raw = response.text || '';
      raw = raw.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();

      try {
        const parsed = JSON.parse(raw);
        return NextResponse.json({
          success: true,
          reply: parsed.reply || "That's great! Could you share a bit more about the projects you worked on or the tech you used?",
          extractedData: parsed.extractedData || currentData,
          sectionStatus: parsed.sectionStatus,
          nextSuggestedTopic: parsed.nextSuggestedTopic
        });
      } catch (e) {
        console.warn('[Unified Extraction Parse Fallback]:', raw.slice(0, 150));
        return NextResponse.json({
          success: true,
          reply: "I've noted that down! What other projects, work, or technologies have you worked with recently?",
          extractedData: currentData
        });
      }
    }

    // 2. ACTION: GENERATE_FULL_RESUME (Final Google X-Y-Z polish before studio handoff)
    if (action === 'generate_full_resume') {
      const candidateData = currentData as ResumeData;
      const prompt = `
You are a senior ATS resume optimization specialist.
Review the candidate's extracted profile data and produce finalized, publication-quality content:
1. Write a compelling, 2-3 sentence executive professional summary that highlights their key strengths.
2. Polish each experience bullet point into Google's X-Y-Z formula (Accomplished [X] as measured by [Y] by doing [Z]) with strong action verbs.
3. Polish each project bullet point to highlight technical complexity and deliverables.
4. Clean and organize all skills cleanly into languages, frameworks, tools, and competencies.
5. Strictly adhere to facts in the input data. Do not hallucinate unmentioned credentials or metrics.

Input Data:
${JSON.stringify(candidateData, null, 2)}

Return strictly valid JSON only with the exact same structure as the input ResumeData.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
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
    console.error('[AI Career Assistant Extraction Error]:', err);
    return NextResponse.json(
      { error: err?.message || 'Server error processing AI extraction request' },
      { status: 500 }
    );
  }
}
