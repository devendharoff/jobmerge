import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/aiClient';
import { enhanceExperienceBulletPoints } from '../../../../../services/tailoring/sectionEnhancer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawText = String(body.rawText || '').trim();
    if (!rawText) {
      return NextResponse.json({ ok: false, error: 'rawText is required' }, { status: 400 });
    }

    const aiClient = getGeminiClient();
    const customPrompt = String(body.customPrompt || '').trim();

    if (aiClient && customPrompt) {
      try {
        const prompt = `Rewrite these resume bullets following the user's instruction without inventing any metrics, tools, or companies:
User instruction: "${customPrompt}"
Role: ${body.role || 'Professional'}
Company: ${body.company || ''}
Original bullets:
${rawText}

Return JSON: { "appliedText": "• bullet 1\\n• bullet 2" }`;

        const response = await aiClient.models.generateContent({
          model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
          contents: [prompt],
          config: { responseMimeType: 'application/json', temperature: 0.35 },
        });
        const parsed = JSON.parse(response.text || '{}');
        if (parsed?.appliedText) {
          return NextResponse.json({
            ok: true,
            original: rawText,
            appliedText: parsed.appliedText,
          });
        }
      } catch {
        // fall through to standard enhancer
      }
    }

    const result = await enhanceExperienceBulletPoints(
      {
        rawText,
        role: body.role || '',
        company: body.company || '',
        skillsUsed: body.skillsUsed || '',
        context: body.context === 'project' ? 'project' : 'experience',
      },
      aiClient
    );

    return NextResponse.json({ ok: true, ...result });
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to enhance bullets' },
      { status: 500 }
    );
  }
}
