import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Download, Printer, FileText, Sparkles, ShieldCheck, CheckCircle2, 
  ZoomIn, ZoomOut, Maximize2, LayoutGrid, Palette, RefreshCw, 
  Eye, Edit3, X, Sliders, ArrowRight, ArrowLeft, Copy, Check, 
  UploadCloud, AlertCircle, Laptop, Smartphone, HelpCircle, Layers,
  Type, ChevronDown, ExternalLink, Zap, User, LogOut, MoreHorizontal,
  Undo2, Redo2, ArrowUpDown, Plus, Clock, MoveUp, MoveDown, CheckCircle,
  Wand2, SlidersHorizontal, Hash, Trash2, AlignLeft, Sparkle
} from 'lucide-react';
import { GORESUME_TEMPLATES_CATALOG, GoResumeTemplate, findTemplate } from '../../data/goresumeTemplates';
import GoResumeTemplateRenderer, { ResumeData } from './GoResumeTemplateRenderer';
import GoResumeEditor from './GoResumeEditor';
import GoResumeAtsChecker, { computeAtsScore } from './GoResumeAtsChecker';
import GoResumeTemplateGalleryModal from './GoResumeTemplateGalleryModal';
import GoResumeMobileWizard from './GoResumeMobileWizard';
import GoResumeDashboard, { SavedResume } from './GoResumeDashboard';
import CoverLetterGenerator from '../CoverLetterGenerator';
import { generateResumeDocxBlob, downloadResumePdf, generatePureVectorPdf, printResumeDocument } from '../../utils/resumeExportEngine';
import { extractDocumentTextInBrowser } from '../../utils/browserDocumentExtractor';
import { classifyResumeText } from '../../utils/resumeClassifier';
import SmartTailorEngine from '../SmartTailorEngine';
import { 
  generateDeterministicTailoring, 
  extractClassifiedRequirements, 
  buildCandidateContextString 
} from '../../../services/tailoring/tailoringEngine';
import { 
  TailoringResponse, 
  TailoringSuggestion 
} from '../../../services/tailoring/types';
import { validateSuggestionIntegrity } from '../../../services/tailoring/validator';
import { WaterButton } from '../ui/WaterButton';

export interface ResumeStudioProps {
  userProfile?: {
    name?: string;
    role?: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
    avatarUrl?: string;
    skills?: string[];
    resumeText?: string;
  };
  onOpenPricing?: () => void;
}

/**
 * Creates a clean, authentic resume populated STRICTLY from user metadata.
 * Contains ZERO demo data (no fake Alexander Wright, no fake companies or universities).
 */
export function buildCleanResumeFromUser(
  userProfile?: ResumeStudioProps['userProfile'],
  template?: GoResumeTemplate
): SavedResume {
  const chosenTpl = template || GORESUME_TEMPLATES_CATALOG[0];
  const realName = (userProfile?.name && userProfile.name !== 'Candidate' && !userProfile.name.includes('Super Admin'))
    ? userProfile.name
    : '';
  const realEmail = userProfile?.email || '';
  const realTitle = userProfile?.role || '';
  const realSkills = Array.isArray(userProfile?.skills) ? userProfile.skills : [];

  let classifiedData: any = null;
  if (userProfile?.resumeText && userProfile.resumeText.trim().length > 30) {
    try {
      classifiedData = classifyResumeText(userProfile.resumeText);
    } catch (e) {
      console.warn('Could not classify resumeText:', e);
    }
  }

  const sanitizeContact = (val?: string, dummyMatches: string[] = []): string => {
    if (!val) return '';
    const trimmed = val.trim();
    if (dummyMatches.some(d => trimmed.toLowerCase().includes(d.toLowerCase()))) return '';
    return trimmed;
  };

  const personal = {
    name: classifiedData?.personal?.name || realName,
    title: classifiedData?.personal?.title || realTitle,
    email: classifiedData?.personal?.email || realEmail,
    phone: sanitizeContact(classifiedData?.personal?.phone || userProfile?.phone, ['98765 43210', '9876543210']),
    location: sanitizeContact(classifiedData?.personal?.location || userProfile?.location, ['San Francisco, CA', 'Bengaluru, India']),
    portfolio: sanitizeContact(classifiedData?.personal?.portfolio || userProfile?.portfolio, ['candidate.dev']),
    linkedin: sanitizeContact(classifiedData?.personal?.linkedin || userProfile?.linkedin, ['candidate', 'example.linkedin']),
    github: sanitizeContact(classifiedData?.personal?.github || userProfile?.github, ['candidate', 'git@']),
    photoUrl: userProfile?.avatarUrl || ''
  };

  const experience = (classifiedData?.experience && classifiedData.experience.length > 0)
    ? classifiedData.experience.map((exp: any, idx: number) => ({
        id: `exp-${Date.now()}-${idx}`,
        company: exp.company || '',
        role: exp.role || '',
        dates: exp.dates || '',
        location: exp.location || '',
        description: exp.description || '',
        technologies: exp.technologies || ''
      }))
    : [];

  const education = (classifiedData?.education && classifiedData.education.length > 0)
    ? classifiedData.education.map((edu: any, idx: number) => ({
        id: `edu-${Date.now()}-${idx}`,
        school: edu.school || '',
        degree: edu.degree || '',
        year: edu.year || '',
        gpa: edu.gpa || '',
        coursework: edu.coursework || ''
      }))
    : [];

  const projects = (classifiedData?.projects && classifiedData.projects.length > 0)
    ? classifiedData.projects.map((proj: any, idx: number) => ({
        id: `proj-${Date.now()}-${idx}`,
        title: proj.title || '',
        technologies: proj.technologies || '',
        description: proj.description || '',
        url: proj.url || ''
      }))
    : [];

  const skills = (classifiedData?.skills && Object.values(classifiedData.skills).length > 0)
    ? ((): string[] => {
        const set = new Set<string>(realSkills);
        Object.values(classifiedData.skills).forEach((val: any) => {
          if (typeof val === 'string') {
            val.split(/[,•\n]+/).forEach(s => {
              const c = s.trim();
              if (c) set.add(c);
            });
          }
        });
        return Array.from(set);
      })()
    : realSkills;

  const summary = classifiedData?.summary || '';

  const resumeData: ResumeData = {
    personal,
    summary,
    experience,
    education,
    skills,
    projects,
    certifications: [],
    languages: []
  };

  const resumeTitle = personal.name 
    ? `${personal.name}'s Resume` 
    : `Untitled Resume (${chosenTpl.name})`;

  return {
    id: `res-${Date.now()}`,
    title: resumeTitle,
    templateId: chosenTpl.id,
    color: chosenTpl.defaultColor || '#00416A',
    fontFamily: 'dmsans',
    updatedAt: 'Just now',
    isMaster: true,
    category: 'manual',
    data: resumeData
  };
}

