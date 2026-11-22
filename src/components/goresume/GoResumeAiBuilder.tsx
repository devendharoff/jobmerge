'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { 
  Mic, MicOff, Send, Sparkles, ArrowRight, ArrowLeft, RefreshCw, 
  CheckCircle2, Clock, AlertCircle, FileText, ChevronRight, Edit3, 
  Trash2, Plus, Check, ShieldCheck, X, Volume2, VolumeX, Eye, 
  Award, Briefcase, GraduationCap, Code, Layers, MessageSquare, 
  Radio, PhoneOff, Terminal, Sparkle, UploadCloud, FileUp, Pause, Play, HandMetal
} from 'lucide-react';
import { ResumeData } from './GoResumeTemplateRenderer';
import { computeAtsScore, AtsScoreResult } from './GoResumeAtsChecker';
import { GORESUME_TEMPLATES_CATALOG, findTemplate, GoResumeTemplate } from '../../data/goresumeTemplates';
import { extractDocumentTextInBrowser } from '../../utils/browserDocumentExtractor';
import { classifyResumeText } from '../../utils/resumeClassifier';
import { AudioStreamManager } from '../../services/voice/audioStreamManager';
import { createVoiceProvider } from '../../services/voice/futureProviders';
import { 
  VoiceProvider, 
  VoiceEvent, 
  VoiceActivityState, 
  VoiceConnectionStatus, 
  VoicePersona 
} from '../../services/voice/types';

export interface GoResumeAiBuilderProps {
  currentUser?: { name: string; email: string };
  onBackToDashboard: () => void;
  onFinishAndOpenStudio: (resumeData: ResumeData, title: string) => void;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user' | 'system';
  content: string;
  timestamp: string;
  isStreaming?: boolean;
}

type SectionState = 'not_started' | 'in_progress' | 'ready';

interface SectionStatuses {
  personal: SectionState;
  education: SectionState;
  experience: SectionState;
  projects: SectionState;
  skills: SectionState;
  certifications: SectionState;
  summary: SectionState;
}

const INITIAL_RESUME_DATA: ResumeData = {
  personal: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    portfolio: '',
    linkedin: '',
    github: ''
  },
  summary: '',
  experience: [],
  education: [],
  skills: {
    languages: '',
    frameworks: '',
    tools: '',
    competencies: ''
  },
  projects: [],
  certifications: [],
  languages: ['English']
};

