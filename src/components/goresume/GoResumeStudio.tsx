import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Download, Printer, FileText, Sparkles, ShieldCheck, CheckCircle2, 
  ZoomIn, ZoomOut, Maximize2, LayoutGrid, Palette, RefreshCw, 
  Eye, Edit3, X, Sliders, ArrowRight, ArrowLeft, Copy, Check, 
  UploadCloud, AlertCircle, Laptop, Smartphone, HelpCircle, Layers,
  Type, ChevronDown, ExternalLink, Zap, User, LogOut, MoreHorizontal
} from 'lucide-react';
import { GORESUME_TEMPLATES_CATALOG, GoResumeTemplate, findTemplate } from '../../data/goresumeTemplates';
import GoResumeTemplateRenderer, { ResumeData } from './GoResumeTemplateRenderer';
import GoResumeEditor from './GoResumeEditor';
import GoResumeAtsChecker, { computeAtsScore } from './GoResumeAtsChecker';
import GoResumeTemplateGalleryModal from './GoResumeTemplateGalleryModal';
import GoResumeMobileWizard from './GoResumeMobileWizard';
import GoResumeDashboard, { SavedResume } from './GoResumeDashboard';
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
      const saved = localStorage.getItem('jobmerge_goresume_resumes_v3');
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
  const [activeDesktopTab, setActiveDesktopTab] = useState<'editor' | 'design' | 'tailor' | 'ats'>('editor');
  const [activeMobileTab, setActiveMobileTab] = useState<'edit' | 'preview' | 'templates' | 'tailor' | 'ats'>('edit');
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

  // Mobile preview responsive scale factor matching A4 canvas
  const [mobilePreviewScale, setMobilePreviewScale] = useState(0.46);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        const w = window.innerWidth;
        if (w < 768) {
          const targetW = Math.min(w - 32, 420);
          setMobilePreviewScale(Number((targetW / 794).toFixed(3)));
        }
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
      const availableWidth = Math.max(300, containerWidth - 48);
      const fit = Math.min(1.2, Math.max(0.4, Number((availableWidth / 794).toFixed(2))));
      setZoomScale(fit);
    }
  }, []);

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
      localStorage.setItem('jobmerge_goresume_resumes_v3', JSON.stringify(resumes));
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
    updateActiveResume(r => ({
      ...r,
      updatedAt: 'Just now',
      data: updatedData
    }));
  };

  // Preload job from sessionStorage if redirected from job board or score checker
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
          }}
          onDownloadResume={(res) => handleDownloadPdf(res)}
          onCreateNew={() => setIsGalleryOpen(true)}
          onTriggerUpload={() => fileInputRef.current?.click()}
          onDuplicateResume={handleDuplicateResume}
          onDeleteResume={handleDeleteResume}
          onOpenTemplateGallery={() => setIsGalleryOpen(true)}
          onOpenAtsChecker={(id) => {
            setActiveResumeId(id);
            setViewMode('editor');
            setActiveDesktopTab('ats');
          }}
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
  // VIEW 3: RESUME EDITOR & LIVE STUDIO
  // =========================================================================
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
      {/* TOP NAVBAR (Primary: Title, Saved, Template | Secondary: ATS, Exports) */}
      {/* ===================================================================== */}
      <header className="no-print hidden md:flex min-h-16 bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5 flex-wrap items-center justify-between gap-3 z-30 shrink-0 shadow-xs">
        
        {/* Primary Group: Back + Editable Title + Saved + Template Selector */}
        <div className="flex items-center flex-wrap gap-2.5 sm:gap-3.5 min-w-0">
          
          <button
            onClick={() => setViewMode('dashboard')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-all shadow-2xs shrink-0"
            title="Return to Resumes Dashboard"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">All Resumes</span>
          </button>

          <div className="h-5 w-px bg-slate-200 hidden sm:block shrink-0" />

          {/* Document Title Editable + Saved Indicator */}
          <div className="flex items-center gap-2 min-w-0">
            {isEditingTitle ? (
              <input
                type="text"
                value={activeResume.title}
                autoFocus
                onBlur={() => setIsEditingTitle(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                onChange={(e) => handleRenameTitle(e.target.value)}
                className="px-2.5 py-1 text-xs font-bold text-slate-900 bg-white rounded-xl border border-[#4f46e5] ring-2 ring-[#4f46e5]/15 outline-none max-w-[180px] sm:max-w-[240px]"
              />
            ) : (
              <button 
                onClick={() => setIsEditingTitle(true)}
                className="group flex items-center gap-1.5 text-left text-xs sm:text-sm font-bold text-slate-800 hover:text-[#4f46e5] transition-colors truncate max-w-[130px] sm:max-w-[190px] lg:max-w-[240px]"
                title="Click to rename resume"
              >
                <span className="truncate">{activeResume.title}</span>
                <Edit3 className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#4f46e5] shrink-0" />
              </button>
            )}

            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full shrink-0">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>Saved</span>
            </span>
          </div>

          <div className="h-5 w-px bg-slate-200 hidden md:block shrink-0" />

          {/* Template Selector Button */}
          <button
            onClick={() => setIsGalleryOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50/60 hover:border-[#4f46e5]/40 transition-all text-xs font-bold text-slate-800 shadow-2xs shrink-0"
            title="Switch Resume Template"
          >
            <div className="w-5 h-6 rounded bg-slate-200 overflow-hidden shrink-0 border border-slate-300">
              <img src={selectedTemplate.thumbnail} alt="" className="w-full h-full object-cover object-top" />
            </div>
            <div className="flex flex-col text-left">
              <span className="truncate max-w-[100px] sm:max-w-[130px] leading-tight text-slate-900">
                {selectedTemplate.name}
              </span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase leading-none">
                {selectedTemplate.isAts ? 'ATS Safe' : 'Visual'}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </button>
        </div>

        {/* Secondary Group: ATS Score + Import + Print + Word + PDF Download */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          
          {/* Live ATS Score Pill Button */}
          <button
            onClick={() => setIsAtsDrawerOpen(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all shadow-2xs border shrink-0 ${
              atsScore.overallScore >= 80 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' 
                : atsScore.overallScore >= 60 
                  ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100' 
                  : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
            }`}
            title="Check ATS Score and Optimization Review"
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>ATS {atsScore.overallScore}%</span>
            <span className="text-[10px] font-semibold opacity-75 hidden sm:inline">Check</span>
          </button>

          {/* Hidden File Input for Resume Upload */}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept=".pdf,.docx,.txt" 
            className="hidden" 
          />

          {/* Desktop Direct Buttons: Import, Print, Word (visible on 2xl) */}
          <div className="hidden 2xl:flex items-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-2xs"
              title="Import an existing PDF/DOCX resume"
            >
              <UploadCloud className="w-3.5 h-3.5 text-slate-500" />
              <span>Import</span>
            </button>

            <button
              onClick={handlePrintResume}
              className="flex items-center gap-1 px-3 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-2xs"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print</span>
            </button>

            <button
              onClick={() => handleDownloadDocx()}
              disabled={isExporting}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-[#4f46e5] transition-all shadow-2xs"
              title="Export to Microsoft Word (.docx)"
            >
              <FileText className="w-3.5 h-3.5 text-slate-500" />
              <span>Word</span>
            </button>
          </div>

          {/* Responsive Overflow Actions Dropdown (< 2xl screens) */}
          <div className="relative 2xl:hidden" ref={moreMenuRef}>
            <button
              onClick={() => setIsMoreMenuOpen(prev => !prev)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-2xs"
              title="More export and import options"
            >
              <MoreHorizontal className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline">Actions</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {isMoreMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50">
                <button
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    fileInputRef.current?.click();
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#4f46e5] flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4 text-slate-500" />
                  <span>Import Resume</span>
                </button>
                <button
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    handlePrintResume();
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#4f46e5] flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-slate-500" />
                  <span>Print Resume</span>
                </button>
                <button
                  onClick={() => {
                    setIsMoreMenuOpen(false);
                    handleDownloadDocx();
                  }}
                  disabled={isExporting}
                  className="w-full px-3.5 py-2 text-left text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-[#4f46e5] flex items-center gap-2.5 transition-colors border-t border-slate-100 mt-1 pt-1.5 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-slate-500" />
                  <span>Export Word (.docx)</span>
                </button>
              </div>
            )}
          </div>

          {/* PDF Download Button (Primary CTA) */}
          <button
            onClick={() => handleDownloadPdf()}
            disabled={isExporting}
            className="flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-xl shadow-xs hover:shadow-md transition-all active:scale-95 shrink-0"
            title="Download Clean ATS-Compliant PDF"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>{isExporting ? 'Generating...' : 'Download PDF'}</span>
          </button>
        </div>

      </header>

      {/* ===================================================================== */}
      {/* MOBILE TOP APP BAR (< md) - GoResume 1:1 Clean Header */}
      {/* ===================================================================== */}
      <div className="no-print md:hidden bg-white border-b border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0 z-30 shadow-2xs">
        {/* Left: Back to Dashboard */}
        <button
          onClick={() => setViewMode('dashboard')}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-all shadow-2xs shrink-0 cursor-pointer"
          title="Return to Resumes Dashboard"
        >
          <ArrowLeft className="w-4 h-4 text-slate-600" />
          <span className="text-xs">Resumes</span>
        </button>

        {/* Center: Title + Saved Badge */}
        <div className="flex items-center gap-1.5 min-w-0 max-w-[170px] sm:max-w-[220px]">
          {isEditingTitle ? (
            <input
              type="text"
              value={activeResume.title}
              autoFocus
              onBlur={() => setIsEditingTitle(false)}
              onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
              onChange={(e) => handleRenameTitle(e.target.value)}
              className="px-2 py-0.5 text-xs font-bold text-slate-900 bg-white rounded-lg border border-[#4f46e5] ring-2 ring-[#4f46e5]/15 outline-none w-full"
            />
          ) : (
            <button
              onClick={() => setIsEditingTitle(true)}
              className="group flex items-center gap-1 text-left text-xs font-bold text-slate-800 hover:text-[#4f46e5] transition-colors truncate"
              title="Click to rename resume"
            >
              <span className="truncate">{activeResume.title}</span>
              <Edit3 className="w-3 h-3 text-slate-400 group-hover:text-[#4f46e5] shrink-0" />
            </button>
          )}
          <span className="inline-flex items-center text-[10px] text-emerald-700 font-bold bg-emerald-50 border border-emerald-200/60 px-1.5 py-0.2 rounded-full shrink-0">
            <Check className="w-2.5 h-2.5 text-emerald-600 mr-0.5" />
            Saved
          </span>
        </div>

        {/* Right Actions: ATS & Download */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => setIsAtsDrawerOpen(true)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-bold text-xs bg-emerald-50 text-emerald-800 border border-emerald-200/90 shadow-2xs cursor-pointer"
            title="ATS Score Check"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{atsScore.overallScore || 84}%</span>
          </button>

          <button
            onClick={() => handleDownloadPdf()}
            disabled={isExporting}
            className="p-1.5 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white shadow-xs transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
            title="Download PDF"
          >
            <Download className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* MOBILE SEGMENTED 3-PILL TOP BAR (< md) - GoResume Tab Switcher */}
      {/* ===================================================================== */}
      <div className="no-print md:hidden bg-slate-50/90 border-b border-slate-200/90 px-3 py-2 flex items-center justify-between gap-2 shrink-0 z-30 shadow-2xs">
        {/* Tab 1: Editor */}
        <button
          onClick={() => setActiveMobileTab('edit')}
          className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeMobileTab === 'edit'
              ? 'bg-[#4f46e5] text-white shadow-xs'
              : 'bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Editor</span>
        </button>

        {/* Tab 2: Preview */}
        <button
          onClick={() => setActiveMobileTab('preview')}
          className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeMobileTab === 'preview'
              ? 'bg-[#4f46e5] text-white shadow-xs'
              : 'bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Preview</span>
        </button>

        {/* Tab 3: Plan */}
        <button
          onClick={() => setActiveMobileTab('tailor')}
          className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeMobileTab === 'tailor'
              ? 'bg-[#4f46e5] text-white shadow-xs'
              : 'bg-white border border-slate-200/80 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Plan</span>
        </button>
      </div>

      {/* Success Notification Banner on Import */}
      {importNotice && (
        <div className="no-print mx-4 sm:mx-6 mt-2.5 px-4 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-emerald-800 shadow-2xs shrink-0">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Resume Extracted Successfully!</strong> Imported <strong>{importNotice.name}</strong> with {importNotice.jobs} jobs, {importNotice.degrees} degrees, and {importNotice.skills} skills. Rendered automatically into <strong>{selectedTemplate.name}</strong>.
            </span>
          </div>
          <button
            onClick={() => setImportNotice(null)}
            className="p-1 text-emerald-600 hover:text-emerald-900 rounded-md hover:bg-emerald-100 transition-colors cursor-pointer"
            title="Dismiss notice"
          >
            <X className="w-3.5 h-3.5" />
          </button>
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

        {/* PREVIEW TAB: EXACT 1:1 REPLICATION OF USER SCREENSHOT */}
        {activeMobileTab === 'preview' && (
          <div className="flex-1 overflow-y-auto bg-[#f3f4f6] p-4 pb-28 flex flex-col items-center">
            {/* Centered A4 Floating Sheet with Rounded Corners & Soft Shadow */}
            <div 
              className="bg-white rounded-2xl shadow-lg border border-slate-200/90 overflow-hidden shrink-0"
              style={{
                width: `${794 * mobilePreviewScale}px`,
                height: `${1123 * mobilePreviewScale}px`,
                position: 'relative'
              }}
            >
              <div
                id="resume-document"
                style={{
                  width: '794px',
                  minHeight: '1123px',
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
                />
              </div>
            </div>

            {/* Page Counter Pill (Image: "Page 1 of 1") */}
            <div className="mt-4 px-6 py-2 rounded-full bg-slate-100/95 border border-slate-300 text-slate-800 text-sm font-semibold shadow-2xs select-none">
              Page 1 of 1
            </div>

            {/* Sticky Bottom Actions Bar (Image: [ 🎨 Templates ] and [ 📥 Download PDF ]) */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-4 py-3 z-30 flex items-center justify-between gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              {/* Left: Templates Button */}
              <button
                onClick={() => setIsGalleryOpen(true)}
                className="flex-1 h-12 rounded-2xl border-2 border-[#4f46e5]/30 hover:border-[#4f46e5] text-[#4f46e5] bg-white font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98 shadow-2xs"
              >
                <Palette className="w-4 h-4 text-[#4f46e5]" />
                <span>Templates</span>
              </button>

              {/* Right: Download PDF Button */}
              <button
                onClick={() => handleDownloadPdf()}
                disabled={isExporting}
                className="flex-1 h-12 rounded-2xl bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-98 disabled:opacity-50 cursor-pointer"
              >
                <Download className="w-4 h-4 text-white" />
                <span>{isExporting ? 'Generating...' : 'Download PDF'}</span>
              </button>
            </div>
          </div>
        )}

        {/* TAILOR TAB: MOBILE AI SMART TAILOR */}
        {activeMobileTab === 'tailor' && (
          <div className="flex-1 overflow-y-auto bg-slate-50 p-4 pb-28">
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#4f46e5]" />
                  <h3 className="font-bold text-sm text-slate-900">Smart Resume Tailoring</h3>
                </div>
                <button
                  onClick={() => setActiveMobileTab('preview')}
                  className="text-xs text-[#4f46e5] font-bold hover:underline"
                >
                  View Preview →
                </button>
              </div>

              <SmartTailorEngine
                tailoringData={tailoringResponse}
                isLoading={isTailoringLoading}
                onGenerate={handleGenerateTailoring}
                onAcceptSuggestion={handleAcceptTailoringSuggestion}
                onRejectSuggestion={handleRejectTailoringSuggestion}
                onRestoreOriginal={handleRestoreTailoringOriginal}
                onAcceptAllVerified={handleAcceptAllVerifiedSuggestions}
                onApplyChangesAndProceed={() => {
                  handleSaveTailoredResume();
                  setActiveMobileTab('preview');
                }}
                onProvideClarification={handleProvideClarification}
                onReviewManually={() => setActiveMobileTab('edit')}
                targetRole={tailoringTargetRole}
                targetCompany={tailoringTargetCompany}
              />
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* MAIN WORKSPACE BODY (Split Screen Desktop / Responsive Mobile) */}
      {/* ===================================================================== */}
      <div className="hidden md:flex flex-1 overflow-hidden relative">
        
        {/* LEFT COLUMN: Form Editor & Controls */}
        <div 
          className={`no-print w-full md:w-[480px] lg:w-[540px] xl:w-[580px] h-full flex flex-col bg-white border-r border-slate-200 z-10 shrink-0 ${
            activeMobileTab === 'preview' ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Subheader: Editor Tabs */}
          <div className="px-4 sm:px-5 py-2.5 border-b border-slate-200 flex items-center justify-between bg-slate-50/80 shrink-0 gap-2">
            <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-xl overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveDesktopTab('editor')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                  activeDesktopTab === 'editor' 
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200/60' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Manual Content</span>
                <span className="sm:hidden">Manual</span>
              </button>
              <button
                onClick={() => setActiveDesktopTab('design')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                  activeDesktopTab === 'design' 
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200/60' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
                }`}
              >
                <Sliders className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline">Design & Fonts</span>
                <span className="sm:hidden">Design</span>
              </button>
              <button
                onClick={() => setActiveDesktopTab('tailor')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                  activeDesktopTab === 'tailor' 
                    ? 'bg-white text-indigo-700 shadow-xs border border-indigo-200/60' 
                    : 'text-slate-600 hover:text-indigo-700 hover:bg-white/40'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">Optimization Plan</span>
                <span className="sm:hidden">Plan</span>
              </button>
              <button
                onClick={() => setActiveDesktopTab('ats')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                  activeDesktopTab === 'ats' 
                    ? 'bg-white text-[#4f46e5] shadow-xs border border-indigo-200/60' 
                    : 'text-slate-600 hover:text-[#4f46e5] hover:bg-white/40'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#4f46e5]" />
                <span className="hidden sm:inline">ATS Review</span>
                <span className="sm:hidden">ATS</span>
              </button>
            </div>

            <button
              onClick={() => setIsGalleryOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-indigo-50 hover:border-[#4f46e5]/30 text-xs font-bold text-slate-700 hover:text-[#4f46e5] transition-all shadow-2xs shrink-0"
              title="Switch Template"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#4f46e5]" />
              <span className="hidden lg:inline">Templates</span>
              <span className="px-1.5 py-0.2 rounded-md bg-indigo-100 text-[#4f46e5] text-[10px] font-black">
                {GORESUME_TEMPLATES_CATALOG.length}
              </span>
            </button>
          </div>

          {/* Left Panel Dynamic Content */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 bg-white">
            {activeDesktopTab === 'editor' && (
              <div className="space-y-4">
                {/* Active Template Quick Banner */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-indigo-50/70 border border-indigo-200/60 shadow-2xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-9 rounded-lg bg-white border border-indigo-200/80 overflow-hidden shrink-0 shadow-2xs">
                      <img src={selectedTemplate.thumbnail} alt="" className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Design:</span>
                        <span className="text-xs font-black text-slate-900 truncate">{selectedTemplate.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="px-1.5 py-0.2 rounded text-[9.5px] font-bold bg-indigo-100 text-[#4f46e5]">
                          {selectedTemplate.category}
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[9.5px] font-bold bg-emerald-100 text-emerald-800">
                          {selectedTemplate.isAts ? 'ATS Safe' : 'Modern'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsGalleryOpen(true)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-white border border-indigo-200 hover:border-[#4f46e5] text-[#4f46e5] rounded-lg text-xs font-bold transition-all shadow-2xs hover:shadow-xs cursor-pointer shrink-0"
                  >
                    <span>Change</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <GoResumeEditor 
                  data={activeResume.data} 
                  onChange={handleResumeDataChange} 
                />
              </div>
            )}

            {activeDesktopTab === 'design' && (
              <div className="space-y-6">
                
                {/* Active Template Card */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Current Template</span>
                      <h3 className="text-base font-black text-slate-900">{selectedTemplate.name}</h3>
                    </div>
                    <button
                      onClick={() => setIsGalleryOpen(true)}
                      className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-[#4f46e5] hover:bg-indigo-50 transition-all shadow-2xs"
                    >
                      Browse All 99
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{selectedTemplate.description}</p>
                  
                  <div className="flex items-center gap-2 pt-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 text-[#4f46e5]">
                      Layout: {selectedTemplate.layout}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {selectedTemplate.isAts ? '100% ATS Safe' : 'Modern Visual'}
                    </span>
                  </div>
                </div>

                {/* Accent Color Palette */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Primary Accent Color
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
                    {availableColors.map((color, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectColor(color)}
                        className={`h-9 rounded-xl border flex items-center justify-center transition-all ${
                          activeResume.color === color 
                            ? 'ring-2 ring-[#4f46e5] scale-105 shadow-sm' 
                            : 'hover:scale-102 border-slate-200'
                        }`}
                        style={{ backgroundColor: color }}
                      >
                        {activeResume.color === color && (
                          <Check className="w-4 h-4 text-white drop-shadow-xs" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Typography Selector */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Font Family
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { id: 'dmsans', name: 'DM Sans (GoResume Default)', sample: 'Clean, modern executive typography' },
                      { id: 'inter', name: 'Inter (Versatile Sans)', sample: 'Universal high-legibility UI sans' },
                      { id: 'poppins', name: 'Poppins (Geometric Modern)', sample: 'Crisp geometric heading style' },
                      { id: 'serif', name: 'Merriweather (Academic Serif)', sample: 'Authoritative, legal & Wall St.' },
                      { id: 'mono', name: 'JetBrains Mono (Developer)', sample: 'Code & high technical density' },
                    ].map(f => (
                      <button
                        key={f.id}
                        onClick={() => handleSelectFont(f.id as any)}
                        className={`p-3 text-left rounded-xl border transition-all ${
                          activeResume.fontFamily === f.id
                            ? 'border-[#4f46e5] bg-indigo-50/50 ring-1 ring-[#4f46e5]'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <p className="text-xs font-bold text-slate-900">{f.name}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{f.sample}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Zoom Level Adjustment */}
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                    <span>Preview Zoom</span>
                    <span>{Math.round(zoomScale * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.3"
                    step="0.05"
                    value={zoomScale}
                    onChange={(e) => setZoomScale(parseFloat(e.target.value))}
                    className="w-full accent-[#4f46e5]"
                  />
                </div>

              </div>
            )}

            {activeDesktopTab === 'ats' && (
              <GoResumeAtsChecker 
                data={activeResume.data} 
                template={selectedTemplate}
                onApplySuggestion={(field, val) => {
                  handleResumeDataChange({
                    ...activeResume.data,
                    [field]: val
                  });
                }}
              />
            )}

            {activeDesktopTab === 'tailor' && (
              <div className="space-y-6">
                {tailoringNotice && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center justify-between">
                    <span>{tailoringNotice}</span>
                    <button onClick={() => setTailoringNotice(null)} className="text-emerald-600 hover:text-emerald-900">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {existingJobTailoredResume && (
                  <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-900">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span>Existing Tailored Resume Found</span>
                    </div>
                    <p className="text-xs text-indigo-700">
                      You already have a tailored version saved for {existingJobTailoredResume.targetCompany || existingJobTailoredResume.targetJobTitle || 'this role'}.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => handleLoadExistingTailoredResume(existingJobTailoredResume.id)}
                        className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors"
                      >
                        Load Saved Version
                      </button>
                    </div>
                  </div>
                )}

                {!tailoringResponse ? (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase text-indigo-700 tracking-wider">Category 2 • AI Optimization Plan</span>
                        <span className="text-[10px] font-bold text-indigo-600 bg-white px-2 py-0.5 rounded-full border border-indigo-200">Non-Destructive</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        Target Job Description & ATS Action Plan
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Generate a transparent, 4-phase ATS Optimization Plan with missing keyword analysis, score delta projections, and verified bullet point proposals. Master resume is preserved.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Target Job Title</label>
                        <input
                          type="text"
                          value={tailoringTargetRole}
                          onChange={(e) => setTailoringTargetRole(e.target.value)}
                          placeholder="e.g. Senior Full-Stack Engineer"
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Target Company</label>
                        <input
                          type="text"
                          value={tailoringTargetCompany}
                          onChange={(e) => setTailoringTargetCompany(e.target.value)}
                          placeholder="e.g. Stripe, Linear, JobMerge"
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Job Description <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                          rows={8}
                          value={tailoringJobDescription}
                          onChange={(e) => setTailoringJobDescription(e.target.value)}
                          placeholder="Paste the target job description here..."
                          className="w-full p-3 text-xs rounded-xl border border-slate-200 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 outline-none resize-y"
                        />
                      </div>

                      {tailoringError && (
                        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{tailoringError}</span>
                        </div>
                      )}

                      <button
                        onClick={handleGenerateTailoring}
                        disabled={isTailoringLoading}
                        className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                      >
                        {isTailoringLoading ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>Building ATS Optimization Plan...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Generate ATS Optimization Plan</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">
                          Tailoring for: {tailoringTargetRole} {tailoringTargetCompany ? `@ ${tailoringTargetCompany}` : ''}
                        </h4>
                        <p className="text-[11px] text-slate-500">
                          {tailoringResponse.suggestions.length} suggestions generated • Master resume is preserved
                        </p>
                      </div>
                      <button
                        onClick={() => setTailoringResponse(null)}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-bold"
                      >
                        Edit Job Info
                      </button>
                    </div>

                    <SmartTailorEngine
                      tailoringData={tailoringResponse}
                      isLoading={isTailoringLoading}
                      onGenerate={handleGenerateTailoring}
                      onAcceptSuggestion={handleAcceptTailoringSuggestion}
                      onRejectSuggestion={handleRejectTailoringSuggestion}
                      onRestoreOriginal={handleRestoreTailoringOriginal}
                      onAcceptAllVerified={handleAcceptAllVerifiedSuggestions}
                      onApplyChangesAndProceed={handleSaveTailoredResume}
                      onProvideClarification={handleProvideClarification}
                      onReviewManually={() => setActiveDesktopTab('editor')}
                      targetRole={tailoringTargetRole}
                      targetCompany={tailoringTargetCompany}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Live Scaled A4 Resume Canvas */}
        <div 
          ref={previewContainerRef}
          className={`flex-1 h-full bg-[#f4f5f8] overflow-auto flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8 relative ${
            activeMobileTab === 'edit' ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Floating Zoom Controls Bar */}
          <div className="no-print sticky top-3 z-20 mb-6 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-200 shadow-md flex items-center gap-2">
            <button
              onClick={() => setZoomScale(prev => Math.max(0.4, Number((prev - 0.05).toFixed(2))))}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-bold text-slate-700 w-12 text-center select-none">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              onClick={() => setZoomScale(prev => Math.min(1.4, Number((prev + 0.05).toFixed(2))))}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <div className="w-px h-4 bg-slate-200" />
            <button
              onClick={handleFitWidth}
              className="px-2.5 py-1 text-xs font-bold text-slate-700 hover:text-[#4f46e5] hover:bg-indigo-50 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
              title="Fit to available preview width"
            >
              <Maximize2 className="w-3 h-3 text-[#4f46e5]" />
              <span>Fit</span>
            </button>
            <button
              onClick={() => setZoomScale(1.0)}
              className="px-2 py-1 text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
              title="Reset to 100%"
            >
              100%
            </button>
          </div>

          {/* Scaled A4 Paper Viewport */}
          <div 
            id="resume-print-outer"
            className="w-full flex justify-center items-start pb-24 overflow-visible"
            style={{
              minHeight: `${1123 * zoomScale + 40}px`,
            }}
          >
            {/* Perfectly sized placeholder matching the scaled resume bounds */}
            <div 
              id="resume-scaled-placeholder"
              style={{
                width: `${794 * zoomScale}px`,
                minHeight: `${1123 * zoomScale}px`,
                position: 'relative',
                flexShrink: 0
              }}
            >
              <div 
                id="resume-print-wrapper"
                style={{
                  width: '794px',
                  minHeight: '1123px',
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
              <button
                onClick={() => setIsAtsDrawerOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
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
          />
        </div>
      </div>

    </div>
  );
}