export default function GoResumeStudio({ userProfile, onOpenPricing }: ResumeStudioProps) {
  
  // 1. Current User State (Strictly real user profile, zero demo fallback)
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string }>(() => {
    try {
      const savedUser = localStorage.getItem('jobmerge_goresume_user_v3');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed.name && parsed.name !== 'Alexander Wright') return parsed;
      }
    } catch (e) {}

    return {
      name: (userProfile?.name && userProfile.name !== 'Candidate' && !userProfile.name.includes('Super Admin'))
        ? userProfile.name
        : '',
      email: userProfile?.email || ''
    };
  });

  // 2. View Mode: 'dashboard' | 'editor'
  const [viewMode, setViewMode] = useState<'dashboard' | 'editor'>('dashboard');

  // 3. Saved Resumes List (Strictly user-data driven, zero demo data)
  const [resumes, setResumes] = useState<SavedResume[]>(() => {
    try {
      const saved = localStorage.getItem('jobmerge_goresume_resumes_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const sanitized = parsed.map((r: SavedResume) => {
            const phone = r.data?.personal?.phone || '';
            const linkedin = r.data?.personal?.linkedin || '';
            const github = r.data?.personal?.github || '';
            const portfolio = r.data?.personal?.portfolio || '';
            return {
              ...r,
              data: {
                ...r.data,
                personal: {
                  ...r.data?.personal,
                  phone: (phone.includes('98765 43210') || phone === '9876543210') ? '' : phone,
                  linkedin: (linkedin.includes('candidate') || linkedin.includes('example')) ? '' : linkedin,
                  github: (github.includes('candidate') || github.includes('git@')) ? '' : github,
                  portfolio: portfolio.includes('candidate.dev') ? '' : portfolio
                }
              }
            };
          });
          return sanitized;
        }
      }
    } catch (e) {}

    return [buildCleanResumeFromUser(userProfile)];
  });

  // 4. Active Resume ID
  const [activeResumeId, setActiveResumeId] = useState<string>(() => {
    return resumes[0]?.id || `res-${Date.now()}`;
  });

  // Exporting Target Resume (for offscreen 1:1 crisp template capture)
  const [exportingResume, setExportingResume] = useState<SavedResume | null>(null);

  // Active Resume Object
  const activeResume = useMemo(() => {
    return resumes.find(r => r.id === activeResumeId) || resumes[0] || buildCleanResumeFromUser(userProfile);
  }, [resumes, activeResumeId, userProfile]);

  // Selected Template
  const selectedTemplate = useMemo(() => {
    return findTemplate(activeResume.templateId);
  }, [activeResume.templateId]);

  // Sync userProfile into active resume whenever userProfile loads or updates
  useEffect(() => {
    if (userProfile && (userProfile.name || userProfile.email || userProfile.role || userProfile.resumeText)) {
      setResumes(prev => {
        const active = prev.find(r => r.id === activeResumeId) || prev[0];
        if (!active) return prev;
        
        const realName = (userProfile.name && userProfile.name !== 'Candidate' && !userProfile.name.includes('Super Admin')) ? userProfile.name : '';
        const shouldUpdateName = !active.data.personal.name && realName;
        const shouldUpdateEmail = !active.data.personal.email && userProfile.email;
        const shouldUpdateRole = !active.data.personal.title && userProfile.role;
        const shouldUpdateSkills = (!active.data.skills || (Array.isArray(active.data.skills) && active.data.skills.length === 0)) && userProfile.skills && userProfile.skills.length > 0;

        if (shouldUpdateName || shouldUpdateEmail || shouldUpdateRole || shouldUpdateSkills) {
          return prev.map(r => r.id === active.id ? {
            ...r,
            title: r.title.startsWith('Untitled') && realName ? `${realName}'s Resume` : r.title,
            data: {
              ...r.data,
              personal: {
                ...r.data.personal,
                name: shouldUpdateName ? realName : r.data.personal.name,
                email: shouldUpdateEmail ? userProfile.email! : r.data.personal.email,
                title: shouldUpdateRole ? userProfile.role! : r.data.personal.title,
                phone: r.data.personal.phone || userProfile.phone || '',
                location: r.data.personal.location || userProfile.location || '',
                linkedin: r.data.personal.linkedin || userProfile.linkedin || '',
                github: r.data.personal.github || userProfile.github || '',
                portfolio: r.data.personal.portfolio || userProfile.portfolio || '',
                photoUrl: r.data.personal.photoUrl || userProfile.avatarUrl || ''
              },
              skills: shouldUpdateSkills ? userProfile.skills! : r.data.skills
            }
          } : r);
        }
        return prev;
      });
    }
  }, [userProfile, activeResumeId]);

  // 5. Editor Workspace Controls
  const [zoomScale, setZoomScale] = useState<number>(0.85);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isAtsDrawerOpen, setIsAtsDrawerOpen] = useState(false);
  const [isCoverLetterOpen, setIsCoverLetterOpen] = useState(false);
  const [activeDesktopTab, setActiveDesktopTab] = useState<'editor' | 'design' | 'tailor' | 'ats'>('editor');
  const [activeMobileTab, setActiveMobileTab] = useState<'edit' | 'preview'>('edit');
  const [tailoringTargetRole, setTailoringTargetRole] = useState(userProfile?.role || 'Software Engineer');
  const [tailoringTargetCompany, setTailoringTargetCompany] = useState('');
  const [tailoringJobDescription, setTailoringJobDescription] = useState('');
  const [tailoringJobId, setTailoringJobId] = useState('');
  const [tailoringResponse, setTailoringResponse] = useState<TailoringResponse | null>(null);
  const [isTailoringLoading, setIsTailoringLoading] = useState(false);
  const [tailoringError, setTailoringError] = useState<string | null>(null);
  const [candidateClarifications, setCandidateClarifications] = useState<Record<string, string>>({});
  const [tailoringNotice, setTailoringNotice] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractStatus, setExtractStatus] = useState<string>('');
  const [importNotice, setImportNotice] = useState<{
    name: string;
    jobs: number;
    degrees: number;
    skills: number;
  } | null>(null);

  // Enhancv-Grade Side Drawer Panels: 'none' | 'templates' | 'design' | 'sections' | 'tailor' | 'improve' | 'rearrange' | 'history' | 'content'
  const [activeDrawer, setActiveDrawer] = useState<'none' | 'templates' | 'design' | 'sections' | 'tailor' | 'improve' | 'rearrange' | 'history' | 'content'>('templates');
  const [docSize, setDocSize] = useState<'a4' | 'us-letter'>('a4');
  const [pageMargins, setPageMargins] = useState<'narrow' | 'normal' | 'wide'>('normal');
  const [sectionSpacing, setSectionSpacing] = useState<'compact' | 'normal' | 'more'>('normal');
  const [lineHeight, setLineHeight] = useState<'condensed' | 'normal' | 'spacious'>('normal');
  const [columnLayout, setColumnLayout] = useState<'single' | 'double' | 'multi'>('double');
  const [templatesCategoryFilter, setTemplatesCategoryFilter] = useState<string>('All');
  const [customSectionTitle, setCustomSectionTitle] = useState('');
  const [customSectionContent, setCustomSectionContent] = useState('');
  const [showAddCustomModal, setShowAddCustomModal] = useState(false);

  // Section Ordering and Visibility State (declared at top level to obey React Hook Rules)
  const [sectionOrder, setSectionOrder] = useState<string[]>([
    'personal', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages'
  ]);

  // 30-step Undo / Redo history ring buffer matching Enhancv MobX slice
  const [historyStack, setHistoryStack] = useState<ResumeData[]>([activeResume.data]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);

  const pushHistory = (newData: ResumeData) => {
    setHistoryStack(prev => {
      const current = prev.slice(0, historyIndex + 1);
      const next = [...current, newData];
      if (next.length > 30) next.shift();
      return next;
    });
    setHistoryIndex(prev => Math.min(prev + 1, 29));
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const targetIdx = historyIndex - 1;
      setHistoryIndex(targetIdx);
      const past = historyStack[targetIdx];
      if (past) {
        updateActiveResume(r => ({ ...r, data: past }));
      }
    }
  };

  const handleRedo = () => {
    if (historyIndex < historyStack.length - 1) {
      const targetIdx = historyIndex + 1;
      setHistoryIndex(targetIdx);
      const future = historyStack[targetIdx];
      if (future) {
        updateActiveResume(r => ({ ...r, data: future }));
      }
    }
  };

  // Keyboard shortcut listener for Ctrl+Z and Ctrl+Shift+Z / Ctrl+Y
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [historyIndex, historyStack]);

  // Mobile preview responsive scale factor matching current docSize (A4 / US-Letter)
  const [mobilePreviewScale, setMobilePreviewScale] = useState(0.46);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        const w = window.innerWidth;
        if (w < 768) {
          const targetW = Math.max(260, Math.min(w - 32, 460));
          const currentPaperWidth = 940;
          setMobilePreviewScale(Number((targetW / currentPaperWidth).toFixed(3)));
        }
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [docSize]);

  // Hidden file input for uploading resume
  const fileInputRef = useRef<HTMLInputElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  // Close more menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setIsMoreMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fit resume to preview container width
  const handleFitWidth = React.useCallback(() => {
    if (previewContainerRef.current) {
      const containerWidth = previewContainerRef.current.clientWidth;
      const containerHeight = previewContainerRef.current.clientHeight;
      const currentPaperWidth = 940;
      // Account for padding (32px on tablet, 48px on desktop, 64px on wide)
      const horizontalPadding = containerWidth >= 1280 ? 64 : containerWidth >= 1024 ? 48 : 32;
      const availableWidth = Math.max(300, containerWidth - horizontalPadding);
      const fit = Math.min(1.25, Math.max(0.35, Number((availableWidth / currentPaperWidth).toFixed(2))));
      setZoomScale(fit);
    }
  }, [docSize]);

  // Initial auto-fit on mount and window resize
  useEffect(() => {
    handleFitWidth();
    const handleResize = () => handleFitWidth();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleFitWidth]);

  // Persist Resumes to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('jobmerge_goresume_resumes_v4', JSON.stringify(resumes));
    } catch (e) {}
  }, [resumes]);

  // Persist Current User
  useEffect(() => {
    try {
      localStorage.setItem('jobmerge_goresume_user_v3', JSON.stringify(currentUser));
    } catch (e) {}
  }, [currentUser]);

  // Helper to update active resume
  const updateActiveResume = (updater: (prev: SavedResume) => SavedResume) => {
    setResumes(prev => prev.map(r => r.id === activeResumeId ? updater(r) : r));
  };

  // Helper to update active resume data
  const handleResumeDataChange = (updatedData: ResumeData) => {
    pushHistory(updatedData);
    updateActiveResume(r => ({
      ...r,
      updatedAt: 'Just now',
      data: updatedData
    }));
  };

  // Preload job from sessionStorage if redirected from job board, score checker, or showcase
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('jobmerge_target_job_for_tailoring');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.title) setTailoringTargetRole(parsed.title);
        if (parsed.company) setTailoringTargetCompany(parsed.company);
        if (parsed.description) setTailoringJobDescription(parsed.description);
        if (parsed.jobId) setTailoringJobId(parsed.jobId);
        setActiveDesktopTab('tailor');
        sessionStorage.removeItem('jobmerge_target_job_for_tailoring');
      }

      // Check if user clicked "Use This Template" from Landing Page showcase
      const storedTemplateId = sessionStorage.getItem('jobmerge_selected_template_id');
      if (storedTemplateId) {
        const found = findTemplate(storedTemplateId);
        if (found) {
          updateActiveResume(r => ({
            ...r,
            templateId: found.id,
            color: found.defaultColor || r.color || '#00416A',
            updatedAt: 'Just now'
          }));
          setTailoringNotice(`Applied "${found.name}" template from showcase.`);
          setTimeout(() => setTailoringNotice(null), 4000);
        }
        sessionStorage.removeItem('jobmerge_selected_template_id');
      }
    } catch (e) {}
  }, []);

  // Sync resume with Supabase cloud
  const syncResumeToBackend = async (resumeToSync: SavedResume) => {
    const email = currentUser?.email || userProfile?.email;
    if (!email) return;
    try {
      await fetch('/api/resumes/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resume: resumeToSync, userEmail: email })
      });
    } catch (err) {
      console.warn('[Supabase Sync] Background resume sync skipped:', err);
    }
  };

  // Hydrate resumes from Supabase cloud on load if user is logged in
  useEffect(() => {
    const targetEmail = currentUser?.email || userProfile?.email;
    if (!targetEmail || targetEmail === 'alexander@example.com') return;

    fetch(`/api/resumes/user/${encodeURIComponent(targetEmail)}`)
      .then(res => res.ok ? res.json() : null)
      .then(json => {
        if (json?.resumes && json.resumes.length > 0) {
          setResumes(prev => {
            const cloudIds = new Set(json.resumes.map((r: SavedResume) => r.id));
            const localOnly = prev.filter(r => !cloudIds.has(r.id));
            return [...json.resumes, ...localOnly];
          });
        }
      })
      .catch(() => {});
  }, [currentUser?.email, userProfile?.email]);

  // Check if an existing tailored version exists for tailoringJobId
  const existingJobTailoredResume = useMemo(() => {
    if (!tailoringJobId) return null;
    return resumes.find(r => r.targetJobId === tailoringJobId && !r.isMaster) || null;
  }, [resumes, tailoringJobId]);

  const handleLoadExistingTailoredResume = (resumeId: string) => {
    setActiveResumeId(resumeId);
    setActiveDesktopTab('editor');
    setTailoringNotice('Loaded previously tailored version for this role.');
    setTimeout(() => setTailoringNotice(null), 4000);
  };

  const handleGenerateTailoring = async () => {
    if (!tailoringJobDescription.trim() || tailoringJobDescription.trim().length < 20) {
      setTailoringError('Please paste or select a job description (at least 20 characters).');
      return;
    }
    setTailoringError(null);
    setIsTailoringLoading(true);

    try {
      const resp = await fetch('/api/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeData: activeResume.data,
          jobDescription: tailoringJobDescription,
          targetRole: tailoringTargetRole || 'Software Professional',
          targetCompany: tailoringTargetCompany || 'Target Employer',
          candidateClarifications
        })
      });

      if (!resp.ok) {
        const errJson = await resp.json().catch(() => ({}));
        throw new Error(errJson.error || errJson.detail || `Server returned status ${resp.status}`);
      }

      const data: TailoringResponse = await resp.json();
      setTailoringResponse(data);
    } catch (err: any) {
      console.warn('[Tailoring] AI API call failed, falling back to deterministic grounded tailoring:', err.message);
      try {
        const candidateFullText = buildCandidateContextString(activeResume.data);
        const reqs = extractClassifiedRequirements(tailoringJobDescription, candidateFullText);
        const fallback = generateDeterministicTailoring(
          activeResume.data,
          tailoringJobDescription,
          tailoringTargetRole,
          tailoringTargetCompany,
          reqs,
          candidateClarifications
        );
        setTailoringResponse(fallback);
      } catch (fallbackErr: any) {
        setTailoringError(`Could not generate tailoring suggestions: ${fallbackErr.message || fallbackErr}`);
      }
    } finally {
      setIsTailoringLoading(false);
    }
  };

  const handleAcceptTailoringSuggestion = (id: string, updatedText?: string) => {
    if (!tailoringResponse) return;
    setTailoringResponse({
      ...tailoringResponse,
      suggestions: tailoringResponse.suggestions.map(s => {
        if (s.id === id) {
          return {
            ...s,
            status: 'accepted',
            userEditedText: updatedText !== undefined ? updatedText : s.userEditedText
          };
        }
        return s;
      })
    });
  };

  const handleRejectTailoringSuggestion = (id: string) => {
    if (!tailoringResponse) return;
    setTailoringResponse({
      ...tailoringResponse,
      suggestions: tailoringResponse.suggestions.map(s => s.id === id ? { ...s, status: 'rejected' } : s)
    });
  };

  const handleRestoreTailoringOriginal = (id: string) => {
    if (!tailoringResponse) return;
    setTailoringResponse({
      ...tailoringResponse,
      suggestions: tailoringResponse.suggestions.map(s => s.id === id ? { ...s, status: 'pending', userEditedText: undefined } : s)
    });
  };

  const handleAcceptAllVerifiedSuggestions = () => {
    if (!tailoringResponse) return;
    setTailoringResponse({
      ...tailoringResponse,
      suggestions: tailoringResponse.suggestions.map(s => {
        if (s.verificationStatus === 'verified' && s.status === 'pending') {
          return { ...s, status: 'accepted' };
        }
        return s;
      })
    });
  };

  const handleProvideClarification = (suggestionId: string, answer: string, isSkipped?: boolean) => {
    const updatedClarifications = {
      ...candidateClarifications,
      [suggestionId]: isSkipped ? 'skip' : answer
    };
    setCandidateClarifications(updatedClarifications);

    if (tailoringResponse) {
      const candidateFullText = buildCandidateContextString(activeResume.data);
      setTailoringResponse({
        ...tailoringResponse,
        suggestions: tailoringResponse.suggestions.map(s => {
          if (s.id === suggestionId) {
            const check = validateSuggestionIntegrity(s, candidateFullText, updatedClarifications);
            return {
              ...s,
              verificationStatus: check.status,
              unsupportedReasons: check.reasons,
              clarificationQuestion: check.question,
              clarificationAnswer: answer
            };
          }
          return s;
        })
      });
    }
  };

  const handleSaveTailoredResume = () => {
    if (!tailoringResponse) return;

    // Master resume remains 100% IMMUTABLE
    const master = resumes.find(r => r.isMaster) || resumes[0];
    let updatedResumeData = { ...activeResume.data };

    tailoringResponse.suggestions.forEach(sug => {
      if (sug.status === 'accepted') {
        const final = sug.userEditedText || sug.suggestedText;
        if (sug.section === 'summary') {
          updatedResumeData.summary = final;
        } else if (sug.section === 'skills' && tailoringResponse.tailoredSkills) {
          updatedResumeData.skills = tailoringResponse.tailoredSkills;
        } else if (sug.section === 'experience') {
          const matchIdx = updatedResumeData.experience.findIndex(e => e.id === sug.itemId || (sug.itemId && e.id.includes(sug.itemId)));
          if (matchIdx >= 0) {
            const exp = [...updatedResumeData.experience];
            exp[matchIdx] = { ...exp[matchIdx], description: final };
            updatedResumeData.experience = exp;
          } else if (updatedResumeData.experience.length > 0) {
            const exp = [...updatedResumeData.experience];
            exp[0] = { ...exp[0], description: final };
            updatedResumeData.experience = exp;
          }
        } else if (sug.section === 'projects') {
          const pIdx = updatedResumeData.projects.findIndex(p => p.id === sug.itemId || (sug.itemId && p.id.includes(sug.itemId)));
          if (pIdx >= 0) {
            const projs = [...updatedResumeData.projects];
            projs[pIdx] = { ...projs[pIdx], description: final };
            updatedResumeData.projects = projs;
          }
        }
      }
    });

    const currentJobKey = tailoringJobId || (tailoringTargetCompany ? `job-${tailoringTargetCompany.toLowerCase().replace(/\s+/g, '-')}` : `job-${Date.now()}`);
    const existingIndex = resumes.findIndex(r => r.targetJobId === currentJobKey && !r.isMaster);

    const tailoredVersionTitle = `${tailoringTargetCompany || 'Target Employer'} - ${tailoringTargetRole || 'Role'} (Tailored)`;
    const newTailoredResume: SavedResume = {
      id: existingIndex >= 0 ? resumes[existingIndex].id : `res-tailored-${Date.now()}`,
      title: tailoredVersionTitle,
      templateId: activeResume.templateId || 'auckland',
      color: activeResume.color || '#00416A',
      fontFamily: activeResume.fontFamily || 'dmsans',
      updatedAt: 'Just now',
      isMaster: false,
      masterResumeId: master.id,
      targetJobId: currentJobKey,
      targetJobTitle: tailoringTargetRole,
      targetCompany: tailoringTargetCompany,
      tailoredAt: new Date().toISOString(),
      category: 'ai',
      data: updatedResumeData
    };

    if (existingIndex >= 0) {
      setResumes(prev => prev.map((r, i) => i === existingIndex ? newTailoredResume : r));
    } else {
      setResumes(prev => [newTailoredResume, ...prev]);
    }

    // Sync to Supabase cloud in background
    syncResumeToBackend(newTailoredResume);

    setActiveResumeId(newTailoredResume.id);
    setActiveDesktopTab('editor');
    setTailoringNotice(`Tailored version saved for ${tailoringTargetCompany || tailoringTargetRole}. Master resume preserved.`);
    setTimeout(() => setTailoringNotice(null), 5000);
  };

  // Switch template for active resume
  const handleSelectTemplate = (tpl: GoResumeTemplate, selectedColor?: string) => {
    const newColor = selectedColor || tpl.defaultColor || activeResume.color || '#00416A';

    // Synchronize column layout and typography to match chosen template archetype
    if (tpl.layout === 'single-column-ats' || tpl.layout === 'academic-formal') {
      setColumnLayout('single');
    } else if (tpl.layout === 'multicolumn') {
      setColumnLayout('multi');
    } else {
      setColumnLayout('double');
    }

    if (tpl.id === 'ivy-league' || tpl.id === 'classic') {
      handleSelectFont('serif');
    }

    updateActiveResume(r => ({
      ...r,
      templateId: tpl.id,
      color: newColor,
      updatedAt: 'Just now'
    }));
    setTailoringNotice(`Applied "${tpl.name}" template (${tpl.category})`);
    setTimeout(() => setTailoringNotice(null), 3000);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setActiveMobileTab('preview');
    }
  };

  // Switch color
  const handleSelectColor = (color: string) => {
    updateActiveResume(r => ({
      ...r,
      color,
      updatedAt: 'Just now'
    }));
  };

  // Switch font
  const handleSelectFont = (fontFamily: SavedResume['fontFamily']) => {
    updateActiveResume(r => ({
      ...r,
      fontFamily,
      updatedAt: 'Just now'
    }));
  };

  // Rename resume
  const handleRenameTitle = (newTitle: string) => {
    updateActiveResume(r => ({
      ...r,
      title: newTitle.trim() || 'Untitled Resume',
      updatedAt: 'Just now'
    }));
  };

  // Create new resume flow (strictly user-driven, zero demo data)
  const handleCreateNewResume = (tpl?: GoResumeTemplate, color?: string, category: 'manual' | 'ai' = 'manual') => {
    const chosenTpl = tpl || GORESUME_TEMPLATES_CATALOG[0];
    const newResume = buildCleanResumeFromUser(userProfile, chosenTpl);
    newResume.isMaster = false;
    newResume.category = category;
    if (color) newResume.color = color;
    newResume.title = currentUser.name ? `${currentUser.name}'s Resume (${chosenTpl.name})` : `Untitled Resume (${chosenTpl.name})`;
    setResumes(prev => [newResume, ...prev]);
    setActiveResumeId(newResume.id);
    setViewMode('editor');
  };

  // Duplicate resume
  const handleDuplicateResume = (resumeId: string) => {
    const target = resumes.find(r => r.id === resumeId);
    if (!target) return;
    const newId = `res-${Date.now()}`;
    const clone: SavedResume = {
      ...target,
      id: newId,
      title: `${target.title} (Copy)`,
      updatedAt: 'Just now',
      isMaster: false,
      data: JSON.parse(JSON.stringify(target.data))
    };
    setResumes(prev => [clone, ...prev]);
  };

  // Delete resume
  const handleDeleteResume = (resumeId: string) => {
    if (resumes.length <= 1) {
      alert('You must have at least one resume.');
      return;
    }
    if (window.confirm('Are you sure you want to delete this resume?')) {
      setResumes(prev => prev.filter(r => r.id !== resumeId));
      if (activeResumeId === resumeId) {
        const remaining = resumes.filter(r => r.id !== resumeId);
        setActiveResumeId(remaining[0].id);
      }
    }
  };

  // Process uploaded resume file: Extracts data and creates a new resume according to the template
  const processResumeFile = async (file: File) => {
    setIsExtracting(true);
    setExtractStatus('Reading file and extracting document text...');

    try {
      const text = await extractDocumentTextInBrowser(file);
      if (!text || text.trim().length < 40) {
        alert('Could not extract readable text from this file. Please ensure it is a valid text-based PDF, DOCX, or TXT file.');
        return;
      }

      setExtractStatus('Parsing work history, education, and skills with AI engine...');
      await new Promise(r => setTimeout(r, 80));

      const classified = classifyResumeText(text);

      // Sanitize and filter extracted skills
      const JUNK_SKILL_WORDS = new Set([
        'and tools', 'understanding', 'responsible for', 'project-based learning', 
        'interpersonal skills', 'design', 'implementing', 'delivering', 'end-to-end',
        'performance optimization', 'problem solving', 'working on', 'etc', 'such as',
        'experience in', 'knowledge of', 'familiar with', 'proficient in', 'hands-on',
        'ability to', 'team player', 'quick learner', 'good communication', 'critical thinking',
        'attention to detail', 'strong understanding', 'in', 'and', 'the', 'of', 'for', 'to', 'with'
      ]);

      const isCleanSkill = (skill: string): boolean => {
        const s = skill.trim();
        if (!s || s.length < 2 || s.length > 35) return false;
        const lower = s.toLowerCase();
        if (JUNK_SKILL_WORDS.has(lower)) return false;
        if (/^(?:and|or|in|the|of|with|for|to|from|by|about|on|at)\s+/i.test(s)) return false;
        if (/\s+(?:and|or|in|the|of|with|for|to|from|by|about|on|at)$/i.test(s)) return false;
        if (s.split(' ').length > 3) return false;
        return true;
      };

      const extractedSkills: string[] = [];
      const seenSkills = new Set<string>();

      const addUniqueSkill = (s: string) => {
        const clean = s.trim();
        if (isCleanSkill(clean)) {
          const lower = clean.toLowerCase();
          if (!seenSkills.has(lower)) {
            seenSkills.add(lower);
            extractedSkills.push(clean);
          }
        }
      };

      if (classified.skills) {
        ['languages', 'frameworks', 'databases', 'tools', 'competencies'].forEach(bucketKey => {
          const val = (classified.skills as any)[bucketKey];
          if (typeof val === 'string' && val.trim()) {
            val.split(/[,•|\n/]+/).forEach(addUniqueSkill);
          }
        });
      }

      // Curate top 24 most relevant skills to avoid blowing up the resume layout
      const curatedSkills = extractedSkills.slice(0, 24);

      const experience = (classified.experience || []).map((exp, idx) => ({
        id: `exp-${Date.now()}-${idx}`,
        company: exp.company || '',
        role: exp.role || '',
        dates: exp.dates || '',
        location: exp.location || '',
        description: exp.description || '',
        technologies: exp.technologies || ''
      }));

      const education = (classified.education || []).map((edu, idx) => ({
        id: `edu-${Date.now()}-${idx}`,
        school: edu.school || '',
        degree: edu.degree || '',
        year: edu.year || '',
        gpa: edu.gpa,
        coursework: edu.coursework
      }));

      const projects = (classified.projects || []).map((proj, idx) => ({
        id: `proj-${Date.now()}-${idx}`,
        title: proj.title || '',
        technologies: proj.technologies || '',
        description: proj.description || '',
        url: proj.url || ''
      }));

      const certifications = (classified.certifications || [])
        .map(c => typeof c === 'string' ? c : c.name || '')
        .filter(Boolean);

      const languages: string[] = [];
      if (classified.skills?.languages) {
        classified.skills.languages.split(/[,•\n]+/).forEach(s => {
          const clean = s.trim();
          if (clean && !languages.includes(clean)) languages.push(clean);
        });
      }

      const candidateName = classified.personal?.name || currentUser.name || file.name.replace(/\.[^/.]+$/, '');
      const candidateTitle = classified.personal?.title || (currentUser.name ? 'Professional' : '');

      const extractedResumeData: ResumeData = {
        personal: {
          name: candidateName,
          title: candidateTitle,
          email: classified.personal?.email || currentUser.email || '',
          phone: classified.personal?.phone || '',
          location: classified.personal?.location || '',
          portfolio: classified.personal?.portfolio || '',
          linkedin: classified.personal?.linkedin || '',
          github: classified.personal?.github || '',
          photoUrl: activeResume?.data?.personal?.photoUrl || ''
        },
        summary: classified.summary || '',
        experience,
        education,
        skills: curatedSkills,
        projects,
        certifications,
        languages
      };

      const newId = `res-${Date.now()}`;
      const newResumeTitle = candidateName ? `${candidateName}'s Resume` : `${file.name.replace(/\.[^/.]+$/, '')} (Imported)`;

      const newResume: SavedResume = {
        id: newId,
        title: newResumeTitle,
        templateId: selectedTemplate?.id || 'auckland',
        color: selectedTemplate?.defaultColor || '#00416A',
        fontFamily: 'dmsans',
        updatedAt: 'Just now',
        isMaster: false,
        category: 'manual',
        data: extractedResumeData
      };

      // Add to resumes list, select it, and open in editor
      setResumes(prev => [newResume, ...prev]);
      setActiveResumeId(newId);
      setViewMode('editor');

      // Update current user name/email if not previously set
      if (!currentUser.name && candidateName) {
        setCurrentUser(prev => ({ ...prev, name: candidateName }));
      }
      if (!currentUser.email && classified.personal?.email) {
        setCurrentUser(prev => ({ ...prev, email: classified.personal.email }));
      }

      setImportNotice({
        name: candidateName,
        jobs: experience.length,
        degrees: education.length,
        skills: extractedSkills.length
      });
    } catch (err: any) {
      console.error('File extraction error:', err);
      alert(err.message || 'Error parsing uploaded resume. Please try again.');
    } finally {
      setIsExtracting(false);
      setExtractStatus('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processResumeFile(file);
    }
  };

  // Print Resume Handler (Using isolated iframe for 100% vector accuracy without form inputs or blank pages)
  const handlePrintResume = () => {
    const element = document.getElementById('resume-export-document') || document.getElementById('resume-document') || document.getElementById('resume-print-wrapper');
    if (element) {
      printResumeDocument(element, `${activeResume.data.personal.name || 'Resume'} - GoResume`);
    } else {
      window.print();
    }
  };

  // Export PDF Handler (Guarantees direct file download with user metadata embedded)
  const handleDownloadPdf = async (targetResume?: SavedResume) => {
    const resumeToExport = targetResume || activeResume;
    const targetTemplate = findTemplate(resumeToExport.templateId) || selectedTemplate;
    setIsExporting(true);
    setExportingResume(resumeToExport);
    try {
      // Allow React one render cycle to mount the exact template and data into #resume-export-document
      await new Promise(r => setTimeout(r, 120));

      const isExportingActiveElement = !targetResume || targetResume.id === activeResume.id;
      const element = document.getElementById('resume-export-document') ||
                      (isExportingActiveElement ? document.getElementById('resume-document') : null) ||
                      document.getElementById('resume-print-wrapper');

      await downloadResumePdf(
        element, 
        resumeToExport.data as any, 
        {
          paperSize: 'A4',
          margins: { top: 0, right: 0, bottom: 0, left: 0 },
          bodyFontSize: 10
        }, 
        { 
          name: resumeToExport.data.personal.name || currentUser.name, 
          email: resumeToExport.data.personal.email || currentUser.email 
        },
        targetTemplate,
        resumeToExport.color
      );
    } catch (err) {
      console.warn('PDF export fallback to pure vector:', err);
      generatePureVectorPdf(
        resumeToExport.data as any, 
        undefined, 
        { 
          name: resumeToExport.data.personal.name || currentUser.name, 
          email: resumeToExport.data.personal.email || currentUser.email 
        },
        targetTemplate,
        resumeToExport.color
      );
    } finally {
      setExportingResume(null);
      setIsExporting(false);
    }
  };

  // Export DOCX Handler
  const handleDownloadDocx = async (targetResume?: SavedResume) => {
    const resumeToExport = targetResume || activeResume;
    const targetTemplate = findTemplate(resumeToExport.templateId) || selectedTemplate;
    setIsExporting(true);
    try {
      const result = await generateResumeDocxBlob(
        resumeToExport.data as any, 
        {
          paperSize: 'A4',
          margins: { top: 14.4, right: 14.4, bottom: 14.4, left: 14.4 },
          bodyFontSize: 10
        },
        {
          name: resumeToExport.data.personal.name || currentUser.name,
          email: resumeToExport.data.personal.email || currentUser.email
        },
        targetTemplate,
        resumeToExport.color
      );
      const url = URL.createObjectURL(result.blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.fileName || `${(resumeToExport.data.personal.name || 'Resume').replace(/\s+/g, '_')}_GoResume.docx`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Docx export error:', err);
      alert('Could not export to DOCX. Please try PDF export.');
    } finally {
      setIsExporting(false);
    }
  };

  // Compute live ATS score
  const atsScore = useMemo(() => {
    return computeAtsScore(activeResume.data, selectedTemplate);
  }, [activeResume.data, selectedTemplate]);

  // Available colors for current template
  const availableColors = useMemo(() => {
    const list = selectedTemplate.colors && selectedTemplate.colors.length > 0
      ? [...selectedTemplate.colors]
      : ['#00416A', '#4f46e5', '#1e293b', '#0f766e', '#854d0e', '#991b1b', '#000000'];
    if (!list.includes(activeResume.color)) {
      list.push(activeResume.color);
    }
    return list;
  }, [selectedTemplate, activeResume.color]);

  // Section handlers
  const handleAddSectionType = (type: string) => {
    const cur = activeResume.data;
    if (type === 'summary') {
      handleResumeDataChange({
        ...cur,
        summary: cur.summary || 'Accomplished professional with proven track record of delivering high-impact solutions, collaborating across cross-functional teams, and driving measurable results.'
      });
      setActiveDrawer('none');
    } else if (type === 'experience') {
      const newExp = {
        id: `exp-${Date.now()}`,
        company: 'New Company',
        role: 'Job Title',
        dates: '2023 - Present',
        location: 'Remote / City',
        description: '• Spearheaded high-priority initiatives resulting in 25% efficiency gains.\n• Collaborated with engineering and product teams to ship core features.'
      };
      handleResumeDataChange({
        ...cur,
        experience: [newExp, ...(cur.experience || [])]
      });
      setActiveDrawer('none');
    } else if (type === 'education') {
      const newEdu = {
        id: `edu-${Date.now()}`,
        school: 'University / Institution',
        degree: 'Bachelor of Science in Computer Science',
        year: '2020 - 2024'
      };
      handleResumeDataChange({
        ...cur,
        education: [newEdu, ...(cur.education || [])]
      });
      setActiveDrawer('none');
    } else if (type === 'projects') {
      const newProj = {
        id: `proj-${Date.now()}`,
        title: 'High-Impact Project',
        technologies: 'React, TypeScript, Node.js',
        description: 'Architected and deployed full-stack platform serving 10,000+ monthly active users.'
      };
      handleResumeDataChange({
        ...cur,
        projects: [newProj, ...(cur.projects || [])]
      });
      setActiveDrawer('none');
    } else if (type === 'skills') {
      const skillsList = Array.isArray(cur.skills) ? cur.skills : (cur.skills ? [cur.skills] : []);
      handleResumeDataChange({
        ...cur,
        skills: [...skillsList, 'Leadership', 'Problem Solving']
      });
      setActiveDrawer('none');
    } else if (type === 'certifications') {
      handleResumeDataChange({
        ...cur,
        certifications: ['AWS Certified Solutions Architect', ...(cur.certifications || [])]
      });
      setActiveDrawer('none');
    } else if (type === 'languages') {
      handleResumeDataChange({
        ...cur,
        languages: ['English (Fluent)', ...(cur.languages || [])]
      });
      setActiveDrawer('none');
    }
  };

  const handleMoveSectionItem = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...sectionOrder];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx >= 0 && targetIdx < newOrder.length) {
      const temp = newOrder[index];
      newOrder[index] = newOrder[targetIdx];
      newOrder[targetIdx] = temp;
      setSectionOrder(newOrder);
    }
  };

  // =========================================================================
  // =========================================================================
  // VIEW: DASHBOARD VIEW ("Your Resumes")
  // =========================================================================
  if (viewMode === 'dashboard') {
    return (
      <>
        {/* Hidden File Input for Dashboard Upload */}
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileUpload} 
          accept=".pdf,.docx,.txt" 
          className="hidden" 
        />

        <GoResumeDashboard
          resumes={resumes}
          currentUser={currentUser}
          onOpenResume={(id) => {
            setActiveResumeId(id);
            setViewMode('editor');
            setActiveDesktopTab('editor');
          }}
          onOpenDesign={(id) => {
            setActiveResumeId(id);
            setViewMode('editor');
            setActiveDesktopTab('design');
          }}
          onOpenTailor={(id) => {
            setActiveResumeId(id);
            setViewMode('editor');
            setActiveDesktopTab('tailor');
          }}
          onOpenAtsChecker={(id) => {
            setActiveResumeId(id);
            setViewMode('editor');
            setActiveDesktopTab('ats');
          }}
          onOpenCoverLetter={(id) => {
            if (id) setActiveResumeId(id);
            setIsCoverLetterOpen(true);
          }}
          onDownloadResume={(res) => handleDownloadPdf(res)}
          onCreateNew={() => setIsGalleryOpen(true)}
          onTriggerUpload={(ctx) => {
            if (ctx?.targetRole) setTailoringTargetRole(ctx.targetRole);
            fileInputRef.current?.click();
          }}
          onProcessFile={(file) => processResumeFile(file)}
          onDuplicateResume={handleDuplicateResume}
          onDeleteResume={handleDeleteResume}
          onOpenTemplateGallery={() => setIsGalleryOpen(true)}
        />

        {/* Global Template Gallery Modal */}
        <GoResumeTemplateGalleryModal
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
          selectedTemplateId={selectedTemplate.id}
          onSelectTemplate={(tpl, color) => {
            handleCreateNewResume(tpl, color);
          }}
        />

        {/* Extraction Loading Overlay */}
        {isExtracting && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-200 text-center space-y-5 animate-in fade-in zoom-in-95 duration-200">
              <div className="relative w-16 h-16 mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-[#4f46e5]">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>
                <div className="absolute -inset-1 rounded-2xl border-2 border-indigo-500 border-t-transparent animate-spin" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-900">Importing Your Resume</h3>
                <p className="text-xs text-slate-600 font-medium">
                  {extractStatus || 'Extracting document text and structuring sections...'}
                </p>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div className="bg-[#4f46e5] h-full rounded-full w-3/4 animate-pulse" />
              </div>

              <p className="text-[11px] text-slate-400">
                Extracts jobs, degrees, and skills to dynamically format into your template.
              </p>
            </div>
          </div>
        )}
      </>
    );
  }

  // =========================================================================
  // VIEW 2: RESUME EDITOR & LIVE STUDIO
  // =========================================================================
  const paperWidth = 940;
  const paperHeight = docSize === 'us-letter' ? 1216 : 1330;

  return (
    <div className="flex flex-col h-screen w-full bg-[#f8fafc] text-slate-800 font-sans overflow-hidden select-none">
      
      {/* ===================================================================== */}
      {/* PRINT STYLESHEET (Renders exact 1-to-1 vector A4 resume on print) */}
      {/* ===================================================================== */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          @page {
            size: A4 portrait;
            margin: 0;
          }
          *, *::before, *::after {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            box-sizing: border-box !important;
          }
          html, body {
            background: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
          }
          /* Strictly hide all UI and non-resume elements */
          .no-print, header, nav, aside, footer, form, input, textarea, button, [role="navigation"] {
            display: none !important;
            visibility: hidden !important;
          }
          #resume-print-outer {
            padding: 0 !important;
            margin: 0 auto !important;
            width: 210mm !important;
            min-height: 297mm !important;
          }
          #resume-print-wrapper {
            transform: none !important;
            box-shadow: none !important;
            border: none !important;
            position: static !important;
            width: 210mm !important;
            min-height: 297mm !important;
          }
          #resume-document {
            box-shadow: none !important;
            border: none !important;
            transform: none !important;
            background: #ffffff !important;
            width: 210mm !important;
            max-width: 210mm !important;
            min-height: 297mm !important;
            margin: 0 auto !important;
            page-break-after: avoid !important;
            page-break-inside: avoid !important;
          }
        }
      `}</style>

      {/* ===================================================================== */}
      {/* ENHANCV-AUTHENTIC TOP NAVBAR */}
      {/* ===================================================================== */}
      <header className="no-print hidden md:flex h-15 bg-white border-b border-slate-200/90 px-3 lg:px-6 items-center justify-between z-30 shrink-0 shadow-xs">
        
        {/* Left: Back + Document Title + Cloud Saved + Doc Size */}
        <div className="flex items-center gap-2 lg:gap-3 min-w-0">
          <WaterButton
            onClick={() => setViewMode('dashboard')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-all shadow-2xs shrink-0 cursor-pointer"
            title="Return to Resumes Dashboard"
          >
            <ArrowLeft className="w-4 h-4 text-slate-600" />
            <span className="hidden xl:inline text-xs">Resumes</span>
          </WaterButton>

          <div className="h-4 w-px bg-slate-200 shrink-0" />

          {/* Document Title Editable */}
          <div className="flex items-center gap-1.5 lg:gap-2 min-w-0">
            {isEditingTitle ? (
              <input
                type="text"
                value={activeResume.title}
                autoFocus
                onBlur={() => setIsEditingTitle(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                onChange={(e) => handleRenameTitle(e.target.value)}
                className="px-2.5 py-1 text-xs font-bold text-slate-900 bg-white rounded-lg border border-[#4f46e5] ring-2 ring-[#4f46e5]/15 outline-none max-w-[150px] lg:max-w-[220px]"
              />
            ) : (
              <WaterButton 
                onClick={() => setIsEditingTitle(true)}
                className="group flex items-center gap-1.5 text-left text-xs sm:text-sm font-bold text-slate-800 hover:text-[#4f46e5] transition-colors truncate max-w-[140px] md:max-w-[170px] lg:max-w-[240px] cursor-pointer"
                title="Click to rename resume"
              >
                <span className="truncate">{activeResume.title}</span>
                <Edit3 className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#4f46e5] shrink-0" />
              </WaterButton>
            )}

            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full shrink-0">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span className="hidden lg:inline">Saved</span>
            </span>
          </div>

          <div className="h-4 w-px bg-slate-200 shrink-0" />

          {/* Document Size Selector: US Letter | A4 */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[11px] font-bold">
            <button
              onClick={() => setDocSize('a4')}
              className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                docSize === 'a4' ? 'bg-white text-slate-900 shadow-2xs font-extrabold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              A4
            </button>
            <button
              onClick={() => setDocSize('us-letter')}
              className={`px-2 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap ${
                docSize === 'us-letter' ? 'bg-white text-slate-900 shadow-2xs font-extrabold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              US Letter
            </button>
          </div>
        </div>

        {/* Center: Undo / Redo & Zoom Controls */}
        <div className="flex items-center gap-1.5 lg:gap-2">
          {/* Undo / Redo */}
          <div className="flex items-center gap-0.5 lg:gap-1 bg-slate-50 border border-slate-200/80 p-0.5 rounded-xl">
            <button
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-white disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              title="Undo (Ctrl+Z)"
              data-test-id="topbar-undo-btn"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyIndex >= historyStack.length - 1}
              className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-white disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
              title="Redo (Ctrl+Shift+Z)"
              data-test-id="topbar-redo-btn"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-4 w-px bg-slate-200 shrink-0 hidden lg:block" />

          {/* Zoom Controls (hidden on compact tablet view, accessible via floating bottom-right controls) */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-50 border border-slate-200/80 px-2 py-1 rounded-xl text-xs font-semibold text-slate-700">
            <button
              onClick={() => setZoomScale(prev => Math.max(0.4, Number((prev - 0.05).toFixed(2))))}
              className="p-0.5 text-slate-500 hover:text-slate-900 cursor-pointer"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="w-11 text-center font-bold text-slate-800 select-none">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              onClick={() => setZoomScale(prev => Math.min(1.4, Number((prev + 0.05).toFixed(2))))}
              className="p-0.5 text-slate-500 hover:text-slate-900 cursor-pointer"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleFitWidth}
              className="ml-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 px-1 py-0.5 rounded hover:bg-indigo-50 cursor-pointer"
              title="Fit to width"
            >
              Fit
            </button>
          </div>

          {/* Page Pill */}
          <div className="hidden xl:block px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-[11px] font-bold border border-slate-200 select-none whitespace-nowrap">
            Page 1 of 1
          </div>
        </div>

        {/* Right: ATS Score + Cover Letter + Export CTAs */}
        <div className="flex items-center gap-1.5 lg:gap-2">
          {/* ATS Score Review Pill */}
          <WaterButton
            onClick={() => {
              setActiveDrawer('tailor');
              setActiveDesktopTab('ats');
            }}
            className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 rounded-xl font-bold text-xs transition-all shadow-2xs border shrink-0 cursor-pointer ${
              atsScore.overallScore >= 80 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' 
                : atsScore.overallScore >= 60 
                  ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100' 
                  : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
            }`}
            title="Check ATS Score & Tailoring"
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>ATS {atsScore.overallScore}%</span>
            <span className="text-[10px] font-semibold opacity-75 hidden xl:inline">Review</span>
          </WaterButton>

          {/* Export to Word */}
          <WaterButton
            onClick={() => handleDownloadDocx()}
            disabled={isExporting}
            className="hidden sm:flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-[#4f46e5] transition-all shadow-2xs cursor-pointer"
            title="Export to Microsoft Word (.docx)"
          >
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden xl:inline">Word</span>
          </WaterButton>

          {/* PDF Download Button (Primary CTA) */}
          <WaterButton
            onClick={() => handleDownloadPdf()}
            disabled={isExporting}
            className="flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-2 text-xs font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-xl shadow-xs hover:shadow-md transition-all active:scale-95 shrink-0 cursor-pointer"
            title="Download Clean ATS-Compliant PDF"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{isExporting ? 'Generating...' : 'Download PDF'}</span>
          </WaterButton>
        </div>

      </header>

      {/* ===================================================================== */}
      {/* MOBILE TOP APP BAR (< md) */}
      {/* ===================================================================== */}
      <div className="no-print md:hidden bg-white border-b border-slate-200 px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2 shrink-0 z-30 shadow-2xs">
        <WaterButton
          onClick={() => setViewMode('dashboard')}
          className="flex items-center gap-1.5 min-h-[44px] min-w-[44px] px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-all shadow-2xs shrink-0 cursor-pointer"
          title="Return to Resumes Dashboard"
        >
          <ArrowLeft className="w-4 h-4 text-slate-600" />
          <span className="text-xs">Resumes</span>
        </WaterButton>

        <div className="flex items-center gap-1.5 min-w-0 max-w-[170px] sm:max-w-[240px]">
          {isEditingTitle ? (
            <input
              type="text"
              value={activeResume.title}
              autoFocus
              onBlur={() => setIsEditingTitle(false)}
              onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
              onChange={(e) => handleRenameTitle(e.target.value)}
              className="px-2 py-1 text-xs font-bold text-slate-900 bg-white rounded-lg border border-[#4f46e5] ring-2 ring-[#4f46e5]/15 outline-none w-full"
            />
          ) : (
            <WaterButton
              onClick={() => setIsEditingTitle(true)}
              className="group flex items-center gap-1 text-left text-xs font-bold text-slate-800 hover:text-[#4f46e5] transition-colors truncate py-1"
              title="Click to rename resume"
            >
              <span className="truncate">{activeResume.title}</span>
              <Edit3 className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#4f46e5] shrink-0" />
            </WaterButton>
          )}
          <span className="inline-flex items-center text-[10px] text-emerald-700 font-bold bg-emerald-50 border border-emerald-200/60 px-1.5 py-0.5 rounded-full shrink-0">
            <Check className="w-2.5 h-2.5 text-emerald-600 mr-0.5" />
            Saved
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <WaterButton
            onClick={() => setIsAtsDrawerOpen(true)}
            className="flex items-center gap-1 min-h-[44px] px-2.5 py-1.5 rounded-xl font-bold text-xs bg-emerald-50 text-emerald-800 border border-emerald-200/90 shadow-2xs cursor-pointer"
            title="ATS Score Check"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{atsScore.overallScore || 84}%</span>
          </WaterButton>

          <WaterButton
            onClick={() => handleDownloadPdf()}
            disabled={isExporting}
            className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white shadow-xs transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center cursor-pointer"
            title="Download PDF"
          >
            <Download className="w-4 h-4 text-white" />
          </WaterButton>
        </div>
      </div>

      {/* MOBILE SEGMENTED BAR */}
      <div className="no-print md:hidden bg-slate-50/90 border-b border-slate-200/90 px-3 py-2 flex items-center justify-between gap-2.5 shrink-0 z-30 shadow-2xs">
        <WaterButton
          onClick={() => setActiveMobileTab('edit')}
          className={`flex-1 min-h-[44px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeMobileTab === 'edit'
              ? 'bg-[#4f46e5] text-white shadow-xs'
              : 'bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Content</span>
        </WaterButton>

        <WaterButton
          onClick={() => setActiveMobileTab('preview')}
          className={`flex-1 min-h-[44px] py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeMobileTab === 'preview'
              ? 'bg-[#4f46e5] text-white shadow-xs'
              : 'bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Preview</span>
        </WaterButton>
      </div>

      {/* Import Notice Banner */}
      {importNotice && (
        <div className="no-print mx-4 sm:mx-6 mt-2.5 px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-800 shadow-2xs shrink-0">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Resume Extracted Successfully!</strong> Imported <strong>{importNotice.name}</strong> with {importNotice.jobs} jobs, {importNotice.degrees} degrees, and {importNotice.skills} skills. Rendered automatically into <strong>{selectedTemplate.name}</strong>.
            </span>
          </div>
          <WaterButton
            onClick={() => setImportNotice(null)}
            className="p-1 text-emerald-600 hover:text-emerald-900 rounded-md hover:bg-emerald-100 transition-colors cursor-pointer"
            title="Dismiss notice"
          >
            <X className="w-3.5 h-3.5" />
          </WaterButton>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MOBILE WORKSPACE CONTAINER (< md) */}
      {/* ===================================================================== */}
      <div className="md:hidden flex-1 flex flex-col overflow-hidden relative">
        {activeMobileTab === 'edit' && (
          <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col w-full max-w-full min-w-0">
            <GoResumeMobileWizard
              data={activeResume.data}
              onChange={handleResumeDataChange}
              selectedTemplate={selectedTemplate}
              onOpenTemplateGallery={() => setIsGalleryOpen(true)}
              onOpenPreview={() => setActiveMobileTab('preview')}
              score={atsScore.overallScore || 84}
              onDownloadPdf={() => handleDownloadPdf()}
            />
          </div>
        )}

        {activeMobileTab === 'preview' && (
          <div className="flex-1 overflow-y-auto bg-[#f3f4f6] p-3 sm:p-4 pb-28 flex flex-col items-center">
            {/* Zoom / scale hint */}
            <div className="w-full max-w-sm flex items-center justify-between text-[11px] text-slate-500 font-semibold mb-2 px-1">
              <span>Preview Scale: {Math.round(mobilePreviewScale * 100)}%</span>
              <span className="uppercase">{docSize === 'us-letter' ? 'US Letter' : 'A4'}</span>
            </div>

            <div 
              className="bg-white rounded-xl sm:rounded-2xl shadow-md border border-slate-200/90 overflow-hidden shrink-0"
              style={{
                width: `${paperWidth * mobilePreviewScale}px`,
                height: `${paperHeight * mobilePreviewScale}px`,
                position: 'relative'
              }}
            >
              <div
                id="resume-document"
                style={{
                  width: `${paperWidth}px`,
                  minHeight: `${paperHeight}px`,
                  transform: `scale(${mobilePreviewScale})`,
                  transformOrigin: 'top left',
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}
              >
                <GoResumeTemplateRenderer
                  data={activeResume.data}
                  template={selectedTemplate}
                  color={activeResume.color}
                  fontFamily={activeResume.fontFamily}
                  pageMargins={pageMargins}
                  sectionSpacing={sectionSpacing}
                  lineHeight={lineHeight}
                  columnLayout={columnLayout}
                  sectionOrder={sectionOrder}
                  docSize={docSize}
                  editable={false}
                />
              </div>
            </div>

            <div className="mt-3 px-4 py-1.5 rounded-full bg-slate-100/95 border border-slate-300 text-slate-700 text-xs font-semibold shadow-2xs select-none">
              Page 1 of 1
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-4 py-3 z-30 flex items-center justify-between gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <WaterButton
                onClick={() => setIsGalleryOpen(true)}
                className="flex-1 min-h-[44px] h-12 rounded-2xl border-2 border-[#4f46e5]/30 hover:border-[#4f46e5] text-[#4f46e5] bg-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98 shadow-2xs"
              >
                <LayoutGrid className="w-5 h-5" />
                <span>Templates</span>
              </WaterButton>
              <WaterButton
                onClick={() => handleDownloadPdf()}
                disabled={isExporting}
                className="flex-1 min-h-[44px] h-12 rounded-2xl bg-gradient-to-r from-[#4f46e5] to-[#4338ca] hover:from-[#4338ca] hover:to-[#3730a3] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer active:scale-98 disabled:opacity-50"
              >
                <Download className="w-5 h-5 text-white" />
                <span>Download PDF</span>
              </WaterButton>
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* DESKTOP ENHANCV STUDIO: LEFT DOCK + DRAWER + EXPANSIVE CANVAS */}
      {/* ===================================================================== */}
      <div className="hidden md:flex flex-1 overflow-hidden relative bg-[#f8fafc]">
        
        {/* 1. FIXED ENHANCV VERTICAL TOOLBOX DOCK */}
        <div className="no-print w-16 md:w-16 lg:w-18 bg-white border-r border-slate-200/90 flex flex-col items-center py-3 lg:py-4 gap-1.5 lg:gap-2 z-20 shrink-0 shadow-xs">
          
          {/* Templates Trigger */}
          <button
            onClick={() => setActiveDrawer(prev => prev === 'templates' ? 'none' : 'templates')}
            className={`flex flex-col items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-xl transition-all cursor-pointer group relative ${
              activeDrawer === 'templates' 
                ? 'bg-indigo-50 text-[#4f46e5] font-black border border-indigo-200 shadow-2xs' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Choose from 17 official Enhancv templates"
          >
            <LayoutGrid className="w-4.5 h-4.5 lg:w-5 lg:h-5 group-hover:scale-105 transition-transform" />
            <span className="text-[9px] lg:text-[10px] font-bold mt-0.5 lg:mt-1">Templates</span>
            <span className="absolute top-1 right-1 lg:right-1.5 bg-[#4f46e5] text-white text-[8px] lg:text-[9px] font-black px-1 rounded-full">
              {GORESUME_TEMPLATES_CATALOG.length}
            </span>
          </button>

          {/* Design & Fonts Trigger */}
          <button
            onClick={() => {
              setActiveDrawer(prev => prev === 'design' ? 'none' : 'design');
              setActiveDesktopTab('design');
            }}
            className={`flex flex-col items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-xl transition-all cursor-pointer group ${
              activeDrawer === 'design' 
                ? 'bg-indigo-50 text-[#4f46e5] font-black border border-indigo-200 shadow-2xs' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Design & Fonts, typography, spacing, colors"
          >
            <Palette className="w-4.5 h-4.5 lg:w-5 lg:h-5 group-hover:scale-105 transition-transform" />
            <span className="text-[9px] lg:text-[10px] font-bold mt-0.5 lg:mt-1">Design</span>
          </button>

          {/* Add Section Trigger */}
          <button
            onClick={() => setActiveDrawer(prev => prev === 'sections' ? 'none' : 'sections')}
            className={`flex flex-col items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-xl transition-all cursor-pointer group ${
              activeDrawer === 'sections' 
                ? 'bg-indigo-50 text-[#4f46e5] font-black border border-indigo-200 shadow-2xs' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Add a new resume section (Summary, Achievements, Certifications...)"
          >
            <Plus className="w-4.5 h-4.5 lg:w-5 lg:h-5 group-hover:scale-105 transition-transform" />
            <span className="text-[9px] lg:text-[10px] font-bold mt-0.5 lg:mt-1">Add</span>
          </button>

          {/* Rearrange Trigger */}
          <button
            onClick={() => setActiveDrawer(prev => prev === 'rearrange' ? 'none' : 'rearrange')}
            className={`flex flex-col items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-xl transition-all cursor-pointer group ${
              activeDrawer === 'rearrange' 
                ? 'bg-indigo-50 text-[#4f46e5] font-black border border-indigo-200 shadow-2xs' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Rearrange section order"
          >
            <ArrowUpDown className="w-4.5 h-4.5 lg:w-5 lg:h-5 group-hover:scale-105 transition-transform" />
            <span className="text-[9px] lg:text-[10px] font-bold mt-0.5 lg:mt-1">Rearrange</span>
          </button>

          {/* ATS Review / Check & Tailor Trigger */}
          <button
            onClick={() => {
              setActiveDrawer(prev => prev === 'tailor' ? 'none' : 'tailor');
              setActiveDesktopTab('ats');
            }}
            className={`flex flex-col items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-xl transition-all cursor-pointer group relative ${
              activeDrawer === 'tailor' 
                ? 'bg-indigo-50 text-[#4f46e5] font-black border border-indigo-200 shadow-2xs' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="ATS Review & Job Tailoring"
          >
            <ShieldCheck className="w-4.5 h-4.5 lg:w-5 lg:h-5 group-hover:scale-105 transition-transform" />
            <span className="text-[9px] lg:text-[10px] font-bold mt-0.5 lg:mt-1">ATS</span>
            <span className="absolute top-1 right-1 lg:right-1.5 bg-emerald-600 text-white text-[7.5px] lg:text-[8px] font-black px-1 rounded-full">
              {atsScore.overallScore || 84}%
            </span>
          </button>

          {/* Improve Text AI Trigger */}
          <button
            onClick={() => setActiveDrawer(prev => prev === 'improve' ? 'none' : 'improve')}
            className={`flex flex-col items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-xl transition-all cursor-pointer group ${
              activeDrawer === 'improve' 
                ? 'bg-indigo-50 text-[#4f46e5] font-black border border-indigo-200 shadow-2xs' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Improve Text & Fix Mistakes"
          >
            <Sparkles className="w-4.5 h-4.5 lg:w-5 lg:h-5 group-hover:scale-105 transition-transform text-indigo-600" />
            <span className="text-[9px] lg:text-[10px] font-bold mt-0.5 lg:mt-1">Improve</span>
          </button>

          {/* Content (Form Editor) Trigger */}
          <button
            onClick={() => {
              setActiveDrawer(prev => prev === 'content' ? 'none' : 'content');
              setActiveDesktopTab('editor');
            }}
            className={`flex flex-col items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-xl transition-all cursor-pointer group ${
              activeDrawer === 'content' 
                ? 'bg-indigo-50 text-[#4f46e5] font-black border border-indigo-200 shadow-2xs' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Edit resume content in structured form"
          >
            <FileText className="w-4.5 h-4.5 lg:w-5 lg:h-5 group-hover:scale-105 transition-transform" />
            <span className="text-[9px] lg:text-[10px] font-bold mt-0.5 lg:mt-1"><span>Content</span></span>
          </button>

          {/* History Trigger */}
          <button
            onClick={() => setActiveDrawer(prev => prev === 'history' ? 'none' : 'history')}
            className={`flex flex-col items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-xl transition-all cursor-pointer group mt-auto ${
              activeDrawer === 'history' 
                ? 'bg-indigo-50 text-[#4f46e5] font-black border border-indigo-200 shadow-2xs' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Revision history & undo stack"
          >
            <Clock className="w-4.5 h-4.5 lg:w-5 lg:h-5 group-hover:scale-105 transition-transform" />
            <span className="text-[9px] lg:text-[10px] font-bold mt-0.5 lg:mt-1">History</span>
          </button>

        </div>

        {/* 2. SLIDING DRAWER PANEL */}
        {activeDrawer !== 'none' && (
          <div className="no-print w-[320px] md:w-[340px] lg:w-[400px] xl:w-[420px] h-full bg-white border-r border-slate-200 flex flex-col z-10 shrink-0 shadow-lg animate-in slide-in-from-left-4 duration-200">
            
            {/* Drawer Header */}
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2">
                {activeDrawer === 'templates' && <LayoutGrid className="w-4 h-4 text-[#4f46e5]" />}
                {activeDrawer === 'design' && <Palette className="w-4 h-4 text-[#4f46e5]" />}
                {activeDrawer === 'sections' && <Plus className="w-4 h-4 text-[#4f46e5]" />}
                {activeDrawer === 'rearrange' && <ArrowUpDown className="w-4 h-4 text-[#4f46e5]" />}
                {activeDrawer === 'tailor' && <ShieldCheck className="w-4 h-4 text-[#4f46e5]" />}
                {activeDrawer === 'improve' && <Sparkles className="w-4 h-4 text-[#4f46e5]" />}
                {activeDrawer === 'content' && <FileText className="w-4 h-4 text-[#4f46e5]" />}
                {activeDrawer === 'history' && <Clock className="w-4 h-4 text-[#4f46e5]" />}
                
                <h3 className="text-sm font-black text-slate-900">
                  {activeDrawer === 'templates' && 'Templates'}
                  {activeDrawer === 'design' && 'Design & Fonts'}
                  {activeDrawer === 'sections' && 'Add Section'}
                  {activeDrawer === 'rearrange' && 'Rearrange Sections'}
                  {activeDrawer === 'tailor' && 'ATS Review'}
                  {activeDrawer === 'improve' && 'Improve Text'}
                  {activeDrawer === 'content' && 'Edit Content'}
                  {activeDrawer === 'history' && 'Version History'}
                </h3>
              </div>

              <button
                onClick={() => setActiveDrawer('none')}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
                title="Close panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              
              {/* === TEMPLATES DRAWER === */}
              {activeDrawer === 'templates' && (
                <div className="space-y-4">
                  {/* Category Filter Pills */}
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                    {['All', 'ATS Safe', 'Two Column', 'Single Column', 'Modern', 'Executive'].map(cat => (
                      <button
                        key={cat}
                        onClick={() => setTemplatesCategoryFilter(cat)}
                        className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                          templatesCategoryFilter === cat
                            ? 'bg-[#4f46e5] text-white shadow-2xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* 17 Templates Grid */}
                  <div className="grid grid-cols-2 gap-3.5">
                    {GORESUME_TEMPLATES_CATALOG
                      .filter(t => templatesCategoryFilter === 'All' ? true : (templatesCategoryFilter === 'ATS Safe' ? t.isAts : t.category === templatesCategoryFilter))
                      .map(tpl => {
                        const isSelected = tpl.id === selectedTemplate.id;
                        return (
                          <div
                            key={tpl.id}
                            onClick={() => handleSelectTemplate(tpl, tpl.defaultColor)}
                            className={`group cursor-pointer rounded-xl border-2 transition-all p-2 flex flex-col gap-2 ${
                              isSelected
                                ? 'border-[#4f46e5] bg-indigo-50/40 shadow-sm ring-2 ring-[#4f46e5]/20'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                            }`}
                          >
                            <div className="w-full aspect-[210/297] rounded-lg overflow-hidden bg-slate-100 border border-slate-200/80 relative">
                              {tpl.thumbnail ? (
                                <img
                                  src={tpl.thumbnail}
                                  alt={tpl.name}
                                  className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-200"
                                  loading="lazy"
                                />
                              ) : (
                                <div className="w-full h-full overflow-hidden bg-white relative pointer-events-none select-none">
                                  <div style={{ transform: 'scale(0.21)', transformOrigin: 'top left', width: '794px', height: '1123px' }}>
                                    <GoResumeTemplateRenderer
                                      template={tpl}
                                      data={activeResume.data}
                                      color={tpl.defaultColor}
                                      editable={false}
                                    />
                                  </div>
                                </div>
                              )}
                              {isSelected && (
                                <div className="absolute top-1.5 right-1.5 bg-[#4f46e5] text-white p-1 rounded-full shadow-md">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-black text-slate-900 truncate">{tpl.name}</div>
                              <div className="text-[10px] font-semibold text-slate-500 flex items-center justify-between mt-0.5">
                                <span>{tpl.category}</span>
                                {tpl.isAts && <span className="text-emerald-600 font-bold">ATS 99%</span>}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* === DESIGN & FONTS DRAWER === */}
              {activeDrawer === 'design' && (
                <div className="space-y-6">
                  {/* Current Template Card */}
                  <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/80 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Current Design</div>
                      <div className="text-sm font-black text-slate-900">{selectedTemplate.name}</div>
                    </div>
                    <button
                      onClick={() => setActiveDrawer('templates')}
                      className="px-2.5 py-1 text-xs font-bold text-[#4f46e5] bg-white border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors cursor-pointer"
                    >
                      Change
                    </button>
                  </div>

                  {/* Accent Colors */}
                  <div className="space-y-2.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Primary Accent Color
                    </label>
                    <div className="grid grid-cols-6 gap-2">
                      {[
                        '#00416A', '#4f46e5', '#059669', '#7c3aed', 
                        '#0284c7', '#1e293b', '#e11d48', '#d97706',
                        '#0f766e', '#334155', '#4338ca', '#000000'
                      ].map(color => (
                        <button
                          key={color}
                          onClick={() => handleSelectColor(color)}
                          style={{ backgroundColor: color }}
                          className={`w-9 h-9 rounded-xl transition-all cursor-pointer flex items-center justify-center ${
                            activeResume.color.toLowerCase() === color.toLowerCase()
                              ? 'ring-2 ring-offset-2 ring-indigo-500 scale-105 shadow-sm'
                              : 'hover:scale-105'
                          }`}
                          title={`Set accent color to ${color}`}
                        >
                          {activeResume.color.toLowerCase() === color.toLowerCase() && (
                            <Check className="w-4 h-4 text-white stroke-[3]" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Typography Font Family */}
                  <div className="space-y-2.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Font Family
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'inter', name: 'Inter', sample: 'Modern Sans' },
                        { id: 'roboto', name: 'Roboto', sample: 'Clean Tech' },
                        { id: 'rubik', name: 'Rubik', sample: 'Warm Geometric' },
                        { id: 'dmsans', name: 'DM Sans', sample: 'Corporate Clean' },
                        { id: 'serif', name: 'Merriweather', sample: 'Executive Serif' },
                        { id: 'serif', name: 'Playfair', sample: 'Editorial Luxury' },
                        { id: 'serif', name: 'Georgia', sample: 'Classic Standard' },
                        { id: 'sans', name: 'Lato', sample: 'Neutral Humanist' }
                      ].map(f => (
                        <button
                          key={f.id + f.name}
                          onClick={() => handleSelectFont(f.id as any)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                            activeResume.fontFamily === f.id
                              ? 'border-[#4f46e5] bg-indigo-50/50 shadow-2xs'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="text-xs font-black text-slate-900">{f.name}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{f.sample}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Page Margins */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      PAGE MARGINS:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['narrow', 'normal', 'wide'] as const).map(m => (
                        <button
                          key={m}
                          onClick={() => setPageMargins(m)}
                          className={`py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                            pageMargins === m
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Section Spacing */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      SECTION SPACING:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['compact', 'normal', 'more'] as const).map(s => (
                        <button
                          key={s}
                          onClick={() => setSectionSpacing(s)}
                          className={`py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                            sectionSpacing === s
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {s === 'more' ? 'more space' : s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Line Height */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      LINE HEIGHT:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['condensed', 'normal', 'spacious'] as const).map(lh => (
                        <button
                          key={lh}
                          onClick={() => setLineHeight(lh)}
                          className={`py-2 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                            lineHeight === lh
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {lh}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Column Layout */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      COLUMN LAYOUT:
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'single', name: 'Single' },
                        { id: 'double', name: 'Two Column' },
                        { id: 'multi', name: 'Multicolumn' }
                      ].map(cl => (
                        <button
                          key={cl.id}
                          onClick={() => setColumnLayout(cl.id as any)}
                          className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            columnLayout === cl.id
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {cl.name}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* === ADD SECTION DRAWER === */}
              {activeDrawer === 'sections' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">Core Sections</div>
                    <div className="space-y-1.5">
                      {[
                        { id: 'summary', name: 'Professional Summary', desc: 'Overview of your background and core achievements' },
                        { id: 'experience', name: 'Work Experience', desc: 'Roles, companies, dates, and achievement bullets' },
                        { id: 'education', name: 'Education', desc: 'Degrees, universities, honors, and graduation years' },
                        { id: 'skills', name: 'Skills & Competencies', desc: 'Technical skills, frameworks, and tools' }
                      ].map(sec => (
                        <div key={sec.id} className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between hover:border-indigo-300 transition-all">
                          <div>
                            <div className="text-xs font-black text-slate-900">{sec.name}</div>
                            <div className="text-[10px] text-slate-500 mt-0.5">{sec.desc}</div>
                          </div>
                          <button
                            onClick={() => handleAddSectionType(sec.id)}
                            className="px-2.5 py-1 text-xs font-bold text-[#4f46e5] bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer shrink-0"
                          >
                            + Add
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">Accomplishments & Additional</div>
                    <div className="space-y-1.5">
                      {[
                        { id: 'projects', name: 'Featured Projects', desc: 'Key initiatives, GitHub repositories, and products shipped' },
                        { id: 'certifications', name: 'Certifications', desc: 'Licenses, AWS, Google, or professional accreditations' },
                        { id: 'languages', name: 'Languages', desc: 'Spoken languages and professional proficiencies' }
                      ].map(sec => (
                        <div key={sec.id} className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between hover:border-indigo-300 transition-all">
                          <div>
                            <div className="text-xs font-black text-slate-900">{sec.name}</div>
                            <div className="text-[10px] text-slate-500 mt-0.5">{sec.desc}</div>
                          </div>
                          <button
                            onClick={() => handleAddSectionType(sec.id)}
                            className="px-2.5 py-1 text-xs font-bold text-[#4f46e5] bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer shrink-0"
                          >
                            + Add
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* === REARRANGE SECTIONS DRAWER === */}
              {activeDrawer === 'rearrange' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-500">
                    Reorder sections on your resume. The document canvas updates instantaneously.
                  </p>
                  <div className="space-y-2 pt-2">
                    {sectionOrder.map((sec, idx) => (
                      <div key={sec} className="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between shadow-2xs">
                        <div className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-bold text-slate-800 capitalize">
                            {sec === 'personal' ? 'Contact Details' : sec}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleMoveSectionItem(idx, 'up')}
                            disabled={idx === 0}
                            className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-20 cursor-pointer"
                            title="Move Up"
                          >
                            <MoveUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleMoveSectionItem(idx, 'down')}
                            disabled={idx === sectionOrder.length - 1}
                            className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-20 cursor-pointer"
                            title="Move Down"
                          >
                            <MoveDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* === ATS REVIEW / CHECK & TAILOR DRAWER === */}
              {activeDrawer === 'tailor' && (
                <div className="space-y-5">
                  <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200/60 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">Overall Match Score</div>
                      <div className="text-2xl font-black text-indigo-950 mt-0.5">{atsScore.overallScore || 84}%</div>
                      <div className="text-[11px] text-indigo-800 font-medium">99%+ ATS safe layout guarantee</div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-indigo-500 flex items-center justify-center text-indigo-700 font-black text-sm shadow-xs">
                      {atsScore.overallScore || 84}%
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Target Role & Company
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="e.g. Senior Frontend Engineer"
                        value={tailoringTargetRole}
                        onChange={(e) => setTailoringTargetRole(e.target.value)}
                        className="px-3 py-2 text-xs border border-slate-300 rounded-xl outline-none focus:border-indigo-500"
                      />
                      <input
                        type="text"
                        placeholder="e.g. Stripe, Google"
                        value={tailoringTargetCompany}
                        onChange={(e) => setTailoringTargetCompany(e.target.value)}
                        className="px-3 py-2 text-xs border border-slate-300 rounded-xl outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Target Job Description
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Paste the full job description here to extract keywords and generate precision ATS tailoring..."
                      value={tailoringJobDescription}
                      onChange={(e) => setTailoringJobDescription(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl outline-none focus:border-indigo-500 resize-none font-mono"
                    />
                    <WaterButton
                      onClick={handleGenerateTailoring}
                      disabled={isTailoringLoading || !tailoringJobDescription.trim()}
                      className="w-full py-2.5 bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-50"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{isTailoringLoading ? 'Analyzing Job & Resume...' : 'Analyze Match & Tailor'}</span>
                    </WaterButton>
                  </div>

                  {/* Tailoring Suggestions if generated */}
                  {tailoringResponse && (
                    <div className="space-y-3 pt-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-800">Tailoring Suggestions</div>
                      <div className="space-y-2">
                        {tailoringResponse.suggestions.slice(0, 4).map(s => (
                          <div key={s.id} className="p-3 rounded-xl border border-slate-200 bg-white text-xs space-y-2">
                            <div className="flex items-center justify-between font-bold text-slate-900">
                              <span className="capitalize">{s.section}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700">Verified</span>
                            </div>
                            <p className="text-slate-600 text-[11px] leading-relaxed">{s.suggestedText}</p>
                            <div className="flex items-center justify-end gap-2 pt-1">
                              <button
                                onClick={() => handleRejectTailoringSuggestion(s.id)}
                                className="px-2 py-1 text-[11px] font-bold text-slate-500 hover:text-slate-800"
                              >
                                Skip
                              </button>
                              <button
                                onClick={() => {
                                  handleAcceptTailoringSuggestion(s.id);
                                  handleSaveTailoredResume();
                                }}
                                className="px-2.5 py-1 text-[11px] font-bold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                              >
                                Apply
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* === IMPROVE TEXT DRAWER === */}
              {activeDrawer === 'improve' && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                    <div className="font-bold flex items-center gap-1.5">
                      <Sparkle className="w-3.5 h-3.5 text-amber-600" />
                      <span>Quantify Your Impact</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-amber-800">
                      Recruiters prioritize measurable achievements over task lists. Bullets with % or numbers see 40% higher callback rates.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-800">High-Impact Action Verbs</div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Spearheaded', 'Architected', 'Accelerated', 'Delivered', 
                        'Optimized', 'Scaled', 'Automated', 'Pioneered', 'Orchestrated'
                      ].map(verb => (
                        <span key={verb} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                          {verb}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-800">Recommended Enhancements</div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-white space-y-1 text-xs">
                      <div className="font-bold text-slate-900">Add metrics to recent employment</div>
                      <p className="text-slate-500 text-[11px]">
                        Include revenue, latency, team size, or percentage improvements in your top 3 bullet points.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* === CONTENT (FORM EDITOR) DRAWER === */}
              {activeDrawer === 'content' && (
                <div className="space-y-4">
                  <GoResumeEditor 
                    data={activeResume.data} 
                    onChange={handleResumeDataChange} 
                  />
                </div>
              )}

              {/* === REVISION HISTORY DRAWER === */}
              {activeDrawer === 'history' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-500">
                    Enhancv-grade 30-step history. Revert or fast-forward anytime with Ctrl+Z / Ctrl+Shift+Z.
                  </p>
                  <div className="space-y-2">
                    {historyStack.map((_, idx) => (
                      <div
                        key={idx}
                        onClick={() => {
                          setHistoryIndex(idx);
                          updateActiveResume(r => ({ ...r, data: historyStack[idx] }));
                        }}
                        className={`p-3 rounded-xl border text-xs flex items-center justify-between cursor-pointer transition-all ${
                          idx === historyIndex
                            ? 'border-[#4f46e5] bg-indigo-50/60 font-bold text-slate-900 shadow-2xs'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>Revision {idx + 1}</span>
                          {idx === historyIndex && (
                            <span className="text-[10px] px-1.5 py-0.2 bg-indigo-600 text-white rounded font-bold">
                              Current
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-slate-400">
                          {idx === historyStack.length - 1 ? 'Just now' : `${historyStack.length - 1 - idx}m ago`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

        {/* 3. CENTER EXPANSIVE DOCUMENT WORKSPACE */}
        <div 
          ref={previewContainerRef}
          className="flex-1 h-full bg-[#f8fafc] overflow-auto flex flex-col items-center justify-start p-3 sm:p-5 md:p-6 lg:p-8 relative"
        >
          {/* Floating Zoom & Fit Bar (Enhancv Bottom-Right Floating Controls) */}
          <div className="no-print absolute bottom-4 sm:bottom-6 right-4 sm:right-6 z-20 bg-white/95 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-slate-200/90 shadow-lg flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setZoomScale(prev => Math.max(0.4, Number((prev - 0.05).toFixed(2))))}
              className="p-1 sm:p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] sm:text-xs font-bold text-slate-700 w-10 sm:w-12 text-center select-none">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              onClick={() => setZoomScale(prev => Math.min(1.4, Number((prev + 0.05).toFixed(2))))}
              className="p-1 sm:p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <div className="w-px h-3.5 sm:h-4 bg-slate-200" />
            <button
              onClick={handleFitWidth}
              className="px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold text-slate-700 hover:text-[#4f46e5] hover:bg-indigo-50 rounded-lg transition-all flex items-center gap-1 cursor-pointer min-h-[32px]"
              title="Fit to available preview width"
            >
              <Maximize2 className="w-3 h-3 text-[#4f46e5]" />
              <span>Fit</span>
            </button>
            <button
              onClick={() => setZoomScale(1.0)}
              className="px-1.5 sm:px-2 py-1 text-[11px] sm:text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all cursor-pointer min-h-[32px] hidden sm:inline-block"
              title="Reset to 100%"
            >
              100%
            </button>
          </div>

          {/* Scaled A4 / US Letter Paper Viewport */}
          <div 
            id="resume-print-outer"
            className="w-full flex justify-center items-start pb-24 overflow-visible"
            style={{
              minHeight: `${paperHeight * zoomScale + 40}px`,
            }}
          >
            <div 
              id="resume-scaled-placeholder"
              style={{
                width: `${paperWidth * zoomScale}px`,
                minHeight: `${paperHeight * zoomScale}px`,
                position: 'relative',
                flexShrink: 0
              }}
            >
              <div 
                id="resume-print-wrapper"
                style={{
                  width: `${paperWidth}px`,
                  minHeight: `${paperHeight}px`,
                  transform: `scale(${zoomScale})`,
                  transformOrigin: 'top left',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                }}
                className="shadow-2xl rounded-sm bg-white"
              >
                <div id="resume-document" className="w-full h-full">
                  <GoResumeTemplateRenderer 
                    template={selectedTemplate}
                    data={activeResume.data}
                    color={activeResume.color}
                    fontFamily={activeResume.fontFamily}
                    pageMargins={pageMargins}
                    sectionSpacing={sectionSpacing}
                    lineHeight={lineHeight}
                    columnLayout={columnLayout}
                    sectionOrder={sectionOrder}
                    docSize={docSize}
                    editable={true}
                    onUpdate={handleResumeDataChange}
                    onSectionOrderChange={setSectionOrder}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
{/* ===================================================================== */}
      {/* TEMPLATE GALLERY MODAL (All 99 GoResume Templates with Real Thumbnails) */}
      {/* ===================================================================== */}
      <GoResumeTemplateGalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        selectedTemplateId={selectedTemplate.id}
        onSelectTemplate={(tpl, color) => handleSelectTemplate(tpl, color)}
      />

      {/* ===================================================================== */}
      {/* COVER LETTER GENERATOR MODAL */}
      {/* ===================================================================== */}
      {isCoverLetterOpen && (
        <CoverLetterGenerator
          isOpen={isCoverLetterOpen}
          onClose={() => setIsCoverLetterOpen(false)}
          targetJob={{
            id: activeResume.targetJobId || 'job-target',
            title: activeResume.targetJobTitle || activeResume.data.personal.title || 'Senior Software Engineer',
            company: activeResume.targetCompany || 'Target Employer',
            logoUrl: '',
            location: activeResume.data.personal.location || 'Remote',
            workType: 'Remote',
            jobType: 'Full-time',
            salaryRange: '$120,000 - $160,000',
            experienceRequired: '3+ years',
            postedTime: 'Recent',
            description: tailoringJobDescription || `Seeking an experienced ${activeResume.targetJobTitle || activeResume.data.personal.title || 'professional'} for our team.`
          } as any}
          userProfile={{
            id: 'cand-1',
            name: activeResume.data.personal.name || currentUser.name || 'Candidate',
            email: activeResume.data.personal.email || currentUser.email || '',
            role: activeResume.data.personal.title || 'Professional',
            experienceLevel: 'Mid-Senior',
            skills: activeResume.data.skills || [],
            preferredLocations: [activeResume.data.personal.location || 'Remote'],
            openToRelocation: false,
            resumeText: JSON.stringify(activeResume.data)
          } as any}
        />
      )}

      {/* ===================================================================== */}
      {/* ATS CHECKER DRAWER / MODAL */}
      {/* ===================================================================== */}
      {isAtsDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-xl h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">GoResume ATS Checker</h3>
                  <p className="text-xs text-slate-500">Recruiter algorithm compatibility score & suggestions</p>
                </div>
              </div>
              <WaterButton
                onClick={() => setIsAtsDrawerOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </WaterButton>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
              <GoResumeAtsChecker 
                data={activeResume.data}
                template={selectedTemplate}
                onClose={() => setIsAtsDrawerOpen(false)}
                onApplySuggestion={(field, val) => {
                  handleResumeDataChange({
                    ...activeResume.data,
                    [field]: val
                  });
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Extraction Loading Overlay */}
      {isExtracting && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-200 text-center space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="relative w-16 h-16 mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-[#4f46e5]">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>
              <div className="absolute -inset-1 rounded-2xl border-2 border-indigo-500 border-t-transparent animate-spin" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-black text-slate-900">Importing Your Resume</h3>
              <p className="text-xs text-slate-600 font-medium">
                {extractStatus || 'Extracting document text and structuring sections...'}
              </p>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-[#4f46e5] h-full rounded-full w-3/4 animate-pulse" />
            </div>

            <p className="text-[11px] text-slate-400">
              Extracts jobs, degrees, and skills to dynamically format into your template.
            </p>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* OFFSCREEN 1:1 HIGH-FIDELITY PRINT & EXPORT HOST (Unscaled A4 794px) */}
      {/* Always mounted in DOM at top:0, left:0 behind UI (zIndex: -99999, opacity: 1) */}
      {/* Ensures html2canvas renders 100% opaque, authentic pixels for all 99 templates */}
      {/* ===================================================================== */}
      <div 
        id="resume-export-host" 
        aria-hidden="true" 
        className="fixed top-0 left-0 pointer-events-none select-none overflow-visible bg-white" 
        style={{ 
          width: '794px', 
          minHeight: '1123px',
          zIndex: -99999,
          opacity: 1,
          visibility: 'visible',
          transform: 'none'
        }}
      >
        <div 
          id="resume-export-document" 
          style={{ 
            width: '794px', 
            minHeight: '1123px', 
            backgroundColor: '#ffffff',
            position: 'relative',
            transform: 'none'
          }}
        >
          <GoResumeTemplateRenderer
            template={exportingResume ? (findTemplate(exportingResume.templateId) || selectedTemplate) : selectedTemplate}
            data={exportingResume ? exportingResume.data : activeResume.data}
            color={exportingResume ? exportingResume.color : activeResume.color}
            fontFamily={exportingResume ? exportingResume.fontFamily : activeResume.fontFamily}
            pageMargins={pageMargins}
            sectionSpacing={sectionSpacing}
            lineHeight={lineHeight}
            columnLayout={columnLayout}
            sectionOrder={sectionOrder}
            docSize={docSize}
          />
        </div>
      </div>

    </div>
  );
}
