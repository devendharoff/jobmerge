/**
 * Normalized Voice Provider Contract for JobMerge AI Career Assistant
 * Provider-independent abstraction supporting Google Gemini Live, Gnani AI, and Sarvam AI.
 */

export type VoiceProviderType = 'gemini-live' | 'gnani' | 'sarvam';

export type VoiceConnectionStatus = 
  | 'disconnected' 
  | 'connecting' 
  | 'connected' 
  | 'reconnecting' 
  | 'error';

export type VoiceActivityState = 
  | 'idle' 
  | 'listening' 
  | 'thinking' 
  | 'speaking';

export type VoicePersona = 'Aoede' | 'Kore' | 'Puck' | 'Charon' | 'Fenrir';

export interface VoiceSessionConfig {
  provider?: VoiceProviderType;
  ephemeralToken?: string;
  model?: string;
  voiceName?: VoicePersona;
  systemInstruction?: string;
  enableTranscription?: boolean;
  sampleRateInput?: number;  // Default 16000 Hz
  sampleRateOutput?: number; // Default 24000 Hz
  sessionId?: string;
}

export type VoiceEventType = 
  | 'user_speech_started'
  | 'partial_transcript'
  | 'final_transcript'
  | 'assistant_response_started'
  | 'assistant_text'
  | 'assistant_audio_chunk'
  | 'assistant_interrupted'
  | 'turn_completed'
  | 'session_disconnected'
  | 'provider_error';

export interface VoiceEvent {
  type: VoiceEventType;
  text?: string;
  isThought?: boolean;
  audioData?: {
    pcm16: Int16Array;
    sampleRate: number;
    mimeType?: string;
  };
  error?: string;
  fatal?: boolean;
  timestamp: number;
}

export type VoiceEventListener = (event: VoiceEvent) => void;

/**
 * Universal Voice Provider Interface
 * All underlying real-time voice backends must implement this contract.
 */
export interface VoiceProvider {
  readonly id: VoiceProviderType;
  readonly name: string;
  getStatus(): VoiceConnectionStatus;
  
  connect(config: VoiceSessionConfig): Promise<void>;
  disconnect(): Promise<void>;
  reconnect(): Promise<void>;
  
  sendAudio(pcmChunk: Int16Array): void;
  sendText(text: string): void;
  interrupt(): void;
  updateContext(contextPrompt: string): void;
  
  addEventListener(listener: VoiceEventListener): () => void;
  removeEventListener(listener: VoiceEventListener): void;
}
