import { GoogleGenAI } from '@google/genai';

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
  if (!apiKey.trim()) return null;
  try {
    return new GoogleGenAI({ apiKey: apiKey.trim() });
  } catch {
    return null;
  }
}
