import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { GoogleGenAI } from '@google/genai';
import { checkRateLimit, RATE_LIMIT_PROFILES } from '@/src/utils/rateLimiter';

interface TextSlotInput {
  id: string;
  originalText: string;
  maxLength?: number;
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
    let callerId = ip;
    try {
      const session = await auth();
      if (!session?.userId) {
        return NextResponse.json({ success: false, error: 'Sign in required to generate portfolio content.' }, { status: 401 });
      }
      callerId = `usr:${session.userId}`;
    } catch {
      return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
    }

    const rateCheck = checkRateLimit(`portfolio-ai:${callerId}`, RATE_LIMIT_PROFILES.ai);
    if (!rateCheck.success) {
      return NextResponse.json(
        {
          success: false,
          error: `Rate limit exceeded. Try again in ${rateCheck.retryAfterSeconds}s.`,
        },
        { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
      );
    }

    const body = await request.json();
    const resumeText = typeof body?.resumeText === 'string' ? body.resumeText.trim() : '';
    const templateSlug = typeof body?.templateSlug === 'string' ? body.templateSlug.trim() : 'portfolio';
    const slots: TextSlotInput[] = Array.isArray(body?.slots) ? body.slots.slice(0, 120) : [];

    if (!resumeText || resumeText.length < 20) {
      return NextResponse.json(
        { success: false, error: 'Please provide at least a short description of your experience or resume (20+ chars).' },
        { status: 400 }
      );
    }

    if (slots.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No editable text slots were detected in this template yet.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: 'GEMINI_API_KEY is not configured on the server.' },
        { status: 503 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

    const compactSlots = slots.map((s) => ({
      id: s.id,
      original: s.originalText,
      maxLen: s.maxLength || Math.max(s.originalText.length + 12, Math.round(s.originalText.length * 1.15)),
    }));

    const prompt = [
      `You are an expert portfolio copywriter. Rewrite ONLY the text content of a portfolio website (${templateSlug}) using the user's resume/experience below.`,
      `RULES:`,
      `1. Return a valid JSON object mapping each slot "id" to its rewritten string.`,
      `2. Keep each rewritten string concise and at or below its "maxLen" character count so the layout and animations never break.`,
      `3. Keep short UI labels (like "Contact", "Projects", "Menu", "Scroll", copyright symbols, or pure numbers) unchanged or naturally adapted if appropriate.`,
      `4. Do NOT invent fake companies or degrees. Use the user's real name, role, skills, experiences, and projects from their input.`,
      `5. Output ONLY raw JSON (no markdown fences).`,
      ``,
      `USER RESUME / EXPERIENCE:`,
      resumeText.slice(0, 8000),
      ``,
      `TEMPLATE TEXT SLOTS:`,
      JSON.stringify(compactSlots),
    ].join('\n');

    const result = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    });

    const rawText = result.text?.trim() || '{}';
    let parsed: Record<string, string> = {};
    try {
      const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
      parsed = JSON.parse(cleaned);
    } catch {
      return NextResponse.json(
        { success: false, error: 'AI returned invalid JSON. Please try again.' },
        { status: 502 }
      );
    }

    // Sanitize output to only valid slot IDs and string values
    const textSlots: Record<string, string> = {};
    for (const slot of compactSlots) {
      const val = parsed[slot.id];
      if (typeof val === 'string' && val.trim().length > 0) {
        textSlots[slot.id] = val.trim();
      }
    }

    return NextResponse.json({
      success: true,
      textSlots,
      remaining: rateCheck.remaining,
    });
  } catch (err: any) {
    console.error('[portfolio generate-content] Error:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to generate portfolio content.' },
      { status: 500 }
    );
  }
}
