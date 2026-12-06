import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/aiClient';
import { generateGroundedSummaryVariants } from '../../../../../services/tailoring/sectionEnhancer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const aiClient = getGeminiClient();
    const result = await generateGroundedSummaryVariants(
      {
        currentSummary: body.currentSummary || '',
        targetRole: body.targetRole || '',
        experiences: Array.isArray(body.experiences) ? body.experiences : [],
        skills: body.skills || [],
        education: Array.isArray(body.education) ? body.education : [],
      },
      aiClient
    );
    return NextResponse.json({ ok: true, ...result });
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to generate summary variants' },
      { status: 500 }
    );
  }
}