export default function GoResumeAiBuilder({
  currentUser,
  onBackToDashboard,
  onFinishAndOpenStudio
}: GoResumeAiBuilderProps) {
  // 1. Session & Interaction State
  const [sessionStarted, setSessionStarted] = useState<boolean>(false);
  const [interactionMode, setInteractionMode] = useState<'voice' | 'text'>('text');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [textInput, setTextInput] = useState('');
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [selectedMobileTab, setSelectedMobileTab] = useState<'conversation' | 'profile' | 'score'>('conversation');
  const [sessionDurationSeconds, setSessionDurationSeconds] = useState<number>(0);

  // 2. Extracted Professional Profile State
  const [extractedData, setExtractedData] = useState<ResumeData>(() => {
    return {
      ...INITIAL_RESUME_DATA,
      personal: {
        ...INITIAL_RESUME_DATA.personal,
        name: currentUser?.name || '',
        email: currentUser?.email || ''
      }
    };
  });

  const [sectionStatuses, setSectionStatuses] = useState<SectionStatuses>({
    personal: currentUser?.name ? 'in_progress' : 'not_started',
    education: 'not_started',
    experience: 'not_started',
    projects: 'not_started',
    skills: 'not_started',
    certifications: 'not_started',
    summary: 'not_started'
  });

  // 3. Voice & Gemini Live Provider State
  const [connectionStatus, setConnectionStatus] = useState<VoiceConnectionStatus>('disconnected');
  const [voiceActivity, setVoiceActivity] = useState<VoiceActivityState>('idle');
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [isMicPaused, setIsMicPaused] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [voicePersona, setVoicePersona] = useState<VoicePersona>('Aoede');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [isMicPermissionModalOpen, setIsMicPermissionModalOpen] = useState<boolean>(false);
  const [micPermissionState, setMicPermissionState] = useState<'prompt' | 'granted' | 'denied' | 'requesting'>('prompt');
  
  // Field Editor Modal State (Allow direct correction of extracted data)
  const [editingSection, setEditingSection] = useState<'personal' | 'experience' | 'education' | 'projects' | 'skills' | null>(null);

  // References
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const voiceProviderRef = useRef<VoiceProvider | null>(null);
  const audioManagerRef = useRef<AudioStreamManager | null>(null);
  const currentAssistantMsgIdRef = useRef<string | null>(null);
  const currentAssistantTextAccumulator = useRef<string>('');
  const sessionTimerRef = useRef<NodeJS.Timeout | null>(null);

  // 4. Old / Existing Resume Upload & Extraction State
  const [isUploadingResume, setIsUploadingResume] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const uploadFileInputRef = useRef<HTMLInputElement>(null);

  // Default reference template for ATS scoring (Auckland - Single Column ATS standard)
  const referenceTemplate: GoResumeTemplate = useMemo(() => {
    return findTemplate('auckland') || GORESUME_TEMPLATES_CATALOG[0];
  }, []);

  // Compute live ATS score based on current extracted profile
  const liveAtsScore: AtsScoreResult = useMemo(() => {
    return computeAtsScore(extractedData, referenceTemplate);
  }, [extractedData, referenceTemplate]);

  // Session duration timer
  useEffect(() => {
    if (sessionStarted) {
      sessionTimerRef.current = setInterval(() => {
        setSessionDurationSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (sessionTimerRef.current) clearInterval(sessionTimerRef.current);
      setSessionDurationSeconds(0);
    }
    return () => {
      if (sessionTimerRef.current) clearInterval(sessionTimerRef.current);
    };
  }, [sessionStarted]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, voiceActivity, isAiResponding]);

  // Check initial microphone permission state if supported by browser
  useEffect(() => {
    if (typeof window !== 'undefined' && navigator?.permissions?.query) {
      navigator.permissions.query({ name: 'microphone' as any })
        .then((status) => {
          setMicPermissionState(status.state as any);
          status.onchange = () => {
            setMicPermissionState(status.state as any);
          };
        })
        .catch(() => {});
    }
  }, []);

  // Format session duration mm:ss
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // =========================================================================
  // BACKGROUND RESUME EXTRACTION WORKER
  // =========================================================================
  const triggerIncrementalExtraction = useCallback(async (allMessages: ChatMessage[]) => {
    if (allMessages.length === 0 || isExtracting) return;
    setIsExtracting(true);

    try {
      const res = await fetch('/api/ai/resume-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'extract',
          messages: allMessages,
          currentData: extractedData
        })
      });

      const data = await res.json();
      if (data.success && data.extractedData) {
        const d = data.extractedData;
        setExtractedData(prev => ({
          personal: {
            name: d.personal?.name || prev.personal.name,
            title: d.personal?.title || prev.personal.title,
            email: d.personal?.email || prev.personal.email,
            phone: d.personal?.phone || prev.personal.phone,
            location: d.personal?.location || prev.personal.location,
            portfolio: d.personal?.portfolio || prev.personal.portfolio,
            linkedin: d.personal?.linkedin || prev.personal.linkedin,
            github: d.personal?.github || prev.personal.github,
            photoUrl: prev.personal.photoUrl
          },
          summary: d.summary || prev.summary,
          experience: Array.isArray(d.experience) && d.experience.length > 0 ? d.experience : prev.experience,
          education: Array.isArray(d.education) && d.education.length > 0 ? d.education : prev.education,
          skills: d.skills || prev.skills,
          projects: Array.isArray(d.projects) && d.projects.length > 0 ? d.projects : prev.projects,
          certifications: Array.isArray(d.certifications) && d.certifications.length > 0 ? d.certifications : prev.certifications,
          languages: prev.languages
        }));

        if (data.sectionStatus) {
          setSectionStatuses(data.sectionStatus);
        }
      }
    } catch (err) {
      console.warn('[Extraction] Background sync error:', err);
    } finally {
      setIsExtracting(false);
    }
  }, [extractedData, isExtracting]);

  // =========================================================================
  // VOICE ENGINE & GEMINI LIVE PROVIDER INTEGRATION
  // =========================================================================
  const handleVoiceEvent = useCallback((event: VoiceEvent) => {
    switch (event.type) {
      case 'assistant_response_started':
        setVoiceActivity('speaking');
        currentAssistantTextAccumulator.current = '';
        currentAssistantMsgIdRef.current = `msg-${Date.now()}`;
        break;

      case 'assistant_text':
        // Filter internal model reasoning/thoughts from user display
        if (!event.isThought && event.text) {
          const rawText = event.text.trim();
          if (rawText && !rawText.startsWith('**') && !rawText.includes('thought:')) {
            currentAssistantTextAccumulator.current += (currentAssistantTextAccumulator.current ? ' ' : '') + rawText;
            const updatedContent = currentAssistantTextAccumulator.current;
            const activeId = currentAssistantMsgIdRef.current || `msg-${Date.now()}`;

            setMessages(prev => {
              const existingIdx = prev.findIndex(m => m.id === activeId);
              if (existingIdx >= 0) {
                const next = [...prev];
                next[existingIdx] = {
                  ...next[existingIdx],
                  content: updatedContent,
                  isStreaming: true
                };
                return next;
              } else {
                return [
                  ...prev,
                  {
                    id: activeId,
                    role: 'assistant',
                    content: updatedContent,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isStreaming: true
                  }
                ];
              }
            });
          }
        }
        break;

      case 'assistant_audio_chunk':
        if (event.audioData && audioManagerRef.current) {
          setVoiceActivity('speaking');
          audioManagerRef.current.playPcmChunk(event.audioData.pcm16, event.audioData.sampleRate);
        }
        break;

      case 'assistant_interrupted':
        // Instant barge-in cancellation: stop audio playback immediately!
        if (audioManagerRef.current) {
          audioManagerRef.current.stopAndClearPlayback();
        }
        setVoiceActivity('listening');
        if (currentAssistantMsgIdRef.current) {
          const finishedId = currentAssistantMsgIdRef.current;
          setMessages(prev => prev.map(m => m.id === finishedId ? { ...m, isStreaming: false } : m));
          currentAssistantMsgIdRef.current = null;
        }
        break;

      case 'turn_completed':
        setVoiceActivity('listening');
        if (currentAssistantMsgIdRef.current) {
          const finishedId = currentAssistantMsgIdRef.current;
          setMessages(prev => prev.map(m => m.id === finishedId ? { ...m, isStreaming: false } : m));
          currentAssistantMsgIdRef.current = null;
        }
        // Trigger incremental resume fact extraction
        setMessages(currentMessages => {
          triggerIncrementalExtraction(currentMessages);
          return currentMessages;
        });
        break;

      case 'session_disconnected':
        setConnectionStatus('disconnected');
        setVoiceActivity('idle');
        break;

      case 'provider_error':
        setVoiceError(event.error || 'Voice service error');
        setVoiceActivity('idle');
        break;
    }
  }, [triggerIncrementalExtraction]);

  /**
   * Start live bidirectional Gemini Live session
   */
  const startLiveVoiceSession = async (streamOverride?: MediaStream) => {
    try {
      setVoiceError(null);
      setConnectionStatus('connecting');

      // 1. Initialize Audio Stream Manager
      if (!audioManagerRef.current) {
        audioManagerRef.current = new AudioStreamManager({
          inputSampleRate: 16000,
          outputSampleRate: 24000,
          onInputChunk: (pcm16) => {
            if (voiceProviderRef.current && !isMicPaused) {
              voiceProviderRef.current.sendAudio(pcm16);
            }
          },
          onInputLevel: (level) => {
            setAudioLevel(level);
            // Local barge-in heuristic: if user speaks with high volume while assistant is speaking, trigger stop
            if (level > 40 && voiceActivity === 'speaking') {
              audioManagerRef.current?.stopAndClearPlayback();
              setVoiceActivity('listening');
            }
          },
          onPlaybackStateChange: (isPlaying) => {
            if (isPlaying) {
              setVoiceActivity('speaking');
            } else if (voiceActivity === 'speaking') {
              setVoiceActivity('listening');
            }
          },
          onError: (err) => {
            console.warn('[AudioStreamManager] Error:', err);
            setVoiceError(err.message);
          }
        });
      }

      // 2. Start microphone capture
      const activeStream = await audioManagerRef.current.startCapture(streamOverride);
      setMicPermissionState('granted');
      setIsMicPermissionModalOpen(false);

      // 3. Initialize Gemini Live Provider
      const provider = createVoiceProvider('gemini-live');
      voiceProviderRef.current = provider;
      provider.addEventListener(handleVoiceEvent);

      const candidateName = currentUser?.name || extractedData.personal.name || '';
      const systemInstruction = `You are JobMerge AI Career Assistant.
You are having a real-time, warm, natural spoken conversation with a candidate${candidateName ? ` named ${candidateName}` : ''} to help them articulate their career journey and build their professional profile.
Rules:
1. Speak concisely in 1 to 2 spoken sentences per turn. Never monologue.
2. Ask only ONE natural question at a time.
3. Understand Indian English accents, Telugu-English mixed speech, Hindi-English phrasing, and imperfect grammar. Never judge English fluency.
4. Never introduce yourself as an interviewer or mention an "interview". You are a friendly career companion.
5. If the user mentions projects or jobs, naturally explore what they built and the tools they used (using Google X-Y-Z formula in spirit).
6. Let the user guide the flow. Allow topic changes anytime.
7. Start right now by warmly greeting them and asking what they are currently studying or working on.`;

      await provider.connect({
        model: 'models/gemini-2.5-flash-native-audio-latest',
        voiceName: voicePersona,
        systemInstruction,
        sessionId: `jm-${Date.now()}`
      });

      setConnectionStatus('connected');
      setVoiceActivity('listening');
      setInteractionMode('voice');
      setSessionStarted(true);

      // Add initial greeting to transcript
      const initialGreeting = candidateName
        ? `Hey ${candidateName}! Great to connect with you. What are you currently studying or working on?`
        : `Hey there! Great to meet you. To kick off our conversation, what are you currently studying or working on?`;

      setMessages(prev => {
        if (prev.length === 0) {
          return [{
            id: `msg-${Date.now()}`,
            role: 'assistant',
            content: initialGreeting,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }];
        }
        return prev;
      });

      // Send initial hello trigger to Gemini Live
      provider.sendText("Hello! Please introduce yourself warmly and ask your first question.");

    } catch (err: any) {
      console.error('[GoResumeAiBuilder] Failed to start live session:', err);
      setConnectionStatus('error');
      setVoiceError(err?.message || 'Could not connect to Gemini Live. Switching to text conversation.');
      setInteractionMode('text');
      setSessionStarted(true);
    }
  };

  /**
   * Stop voice session cleanly
   */
  const stopLiveVoiceSession = () => {
    if (audioManagerRef.current) {
      audioManagerRef.current.dispose();
      audioManagerRef.current = null;
    }
    if (voiceProviderRef.current) {
      voiceProviderRef.current.disconnect();
      voiceProviderRef.current = null;
    }
    setConnectionStatus('disconnected');
    setVoiceActivity('idle');
    setAudioLevel(0);
  };

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      stopLiveVoiceSession();
    };
  }, []);

  // Request browser microphone permission
  const handleRequestMicrophone = async () => {
    setMicPermissionState('requesting');
    setVoiceError(null);
    try {
      if (typeof window === 'undefined' || !navigator?.mediaDevices?.getUserMedia) {
        throw new Error('Microphone API is not supported in this browser.');
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      setMicPermissionState('granted');
      setIsMicPermissionModalOpen(false);
      startLiveVoiceSession(stream);
    } catch (err: any) {
      console.warn('Microphone permission denied:', err);
      setMicPermissionState('denied');
      setVoiceError(err.message || 'Microphone access denied. You can continue in text mode.');
      setIsMicPermissionModalOpen(true);
    }
  };

  // User manually interrupts AI speech
  const handleInterruptAi = () => {
    if (audioManagerRef.current) {
      audioManagerRef.current.stopAndClearPlayback();
    }
    if (voiceProviderRef.current) {
      voiceProviderRef.current.interrupt();
    }
    setVoiceActivity('listening');
  };

  // Toggle microphone pause / resume
  const handleToggleMicPause = () => {
    const nextState = !isMicPaused;
    setIsMicPaused(nextState);
    if (audioManagerRef.current) {
      audioManagerRef.current.setInputMuted(nextState);
    }
  };

  // Toggle speaker mute
  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (audioManagerRef.current) {
      audioManagerRef.current.setOutputMuted(nextMute);
    }
  };

  // =========================================================================
  // MESSAGE DISPATCH (HYBRID TEXT & VOICE)
  // =========================================================================
  const handleSendMessage = async (textToSend?: string) => {
    const content = (textToSend || textInput).trim();
    if (!content || isAiResponding) return;

    setTextInput('');

    // If assistant is currently speaking, interrupt it
    if (voiceActivity === 'speaking') {
      handleInterruptAi();
    }

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);

    // If Gemini Live connection is active, stream through WebSocket
    if (voiceProviderRef.current && connectionStatus === 'connected') {
      voiceProviderRef.current.sendText(content);
      setVoiceActivity('thinking');
      return;
    }

    // Text Mode fallback: call /api/ai/resume-interview
    setIsAiResponding(true);
    setVoiceActivity('thinking');

    try {
      const interviewRes = await fetch('/api/ai/resume-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'interview',
          messages: newMessages,
          currentData: extractedData,
          userMessage: content
        })
      });

      const data = await interviewRes.json();
      const aiReply = data.reply || "Got that! Could you tell me a little more about your key projects or responsibilities?";

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsAiResponding(false);
      setVoiceActivity('idle');

      if (data.extractedData) {
        setExtractedData(data.extractedData);
      }
      if (data.sectionStatus) {
        setSectionStatuses(data.sectionStatus);
      }
    } catch (err) {
      console.error('[GoResumeAiBuilder] Text interaction error:', err);
      setIsAiResponding(false);
      setVoiceActivity('idle');
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: "I caught that, but had a brief hiccup. Could you tell me a bit more about what you're working on?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    }
  };

  // Upload existing resume handler (preserving existing functionality)
  const handleUploadExistingResume = async (file: File) => {
    if (!file) return;
    setIsUploadingResume(true);
    setUploadNotice(`Reading ${file.name} and extracting content...`);

    try {
      const rawText = await extractDocumentTextInBrowser(file);
      if (!rawText || rawText.trim().length < 30) {
        setUploadNotice('Could not extract readable text from this file. Please ensure it is a text-based PDF or DOCX file.');
        setIsUploadingResume(false);
        return;
      }

      setUploadNotice('Organizing your background with AI Career Assistant...');
      const classified = classifyResumeText(rawText);

      const formatSkillBucket = (val: any) => {
        if (!val) return '';
        if (Array.isArray(val)) return val.join(', ');
        return String(val);
      };

      const currentSkillsObj = Array.isArray(extractedData.skills)
        ? { languages: extractedData.skills.join(', '), frameworks: '', tools: '', competencies: '' }
        : (extractedData.skills || {});

      const extractedSkills = {
        languages: formatSkillBucket(classified.skills?.languages) || currentSkillsObj.languages || '',
        frameworks: formatSkillBucket(classified.skills?.frameworks) || currentSkillsObj.frameworks || '',
        tools: formatSkillBucket(classified.skills?.tools || classified.skills?.databases) || currentSkillsObj.tools || '',
        competencies: formatSkillBucket(classified.skills?.competencies) || currentSkillsObj.competencies || ''
      };

      const mappedData: ResumeData = {
        personal: {
          name: classified.personal?.name || currentUser?.name || extractedData.personal.name || file.name.replace(/\.[^/.]+$/, ''),
          title: classified.personal?.title || extractedData.personal.title || 'Professional',
          email: classified.personal?.email || currentUser?.email || extractedData.personal.email || '',
          phone: classified.personal?.phone || extractedData.personal.phone || '',
          location: classified.personal?.location || extractedData.personal.location || '',
          portfolio: classified.personal?.portfolio || extractedData.personal.portfolio || '',
          linkedin: classified.personal?.linkedin || extractedData.personal.linkedin || '',
          github: classified.personal?.github || extractedData.personal.github || '',
          photoUrl: extractedData.personal.photoUrl
        },
        summary: classified.summary || extractedData.summary || '',
        experience: (classified.experience && classified.experience.length > 0)
          ? classified.experience.map((exp: any) => ({
              company: exp.company || '',
              role: exp.role || '',
              dates: exp.dates || '',
              location: exp.location || '',
              description: exp.description || '',
              technologies: exp.technologies || ''
            }))
          : extractedData.experience,
        education: (classified.education && classified.education.length > 0)
          ? classified.education.map((edu: any) => ({
              school: edu.school || '',
              degree: edu.degree || '',
              year: edu.year || '',
              gpa: edu.gpa,
              coursework: edu.coursework
            }))
          : extractedData.education,
        skills: extractedSkills,
        projects: (classified.projects && classified.projects.length > 0)
          ? classified.projects.map((proj: any) => ({
              title: proj.title || '',
              technologies: proj.technologies || '',
              description: proj.description || '',
              url: proj.url || ''
            }))
          : extractedData.projects,
        certifications: (classified.certifications && classified.certifications.length > 0)
          ? classified.certifications.map((c: any) => typeof c === 'string' ? c : (c.name || c.title || '')).filter(Boolean)
          : extractedData.certifications,
        languages: extractedData.languages || ['English']
      };

      setExtractedData(mappedData);
      setUploadedFileName(file.name);

      setSectionStatuses({
        personal: mappedData.personal.name ? 'ready' : 'in_progress',
        summary: mappedData.summary ? 'ready' : 'in_progress',
        experience: mappedData.experience.length > 0 ? 'ready' : 'not_started',
        education: mappedData.education.length > 0 ? 'ready' : 'not_started',
        projects: mappedData.projects.length > 0 ? 'ready' : 'not_started',
        skills: 'ready',
        certifications: mappedData.certifications.length > 0 ? 'ready' : 'not_started'
      });

      const greeting = `I've imported your background from ${file.name}! I see your experience at ${mappedData.experience[0]?.company || 'your previous role'} and your studies at ${mappedData.education[0]?.school || 'university'}. Let's chat live to refine your impact statements and target your next ideal opportunity.`;
      
      const uploadSysMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: 'system',
        content: `Loaded details from "${file.name}" (${mappedData.experience.length} experiences, ${mappedData.education.length} degrees, ${mappedData.projects.length} projects).`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: greeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, uploadSysMsg, assistantMsg]);
      setUploadNotice(`Extracted: ${mappedData.experience.length} experiences, ${mappedData.education.length} degrees from ${file.name}.`);
      setTimeout(() => setUploadNotice(null), 5000);
    } catch (err) {
      console.error('Error parsing uploaded resume:', err);
      setUploadNotice('Failed to read file. You can still start your live conversation directly.');
      setTimeout(() => setUploadNotice(null), 5000);
    } finally {
      setIsUploadingResume(false);
    }
  };

  // Finalize conversation & open in Resume Studio
  const handleFinalizeAndOpenStudio = async () => {
    setIsFinalizing(true);
    stopLiveVoiceSession();

    try {
      const polishRes = await fetch('/api/ai/resume-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generate_full_resume',
          currentData: extractedData
        })
      });

      const polishJson = await polishRes.json();
      const finalData: ResumeData = polishJson.resumeData || extractedData;

      const resumeTitle = finalData.personal.title 
        ? `${finalData.personal.name || 'AI'} - ${finalData.personal.title} (AI Profile)`
        : `${finalData.personal.name || 'My'} Professional Profile`;

      onFinishAndOpenStudio(finalData, resumeTitle);
    } catch (err) {
      console.warn('Final polish fallback to current extracted state:', err);
      onFinishAndOpenStudio(extractedData, `${extractedData.personal.name || 'AI'} Resume Draft`);
    } finally {
      setIsFinalizing(false);
    }
  };

  // Format section badge helper
  const renderStatusBadge = (status: SectionState) => {
    switch (status) {
      case 'ready':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            Ready for Review
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <Clock className="w-3 h-3 text-amber-600" />
            In Progress
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
            Not Started
          </span>
        );
    }
  };

  // =========================================================================
  // VIEW 1: PRE-SESSION WELCOME (Natural, Conversational, Premium)
  // =========================================================================
  if (!sessionStarted) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 max-w-4xl mx-auto w-full animate-fadeIn">
        {/* Hidden File Input */}
        <input
          type="file"
          ref={uploadFileInputRef}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              handleUploadExistingResume(file);
              e.target.value = '';
            }
          }}
          accept=".pdf,.docx,.txt"
          className="hidden"
        />

        {/* Back Navigation Bar */}
        <div className="w-full flex items-center justify-between mb-8">
          <button
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <Radio className="w-3 h-3 text-rose-500 animate-pulse" />
            <span>AI Career Assistant • Live</span>
          </span>
        </div>

        {/* Main Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-8 sm:p-12 text-center max-w-2xl w-full space-y-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center mx-auto shadow-md shadow-indigo-500/20">
            <Sparkles className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Let's talk about your career.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed font-normal">
              Have a natural conversation with your AI Career Assistant. We'll explore your projects, skills, and goals to build your professional profile in the background.
            </p>
          </div>

          {/* Uploaded File Notice Banner */}
          {uploadedFileName && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-1 animate-fadeIn">
              <div className="flex items-center gap-2 text-xs font-black text-emerald-800">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Loaded details from &ldquo;{uploadedFileName}&rdquo;</span>
              </div>
              <p className="text-[11px] text-emerald-700">
                We've extracted {extractedData.experience.length} experiences and {extractedData.education.length} degrees. Start a conversation below to level up your impact!
              </p>
            </div>
          )}

          {/* Action Buttons: Live Voice or Interactive Text */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto pt-2">
            <button
              onClick={() => handleRequestMicrophone()}
              className="py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mic className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <div className="font-extrabold text-sm flex items-center gap-1.5">
                  <span>Start Conversation</span>
                  <Radio className="w-2.5 h-2.5 text-rose-300 animate-pulse" />
                </div>
                <div className="text-[10px] text-white/80 font-normal">Real-time voice with Gemini Live</div>
              </div>
            </button>

            <button
              onClick={() => {
                setInteractionMode('text');
                setSessionStarted(true);
                const initialGreeting = currentUser?.name
                  ? `Hey ${currentUser.name}! Great to connect with you. What are you currently studying or working on?`
                  : `Hey there! Great to meet you. What are you currently studying or working on?`;
                setMessages([{
                  id: `msg-${Date.now()}`,
                  role: 'assistant',
                  content: initialGreeting,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]);
              }}
              className="py-4 px-6 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200/80 font-bold text-sm transition-all flex items-center justify-center gap-3 active:scale-95 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-slate-200/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageSquare className="w-4 h-4 text-slate-700" />
              </div>
              <div className="text-left">
                <div className="font-extrabold text-sm">Text Conversation</div>
                <div className="text-[10px] text-slate-500 font-normal">Interactive chat mode</div>
              </div>
            </button>
          </div>

          {/* Upload Existing Resume Shortcut */}
          <div className="pt-2 border-t border-slate-100">
            <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100/70 text-indigo-700 flex items-center justify-center shrink-0">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Already have an existing resume?
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Upload your old PDF or DOCX. We'll import your history so you don't start from scratch.
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => uploadFileInputRef.current?.click()}
                disabled={isUploadingResume}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 text-indigo-600 font-extrabold text-xs shadow-2xs hover:border-indigo-300 transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isUploadingResume ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Importing...</span>
                  </>
                ) : (
                  <>
                    <FileUp className="w-3.5 h-3.5" />
                    <span>Upload Resume</span>
                  </>
                )}
              </button>
            </div>
            {uploadNotice && (
              <p className="text-[11px] text-indigo-600 font-medium mt-2 animate-fadeIn text-center">
                {uploadNotice}
              </p>
            )}
          </div>

          {/* Subtext Features */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              Real-time Gemini Live audio
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              Telugu/Hindi mixed speech friendly
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              Zero invented facts
            </span>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: ACTIVE CONVERSATION WORKSPACE
  // =========================================================================
  return (
    <div className="flex-1 flex flex-col h-full bg-[#f8fafc] overflow-hidden">
      {/* Hidden File Input for in-session upload */}
      <input
        type="file"
        ref={uploadFileInputRef}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            handleUploadExistingResume(file);
            e.target.value = '';
          }
        }}
        accept=".pdf,.docx,.txt"
        className="hidden"
      />

      {/* Top Header Bar */}
      <header className="h-14 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              stopLiveVoiceSession();
              onBackToDashboard();
            }}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 font-display flex items-center gap-1.5">
                <span>AI Career Assistant</span>
                {interactionMode === 'voice' && connectionStatus === 'connected' && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">
                    <Radio className="w-2.5 h-2.5 text-rose-600 animate-pulse" />
                    Live
                  </span>
                )}
              </h2>

              <span className="text-[11px] font-mono font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                {formatDuration(sessionDurationSeconds)}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              {isExtracting ? 'Updating your profile in the background...' : 'Building your professional profile through natural conversation'}
            </p>
          </div>
        </div>

        {/* Action Controls & Finish Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200/80">
            <button
              onClick={() => {
                if (interactionMode !== 'voice') {
                  handleRequestMicrophone();
                }
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                interactionMode === 'voice' 
                  ? 'bg-white text-indigo-700 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Voice</span>
            </button>
            <button
              onClick={() => {
                if (interactionMode !== 'text') {
                  setInteractionMode('text');
                  stopLiveVoiceSession();
                }
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                interactionMode === 'text' 
                  ? 'bg-white text-indigo-700 shadow-xs' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Text</span>
            </button>
          </div>

          {/* Finish & Review Button */}
          <button
            onClick={handleFinalizeAndOpenStudio}
            disabled={isFinalizing}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-xs shadow-xs hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {isFinalizing ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Polishing Profile...</span>
              </>
            ) : (
              <>
                <span>Review Your Information</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Tab Switcher (< lg) */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-3 py-1.5 flex items-center justify-around text-xs font-bold text-slate-600">
        <button
          onClick={() => setSelectedMobileTab('conversation')}
          className={`py-1 px-3 rounded-lg flex items-center gap-1.5 ${
            selectedMobileTab === 'conversation' ? 'bg-indigo-50 text-indigo-700' : ''
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Conversation</span>
        </button>
        <button
          onClick={() => setSelectedMobileTab('profile')}
          className={`py-1 px-3 rounded-lg flex items-center gap-1.5 ${
            selectedMobileTab === 'profile' ? 'bg-indigo-50 text-indigo-700' : ''
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Your Profile ({extractedData.experience.length + extractedData.projects.length})</span>
        </button>
        <button
          onClick={() => setSelectedMobileTab('score')}
          className={`py-1 px-3 rounded-lg flex items-center gap-1.5 ${
            selectedMobileTab === 'score' ? 'bg-indigo-50 text-indigo-700' : ''
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Profile Quality ({liveAtsScore.overallScore}%)</span>
        </button>
      </div>

      {/* Main Two-Column Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* ================================================================= */}
        {/* LEFT COLUMN: Conversational Interface (Live Voice & Chat)         */}
        {/* ================================================================= */}
        <div className={`flex-1 flex flex-col bg-white border-r border-slate-200 min-w-0 ${
          selectedMobileTab !== 'conversation' ? 'hidden lg:flex' : 'flex'
        }`}>
          {/* Conversation Transcript Stream */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.map((m) => {
              if (m.role === 'system') {
                return (
                  <div key={m.id} className="flex justify-center my-2 animate-fadeIn">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/90 shadow-2xs">
                      <FileUp className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{m.content}</span>
                    </span>
                  </div>
                );
              }
              const isAssistant = m.role === 'assistant';
              return (
                <div
                  key={m.id}
                  className={`flex items-start gap-3 max-w-2xl ${
                    isAssistant ? 'mr-auto' : 'ml-auto flex-row-reverse'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                    isAssistant 
                      ? 'bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white shadow-xs' 
                      : 'bg-slate-200 text-slate-700'
                  }`}>
                    {isAssistant ? <Sparkles className="w-4 h-4" /> : 'You'}
                  </div>

                  <div className="space-y-1">
                    <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isAssistant
                        ? 'bg-slate-50 border border-slate-200/80 text-slate-800 rounded-tl-xs'
                        : 'bg-indigo-600 text-white rounded-tr-xs shadow-xs'
                    }`}>
                      {m.content}
                    </div>
                    <div className={`text-[10px] text-slate-400 px-1 ${!isAssistant ? 'text-right' : ''}`}>
                      {m.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* AI Thinking Indicator */}
            {voiceActivity === 'thinking' && (
              <div className="flex items-start gap-3 max-w-2xl mr-auto animate-pulse">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 rounded-tl-xs flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce delay-150" />
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce delay-300" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Live Voice Activity Banner (Active Voice Mode) */}
          {interactionMode === 'voice' && (
            <div className="p-4 bg-indigo-50/70 border-t border-indigo-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    voiceActivity === 'listening' 
                      ? 'bg-emerald-500 text-white ring-4 ring-emerald-200 animate-pulse' 
                      : voiceActivity === 'speaking'
                      ? 'bg-indigo-600 text-white ring-4 ring-indigo-200'
                      : voiceActivity === 'thinking'
                      ? 'bg-amber-500 text-white ring-4 ring-amber-200'
                      : 'bg-slate-300 text-slate-600'
                  }`}>
                    {!isMicPaused ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                  </div>

                  {/* Realtime Waveform Level Meter */}
                  {!isMicPaused && (
                    <div className="flex items-center gap-1 h-6 px-2 py-1 rounded-lg bg-white/90 border border-slate-200 shadow-2xs" title={`Audio input level: ${audioLevel}%`}>
                      <span className="w-1 rounded-full bg-emerald-500 transition-all duration-75" style={{ height: `${Math.max(4, Math.min(20, (audioLevel / 100) * 20))}px` }} />
                      <span className="w-1 rounded-full bg-emerald-500 transition-all duration-75" style={{ height: `${Math.max(4, Math.min(22, (audioLevel / 100) * 22 + 3))}px` }} />
                      <span className="w-1 rounded-full bg-emerald-500 transition-all duration-75" style={{ height: `${Math.max(4, Math.min(24, (audioLevel / 100) * 24 + 4))}px` }} />
                      <span className="w-1 rounded-full bg-emerald-500 transition-all duration-75" style={{ height: `${Math.max(4, Math.min(20, (audioLevel / 100) * 18 + 2))}px` }} />
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span>
                      {isMicPaused && 'Microphone Paused'}
                      {!isMicPaused && voiceActivity === 'listening' && 'Listening to you... (Speak naturally)'}
                      {!isMicPaused && voiceActivity === 'speaking' && 'AI Assistant speaking...'}
                      {!isMicPaused && voiceActivity === 'thinking' && 'Processing your response...'}
                      {!isMicPaused && voiceActivity === 'idle' && 'Standby'}
                    </span>
                    {connectionStatus === 'connected' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                        Gemini Live
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Feel free to speak, interrupt anytime, or say &ldquo;skip&rdquo;.
                  </p>
                </div>
              </div>

              {/* Real-time Voice Controls */}
              <div className="flex items-center gap-2">
                {/* Interrupt Barge-in Button */}
                {voiceActivity === 'speaking' && (
                  <button
                    onClick={handleInterruptAi}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer animate-fadeIn"
                    title="Interrupt AI Assistant"
                  >
                    <HandMetal className="w-3.5 h-3.5" />
                    <span>Interrupt</span>
                  </button>
                )}

                {/* Pause/Resume Mic */}
                <button
                  onClick={handleToggleMicPause}
                  className={`p-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                    isMicPaused 
                      ? 'bg-amber-50 border-amber-200 text-amber-700' 
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                  title={isMicPaused ? 'Resume Listening' : 'Pause Listening'}
                >
                  {isMicPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>

                {/* Mute AI Speaker */}
                <button
                  onClick={handleToggleMute}
                  className={`p-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                    isMuted 
                      ? 'bg-rose-50 border-rose-200 text-rose-700' 
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                  title={isMuted ? 'Unmute Assistant' : 'Mute Assistant'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                {/* Voice Persona Selector */}
                <select
                  value={voicePersona}
                  onChange={(e) => setVoicePersona(e.target.value as VoicePersona)}
                  className="px-2 py-1.5 rounded-xl bg-white border border-slate-200 text-[11px] font-bold text-slate-700 outline-none cursor-pointer hover:bg-slate-50 transition-all shadow-2xs"
                  title="Select AI Voice"
                >
                  <option value="Aoede">🎙️ Aoede (Natural Warm)</option>
                  <option value="Kore">🎙️ Kore (Executive Female)</option>
                  <option value="Puck">🎙️ Puck (Natural Male)</option>
                  <option value="Charon">🎙️ Charon (Deep Male)</option>
                  <option value="Fenrir">🎙️ Fenrir (Expressive)</option>
                </select>

                <button
                  onClick={stopLiveVoiceSession}
                  className="px-3 py-2 rounded-xl bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="End Voice Session"
                >
                  <PhoneOff className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">End Voice</span>
                </button>
              </div>
            </div>
          )}

          {/* Voice Error Notice */}
          {voiceError && (
            <div className="px-4 py-2 bg-rose-50 border-t border-rose-200 text-xs text-rose-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{voiceError}</span>
              </div>
              <button onClick={() => setVoiceError(null)} className="text-rose-500 hover:text-rose-800">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Chat Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 sm:p-4 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={interactionMode === 'voice' ? "You can also type your answer here..." : "Type your answer or topic (e.g. 'I built a React and Supabase portal...')..."}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none transition-all placeholder:text-slate-400"
            />

            <button
              type="submit"
              disabled={!textInput.trim() || isAiResponding}
              className="p-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white disabled:opacity-40 transition-all cursor-pointer shrink-0 shadow-xs"
              title="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* ================================================================= */}
        {/* RIGHT COLUMN: Live Professional Profile Panel                     */}
        {/* ================================================================= */}
        <div className={`w-full lg:w-96 xl:w-[420px] bg-slate-50 flex flex-col overflow-y-auto p-4 sm:p-5 space-y-5 shrink-0 ${
          selectedMobileTab === 'conversation' ? 'hidden lg:flex' : 'flex'
        }`}>
          {/* Header Status */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <h3 className="text-xs sm:text-sm font-black text-slate-900 font-display">
                Your Professional Profile
              </h3>
              <p className="text-[11px] text-slate-500">
                Updating automatically as you chat
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {isExtracting ? (
                <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  Syncing
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  <Check className="w-3 h-3" />
                  Live
                </span>
              )}
            </div>
          </div>

          {/* Section Progress Overview Bar */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Profile Completion</span>
              <span className="text-indigo-600 font-black">{liveAtsScore.completenessScore}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, liveAtsScore.completenessScore)}%` }}
              />
            </div>

            {/* Checklist of Section Badges */}
            <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span className="font-semibold text-slate-600">Personal Info</span>
                {renderStatusBadge(sectionStatuses.personal)}
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span className="font-semibold text-slate-600">Education</span>
                {renderStatusBadge(sectionStatuses.education)}
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span className="font-semibold text-slate-600">Experience</span>
                {renderStatusBadge(sectionStatuses.experience)}
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span className="font-semibold text-slate-600">Projects</span>
                {renderStatusBadge(sectionStatuses.projects)}
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span className="font-semibold text-slate-600">Skills</span>
                {renderStatusBadge(sectionStatuses.skills)}
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span className="font-semibold text-slate-600">Summary</span>
                {renderStatusBadge(sectionStatuses.summary)}
              </div>
            </div>
          </div>

          {/* SECTION 1: Personal Info */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-600" />
                Target Identity
              </span>
              {renderStatusBadge(sectionStatuses.personal)}
            </div>

            <div className="text-xs space-y-1 pt-1">
              <div className="font-bold text-slate-900 text-sm">
                {extractedData.personal.name || <span className="text-slate-400 italic">Name pending...</span>}
              </div>
              <div className="text-indigo-600 font-semibold text-xs">
                {extractedData.personal.title || <span className="text-slate-400 italic font-normal">Target role pending...</span>}
              </div>
              <div className="text-slate-500 text-[11px] flex flex-wrap gap-2 pt-0.5">
                {extractedData.personal.email && <span>{extractedData.personal.email}</span>}
                {extractedData.personal.phone && <span>• {extractedData.personal.phone}</span>}
                {extractedData.personal.location && <span>• {extractedData.personal.location}</span>}
              </div>
            </div>
          </div>

          {/* SECTION 2: Work Experience */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
                Experience ({extractedData.experience.length})
              </span>
              {renderStatusBadge(sectionStatuses.experience)}
            </div>

            {extractedData.experience.length === 0 ? (
              <p className="text-xs text-slate-400 italic pt-1">
                No work experience recorded yet. Mention your past or present roles naturally!
              </p>
            ) : (
              <div className="space-y-3 pt-1">
                {extractedData.experience.map((exp, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs space-y-1">
                    <div className="font-bold text-slate-900">{exp.role} @ {exp.company}</div>
                    <div className="text-[10px] text-slate-500 font-medium">{exp.dates} {exp.location ? `• ${exp.location}` : ''}</div>
                    <p className="text-[11px] text-slate-700 leading-relaxed line-clamp-3">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SECTION 3: Projects */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-indigo-600" />
                Key Projects ({extractedData.projects.length})
              </span>
              {renderStatusBadge(sectionStatuses.projects)}
            </div>

            {extractedData.projects.length === 0 ? (
              <p className="text-xs text-slate-400 italic pt-1">
                No projects added yet. Tell the AI about any apps, websites, or research you've built.
              </p>
            ) : (
              <div className="space-y-3 pt-1">
                {extractedData.projects.map((proj, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs space-y-1">
                    <div className="font-bold text-slate-900">{proj.title}</div>
                    {proj.technologies && (
                      <div className="text-[10px] font-mono text-indigo-600">{proj.technologies}</div>
                    )}
                    <p className="text-[11px] text-slate-700 leading-relaxed line-clamp-2">
                      {proj.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SECTION 4: Education */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                Education ({extractedData.education.length})
              </span>
              {renderStatusBadge(sectionStatuses.education)}
            </div>

            {extractedData.education.length === 0 ? (
              <p className="text-xs text-slate-400 italic pt-1">
                No degrees recorded yet. Share your degree and college naturally.
              </p>
            ) : (
              <div className="space-y-2 pt-1">
                {extractedData.education.map((edu, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
                    <div className="font-bold text-slate-900">{edu.degree}</div>
                    <div className="text-[11px] text-slate-600">{edu.school} • {edu.year}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ATS Quality Score Card */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <h4 className="text-xs font-black text-slate-900">ATS Quality Score</h4>
              </div>
              <span className="text-sm font-black text-emerald-600">{liveAtsScore.overallScore}/100</span>
            </div>

            <div className="space-y-2 text-[11px]">
              <div className="flex items-center justify-between text-slate-600">
                <span>ATS Readability</span>
                <span className="font-bold text-slate-900">{liveAtsScore.parsabilityScore}%</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Content Completeness</span>
                <span className="font-bold text-slate-900">{liveAtsScore.completenessScore}%</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Action Impact (X-Y-Z)</span>
                <span className="font-bold text-slate-900">{liveAtsScore.impactScore}%</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span>Skill Keyword Coverage</span>
                <span className="font-bold text-slate-900">{liveAtsScore.skillsScore}%</span>
              </div>
            </div>
          </div>

          {/* Bottom Action: Finish Conversation */}
          <div className="pt-2">
            <button
              onClick={handleFinalizeAndOpenStudio}
              disabled={isFinalizing}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>Finish Conversation & Open in Resume Studio</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
