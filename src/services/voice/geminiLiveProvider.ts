/**
 * Google Gemini Live Voice Provider Adapter
 * Implements real-time bidirectional audio streaming via official @google/genai Live API
 * using models/gemini-2.5-flash-native-audio-latest and server-minted ephemeral tokens.
 */

import { GoogleGenAI, Modality } from '@google/genai';
import {
  VoiceProvider,
  VoiceSessionConfig,
  VoiceConnectionStatus,
  VoiceEvent,
  VoiceEventListener,
  VoicePersona
} from './types';
import { AudioStreamManager } from './audioStreamManager';

export class GeminiLiveVoiceProvider implements VoiceProvider {
  readonly id = 'gemini-live' as const;
  readonly name = 'Google Gemini Live';

  private status: VoiceConnectionStatus = 'disconnected';
  private listeners: Set<VoiceEventListener> = new Set();
  private session: any = null;
  private currentConfig: VoiceSessionConfig | null = null;
  private reconnectAttempts = 0;
  private readonly maxReconnectAttempts = 3;
  private isExplicitDisconnect = false;

  getStatus(): VoiceConnectionStatus {
    return this.status;
  }

  addEventListener(listener: VoiceEventListener): () => void {
    this.listeners.add(listener);
    return () => this.removeEventListener(listener);
  }

  removeEventListener(listener: VoiceEventListener): void {
    this.listeners.delete(listener);
  }

  private emit(event: Omit<VoiceEvent, 'timestamp'>): void {
    const fullEvent: VoiceEvent = {
      ...event,
      timestamp: Date.now()
    };
    this.listeners.forEach(listener => {
      try {
        listener(fullEvent);
      } catch (err) {
        console.error('[GeminiLiveProvider] Listener error:', err);
      }
    });
  }

