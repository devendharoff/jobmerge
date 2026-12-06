import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/aiClient';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const targetRole = String(body.targetRole || 'Professional');
    const summary = String(body.summary || '');
    const experiences: Array<{ role?: string; company?: string; bullets?: string }> = Array.isArray(
      body.experiences
    )
      ? body.experiences
      : [];
    const skills: string[] = Array.isArray(body.skills) ? body.skills : [];
    const customRequest = String(body.customRequest || '').trim();

    const aiClient = getGeminiClient();

    if (aiClient) {
      try {
        const prompt = `Based strictly on the candidate's real resume below, suggest 3 concise Key Achievements / Strengths (title + 1-sentence detail). Do NOT invent metrics or companies not present in the source.
Target Role: ${targetRole}
${customRequest ? `Custom Focus: ${customRequest}` : ''}
Summary: ${summary}
Skills: ${skills.slice(0, 12).join(', ')}
Experience:
${experiences.map((e) => `${e.role} at ${e.company}: ${e.bullets}`).join('\n')}

Return JSON: { "achievements": [{ "title": "...", "detail": "..." }] }`;

        const response = await aiClient.models.generateContent({
          model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
          contents: [prompt],
          config: { responseMimeType: 'application/json', temperature: 0.35 },
        });
        const parsed = JSON.parse(response.text || '{}');
        if (Array.isArray(parsed?.achievements) && parsed.achievements.length > 0) {
          return NextResponse.json({ ok: true, achievements: parsed.achievements.slice(0, 4) });
        }
      } catch {
        // fall through to deterministic extraction
      }
    }

    // Deterministic grounded fallback
    const metricLines = experiences
      .flatMap((e) => (e.bullets || '').split('\n'))
      .map((l) => l.replace(/^[-•*]\s*/, '').trim())
      .filter((l) => /\d+%|\$\d+|\d+\+/.test(l));

    const achievements =
      metricLines.length > 0
        ? metricLines.slice(0, 3).map((line, i) => ({
            title: `Measurable Impact #${i + 1}`,
            detail: line,
          }))
        : [
            {
              title: `${targetRole} Execution`,
              detail: `Applied ${skills.slice(0, 3).join(', ') || 'core domain skills'} to deliver production initiatives.`,
            },
            {
              title: 'Cross-Functional Collaboration',
              detail: 'Partnered across product, engineering, and stakeholders to ship reliable outcomes.',
            },
          ];

    return NextResponse.json({ ok: true, achievements });
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to highlight strengths' },
      { status: 500 }
    );
  }
}
