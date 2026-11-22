/**
 * AudioStreamManager
 * Handles bidirectional low-latency audio capture and playback for Web Audio API:
 * 1. Captures microphone stream, downsamples to 16kHz 16-bit PCM for Gemini Live input.
 * 2. Queues and schedules 24kHz 16-bit PCM audio chunks received from Gemini Live for smooth, gapless playback.
 * 3. Instant barge-in cancellation: cuts off scheduled and currently-playing audio immediately on interruption.
 * 4. Measures real-time audio input levels for responsive waveform visualizations.
 */

export interface AudioStreamManagerOptions {
  inputSampleRate?: number;   // Target for Gemini Live (16000 Hz)
  outputSampleRate?: number;  // Expected from Gemini Live (24000 Hz)
  onInputChunk?: (pcm16Chunk: Int16Array) => void;
  onInputLevel?: (level: number) => void; // 0 to 100
  onPlaybackStateChange?: (isPlaying: boolean) => void;
  onError?: (err: Error) => void;
}

export class AudioStreamManager {
  private inputSampleRate: number;
  private outputSampleRate: number;
  private onInputChunk?: (pcm16Chunk: Int16Array) => void;
  private onInputLevel?: (level: number) => void;
  private onPlaybackStateChange?: (isPlaying: boolean) => void;
  private onError?: (err: Error) => void;

  // Input audio nodes
  private inputAudioContext: AudioContext | null = null;
  private mediaStream: MediaStream | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private processorNode: ScriptProcessorNode | null = null;
  private silentGainNode: GainNode | null = null;
  private isInputMuted: boolean = false;
  private isCapturing: boolean = false;

  // Output audio nodes
  private outputAudioContext: AudioContext | null = null;
  private activeSources: Set<AudioBufferSourceNode> = new Set();
  private nextScheduledPlayTime: number = 0;
  private isOutputMuted: boolean = false;
  private isPlayingOutput: boolean = false;

  constructor(options: AudioStreamManagerOptions = {}) {
    this.inputSampleRate = options.inputSampleRate || 16000;
    this.outputSampleRate = options.outputSampleRate || 24000;
    this.onInputChunk = options.onInputChunk;
    this.onInputLevel = options.onInputLevel;
    this.onPlaybackStateChange = options.onPlaybackStateChange;
    this.onError = options.onError;
  }

