import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const dynamic = 'force-dynamic';

// In-memory rate limiting and session guard (prevents concurrent runaway minting)
const activeSessionTracker = new Map<string, { count: number; lastMintAt: number }>();
const MAX_SESSIONS_PER_HOUR = 20;
const SESSION_MAX_DURATION_MINUTES = 20;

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

    // Identify requester by IP or forwarded header for abuse prevention
    const forwarded = req.headers.get('x-forwarded-for') || 'local-user';
    const clientIp = forwarded.split(',')[0].trim();
    const now = Date.now();

    const clientUsage = activeSessionTracker.get(clientIp) || { count: 0, lastMintAt: 0 };
    // Reset if window older than 1 hour
    if (now - clientUsage.lastMintAt > 3600 * 1000) {
      clientUsage.count = 0;
      clientUsage.lastMintAt = now;
    }

    if (clientUsage.count >= MAX_SESSIONS_PER_HOUR) {
      return NextResponse.json(
        {
          error: 'Session minting rate limit reached (maximum 20 live sessions per hour). Please use text mode or wait a few minutes.',
          fallbackToText: true
        },
        { status: 429 }
      );
    }

    clientUsage.count++;
    clientUsage.lastMintAt = now;
    activeSessionTracker.set(clientIp, clientUsage);

    const ai = new GoogleGenAI({ apiKey: key });

    // Calculate expiration time (20 minutes from now)
    const expireDate = new Date(Date.now() + SESSION_MAX_DURATION_MINUTES * 60 * 1000);
    const expireTimeIso = expireDate.toISOString();

    // Create ephemeral auth token scoped strictly to Gemini Live Native Audio model
    const token = await (ai as any).authTokens.create({
      config: {
        uses: 2, // 1 primary session + 1 reconnection
        expireTime: expireTimeIso,
        liveEphemeralParameters: {
          model: 'models/gemini-2.5-flash-native-audio-latest'
        }
      }
    });

    if (!token?.name) {
      throw new Error('Ephemeral token response was empty from Gemini API.');
    }

    return NextResponse.json({
      success: true,
      token: token.name,
      model: 'models/gemini-2.5-flash-native-audio-latest',
      expiresAt: expireTimeIso,
      maxDurationMinutes: SESSION_MAX_DURATION_MINUTES,
      provider: 'gemini-live',
      wsEndpoint: 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained'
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
