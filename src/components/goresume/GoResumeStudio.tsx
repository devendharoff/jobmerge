import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Download, Printer, FileText, Sparkles, ShieldCheck, CheckCircle2, 
  ZoomIn, ZoomOut, Maximize2, LayoutGrid, Palette, RefreshCw, 
  Eye, Edit3, X, Sliders, ArrowRight, ArrowLeft, Copy, Check, 
  UploadCloud, AlertCircle, Laptop, Smartphone, HelpCircle, Layers,
  Type, ChevronDown, ExternalLink, Zap, User, LogOut
} from 'lucide-react';
import { GORESUME_TEMPLATES_CATALOG, GoResumeTemplate } from '../../data/goresumeTemplates';
import GoResumeTemplateRenderer, { ResumeData } from './GoResumeTemplateRenderer';
import GoResumeEditor from './GoResumeEditor';
import GoResumeAtsChecker, { computeAtsScore } from './GoResumeAtsChecker';
import GoResumeTemplateGalleryModal from './GoResumeTemplateGalleryModal';
import GoResumeDashboard, { SavedResume } from './GoResumeDashboard';
import GoResumeAuth from './GoResumeAuth';
import { generateResumeDocxBlob, downloadResumePdf, printResumeDocument } from '../../utils/resumeExportEngine';
import { extractDocumentTextInBrowser } from '../../utils/browserDocumentExtractor';
import { classifyResumeText } from '../../utils/resumeClassifier';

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

  const personal = {
    name: classifiedData?.personal?.name || realName,
    title: classifiedData?.personal?.title || realTitle,
    email: classifiedData?.personal?.email || realEmail,
    phone: classifiedData?.personal?.phone || userProfile?.phone || '',
    location: classifiedData?.personal?.location || userProfile?.location || '',
    portfolio: classifiedData?.personal?.portfolio || userProfile?.portfolio || '',
    linkedin: classifiedData?.personal?.linkedin || userProfile?.linkedin || '',
    github: classifiedData?.personal?.github || userProfile?.github || '',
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

  // 2. View Mode: 'dashboard' | 'editor' | 'auth'
  const [viewMode, setViewMode] = useState<'dashboard' | 'editor' | 'auth'>('dashboard');

  // 3. Saved Resumes List (Strictly user-data driven, zero demo data)
  const [resumes, setResumes] = useState<SavedResume[]>(() => {
    try {
      const saved = localStorage.getItem('jobmerge_goresume_resumes_v3');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hasStaleDemo = parsed.some(r => r.data?.personal?.name === 'Alexander Wright');
          if (!hasStaleDemo) {
            return parsed;
          }
        }
      }
    } catch (e) {}

    return [buildCleanResumeFromUser(userProfile)];
  });

  // 4. Active Resume ID
  const [activeResumeId, setActiveResumeId] = useState<string>(() => {
    return resumes[0]?.id || `res-${Date.now()}`;
  });

  // Active Resume Object
  const activeResume = useMemo(() => {
    return resumes.find(r => r.id === activeResumeId) || resumes[0] || buildCleanResumeFromUser(userProfile);
  }, [resumes, activeResumeId, userProfile]);

  // Selected Template
  const selectedTemplate = useMemo(() => {
    return GORESUME_TEMPLATES_CATALOG.find(t => t.id === activeResume.templateId) || GORESUME_TEMPLATES_CATALOG[0];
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
  const [activeDesktopTab, setActiveDesktopTab] = useState<'editor' | 'design' | 'ats'>('editor');
  const [activeMobileTab, setActiveMobileTab] = useState<'edit' | 'preview' | 'templates' | 'ats'>('edit');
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

  // Hidden file input for uploading resume
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  // Switch template for active resume
  const handleSelectTemplate = (tpl: GoResumeTemplate) => {
    updateActiveResume(r => ({
      ...r,
      templateId: tpl.id,
      color: tpl.defaultColor || r.color || '#00416A',
      updatedAt: 'Just now'
    }));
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
  const handleCreateNewResume = (tpl?: GoResumeTemplate) => {
    const chosenTpl = tpl || GORESUME_TEMPLATES_CATALOG[0];
    const newResume = buildCleanResumeFromUser(userProfile, chosenTpl);
    newResume.isMaster = false;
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
    const element = document.getElementById('resume-document');
    if (element) {
      printResumeDocument(element, `${activeResume.data.personal.name || 'Resume'} - GoResume`);
    } else {
      window.print();
    }
  };

  // Export PDF Handler (Guarantees non-blank, high-resolution rendering with user metadata embedded)
  const handleDownloadPdf = async () => {
    setIsExporting(true);
    try {
      const element = document.getElementById('resume-document');
      if (element) {
        await downloadResumePdf(
          element, 
          activeResume.data as any, 
          {
            paperSize: 'A4',
            margins: { top: 0, right: 0, bottom: 0, left: 0 },
            bodyFontSize: 10
          }, 
          { 
            name: activeResume.data.personal.name || currentUser.name, 
            email: activeResume.data.personal.email || currentUser.email 
          }
        );
      } else {
        handlePrintResume();
      }
    } catch (err) {
      console.error('PDF export fallback:', err);
      handlePrintResume();
    } finally {
      setIsExporting(false);
    }
  };

  // Export DOCX Handler
  const handleDownloadDocx = async () => {
    setIsExporting(true);
    try {
      const result = await generateResumeDocxBlob(activeResume.data as any, {
        paperSize: 'A4',
        margins: { top: 14.4, right: 14.4, bottom: 14.4, left: 14.4 },
        bodyFontSize: 10
      });
      const url = URL.createObjectURL(result.blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.fileName || `${(activeResume.data.personal.name || 'Resume').replace(/\s+/g, '_')}_GoResume.docx`;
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
      : ['#00416A', '#635ba9', '#1e293b', '#0f766e', '#854d0e', '#991b1b', '#000000'];
    if (!list.includes(activeResume.color)) {
      list.push(activeResume.color);
    }
    return list;
  }, [selectedTemplate, activeResume.color]);

  // =========================================================================
  // VIEW 1: AUTHENTICATION PAGE
  // =========================================================================
  if (viewMode === 'auth') {
    return (
      <GoResumeAuth
        onSuccess={(user) => {
          setCurrentUser(user);
          setViewMode('dashboard');
        }}
        onCancel={() => setViewMode('dashboard')}
      />
    );
  }

  // =========================================================================
  // VIEW 2: DASHBOARD VIEW ("Your Resumes")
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
          onSignOut={() => setViewMode('auth')}
          onOpenAuth={() => setViewMode('auth')}
        />

        {/* Global Template Gallery Modal */}
        <GoResumeTemplateGalleryModal
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
          selectedTemplateId={selectedTemplate.id}
          onSelectTemplate={(tpl) => {
            handleCreateNewResume(tpl);
          }}
        />

        {/* Extraction Loading Overlay */}
        {isExtracting && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-slate-200 text-center space-y-5 animate-in fade-in zoom-in-95 duration-200">
              <div className="relative w-16 h-16 mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center text-[#635ba9]">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>
                <div className="absolute -inset-1 rounded-2xl border-2 border-purple-500 border-t-transparent animate-spin" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-black text-slate-900">Importing Your Resume</h3>
                <p className="text-xs text-slate-600 font-medium">
                  {extractStatus || 'Extracting document text and structuring sections...'}
                </p>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div className="bg-[#635ba9] h-full rounded-full w-3/4 animate-pulse" />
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
      {/* TOP NAVBAR (Navigation, Templates, Color, Fonts, ATS Score, Exports) */}
      {/* ===================================================================== */}
      <header className="no-print h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 shadow-xs">
        
        {/* Left: Back to Dashboard + Title */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          <button
            onClick={() => setViewMode('dashboard')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition-all shadow-2xs"
            title="Return to Resumes Dashboard"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">All Resumes</span>
          </button>

          <div className="h-5 w-px bg-slate-200" />

          {/* Document Title Editable */}
          <div className="flex items-center gap-2">
            {isEditingTitle ? (
              <input
                type="text"
                value={activeResume.title}
                autoFocus
                onBlur={() => setIsEditingTitle(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                onChange={(e) => handleRenameTitle(e.target.value)}
                className="px-2 py-1 text-xs font-bold text-slate-800 bg-slate-100 rounded border border-[#635ba9] outline-none"
              />
            ) : (
              <button 
                onClick={() => setIsEditingTitle(true)}
                className="group flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-[#635ba9] transition-colors"
                title="Click to rename"
              >
                <span className="truncate max-w-[130px] sm:max-w-[200px]">{activeResume.title}</span>
                <Edit3 className="w-3 h-3 text-slate-400 group-hover:text-[#635ba9]" />
              </button>
            )}
            <span className="hidden lg:flex items-center gap-1 text-[11px] text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" /> Saved
            </span>
          </div>
        </div>

        {/* Center: Template Selector + Color Swatches */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Active Template Button */}
          <button
            onClick={() => setIsGalleryOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-purple-50/60 hover:border-[#635ba9]/40 transition-all text-xs font-bold text-slate-800 shadow-2xs"
          >
            <div className="w-5 h-6 rounded bg-slate-200 overflow-hidden shrink-0 border border-slate-300">
              <img src={selectedTemplate.thumbnail} alt="" className="w-full h-full object-cover object-top" />
            </div>
            <span>{selectedTemplate.name}</span>
            <span className="text-[10px] text-slate-400 font-semibold uppercase">
              {selectedTemplate.isAts ? 'ATS' : 'Visual'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200">
            {availableColors.slice(0, 5).map((color, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectColor(color)}
                style={{ backgroundColor: color }}
                className={`w-4 h-4 rounded-full transition-transform border border-slate-200/50 shadow-2xs ${
                  activeResume.color === color ? 'ring-2 ring-[#635ba9] scale-110' : 'hover:scale-105'
                }`}
                title={color}
              />
            ))}
            <input 
              type="color" 
              value={activeResume.color.startsWith('#') ? activeResume.color : '#00416A'} 
              onChange={(e) => handleSelectColor(e.target.value)}
              className="w-4 h-4 rounded-full overflow-hidden cursor-pointer opacity-80 hover:opacity-100 border-none p-0"
              title="Custom Hex Color"
            />
          </div>

          {/* Live ATS Score Pill Button */}
          <button
            onClick={() => setIsAtsDrawerOpen(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all shadow-2xs border ${
              atsScore.overallScore >= 80 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' 
                : atsScore.overallScore >= 60 
                  ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100' 
                  : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>ATS {atsScore.overallScore}%</span>
            <span className="text-[10px] font-semibold opacity-75">Check</span>
          </button>
        </div>

        {/* Right: Upload, Print & Download Action Buttons */}
        <div className="flex items-center gap-2">
          
          {/* Upload Resume Button */}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept=".pdf,.docx,.txt" 
            className="hidden" 
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="hidden xl:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-2xs"
            title="Import an existing PDF/DOCX resume"
          >
            <UploadCloud className="w-3.5 h-3.5 text-slate-500" />
            <span>Import</span>
          </button>

          {/* Print Button */}
          <button
            onClick={handlePrintResume}
            className="hidden sm:flex items-center gap-1 px-3 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-2xs"
            title="Print Resume"
          >
            <Printer className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden md:inline">Print</span>
          </button>

          {/* DOCX Export Button */}
          <button
            onClick={handleDownloadDocx}
            disabled={isExporting}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-[#635ba9] transition-all shadow-2xs"
            title="Export to Microsoft Word .docx"
          >
            <FileText className="w-3.5 h-3.5 text-slate-500" />
            <span>Word</span>
          </button>

          {/* PDF Download Button (Primary) */}
          <button
            onClick={handleDownloadPdf}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 text-xs font-black bg-[#635ba9] hover:bg-[#524a91] text-white rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Generating...' : 'Download PDF'}</span>
          </button>
        </div>

      </header>

      {/* ===================================================================== */}
      {/* MOBILE SEGMENTED TABS (< md) */}
      {/* ===================================================================== */}
      <div className="no-print md:hidden bg-white border-b border-slate-200 px-3 py-2 flex items-center justify-around shrink-0 z-20">
        <button
          onClick={() => setViewMode('dashboard')}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
        <button
          onClick={() => setActiveMobileTab('edit')}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            activeMobileTab === 'edit' ? 'bg-[#635ba9] text-white' : 'text-slate-600'
          }`}
        >
          <Edit3 className="w-3.5 h-3.5" /> Edit
        </button>
        <button
          onClick={() => setActiveMobileTab('preview')}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            activeMobileTab === 'preview' ? 'bg-[#635ba9] text-white' : 'text-slate-600'
          }`}
        >
          <Eye className="w-3.5 h-3.5" /> Preview
        </button>
        <button
          onClick={() => setIsGalleryOpen(true)}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#635ba9]" /> Templates
        </button>
        <button
          onClick={() => setIsAtsDrawerOpen(true)}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-emerald-700 bg-emerald-50"
        >
          <ShieldCheck className="w-3.5 h-3.5" /> {atsScore.overallScore}%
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
      {/* MAIN WORKSPACE BODY (Split Screen Desktop / Responsive Mobile) */}
      {/* ===================================================================== */}
      <div className="flex-1 flex overflow-hidden relative">
        
        {/* LEFT COLUMN: Form Editor & Controls */}
        <div 
          className={`no-print w-full md:w-[480px] lg:w-[540px] xl:w-[580px] h-full flex flex-col bg-white border-r border-slate-200 z-10 shrink-0 ${
            activeMobileTab === 'preview' ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Subheader: Editor Tabs */}
          <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50/70 shrink-0">
            <div className="flex items-center gap-1 bg-slate-200/60 p-0.5 rounded-lg">
              <button
                onClick={() => setActiveDesktopTab('editor')}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                  activeDesktopTab === 'editor' 
                    ? 'bg-white text-slate-900 shadow-xs' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Content
              </button>
              <button
                onClick={() => setActiveDesktopTab('design')}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                  activeDesktopTab === 'design' 
                    ? 'bg-white text-slate-900 shadow-xs' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Design & Fonts
              </button>
              <button
                onClick={() => setActiveDesktopTab('ats')}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeDesktopTab === 'ats' 
                    ? 'bg-white text-[#635ba9] shadow-xs' 
                    : 'text-slate-600 hover:text-[#635ba9]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                ATS Review
              </button>
            </div>

            <button
              onClick={() => setIsGalleryOpen(true)}
              className="text-xs font-bold text-[#635ba9] hover:underline flex items-center gap-1"
            >
              <span>Switch Template ({GORESUME_TEMPLATES_CATALOG.length})</span>
            </button>
          </div>

          {/* Left Panel Dynamic Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-white">
            {activeDesktopTab === 'editor' && (
              <GoResumeEditor 
                data={activeResume.data} 
                onChange={handleResumeDataChange} 
              />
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
                      className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-[#635ba9] hover:bg-purple-50 transition-all shadow-2xs"
                    >
                      Browse All 99
                    </button>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{selectedTemplate.description}</p>
                  
                  <div className="flex items-center gap-2 pt-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-[#635ba9]">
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
                            ? 'ring-2 ring-[#635ba9] scale-105 shadow-sm' 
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
                            ? 'border-[#635ba9] bg-purple-50/50 ring-1 ring-[#635ba9]'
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
                    className="w-full accent-[#635ba9]"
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
          </div>
        </div>

        {/* RIGHT COLUMN: Live Scaled A4 Resume Canvas */}
        <div 
          className={`flex-1 h-full bg-[#f1f3f9] overflow-auto flex flex-col items-center justify-start p-4 sm:p-8 relative ${
            activeMobileTab === 'edit' ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Floating Zoom Controls Bar */}
          <div className="no-print sticky top-0 z-20 mb-6 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 shadow-md flex items-center gap-2">
            <button
              onClick={() => setZoomScale(prev => Math.max(0.45, prev - 0.1))}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-bold text-slate-700 w-12 text-center">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              onClick={() => setZoomScale(prev => Math.min(1.4, prev + 0.1))}
              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <div className="w-px h-4 bg-slate-200" />
            <button
              onClick={() => setZoomScale(0.85)}
              className="px-2 py-0.5 text-[10px] font-bold text-slate-600 hover:text-[#635ba9] hover:bg-slate-100 rounded-md transition-all"
              title="Reset to 85%"
            >
              Reset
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

      {/* ===================================================================== */}
      {/* TEMPLATE GALLERY MODAL (All 99 GoResume Templates with Real Thumbnails) */}
      {/* ===================================================================== */}
      <GoResumeTemplateGalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        selectedTemplateId={selectedTemplate.id}
        onSelectTemplate={(tpl) => handleSelectTemplate(tpl)}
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
              <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center text-[#635ba9]">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>
              <div className="absolute -inset-1 rounded-2xl border-2 border-purple-500 border-t-transparent animate-spin" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-black text-slate-900">Importing Your Resume</h3>
              <p className="text-xs text-slate-600 font-medium">
                {extractStatus || 'Extracting document text and structuring sections...'}
              </p>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div className="bg-[#635ba9] h-full rounded-full w-3/4 animate-pulse" />
            </div>

            <p className="text-[11px] text-slate-400">
              Extracts jobs, degrees, and skills to dynamically format into your template.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
