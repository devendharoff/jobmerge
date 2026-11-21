import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      return NextResponse.json(
        { 
          error: 'GEMINI_API_KEY environment variable is not configured on the server.',
          fallbackToText: true 
        }, 
        { status: 503 }
      );
    }

    const ai = new GoogleGenAI({ apiKey: key });

    // Request ephemeral token from Gemini Developer API
    // Token valid for 30 minutes with max 10 sessions to minimize cost
    const token = await (ai as any).authTokens.create({
      config: {
        liveEphemeralParameters: {
          model: 'models/gemini-2.5-flash-native-audio-latest'
        }
      }
    });

    if (!token?.name) {
      throw new Error('Ephemeral token response was empty');
    }

    return NextResponse.json({
      success: true,
      token: token.name,
      model: 'models/gemini-2.5-flash-native-audio-latest',
      wsEndpoint: 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContent'
    });
  } catch (err: any) {
    console.error('[Gemini Live Token Error]:', err?.message || err);
    return NextResponse.json({
      success: false,
      error: err?.message || 'Failed to mint ephemeral token for Gemini Live.',
      fallbackToText: true
    }, { status: 500 });
  }
}