  /**
   * Start microphone capture and linear PCM streaming
   */
  async startCapture(existingStream?: MediaStream): Promise<MediaStream> {
    if (this.isCapturing && this.mediaStream) {
      return this.mediaStream;
    }

    try {
      let stream = existingStream;
      if (!stream || !stream.active || stream.getAudioTracks().length === 0 || stream.getAudioTracks()[0].readyState === 'ended') {
        if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
          throw new Error('Microphone access is not supported in this browser context.');
        }
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            sampleRate: { ideal: 16000 },
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
      }

      this.mediaStream = stream;

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      this.inputAudioContext = ctx;

      if (ctx.state === 'suspended') {
        await ctx.resume().catch(() => {});
      }

      const source = ctx.createMediaStreamSource(stream);
      this.sourceNode = source;

      // 4096 buffer size balances low latency (~90ms @ 44.1kHz) and CPU stability across devices
      const bufferSize = 4096;
      const processor = ctx.createScriptProcessor(bufferSize, 1, 1);
      this.processorNode = processor;

      processor.onaudioprocess = (e) => {
        if (!this.isCapturing || this.isInputMuted) {
          this.onInputLevel?.(0);
          return;
        }

        const inputChannelData = e.inputBuffer.getChannelData(0);
        
        // 1. Calculate RMS for live visualizer
        let sumSquares = 0;
        for (let i = 0; i < inputChannelData.length; i++) {
          const val = inputChannelData[i];
          sumSquares += val * val;
        }
        const rms = Math.sqrt(sumSquares / inputChannelData.length);
        const level = Math.min(100, Math.round(rms * 280));
        this.onInputLevel?.(level);

        // 2. Downsample from AudioContext rate (e.g. 48kHz / 44.1kHz) to 16kHz PCM16
        const nativeSampleRate = ctx.sampleRate;
        const pcm16 = AudioStreamManager.resampleAndEncodePcm16(
          inputChannelData,
          nativeSampleRate,
          this.inputSampleRate
        );

        if (pcm16 && pcm16.length > 0) {
          this.onInputChunk?.(pcm16);
        }
      };

      // Keep pipeline active without feedback loop
      const silentGain = ctx.createGain();
      silentGain.gain.value = 0;
      this.silentGainNode = silentGain;

      source.connect(processor);
      processor.connect(silentGain);
      silentGain.connect(ctx.destination);

      this.isCapturing = true;
      return stream;
    } catch (err: any) {
      this.onError?.(err instanceof Error ? err : new Error(String(err)));
      throw err;
    }
  }

  /**
   * Stop microphone capture
   */
  stopCapture(): void {
    this.isCapturing = false;
    this.onInputLevel?.(0);

    if (this.processorNode) {
      try {
        this.processorNode.disconnect();
      } catch (e) {}
      this.processorNode = null;
    }

    if (this.sourceNode) {
      try {
        this.sourceNode.disconnect();
      } catch (e) {}
      this.sourceNode = null;
    }

    if (this.silentGainNode) {
      try {
        this.silentGainNode.disconnect();
      } catch (e) {}
      this.silentGainNode = null;
    }

    if (this.inputAudioContext && this.inputAudioContext.state !== 'closed') {
      try {
        this.inputAudioContext.close();
      } catch (e) {}
      this.inputAudioContext = null;
    }

    if (this.mediaStream) {
      try {
        this.mediaStream.getTracks().forEach(track => track.stop());
      } catch (e) {}
      this.mediaStream = null;
    }
  }

  /**
   * Schedule 24kHz PCM chunk received from AI model for seamless playback
   */
  playPcmChunk(pcmData: Int16Array, sampleRate: number = this.outputSampleRate): void {
    if (this.isOutputMuted || !pcmData || pcmData.length === 0) return;

    try {
      if (!this.outputAudioContext || this.outputAudioContext.state === 'closed') {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        this.outputAudioContext = new AudioCtx({ sampleRate });
        this.nextScheduledPlayTime = 0;
      }

      const ctx = this.outputAudioContext;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      // Convert Int16 [-32768, 32767] to Float32 [-1.0, 1.0]
      const float32 = new Float32Array(pcmData.length);
      for (let i = 0; i < pcmData.length; i++) {
        float32[i] = pcmData[i] / 32768.0;
      }

      const audioBuffer = ctx.createBuffer(1, float32.length, sampleRate);
      audioBuffer.getChannelData(0).set(float32);

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);

      // Schedule smoothly back-to-back
      const currentTime = ctx.currentTime;
      const startTime = Math.max(currentTime + 0.005, this.nextScheduledPlayTime);
      source.start(startTime);
      this.nextScheduledPlayTime = startTime + audioBuffer.duration;

      this.activeSources.add(source);
      if (!this.isPlayingOutput) {
        this.isPlayingOutput = true;
        this.onPlaybackStateChange?.(true);
      }

      source.onended = () => {
        this.activeSources.delete(source);
        if (this.activeSources.size === 0) {
          this.isPlayingOutput = false;
          this.onPlaybackStateChange?.(false);
          this.nextScheduledPlayTime = 0;
        }
      };
    } catch (err: any) {
      console.warn('[AudioStreamManager] Error playing PCM chunk:', err);
    }
  }

  /**
   * Immediate Barge-in Cancellation: Stop all queued & active assistant audio
   */
  stopAndClearPlayback(): void {
    this.activeSources.forEach(source => {
      try {
        source.stop();
        source.disconnect();
      } catch (e) {}
    });
    this.activeSources.clear();

    if (this.outputAudioContext) {
      this.nextScheduledPlayTime = this.outputAudioContext.currentTime;
    } else {
      this.nextScheduledPlayTime = 0;
    }

    if (this.isPlayingOutput) {
      this.isPlayingOutput = false;
      this.onPlaybackStateChange?.(false);
    }
  }

  /**
   * Mute / unmute microphone input
   */
  setInputMuted(muted: boolean): void {
    this.isInputMuted = muted;
    if (this.mediaStream) {
      this.mediaStream.getAudioTracks().forEach(t => {
        t.enabled = !muted;
      });
    }
  }

  /**
   * Mute / unmute assistant output audio
   */
  setOutputMuted(muted: boolean): void {
    this.isOutputMuted = muted;
    if (muted) {
      this.stopAndClearPlayback();
    }
  }

  isInputActive(): boolean {
    return this.isCapturing && !this.isInputMuted;
  }

  dispose(): void {
    this.stopCapture();
    this.stopAndClearPlayback();
    if (this.outputAudioContext && this.outputAudioContext.state !== 'closed') {
      try {
        this.outputAudioContext.close();
      } catch (e) {}
      this.outputAudioContext = null;
    }
  }

  // =========================================================================
  // AUDIO ENCODING / DOWNSAMPLING HELPERS
  // =========================================================================

  /**
   * Downsamples input channel float32 data to target rate (16kHz) and encodes as linear PCM 16-bit
   */
  static resampleAndEncodePcm16(
    inputData: Float32Array,
    fromSampleRate: number,
    toSampleRate: number
  ): Int16Array {
    if (!inputData || inputData.length === 0) return new Int16Array(0);

    if (fromSampleRate === toSampleRate) {
      const output = new Int16Array(inputData.length);
      for (let i = 0; i < inputData.length; i++) {
        const s = Math.max(-1, Math.min(1, inputData[i]));
        output[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
      }
      return output;
    }

    const ratio = fromSampleRate / toSampleRate;
    const newLength = Math.round(inputData.length / ratio);
    const result = new Int16Array(newLength);

    for (let i = 0; i < newLength; i++) {
      const origIndex = i * ratio;
      const lower = Math.floor(origIndex);
      const upper = Math.min(lower + 1, inputData.length - 1);
      const weight = origIndex - lower;

      const interpolated = inputData[lower] * (1 - weight) + inputData[upper] * weight;
      const s = Math.max(-1, Math.min(1, interpolated));
      result[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }

    return result;
  }

  /**
   * Convert Int16Array PCM buffer to Base64 string for Gemini Live WebSocket transmission
   */
  static pcm16ToBase64(pcmData: Int16Array): string {
    const uint8 = new Uint8Array(pcmData.buffer, pcmData.byteOffset, pcmData.byteLength);
    let binary = '';
    const len = uint8.byteLength;
    const chunkSize = 8192;
    for (let i = 0; i < len; i += chunkSize) {
      const chunk = uint8.subarray(i, Math.min(i + chunkSize, len));
      binary += String.fromCharCode.apply(null, Array.from(chunk));
    }
    return typeof btoa !== 'undefined' ? btoa(binary) : Buffer.from(binary, 'binary').toString('base64');
  }

  /**
   * Convert Base64 string from Gemini Live to Int16Array PCM buffer
   */
  static base64ToPcm16(base64: string): Int16Array {
    const binary = typeof atob !== 'undefined' ? atob(base64) : Buffer.from(base64, 'base64').toString('binary');
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(bytes.byteLength / 2));
  }
}
