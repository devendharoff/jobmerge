import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/aiClient';
import { generateSmartResumeTailoring } from '../../../../../services/tailoring/tailoringEngine';
import { extractKeywordsFromJD } from '../../../../../services/jdAnalyzer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const jobDescription = String(body.jobDescription || '').trim();
    if (!jobDescription) {
      return NextResponse.json({ ok: false, error: 'jobDescription is required' }, { status: 400 });
    }

    const doc = body.doc || {};
    const resumeData = {
      personal: doc.personal || {},
      summary: doc.personal?.summary || '',
      skills: doc.skills || [],
      experience: (doc.experience || []).map((e: any) => ({
        company: e.company || '',
        role: e.role || '',
        dates: e.dates || '',
        description: e.bullets || '',
      })),
      projects: (doc.projects || []).map((p: any) => ({
        title: p.name || '',
        description: p.description || '',
      })),
      education: doc.education || [],
      certifications: doc.certifications || [],
    };

    const aiClient = getGeminiClient();
    const tailoring = await generateSmartResumeTailoring({
      resumeData,
      jobDescription,
      targetRole: body.targetRole || doc.personal?.title || 'Target Role',
      targetCompany: body.targetCompany || 'Target Employer',
      aiClient,
    });

    const jdAnalysis = extractKeywordsFromJD(jobDescription);
    const allJdKeywords = Array.from(
      new Set([
        ...(jdAnalysis.extractedKeywords?.priority || []),
        ...(jdAnalysis.extractedKeywords?.missing || []),
        ...(jdAnalysis.extractedKeywords?.found || []),
      ])
    );
    const existingSkillsLower = new Set(
      (Array.isArray(doc.skills) ? doc.skills : []).map((s: string) => s.toLowerCase())
    );
    const extractedSkills = allJdKeywords.filter((k) => !existingSkillsLower.has(k.toLowerCase()));

    return NextResponse.json({
      ok: true,
      tailoring,
      extractedSkills,
    });
  } catch (error: any) {
    return NextResponse.json(
      { ok: false, error: error?.message || 'Failed to tailor resume' },
      { status: 500 }
    );
  }
}
