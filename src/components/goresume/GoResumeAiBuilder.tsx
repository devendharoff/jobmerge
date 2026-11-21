'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Mic, MicOff, Send, Sparkles, ArrowRight, ArrowLeft, RefreshCw, 
  CheckCircle2, Clock, AlertCircle, FileText, ChevronRight, Edit3, 
  Trash2, Plus, Check, ShieldCheck, X, Volume2, VolumeX, Eye, 
  Award, Briefcase, GraduationCap, Code, Layers, MessageSquare, 
  Radio, PhoneOff, Terminal, Sparkle, UploadCloud, FileUp
} from 'lucide-react';
import { ResumeData } from './GoResumeTemplateRenderer';
import { SavedResume } from './GoResumeDashboard';
import { computeAtsScore, AtsScoreResult } from './GoResumeAtsChecker';
import { GORESUME_TEMPLATES_CATALOG, findTemplate, GoResumeTemplate } from '../../data/goresumeTemplates';
import { extractDocumentTextInBrowser } from '../../utils/browserDocumentExtractor';
import { classifyResumeText } from '../../utils/resumeClassifier';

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
  // 1. Core State
  const [sessionStarted, setSessionStarted] = useState<boolean>(false);
  const [interactionMode, setInteractionMode] = useState<'voice' | 'text'>('text');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [textInput, setTextInput] = useState('');
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [selectedMobileTab, setSelectedMobileTab] = useState<'interview' | 'extracted' | 'score'>('interview');
  
  // 2. Extracted Data State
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

  // 3. Voice & Microphone Engine State
  const [isMicActive, setIsMicActive] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [micError, setMicError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isMicPermissionModalOpen, setIsMicPermissionModalOpen] = useState<boolean>(false);
  const [micPermissionState, setMicPermissionState] = useState<'prompt' | 'granted' | 'denied' | 'requesting'>('prompt');
  const [pendingVoiceGreeting, setPendingVoiceGreeting] = useState<string | null>(null);
  const [selectedVoicePersona, setSelectedVoicePersona] = useState<'kore' | 'puck' | 'aoede'>('kore');

  // References
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const speechRecognitionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speechWatchdogRef = useRef<any>(null);

  // 4. Old / Existing Resume Upload & Extraction State
  const [isUploadingResume, setIsUploadingResume] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const uploadFileInputRef = useRef<HTMLInputElement>(null);

  // Check initial microphone permission state if supported by browser
  useEffect(() => {
    if (typeof window !== 'undefined' && navigator?.permissions?.query) {
      navigator.permissions.query({ name: 'microphone' as any })
        .then((status) => {
          setMicPermissionState(status.state as any);
          status.onchange = () => {
            setMicPermissionState(status.state as any);
            if (status.state === 'denied') {
              setIsMicActive(false);
              setVoiceStatus('idle');
            }
          };
        })
        .catch(() => {
          // Graceful fallback for browsers without microphone query permission support
        });
    }
  }, []);

  // Default reference template for ATS scoring (Auckland - Single Column ATS standard)
  const referenceTemplate: GoResumeTemplate = useMemo(() => {
    return findTemplate('auckland') || GORESUME_TEMPLATES_CATALOG[0];
  }, []);

  // Compute live ATS score based on current extracted data
  const liveAtsScore: AtsScoreResult = useMemo(() => {
    return computeAtsScore(extractedData, referenceTemplate);
  }, [extractedData, referenceTemplate]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiResponding]);

  // Clean up audio on unmount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }
    return () => {
      stopVoiceSession();
      if (synthRef.current?.speaking) {
        synthRef.current.cancel();
      }
    };
  }, []);

  // 4. Old / Existing Resume Upload & Structured Extraction
  const handleUploadExistingResume = async (file: File) => {
    if (!file) return;
    setIsUploadingResume(true);
    setUploadNotice(`Reading ${file.name} and extracting content...`);

    try {
      const rawText = await extractDocumentTextInBrowser(file);
      if (!rawText || rawText.trim().length < 30) {
        setUploadNotice('Could not extract readable text from this file. Please ensure it is a text-based PDF, DOCX, or TXT file.');
        setIsUploadingResume(false);
        return;
      }

      setUploadNotice('Parsing work history, education, and skills with AI engine...');
      await new Promise(r => setTimeout(r, 60));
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
          ? classified.experience.map((exp: any, idx: number) => ({
              company: exp.company || '',
              role: exp.role || '',
              dates: exp.dates || '',
              location: exp.location || '',
              description: exp.description || '',
              technologies: exp.technologies || ''
            }))
          : extractedData.experience,
        education: (classified.education && classified.education.length > 0)
          ? classified.education.map((edu: any, idx: number) => ({
              school: edu.school || '',
              degree: edu.degree || '',
              year: edu.year || '',
              gpa: edu.gpa,
              coursework: edu.coursework
            }))
          : extractedData.education,
        skills: extractedSkills,
        projects: (classified.projects && classified.projects.length > 0)
          ? classified.projects.map((proj: any, idx: number) => ({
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
      const hasSkills = Array.isArray(mappedData.skills)
        ? mappedData.skills.length > 0
        : Boolean(mappedData.skills?.languages || mappedData.skills?.frameworks || mappedData.skills?.tools || mappedData.skills?.competencies);

      setSectionStatuses({
        personal: mappedData.personal.name ? 'ready' : 'in_progress',
        summary: mappedData.summary ? 'ready' : 'in_progress',
        experience: mappedData.experience.length > 0 ? 'ready' : 'not_started',
        education: mappedData.education.length > 0 ? 'ready' : 'not_started',
        projects: mappedData.projects.length > 0 ? 'ready' : 'not_started',
        skills: hasSkills ? 'ready' : 'not_started',
        certifications: mappedData.certifications.length > 0 ? 'ready' : 'not_started'
      });

      const expCount = mappedData.experience.length;
      const eduCount = mappedData.education.length;
      const projCount = mappedData.projects.length;
      const topRole = mappedData.experience[0]?.role || mappedData.personal.title || 'your background';
      const topCompany = mappedData.experience[0]?.company || '';

      const aiIntroGreeting = `I've extracted your background from ${file.name}! I see your experience as ${topRole}${topCompany ? ` at ${topCompany}` : ''}, and education at ${mappedData.education[0]?.school || 'university'}. Let's go live to refine your impact bullets with Google's X-Y-Z formula, fill in any missing details, and optimize for your target role. What specific job or company are you aiming for next?`;

      if (sessionStarted) {
        const systemMsg: ChatMessage = {
          id: `msg-${Date.now()}`,
          role: 'system',
          content: `Extracted data from "${file.name}" (${expCount} experiences, ${eduCount} degrees, ${projCount} projects loaded).`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        const assistantMsg: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          role: 'assistant',
          content: aiIntroGreeting,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, systemMsg, assistantMsg]);

        if (interactionMode === 'voice') {
          speakAiResponse(aiIntroGreeting);
        }
      } else {
        setPendingVoiceGreeting(aiIntroGreeting);
      }

      setUploadNotice(`Extracted: ${expCount} experiences, ${eduCount} degrees, ${projCount} projects from ${file.name}.`);
      setTimeout(() => setUploadNotice(null), 5000);
    } catch (err: any) {
      console.error('Error extracting uploaded resume:', err);
      setUploadNotice('Failed to parse uploaded resume. You can still Go Live to share your experience conversationally.');
      setTimeout(() => setUploadNotice(null), 5000);
    } finally {
      setIsUploadingResume(false);
    }
  };

  // 5. Start Session Handlers with Direct Native User-Gesture Permission Request
  const handleStartSession = (mode: 'voice' | 'text') => {
    const initialGreeting = pendingVoiceGreeting || (currentUser?.name 
      ? `Hi ${currentUser.name}! I'm your JobMerge AI resume assistant. Let's go live to build an exceptional, ATS-optimized resume together. To kick off, what is your primary career target or the role you are aiming for?`
      : `Hello! I'm your JobMerge AI resume assistant. Let's go live to turn your real-world background into a high-impact, ATS-friendly resume. What is your name and the role or field you're targeting?`);

    if (mode === 'voice') {
      setPendingVoiceGreeting(initialGreeting);
      handleGrantMicrophonePermission(initialGreeting);
      return;
    }

    setSessionStarted(true);
    setInteractionMode('text');
    const welcomeMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: initialGreeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([welcomeMsg]);
  };

  // Switch to voice mode from header
  const handleSwitchToVoice = () => {
    if (isMicActive && interactionMode === 'voice') return;
    handleGrantMicrophonePermission();
  };

  // Request & grant microphone access handler
  const handleGrantMicrophonePermission = async (greetingOverride?: string) => {
    setMicPermissionState('requesting');
    setMicError(null);
    try {
      if (typeof window === 'undefined' || !navigator?.mediaDevices?.getUserMedia) {
        throw new Error('Microphone API is not supported or accessible in this browser context (requires HTTPS or localhost).');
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

      if (!sessionStarted) {
        setSessionStarted(true);
      }
      setInteractionMode('voice');

      const greeting = greetingOverride || pendingVoiceGreeting || (currentUser?.name 
        ? `Hi ${currentUser.name}! I'm your JobMerge AI resume assistant. Let's go live to build an exceptional, ATS-optimized resume together. To kick off, what is your primary career target or the role you are aiming for?`
        : `Hello! I'm your JobMerge AI resume assistant. Let's go live to turn your real-world background into a high-impact, ATS-friendly resume. What is your name and the role or field you're targeting?`);

      if (messages.length === 0) {
        const welcomeMsg: ChatMessage = {
          id: `msg-${Date.now()}`,
          role: 'assistant',
          content: greeting,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages([welcomeMsg]);
      }
      startVoiceSession(greeting, stream);
    } catch (err: any) {
      console.warn('Microphone permission request was denied or failed:', err);
      setMicPermissionState('denied');
      setMicError(err.message || 'Microphone access was denied. You can enable it in your browser URL bar or continue with Text Mode.');
      setIsMicPermissionModalOpen(true);
    }
  };

  // Fallback to text mode from permission dialog
  const handleFallbackToTextMode = () => {
    setIsMicPermissionModalOpen(false);
    if (!sessionStarted) {
      setSessionStarted(true);
      const greeting = pendingVoiceGreeting || (currentUser?.name 
        ? `Hi ${currentUser.name}! I'm your JobMerge AI resume interviewer. Let's build an exceptional, ATS-optimized resume together. To kick off, what is your primary career target or the role you are aiming for?`
        : `Hello! I'm your JobMerge AI resume interviewer. I'm here to turn your real-world background into a high-impact, ATS-friendly resume. What is your name and the role or field you're targeting?`);
      const welcomeMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: greeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([welcomeMsg]);
    }
    setInteractionMode('text');
  };

  // 5. Fluent Speech Synthesis with Chrome GC Protection and Auto-Recovery Watchdog
  const speakAiResponse = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceStatus('listening');
      if (isMicActive) startListeningLoop();
      return;
    }

    if (isMuted) {
      setVoiceStatus('listening');
      if (isMicActive) startListeningLoop();
      return;
    }

    try {
      // Clear any pending watchdog
      if (speechWatchdogRef.current) {
        clearTimeout(speechWatchdogRef.current);
        speechWatchdogRef.current = null;
      }

      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const utterance = new SpeechSynthesisUtterance(text);
      activeUtteranceRef.current = utterance;
      // Retain utterance on window to prevent Chrome V8 garbage-collection freeze
      (window as any).__activeUtterance = utterance;

      utterance.rate = 1.0; // Human-paced, calm, clear cadence
      utterance.pitch = 1.0;

      // Select high-fluency neural voice
      const voices = window.speechSynthesis.getVoices() || [];
      let fluentVoice: SpeechSynthesisVoice | undefined;

      if (selectedVoicePersona === 'puck') {
        // Natural male voice (Guy / David / George / Natural)
        fluentVoice = voices.find(v => (v.name.includes('Guy') || v.name.includes('David') || v.name.includes('George') || v.name.includes('Natural')) && v.lang.startsWith('en'));
      } else if (selectedVoicePersona === 'aoede') {
        // Warm international voice
        fluentVoice = voices.find(v => (v.name.includes('Aria') || v.name.includes('Google') || v.name.includes('Sonia') || v.name.includes('Neerja')) && v.lang.startsWith('en'));
      } else {
        // Default Kore (Natural female executive voice)
        fluentVoice = voices.find(v => (v.name.includes('Jenny') || v.name.includes('Google US English') || v.name.includes('Samantha') || v.name.includes('Natural') || v.name.includes('Zira')) && v.lang.startsWith('en'));
      }

      if (!fluentVoice) {
        fluentVoice = voices.find(v => v.lang.startsWith('en'));
      }
      if (fluentVoice) {
        utterance.voice = fluentVoice;
      }

      const finishSpeakingAndListen = () => {
        if (speechWatchdogRef.current) {
          clearTimeout(speechWatchdogRef.current);
          speechWatchdogRef.current = null;
        }
        activeUtteranceRef.current = null;
        (window as any).__activeUtterance = null;
        setVoiceStatus('listening');
        if (isMicActive) {
          startListeningLoop();
        }
      };

      utterance.onstart = () => {
        setVoiceStatus('speaking');
      };

      utterance.onend = finishSpeakingAndListen;
      utterance.onerror = (e) => {
        console.warn('Speech playback error, auto-recovering:', e);
        finishSpeakingAndListen();
      };

      // Watchdog Timer: Guarantees that if the browser drops onend, the microphone listener ALWAYS recovers
      const estimatedWords = text.trim().split(/\s+/).length;
      const expectedDurationMs = Math.max(3000, Math.min(30000, (estimatedWords / 2.2) * 1000 + 2000));
      speechWatchdogRef.current = setTimeout(() => {
        finishSpeakingAndListen();
      }, expectedDurationMs);

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('Speech playback failed, recovering listener:', err);
      setVoiceStatus('listening');
      if (isMicActive) startListeningLoop();
    }
  };

  // 6. Voice Recognition Listener Loop with Resilient Auto-Recovery
  const startListeningLoop = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicError('Speech recognition is not supported in this browser. Please use Google Chrome, Edge, or switch to Text Mode.');
      setInteractionMode('text');
      return;
    }

    try {
      if (speechRecognitionRef.current) {
        try { speechRecognitionRef.current.abort(); } catch (e) {}
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setVoiceStatus('listening');
        setMicError(null);
      };

      recognition.onresult = (event: any) => {
        const lastResultIndex = event.results.length - 1;
        const transcript = event.results[lastResultIndex]?.[0]?.transcript;
        if (transcript && transcript.trim()) {
          handleSendMessage(transcript.trim());
        }
      };

      recognition.onerror = (event: any) => {
        if (event.error !== 'no-speech') {
          console.warn('Speech recognition error:', event.error);
        }
        if (isMicActive && voiceStatus !== 'speaking' && !isAiResponding) {
          try { recognition.start(); } catch (e) {}
        }
      };

      recognition.onend = () => {
        if (isMicActive && voiceStatus !== 'speaking' && !isAiResponding) {
          // Re-arm listener smoothly so session never stays frozen
          try { recognition.start(); } catch (e) {}
        }
      };

      speechRecognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.warn('Error starting speech recognition:', err);
      setMicError('Could not start microphone listener. Check browser permissions.');
    }
  };

  // 7. Voice Session Control
  const startVoiceSession = async (initialGreeting?: string, existingStream?: MediaStream) => {
    try {
      setMicError(null);
      // Use existing granted stream or request fresh active mic stream with optimal audio constraints
      let stream = existingStream;
      if (!stream || !stream.active || stream.getAudioTracks().length === 0 || stream.getAudioTracks()[0].readyState === 'ended') {
        stream = await navigator.mediaDevices.getUserMedia({ 
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          } 
        });
      }

      // Ensure all tracks are active and unmuted
      stream.getAudioTracks().forEach(track => {
        track.enabled = true;
      });

      mediaStreamRef.current = stream;
      setIsMicActive(true);
      setMicPermissionState('granted');
      setVoiceStatus(initialGreeting ? 'speaking' : 'listening');

      // Setup Web Audio graph and resume AudioContext so browser OS device and tab indicator activate
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      // Resume context if suspended so browser actively pulls audio
      if (ctx.state === 'suspended') {
        await ctx.resume().catch(() => {});
      }

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.5;
      source.connect(analyser);
      analyserRef.current = analyser;

      // CRITICAL FOR BROWSER ACTIVE MIC INDICATOR:
      // Connecting through a silent gain node to destination forces the browser audio pipeline 
      // to actively read from the microphone without acoustic feedback, ensuring the browser tab 
      // displays the active red recording badge and address bar microphone icon.
      const silentGain = ctx.createGain();
      silentGain.gain.value = 0;
      source.connect(silentGain);
      silentGain.connect(ctx.destination);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const updateLevel = () => {
        if (!mediaStreamRef.current || !analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const avg = sum / bufferLength;
        const normalized = Math.min(100, Math.round((avg / 255) * 130));
        setAudioLevel(normalized);
        animationFrameRef.current = requestAnimationFrame(updateLevel);
      };
      updateLevel();

      if (initialGreeting) {
        speakAiResponse(initialGreeting);
      } else {
        startListeningLoop();
      }
    } catch (err: any) {
      console.error('Microphone access denied or error:', err);
      setMicError('Microphone permission was denied. Please allow microphone access or switch to Text Mode.');
      setIsMicActive(false);
      setInteractionMode('text');
    }
  };

  const stopVoiceSession = () => {
    setIsMicActive(false);
    setVoiceStatus('idle');
    setAudioLevel(0);
    if (speechRecognitionRef.current) {
      try { speechRecognitionRef.current.abort(); } catch (e) {}
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      try { audioContextRef.current.close(); } catch (e) {}
      audioContextRef.current = null;
    }
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      } catch (e) {}
      mediaStreamRef.current = null;
    }
    if (synthRef.current?.speaking) {
      synthRef.current.cancel();
    }
  };

  // 8. Core Message Dispatch & Continuous Extraction
  const handleSendMessage = async (textToSend?: string) => {
    const content = (textToSend || textInput).trim();
    if (!content || isAiResponding) return;

    setTextInput('');

    // Pause mic listening while AI processes
    if (speechRecognitionRef.current) {
      try { speechRecognitionRef.current.abort(); } catch (e) {}
    }

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsAiResponding(true);
    setVoiceStatus('thinking');

    try {
      setIsExtracting(true);
      // Single unified turn: conversational response + live fact extraction + incremental resume building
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

      const interviewData = await interviewRes.json();
      const aiReply = interviewData.reply || "Got that! Could you tell me a little more about your key projects or responsibilities?";

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsAiResponding(false);

      // Instantly update extracted resume data and section statuses from this turn
      if (interviewData.extractedData) {
        const d = interviewData.extractedData;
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
      }

      if (interviewData.sectionStatus) {
        setSectionStatuses(interviewData.sectionStatus);
      }

      setIsExtracting(false);

      if (interactionMode === 'voice') {
        speakAiResponse(aiReply);
      } else {
        setVoiceStatus('idle');
      }

    } catch (err) {
      console.error('Error during AI interview interaction:', err);
      setIsAiResponding(false);
      setIsExtracting(false);
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: "I heard you, but had a brief connection pause. Could you tell me a little more about your key projects or target role?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
      if (interactionMode === 'voice') {
        speakAiResponse(errorMsg.content);
      } else {
        setVoiceStatus('idle');
      }
    }
  };

  // Background Structured Information Extraction (optional refresh)
  const triggerExtraction = async (currentHistory: ChatMessage[]) => {
    setIsExtracting(true);
    try {
      const extRes = await fetch('/api/ai/resume-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'interview',
          messages: currentHistory,
          currentData: extractedData
        })
      });

      const extJson = await extRes.json();
      if (extJson.success && extJson.extractedData) {
        const d = extJson.extractedData;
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

        if (extJson.sectionStatus) {
          setSectionStatuses(extJson.sectionStatus);
        }
      }
    } catch (err) {
      console.warn('Extraction background sync failed:', err);
    } finally {
      setIsExtracting(false);
    }
  };

  // 9. Finalize and Handoff to Resume Studio
  const handleFinalizeAndOpenStudio = async () => {
    setIsFinalizing(true);
    stopVoiceSession();

    try {
      // 1. Run final Google X-Y-Z and summary enhancement pass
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
        ? `${finalData.personal.name || 'AI'} - ${finalData.personal.title} (AI Draft)`
        : `${finalData.personal.name || 'My'} AI Resume Draft`;

      onFinishAndOpenStudio(finalData, resumeTitle);
    } catch (err) {
      console.warn('Final polish fallback to current extracted state:', err);
      onFinishAndOpenStudio(extractedData, `${extractedData.personal.name || 'AI'} Resume Draft`);
    } finally {
      setIsFinalizing(false);
    }
  };

  // Helper to format section state badge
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
  // VIEW: MICROPHONE PERMISSION REQUEST MODAL
  // =========================================================================
  const renderMicPermissionModal = () => {
    if (!isMicPermissionModalOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
        <div 
          role="dialog"
          aria-labelledby="mic-modal-title"
          className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-6 sm:p-8 max-w-lg w-full space-y-6 relative animate-scaleUp"
        >
          {/* Close button */}
          <button
            onClick={handleFallbackToTextMode}
            className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Close dialog"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header Icon & Titles */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0 text-indigo-600">
              <Mic className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h3 id="mic-modal-title" className="text-lg font-extrabold text-slate-900 font-display">
                Allow Microphone Access
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                JobMerge requires microphone access to conduct your real-time conversational resume interview.
              </p>
            </div>
          </div>

          {/* Value and Privacy Points */}
          <div className="space-y-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
            <div className="flex items-start gap-2.5 text-slate-700">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Hands-Free Speech Interaction:</strong> Speak naturally as the AI interviewer asks you targeted questions.</span>
            </div>
            <div className="flex items-start gap-2.5 text-slate-700">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Real-time Extraction:</strong> Your spoken words are transcribed and organized into resume sections live.</span>
            </div>
            <div className="flex items-start gap-2.5 text-slate-700">
              <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <span><strong>Private &amp; Secure:</strong> No continuous raw audio files are stored or sold. You can mute or stop anytime.</span>
            </div>
          </div>

          {/* Denied / Blocked Warning Instructions */}
          {micPermissionState === 'denied' && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                Microphone is blocked in your browser
              </div>
              <p className="text-[11px] leading-relaxed text-amber-700">
                To allow microphone access, click the <strong>lock or site settings icon</strong> next to the URL in your browser&apos;s address bar, change <strong>Microphone</strong> to <strong>Allow</strong>, then click &ldquo;Try Again&rdquo; below or continue in Text Mode.
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2.5 pt-1">
            <button
              onClick={() => handleGrantMicrophonePermission()}
              disabled={micPermissionState === 'requesting'}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {micPermissionState === 'requesting' ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Requesting Browser Access...</span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  <span>{micPermissionState === 'denied' ? 'Try Again & Allow Microphone' : 'Allow Microphone & Continue'}</span>
                </>
              )}
            </button>

            <button
              onClick={handleFallbackToTextMode}
              className="w-full py-3 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-slate-500" />
              <span>Continue with Text Mode Instead</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // VIEW: PRE-SESSION WELCOME (Minimal, Premium, Conversation-First)
  // =========================================================================
  if (!sessionStarted) {
    return (
      <>
        {renderMicPermissionModal()}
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
        <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 max-w-4xl mx-auto w-full animate-fadeIn">
        {/* Navigation Back */}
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
            <span>Category 2 • Go Live AI Builder</span>
          </span>
        </div>

        {/* Hero Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-8 sm:p-12 text-center max-w-2xl w-full space-y-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center mx-auto shadow-md shadow-indigo-500/20">
            <Sparkles className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Let's build your resume together.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed font-normal">
              Tell me about yourself. I'll help turn your experience, education, and skills into a professional resume.
            </p>
          </div>

          {/* Uploaded Old Resume Success Banner */}
          {uploadedFileName && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-left space-y-1 animate-fadeIn">
              <div className="flex items-center gap-2 text-xs font-black text-emerald-800">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Extracted details from &ldquo;{uploadedFileName}&rdquo;</span>
              </div>
              <p className="text-[11px] text-emerald-700">
                Loaded {extractedData.experience.length} experiences, {extractedData.education.length} degrees, and {extractedData.projects.length} projects. Go Live below to refine your metrics with AI!
              </p>
            </div>
          )}

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto pt-2">
            <button
              onClick={() => handleStartSession('voice')}
              className="py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mic className="w-4 h-4 text-white" />
              </div>
              <div className="text-left">
                <div className="font-extrabold text-sm flex items-center gap-1.5">
                  <span>Go Live</span>
                  <Radio className="w-2.5 h-2.5 text-rose-300 animate-pulse" />
                </div>
                <div className="text-[10px] text-white/80 font-normal">Real-time voice conversation</div>
              </div>
            </button>

            <button
              onClick={() => handleStartSession('text')}
              className="py-4 px-6 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200/80 font-bold text-sm transition-all flex items-center justify-center gap-3 active:scale-95 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-slate-200/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageSquare className="w-4 h-4 text-slate-700" />
              </div>
              <div className="text-left">
                <div className="font-extrabold text-sm">Go Live (Text)</div>
                <div className="text-[10px] text-slate-500 font-normal">Interactive text interview</div>
              </div>
            </button>
          </div>

          {/* Upload Old / Existing Resume Option */}
          <div className="pt-2 border-t border-slate-100">
            <div className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:bg-slate-50 transition-all flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100/70 text-indigo-700 flex items-center justify-center shrink-0">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    Unable to recall all details? Upload old resume
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Upload your old PDF or DOCX. We'll extract your background and level it up through live conversation.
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
                    <span>Extracting...</span>
                  </>
                ) : (
                  <>
                    <FileUp className="w-3.5 h-3.5" />
                    <span>Upload Old Resume</span>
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

          {/* Subtext info */}
          <div className="pt-2 flex items-center justify-center gap-6 text-[11px] text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              Adaptive follow-ups
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              Zero invented facts
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              Direct Studio export
            </span>
          </div>
        </div>
      </div>
      </>
    );
  }

  // =========================================================================
  // VIEW: ACTIVE INTERVIEW WORKSPACE
  // =========================================================================
  return (
    <>
      {renderMicPermissionModal()}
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
      <div className="flex-1 flex flex-col h-full bg-[#f8fafc] overflow-hidden">
      {/* Top Header Bar */}
      <header className="h-14 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between shrink-0 z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToDashboard}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xs sm:text-sm font-extrabold text-slate-900 font-display flex items-center gap-1.5">
                <span>JobMerge AI Resume Builder</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 text-rose-700 border border-rose-200">
                  <Radio className="w-2.5 h-2.5 text-rose-600 animate-pulse" />
                  Go Live
                </span>
              </h2>
              {interactionMode === 'voice' ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-700 flex items-center gap-1">
                  <Radio className="w-3 h-3 text-indigo-600 animate-pulse" />
                  Voice
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-700 flex items-center gap-1">
                  <MessageSquare className="w-3 h-3 text-slate-500" />
                  Text
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              {uploadedFileName 
                ? `Refining extracted background from ${uploadedFileName}` 
                : (isExtracting ? 'Extracting resume details in background...' : 'Converting real-world achievements into structured ATS data')}
            </p>
          </div>
        </div>

        {/* Action Controls & Studio Handoff Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick upload old resume button */}
          <button
            type="button"
            onClick={() => uploadFileInputRef.current?.click()}
            disabled={isUploadingResume}
            className="px-2.5 py-1.5 sm:px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer border border-slate-200/80 disabled:opacity-50"
            title="Upload old resume to extract facts into this live session"
          >
            {isUploadingResume ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-600" />
            ) : (
              <UploadCloud className="w-3.5 h-3.5 text-slate-600" />
            )}
            <span className="hidden md:inline">Upload Old Resume</span>
          </button>

          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200/80">
            <button
              onClick={handleSwitchToVoice}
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
                  stopVoiceSession();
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

          {/* Finalize Button */}
          <button
            onClick={handleFinalizeAndOpenStudio}
            disabled={isFinalizing}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-xs shadow-xs hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {isFinalizing ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Polishing Draft...</span>
              </>
            ) : (
              <>
                <span>Open in Resume Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Tab Switcher (< lg) */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-3 py-1.5 flex items-center justify-around text-xs font-bold text-slate-600">
        <button
          onClick={() => setSelectedMobileTab('interview')}
          className={`py-1 px-3 rounded-lg flex items-center gap-1.5 ${
            selectedMobileTab === 'interview' ? 'bg-indigo-50 text-indigo-700' : ''
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Interview</span>
        </button>
        <button
          onClick={() => setSelectedMobileTab('extracted')}
          className={`py-1 px-3 rounded-lg flex items-center gap-1.5 ${
            selectedMobileTab === 'extracted' ? 'bg-indigo-50 text-indigo-700' : ''
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Extracted Data ({extractedData.experience.length + extractedData.projects.length})</span>
        </button>
        <button
          onClick={() => setSelectedMobileTab('score')}
          className={`py-1 px-3 rounded-lg flex items-center gap-1.5 ${
            selectedMobileTab === 'score' ? 'bg-indigo-50 text-indigo-700' : ''
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>ATS Quality ({liveAtsScore.overallScore}%)</span>
        </button>
      </div>

      {/* Main Two-Column Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* ================================================================= */}
        {/* LEFT COLUMN: Conversational Interview Interface (Chat & Voice)    */}
        {/* ================================================================= */}
        <div className={`flex-1 flex flex-col bg-white border-r border-slate-200 min-w-0 ${
          selectedMobileTab !== 'interview' ? 'hidden lg:flex' : 'flex'
        }`}>
          {/* Messages Stream */}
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

            {/* AI Responding Indicator */}
            {isAiResponding && (
              <div className="flex items-start gap-3 max-w-2xl mr-auto animate-pulse">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 rounded-tl-xs flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce delay-150" />
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce delay-300" />
                  <span>AI Interviewer is formulating follow-up...</span>
                </div>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Voice Visualizer Banner (When in Voice Mode) */}
          {interactionMode === 'voice' && (
            <div className="p-4 bg-indigo-50/70 border-t border-indigo-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    voiceStatus === 'listening' 
                      ? 'bg-emerald-500 text-white ring-4 ring-emerald-200 animate-pulse' 
                      : voiceStatus === 'speaking'
                      ? 'bg-indigo-600 text-white ring-4 ring-indigo-200'
                      : voiceStatus === 'thinking'
                      ? 'bg-amber-500 text-white ring-4 ring-amber-200'
                      : 'bg-slate-300 text-slate-600'
                  }`}>
                    {isMicActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                  </div>

                  {/* Dynamic Voice Input Waveform Bars */}
                  {isMicActive && (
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
                      {voiceStatus === 'listening' && 'Listening to you... (Speak naturally)'}
                      {voiceStatus === 'speaking' && 'AI Interviewer speaking...'}
                      {voiceStatus === 'thinking' && 'Processing your response...'}
                      {voiceStatus === 'idle' && 'Microphone standby'}
                    </span>
                    {isMicActive && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                        Mic Live
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Feel free to speak, interrupt, or say &ldquo;skip&rdquo; anytime.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Voice Persona Selector */}
                <select
                  value={selectedVoicePersona}
                  onChange={(e) => setSelectedVoicePersona(e.target.value as any)}
                  className="px-2 py-1.5 rounded-xl bg-white border border-slate-200 text-[11px] font-bold text-slate-700 outline-none cursor-pointer hover:bg-slate-50 transition-all shadow-2xs"
                  title="Select AI Agent Voice Persona"
                >
                  <option value="kore">🎙️ Kore (Fluent Female)</option>
                  <option value="puck">🎙️ Puck (Natural Male)</option>
                  <option value="aoede">🎙️ Aoede (Global English)</option>
                </select>

                <button
                  onClick={() => setIsMuted(prev => !prev)}
                  className={`p-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                    isMuted 
                      ? 'bg-rose-50 border-rose-200 text-rose-700' 
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                  title={isMuted ? 'Unmute AI' : 'Mute AI'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  onClick={stopVoiceSession}
                  className="px-3 py-2 rounded-xl bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <PhoneOff className="w-3.5 h-3.5" />
                  <span>End Voice</span>
                </button>
              </div>
            </div>
          )}

          {/* Microphone Permission Warning if Error */}
          {micError && (
            <div className="px-4 py-2 bg-rose-50 border-t border-rose-200 text-xs text-rose-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{micError}</span>
              </div>
              <button 
                onClick={() => setMicError(null)}
                className="text-rose-500 hover:text-rose-800"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Bottom Chat Input Form */}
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
              placeholder={interactionMode === 'voice' ? "You can also type here..." : "Type your answer or ask anything (e.g. 'I led a team of 4...')..."}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-50 rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none transition-all placeholder:text-slate-400"
            />

            <button
              type="submit"
              disabled={!textInput.trim() || isAiResponding}
              className="p-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white disabled:opacity-40 transition-all cursor-pointer shrink-0 shadow-xs"
              title="Send Response"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* ================================================================= */}
        {/* RIGHT COLUMN: Live Extracted Resume & Quality Tracker Panel       */}
        {/* ================================================================= */}
        <div className={`w-full lg:w-96 xl:w-[420px] bg-slate-50 flex flex-col overflow-y-auto p-4 sm:p-5 space-y-5 shrink-0 ${
          selectedMobileTab === 'interview' ? 'hidden lg:flex' : 'flex'
        }`}>
          {/* Header Status */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <h3 className="text-xs sm:text-sm font-black text-slate-900 font-display">
                Live Extracted Information
              </h3>
              <p className="text-[11px] text-slate-500">
                Updating automatically as you talk with the AI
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
              <span>Resume Completeness</span>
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

          {/* SECTION 1: Personal & Contact */}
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
                {extractedData.personal.title || <span className="text-slate-400 italic font-normal">Target Role pending...</span>}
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
                Work Experience ({extractedData.experience.length})
              </span>
              {renderStatusBadge(sectionStatuses.experience)}
            </div>

            {extractedData.experience.length === 0 ? (
              <p className="text-xs text-slate-400 italic pt-1">
                No work experience recorded yet. Tell the AI about your jobs or internships.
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
                No projects added yet. Mention software, research, or creative work to the AI.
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
                No degrees recorded. Share your university, major, and graduation year.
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

          {/* Live ATS Quality Breakdown */}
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

            <p className="text-[10px] text-slate-400 pt-1 leading-relaxed border-t border-slate-100">
              Score is calculated transparently against standard ATS parsing rules. No fake scores are generated.
            </p>
          </div>

          {/* Action to Finish */}
          <div className="pt-2">
            <button
              onClick={handleFinalizeAndOpenStudio}
              disabled={isFinalizing}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>Complete & Open in Resume Studio</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
  );
}