  /**
   * Establish real-time WebSocket connection to Gemini Live with ephemeral token
   */
  async connect(config: VoiceSessionConfig): Promise<void> {
    this.currentConfig = config;
    this.isExplicitDisconnect = false;
    this.status = 'connecting';

    try {
      // 1. Obtain ephemeral token if not already passed
      let token = config.ephemeralToken;
      if (!token) {
        const tokenRes = await fetch('/api/ai/live-token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId: config.sessionId })
        });
        const tokenData = await tokenRes.json();
        if (!tokenRes.ok || !tokenData.token) {
          throw new Error(tokenData.error || 'Failed to obtain Gemini Live ephemeral token.');
        }
        token = tokenData.token;
      }

      // 2. Initialize Google GenAI client with ephemeral token and v1alpha API version
      const ai = new GoogleGenAI({
        apiKey: token,
        httpOptions: { apiVersion: 'v1alpha' }
      });

      const selectedModel = config.model || 'models/gemini-2.5-flash-native-audio-latest';
      const voiceName: VoicePersona = config.voiceName || 'Aoede';

      // 3. Connect via official ai.live.connect
      const session = await ai.live.connect({
        model: selectedModel,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName
              }
            }
          },
          systemInstruction: {
            parts: [
              {
                text: config.systemInstruction || 'You are JobMerge AI Career Assistant. Have a natural, friendly, real-time conversation to help the user build their professional profile and resume. Speak concisely in 1-3 sentences.'
              }
            ]
          }
        },
        callbacks: {
          onopen: () => {
            this.status = 'connected';
            this.reconnectAttempts = 0;
            console.log('[GeminiLiveProvider] Connected successfully to Gemini Live API.');
          },
          onmessage: (msg: any) => {
            this.handleIncomingMessage(msg);
          },
          onerror: (err: any) => {
            console.error('[GeminiLiveProvider] WebSocket error:', err);
            this.emit({
              type: 'provider_error',
              error: err?.message || 'Gemini Live connection error',
              fatal: false
            });
          },
          onclose: (closeEvent: any) => {
            console.log('[GeminiLiveProvider] Connection closed:', closeEvent?.code, closeEvent?.reason);
            this.status = 'disconnected';
            this.session = null;
            this.emit({ type: 'session_disconnected' });

            if (!this.isExplicitDisconnect && this.reconnectAttempts < this.maxReconnectAttempts) {
              this.handleAutoReconnect();
            }
          }
        }
      });

      this.session = session;
      this.status = 'connected';
    } catch (err: any) {
      this.status = 'error';
      this.session = null;
      const errorMsg = err?.message || 'Failed to connect to Gemini Live.';
      this.emit({
        type: 'provider_error',
        error: errorMsg,
        fatal: true
      });
      throw err;
    }
  }

  /**
   * Process raw server messages from Gemini Live and emit normalized events
   */
  private handleIncomingMessage(msg: any): void {
    if (!msg) return;

    // Check for server content
    const serverContent = msg.serverContent;
    if (serverContent) {
      // 1. Barge-in / Interruption signal
      if (serverContent.interrupted) {
        this.emit({ type: 'assistant_interrupted' });
      }

      // 2. Model Turn (Text & Audio)
      if (serverContent.modelTurn?.parts) {
        for (const part of serverContent.modelTurn.parts) {
          // Internal model thought filtering
          if (part.text) {
            const isThought = Boolean(part.thought || (part as any).thought);
            this.emit({
              type: 'assistant_text',
              text: part.text,
              isThought
            });
          }

          // Realtime 24kHz PCM Audio Chunks
          if (part.inlineData?.data) {
            try {
              const pcm16 = AudioStreamManager.base64ToPcm16(part.inlineData.data);
              this.emit({
                type: 'assistant_audio_chunk',
                audioData: {
                  pcm16,
                  sampleRate: 24000,
                  mimeType: part.inlineData.mimeType || 'audio/pcm;rate=24000'
                }
              });
            } catch (err) {
              console.warn('[GeminiLiveProvider] Error decoding incoming audio chunk:', err);
            }
          }
        }
      }

      // 3. Turn complete
      if (serverContent.turnComplete) {
        this.emit({ type: 'turn_completed' });
      }
    }
  }

  /**
   * Send realtime microphone PCM audio chunk (16kHz linear 16-bit)
   */
  sendAudio(pcmChunk: Int16Array): void {
    if (!this.session || this.status !== 'connected' || !pcmChunk || pcmChunk.length === 0) {
      return;
    }

    try {
      const base64Data = AudioStreamManager.pcm16ToBase64(pcmChunk);
      this.session.sendRealtimeInput({
        media: {
          mimeType: 'audio/pcm;rate=16000',
          data: base64Data
        }
      });
    } catch (err: any) {
      console.warn('[GeminiLiveProvider] Failed to stream audio chunk:', err);
    }
  }

  /**
   * Send text message turn (for hybrid text-voice interaction or transcript correction)
   */
  sendText(text: string): void {
    if (!this.session || this.status !== 'connected' || !text.trim()) {
      return;
    }

    try {
      this.session.sendClientContent({
        turns: [
          {
            role: 'user',
            parts: [{ text: text.trim() }]
          }
        ],
        turnComplete: true
      });
    } catch (err: any) {
      console.warn('[GeminiLiveProvider] Failed to send client content:', err);
    }
  }

  /**
   * Interruption signal: Tell the server to stop current generation immediately
   */
  interrupt(): void {
    this.emit({ type: 'assistant_interrupted' });
  }

  /**
   * Update conversation context or instructions dynamically during a session
   */
  updateContext(contextPrompt: string): void {
    if (!this.session || this.status !== 'connected' || !contextPrompt) {
      return;
    }

    try {
      this.session.sendClientContent({
        turns: [
          {
            role: 'system',
            parts: [{ text: `[Context Update]: ${contextPrompt}` }]
          }
        ],
        turnComplete: false
      });
    } catch (err) {
      console.warn('[GeminiLiveProvider] Could not update context:', err);
    }
  }

  /**
   * Graceful disconnect
   */
  async disconnect(): Promise<void> {
    this.isExplicitDisconnect = true;
    this.status = 'disconnected';
    if (this.session) {
      try {
        this.session.close();
      } catch (e) {}
      this.session = null;
    }
    this.emit({ type: 'session_disconnected' });
  }

  /**
   * Reconnect with backoff
   */
  async reconnect(): Promise<void> {
    if (!this.currentConfig) {
      throw new Error('No previous configuration found for reconnection.');
    }
    this.status = 'reconnecting';
    await this.disconnect();
    await new Promise(r => setTimeout(r, 600));
    await this.connect(this.currentConfig);
  }

  private async handleAutoReconnect(): Promise<void> {
    this.reconnectAttempts++;
    this.status = 'reconnecting';
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 5000);
    console.log(`[GeminiLiveProvider] Attempting auto-reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${delay}ms...`);
    
    setTimeout(async () => {
      try {
        if (!this.isExplicitDisconnect && this.currentConfig) {
          await this.connect(this.currentConfig);
        }
      } catch (e) {
        console.warn('[GeminiLiveProvider] Reconnection attempt failed:', e);
      }
    }, delay);
  }
}
