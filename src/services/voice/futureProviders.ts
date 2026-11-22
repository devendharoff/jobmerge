/**
 * Future Voice Providers (Gnani AI & Sarvam AI) and Voice Provider Factory
 * Adheres to the universal VoiceProvider contract so future speech-to-speech / STT+LLM+TTS
 * providers can be plugged in without touching resume interview intelligence or extraction logic.
 */

import { VoiceProvider, VoiceProviderType, VoiceSessionConfig, VoiceConnectionStatus, VoiceEventListener } from './types';
import { GeminiLiveVoiceProvider } from './geminiLiveProvider';

/**
 * Gnani AI Voice Adapter (Planned)
 * Designed for specialized Indian regional languages & dialect support.
 */
export class GnaniAIVoiceProvider implements VoiceProvider {
  readonly id = 'gnani' as const;
  readonly name = 'Gnani.ai Speech Engine';
  private status: VoiceConnectionStatus = 'disconnected';
  private listeners: Set<VoiceEventListener> = new Set();

  getStatus(): VoiceConnectionStatus {
    return this.status;
  }

  addEventListener(listener: VoiceEventListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  removeEventListener(listener: VoiceEventListener): void {
    this.listeners.delete(listener);
  }

  async connect(_config: VoiceSessionConfig): Promise<void> {
    throw new Error('Gnani AI provider integration is scheduled for Phase 2 rollout. Please use Google Gemini Live.');
  }

  async disconnect(): Promise<void> {
    this.status = 'disconnected';
  }

  async reconnect(): Promise<void> {
    throw new Error('Gnani AI provider is not yet activated.');
  }

  sendAudio(_pcmChunk: Int16Array): void {}
  sendText(_text: string): void {}
  interrupt(): void {}
  updateContext(_contextPrompt: string): void {}
}

/**
 * Sarvam AI Voice Adapter (Planned)
 * Designed for Indian Indic languages and multilingual speech synthesis (Saaras / Bulbul).
 */
export class SarvamAIVoiceProvider implements VoiceProvider {
  readonly id = 'sarvam' as const;
  readonly name = 'Sarvam.ai Speech Engine';
  private status: VoiceConnectionStatus = 'disconnected';
  private listeners: Set<VoiceEventListener> = new Set();

  getStatus(): VoiceConnectionStatus {
    return this.status;
  }

  addEventListener(listener: VoiceEventListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  removeEventListener(listener: VoiceEventListener): void {
    this.listeners.delete(listener);
  }

  async connect(_config: VoiceSessionConfig): Promise<void> {
    throw new Error('Sarvam AI provider integration is scheduled for Phase 2 rollout. Please use Google Gemini Live.');
  }

  async disconnect(): Promise<void> {
    this.status = 'disconnected';
  }

  async reconnect(): Promise<void> {
    throw new Error('Sarvam AI provider is not yet activated.');
  }

  sendAudio(_pcmChunk: Int16Array): void {}
  sendText(_text: string): void {}
  interrupt(): void {}
  updateContext(_contextPrompt: string): void {}
}

/**
 * Voice Provider Factory
 * Returns the requested voice adapter (defaults to GeminiLiveVoiceProvider)
 */
export function createVoiceProvider(providerType: VoiceProviderType = 'gemini-live'): VoiceProvider {
  switch (providerType) {
    case 'gemini-live':
      return new GeminiLiveVoiceProvider();
    case 'gnani':
      return new GnaniAIVoiceProvider();
    case 'sarvam':
      return new SarvamAIVoiceProvider();
    default:
      return new GeminiLiveVoiceProvider();
  }
}
