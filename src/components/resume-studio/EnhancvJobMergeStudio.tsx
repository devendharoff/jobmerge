'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutGrid,
  Palette,
  Layers,
  ShieldCheck,
  Undo2,
  Redo2,
  Download,
  Upload,
  RotateCcw,
  Search,
  CheckCircle2,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
  Bold,
  Italic,
  Underline,
  MoreHorizontal,
  UserCheck,
  Minus,
  Plus,
  Check,
  PanelLeftClose,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Loader2,
} from 'lucide-react';
import {
  GORESUME_TEMPLATES_CATALOG,
  GoResumeTemplate,
  findTemplate,
} from '../../data/goresumeTemplates';
import {
  StudioResumeDoc,
  StudioSectionId,
  SECTION_LABELS,
  UserProfileInput,
  createSampleDoc,
  buildDocFromUserProfile,
} from './types';
import UnifiedResumeRenderer from './UnifiedResumeRenderer';
import SectionAccordionForm from './SectionAccordionForm';

export interface EnhancvJobMergeStudioProps {
  userProfile?: UserProfileInput;
  onOpenPricing?: () => void;
}

type StudioTab = 'TEMPLATES' | 'DESIGN' | 'SECTIONS' | 'AI_TAILOR' | 'ATS';

const STORAGE_KEY = 'jobmerge_enhancv_studio_v2';

const ACCENT_SWATCHES = [
  '#FF5400',
  '#204050',
  '#0F6060',
  '#385D8A',
  '#09453B',
  '#6D28D9',
  '#1D4ED8',
  '#5D8772',
  '#374151',
  '#111827',
];

const FONT_OPTIONS = [
  { label: 'Rubik (Modern Sans)', value: 'Rubik, sans-serif' },
  { label: 'Inter (Clean UI)', value: 'Inter, sans-serif' },
  { label: 'Merriweather (Editorial Serif)', value: 'Merriweather, serif' },
  { label: 'Lato (Friendly Sans)', value: 'Lato, sans-serif' },
  { label: 'Georgia (Classic Serif)', value: 'Georgia, serif' },
];

export default function EnhancvJobMergeStudio({
  userProfile,
}: EnhancvJobMergeStudioProps) {
  const [doc, setDoc] = useState<StudioResumeDoc>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.personal && parsed.templateId) {
            return parsed;
          }
        }
      } catch {
        // ignore storage errors
      }
    }
    if (userProfile?.name && userProfile.name !== 'Candidate') {
      return buildDocFromUserProfile(userProfile);
    }
    return createSampleDoc('double-column');
  });

  const [history, setHistory] = useState<StudioResumeDoc[]>([]);
  const [redoStack, setRedoStack] = useState<StudioResumeDoc[]>([]);
  const [activeTab, setActiveTab] = useState<StudioTab>('TEMPLATES');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [templateSource, setTemplateSource] = useState<'all' | 'enhancv' | 'goresume'>('all');
  const [templateSearch, setTemplateSearch] = useState('');
  const [zoom, setZoom] = useState(0.88);
  const [manualZoom, setManualZoom] = useState(false);
  const [expandedSection, setExpandedSection] = useState<StudioSectionId | 'personal' | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [selectionPos, setSelectionPos] = useState<{ top: number; left: number } | null>(null);
  const [jdInput, setJdInput] = useState('');
  const [targetRoleInput, setTargetRoleInput] = useState('');
  const [tailorLoading, setTailorLoading] = useState(false);
  const [tailorResult, setTailorResult] = useState<{
    tailoring?: any;
    extractedSkills?: string[];
  } | null>(null);

  const importInputRef = useRef<HTMLInputElement | null>(null);
  const moreRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);

  // Auto-fit A4 paper width (794px) to viewport on resize unless user manually zoomed
  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const updateFit = () => {
      if (manualZoom) return;
      const w = el.clientWidth;
      if (w <= 0) return;
      const fit = Math.min(0.92, Math.max(0.36, (w - 32) / 794));
      setZoom(Number(fit.toFixed(2)));
    };
    updateFit();
    const ro = new ResizeObserver(updateFit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [manualZoom]);

  const activeTemplate: GoResumeTemplate = useMemo(
    () => findTemplate(doc.templateId),
    [doc.templateId]
  );

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    } catch {
      // ignore quota errors
    }
  }, [doc]);

  // Close More menu on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  // Contextual B / I / U popover only when text is selected inside the resume sheet
  useEffect(() => {
    const handleSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.toString().trim()) {
        setSelectionPos(null);
        return;
      }
      const sheet = document.getElementById('jobmerge-resume-sheet');
      const canvas = canvasRef.current;
      if (!sheet || !canvas || !sel.anchorNode || !sheet.contains(sel.anchorNode)) {
        setSelectionPos(null);
        return;
      }
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      const canvasRect = canvas.getBoundingClientRect();
      setSelectionPos({
        top: Math.max(8, rect.top - canvasRect.top + canvas.scrollTop - 42),
        left: Math.max(16, rect.left - canvasRect.left + rect.width / 2),
      });
    };
    document.addEventListener('selectionchange', handleSelection);
    return () => document.removeEventListener('selectionchange', handleSelection);
  }, []);

  const commitDoc = (next: StudioResumeDoc) => {
    setHistory((prev) => [...prev.slice(-29), doc]);
    setRedoStack([]);
    setDoc(next);
  };

  const handleUndo = () => {
    if (!history.length) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setRedoStack((r) => [doc, ...r]);
    setDoc(prev);
  };

  const handleRedo = () => {
    if (!redoStack.length) return;
    const [next, ...rest] = redoStack;
    setRedoStack(rest);
    setHistory((h) => [...h, doc]);
    setDoc(next);
  };

  const handleTabClick = (tab: StudioTab) => {
    if (activeTab === tab && drawerOpen) {
      setDrawerOpen(false);
    } else {
      setActiveTab(tab);
      setDrawerOpen(true);
    }
  };

  const handleSelectTemplate = (tpl: GoResumeTemplate) => {
    commitDoc({
      ...doc,
      templateId: tpl.id,
      style: {
        ...doc.style,
        accent: tpl.defaultColor,
        font: tpl.font || doc.style.font,
        showPhoto: tpl.supportsPhoto,
        showLogos: tpl.hasLogos,
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const toggleSection = (sec: StudioSectionId) => {
    const enabled = doc.enabledSections.includes(sec);
    const nextEnabled = enabled
      ? doc.enabledSections.filter((s) => s !== sec)
      : [...doc.enabledSections, sec];
    const nextLeft = [...doc.layout.left];
    const nextRight = [...doc.layout.right];
    if (!enabled && !nextLeft.includes(sec) && !nextRight.includes(sec)) {
      nextLeft.push(sec);
    }
    commitDoc({
      ...doc,
      enabledSections: nextEnabled,
      layout: { left: nextLeft, right: nextRight },
      updatedAt: new Date().toISOString(),
    });
  };

  const moveLayoutSection = (col: 'left' | 'right', idx: number, dir: -1 | 1) => {
    const arr = [...doc.layout[col]];
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[idx], arr[target]] = [arr[target], arr[idx]];
    commitDoc({
      ...doc,
      layout: { ...doc.layout, [col]: arr },
      updatedAt: new Date().toISOString(),
    });
  };

  const swapLayoutColumn = (col: 'left' | 'right', idx: number) => {
    const other = col === 'left' ? 'right' : 'left';
    const srcArr = [...doc.layout[col]];
    const [item] = srcArr.splice(idx, 1);
    const dstArr = [...doc.layout[other], item];
    commitDoc({
      ...doc,
      layout: { ...doc.layout, [col]: srcArr, [other]: dstArr },
      updatedAt: new Date().toISOString(),
    });
  };

  const filteredTemplates = useMemo(() => {
    const q = templateSearch.trim().toLowerCase();
    return GORESUME_TEMPLATES_CATALOG.filter((t) => {
      if (templateSource !== 'all' && t.source !== templateSource) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.description || '').toLowerCase().includes(q)
      );
    });
  }, [templateSource, templateSearch]);

  const atsReport = useMemo(() => {
    const bulletsAll = doc.experience.map((e) => e.bullets).join('\n');
    const hasMetrics = /\d+%|\$\d+|\d+\+/.test(bulletsAll);
    const checks = [
      {
        label: 'Contact details (email, phone, location)',
        ok: Boolean(doc.personal.email && doc.personal.phone && doc.personal.location),
        pts: 20,
      },
      {
        label: 'Concise professional summary (15+ words)',
        ok: doc.personal.summary.trim().split(/\s+/).filter(Boolean).length >= 15,
        pts: 20,
      },
      {
        label: 'Work experience with measurable metrics (%, $, +)',
        ok: doc.experience.length > 0 && hasMetrics,
        pts: 25,
      },
      {
        label: 'Core skills listed (5+ skills)',
        ok: doc.skills.length >= 5,
        pts: 20,
      },
      {
        label: 'Education section populated',
        ok: doc.education.length > 0,
        pts: 15,
      },
    ];
    const score = checks.reduce((acc, c) => acc + (c.ok ? c.pts : 0), 0);
    return { score, checks };
  }, [doc]);

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(doc.personal.name || 'resume').toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMoreOpen(false);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (parsed && parsed.personal) {
        commitDoc({ ...createSampleDoc(), ...parsed, updatedAt: new Date().toISOString() });
      }
    } catch {
      // ignore invalid JSON
    } finally {
      e.target.value = '';
      setMoreOpen(false);
    }
  };

  const execFormat = (cmd: 'bold' | 'italic' | 'underline') => {
    document.execCommand(cmd, false);
  };

  const handleRunTailor = async () => {
    if (!jdInput.trim()) return;
    setTailorLoading(true);
    try {
      const res = await fetch('/api/ai/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doc,
          jobDescription: jdInput,
          targetRole: targetRoleInput || doc.personal.title,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        setTailorResult({
          tailoring: data.tailoring,
          extractedSkills: data.extractedSkills || [],
        });
      }
    } finally {
      setTailorLoading(false);
    }
  };

  const handleDownloadPdf = () => {
    const sheet = document.getElementById('jobmerge-resume-sheet');
    if (!sheet) {
      window.print();
      return;
    }

    const clone = sheet.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.print\\:hidden').forEach((el) => el.remove());
    clone.style.transform = 'none';
    clone.style.boxShadow = 'none';
    clone.style.border = 'none';
    clone.style.margin = '0';
    clone.style.width = '794px';

    const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
      .map((el) => el.outerHTML)
      .join('\n');

    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const frameDoc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!frameDoc) {
      document.body.removeChild(iframe);
      window.print();
      return;
    }

    const safeTitle = (doc.title || 'Resume').replace(/[<>]/g, '');
    frameDoc.open();
    frameDoc.write(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${safeTitle}</title>
    ${styles}
    <style>
      @page { size: A4; margin: 0; }
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        background: #ffffff !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      #jobmerge-resume-sheet {
        width: 794px !important;
        min-height: 1123px !important;
        box-shadow: none !important;
        border: none !important;
        margin: 0 !important;
      }
    </style>
  </head>
  <body>${clone.outerHTML}</body>
</html>`);
    frameDoc.close();

    setTimeout(() => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } finally {
        setTimeout(() => {
          if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        }, 1500);
      }
    }, 350);
  };

  const navTabs: Array<{ id: StudioTab; label: string; icon: React.ReactNode }> = [
    { id: 'TEMPLATES', label: 'Templates', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
    { id: 'DESIGN', label: 'Design', icon: <Palette className="w-3.5 h-3.5" /> },
    { id: 'SECTIONS', label: 'Sections', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'AI_TAILOR', label: 'AI Tailor', icon: null},
    { id: 'ATS', label: 'ATS Check', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
  ];

  const allSectionIds: StudioSectionId[] = [
    'summary',
    'experience',
    'education',
    'achievements',
    'skills',
    'projects',
    'languages',
    'certifications',
  ];

  const placedSections = new Set([...doc.layout.left, ...doc.layout.right]);
  const unplacedSections = allSectionIds.filter((s) => !placedSections.has(s));

  return (
    <div className="flex flex-col h-full w-full bg-slate-100/70 overflow-hidden">
      {/* Print-only isolation styles (for Ctrl+P fallback) */}
      <style>{`
        @media print {
          @page { size: A4; margin: 0; }
          html, body, main, div {
            overflow: visible !important;
            height: auto !important;
          }
          body * { visibility: hidden !important; }
          #jobmerge-resume-sheet, #jobmerge-resume-sheet * { visibility: visible !important; }
          #jobmerge-resume-sheet {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 794px !important;
            margin: 0 !important;
            box-shadow: none !important;
            border: none !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      {/* Single Unified Studio Top Bar (responsive across mobile & desktop) */}
      <header className="print:hidden bg-white border-b border-slate-200 shrink-0">
        <div className="h-[52px] px-3 sm:px-4 flex items-center justify-between gap-2">
          {/* Left: Editable Title + Saved status */}
          <div className="flex items-center gap-2 min-w-0">
            <input
              type="text"
              value={doc.title}
              onChange={(e) => setDoc((prev) => ({ ...prev, title: e.target.value }))}
              aria-label="Resume title"
              className="text-sm font-bold text-slate-900 bg-transparent border border-transparent hover:border-slate-200 focus:border-[#FF5400]/70 focus:bg-white rounded-lg px-2 py-1 outline-none truncate max-w-[140px] sm:max-w-[220px]"
            />
            <span className="hidden lg:inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <Check className="w-3 h-3" />
              Saved
            </span>
          </div>

          {/* Center (Desktop md+): Segmented Mode Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id && drawerOpen;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-white text-[#FF5400] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Undo/Redo, More menu, Primary CTA */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleUndo}
              disabled={!history.length}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-35 transition-colors"
              title="Undo"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={!redoStack.length}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-35 transition-colors"
              title="Redo"
            >
              <Redo2 className="w-4 h-4" />
            </button>

            {/* Compact More Menu */}
            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                title="More options"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
              {moreOpen && (
                <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-xl border border-slate-200 shadow-lg py-1.5 z-50">
                  {userProfile?.name && userProfile.name !== 'Candidate' && (
                    <button
                      type="button"
                      onClick={() => {
                        commitDoc(buildDocFromUserProfile(userProfile, activeTemplate));
                        setMoreOpen(false);
                      }}
                      className="w-full px-3.5 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-[#F9E2E1] hover:text-[#FF5400] flex items-center gap-2"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      Sync from Profile
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Import JSON
                  </button>
                  <div className="my-1 border-t border-slate-100" />
                  <button
                    type="button"
                    onClick={() => {
                      commitDoc(createSampleDoc(activeTemplate.id));
                      setMoreOpen(false);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset to Sample
                  </button>
                </div>
              )}
              <input ref={importInputRef} type="file" accept="application/json" hidden onChange={handleImportJson} />
            </div>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl bg-[#FF5400] text-white text-xs font-bold hover:bg-black shadow-sm transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download PDF</span>
            </button>
          </div>
        </div>

        {/* Mobile (< md) Segmented Mode Tabs */}
        <nav className="md:hidden px-3 pb-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id && drawerOpen;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabClick(tab.id)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                  isActive
                    ? 'bg-[#FF5400] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Studio Body: Responsive Drawer + Expansive Paper Canvas */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        {/* Mobile Backdrop */}
        {drawerOpen && (
          <div
            className="print:hidden fixed inset-0 bg-slate-950/35 z-30 md:hidden"
            onClick={() => setDrawerOpen(false)}
          />
        )}
        {drawerOpen && (
          <aside
            className={`print:hidden fixed inset-y-0 left-0 z-40 w-[86vw] max-w-[360px] shadow-2xl md:static md:z-auto md:shadow-none bg-white border-r border-slate-200 flex flex-col min-h-0 shrink-0 transition-[width] duration-200 ${
              activeTab === 'SECTIONS' && expandedSection ? 'md:w-[390px]' : 'md:w-[320px]'
            }`}
          >
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  {activeTab === 'TEMPLATES' && `Templates (${GORESUME_TEMPLATES_CATALOG.length})`}
                  {activeTab === 'DESIGN' && 'Design & Typography'}
                  {activeTab === 'SECTIONS' && 'Sections & Layout'}
                  {activeTab === 'AI_TAILOR' && 'AI Tailor & Skills Extractor'}
                  {activeTab === 'ATS' && 'ATS Readiness Check'}
                </h2>
                <p className="text-[11px] text-[#FF5400] font-semibold mt-0.5">{activeTemplate.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
                title="Collapse panel"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
              {/* TEMPLATES */}
              {activeTab === 'TEMPLATES' && (
                <div className="space-y-3">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={templateSearch}
                      onChange={(e) => setTemplateSearch(e.target.value)}
                      placeholder="Search 37 templates..."
                      className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FF5400]/30"
                    />
                  </div>
                  <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
                    {(
                      [
                        { id: 'all', label: 'All (37)' },
                        { id: 'enhancv', label: 'Enhancv (23)' },
                        { id: 'goresume', label: 'GoResume (14)' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setTemplateSource(tab.id)}
                        className={`flex-1 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                          templateSource === tab.id
                            ? 'bg-white text-[#FF5400] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {filteredTemplates.map((tpl) => {
                      const isActive = tpl.id === doc.templateId;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => handleSelectTemplate(tpl)}
                          className={`group text-left rounded-xl border overflow-hidden transition-all ${
                            isActive
                              ? 'border-[#FF5400] ring-2 ring-[#FF5400]/20 bg-[#F9E2E1]/30'
                              : 'border-slate-200 hover:border-[#FF5400]/50 bg-white'
                          }`}
                        >
                          <div className="aspect-[3/4] bg-slate-100 relative overflow-hidden">
                            <img
                              src={tpl.thumbnail}
                              alt={tpl.name}
                              loading="lazy"
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-2">
                            <div className="text-[11px] font-bold text-slate-800 truncate">{tpl.name}</div>
                            <div className="text-[10px] text-slate-500 truncate">{tpl.category}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* DESIGN */}
              {activeTab === 'DESIGN' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">Accent Color</label>
                    <div className="flex flex-wrap gap-2 items-center">
                      {ACCENT_SWATCHES.map((col) => (
                        <button
                          key={col}
                          type="button"
                          onClick={() =>
                            commitDoc({ ...doc, style: { ...doc.style, accent: col }, updatedAt: new Date().toISOString() })
                          }
                          className={`w-6 h-6 rounded-full border-2 transition-transform ${
                            doc.style.accent === col ? 'border-slate-900 scale-110' : 'border-white shadow-xs'
                          }`}
                          style={{ backgroundColor: col }}
                        />
                      ))}
                      <input
                        type="color"
                        value={doc.style.accent}
                        onChange={(e) =>
                          setDoc((prev) => ({ ...prev, style: { ...prev.style, accent: e.target.value } }))
                        }
                        className="w-7 h-7 rounded cursor-pointer border border-slate-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Font Family</label>
                    <select
                      value={doc.style.font}
                      onChange={(e) =>
                        commitDoc({ ...doc, style: { ...doc.style, font: e.target.value }, updatedAt: new Date().toISOString() })
                      }
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                    >
                      {FONT_OPTIONS.map((f) => (
                        <option key={f.value} value={f.value}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Font Size</span>
                      <span className="text-[#FF5400]">{doc.style.fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={9.5}
                      max={13}
                      step={0.5}
                      value={doc.style.fontSize}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          style: { ...prev.style, fontSize: Number(e.target.value) },
                        }))
                      }
                      className="w-full accent-indigo-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Line Height</span>
                      <span className="text-[#FF5400]">{doc.style.lineHeight}</span>
                    </div>
                    <input
                      type="range"
                      min={1.25}
                      max={1.75}
                      step={0.05}
                      value={doc.style.lineHeight}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          style: { ...prev.style, lineHeight: Number(e.target.value) },
                        }))
                      }
                      className="w-full accent-indigo-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Page Margins</span>
                      <span className="text-[#FF5400]">{doc.style.margin}px</span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={48}
                      step={2}
                      value={doc.style.margin}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          style: { ...prev.style, margin: Number(e.target.value) },
                        }))
                      }
                      className="w-full accent-indigo-600"
                    />
                  </div>

                  <div className="pt-2 border-t border-slate-100 space-y-2.5">
                    <label className="flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer">
                      <span>Show Profile Photo</span>
                      <input
                        type="checkbox"
                        checked={Boolean(doc.style.showPhoto)}
                        onChange={(e) =>
                          commitDoc({
                            ...doc,
                            style: { ...doc.style, showPhoto: e.target.checked },
                            updatedAt: new Date().toISOString(),
                          })
                        }
                        className="accent-indigo-600 w-4 h-4"
                      />
                    </label>
                    <label className="flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer">
                      <span>Show Company Logos</span>
                      <input
                        type="checkbox"
                        checked={Boolean(doc.style.showLogos)}
                        onChange={(e) =>
                          commitDoc({
                            ...doc,
                            style: { ...doc.style, showLogos: e.target.checked },
                            updatedAt: new Date().toISOString(),
                          })
                        }
                        className="accent-indigo-600 w-4 h-4"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* MERGED SECTIONS + SINGLE-ACCORDION HYBRID EDIT PANEL */}
              {activeTab === 'SECTIONS' && (
                <div className="space-y-3">
                  {/* Header & Contact Accordion */}
                  <div
                    className={`rounded-xl border transition-colors ${
                      expandedSection === 'personal'
                        ? 'border-[#FF5400]/50 bg-[#F9E2E1]/30 shadow-xs'
                        : 'border-[#FF5400]/35 bg-[#F9E2E1]/40'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSection((prev) => (prev === 'personal' ? null : 'personal'))
                      }
                      className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-bold text-black"
                    >
                      <span>Header &amp; Contact Details</span>
                      <span className="inline-flex items-center gap-1 text-[#FF5400]">
                        <span>{expandedSection === 'personal' ? 'Minimize' : 'Edit'}</span>
                        {expandedSection === 'personal' ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </button>
                    {expandedSection === 'personal' && (
                      <div className="px-2.5 pb-3 border-t border-[#FF5400]/25">
                        <SectionAccordionForm section="personal" doc={doc} onChange={commitDoc} />
                      </div>
                    )}
                  </div>

                  {(['left', 'right'] as const).map((col) => (
                    <div key={col} className="space-y-1.5">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-1">
                        {col === 'left' ? 'Main / Left Column' : 'Sidebar / Right Column'}
                      </div>
                      {doc.layout[col].map((sec, idx) => {
                        const enabled = doc.enabledSections.includes(sec);
                        const isOpen = expandedSection === sec;
                        return (
                          <div
                            key={sec}
                            className={`rounded-xl border transition-colors ${
                              isOpen
                                ? 'border-[#FF5400]/50 bg-[#F9E2E1]/20 shadow-xs'
                                : 'border-slate-200 bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1.5 px-2.5 py-2 text-xs">
                              <label className="flex items-center gap-2 font-semibold text-slate-800 cursor-pointer min-w-0 flex-1">
                                <input
                                  type="checkbox"
                                  checked={enabled}
                                  onChange={() => toggleSection(sec)}
                                  className="accent-indigo-600 w-3.5 h-3.5 shrink-0"
                                />
                                <span className={`truncate ${enabled ? '' : 'line-through text-slate-400'}`}>
                                  {SECTION_LABELS[sec]}
                                </span>
                              </label>
                              <div className="flex items-center gap-0.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => moveLayoutSection(col, idx, -1)}
                                  className="p-1 text-slate-400 hover:text-[#FF5400]"
                                  title="Move up"
                                >
                                  <ArrowUp className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => moveLayoutSection(col, idx, 1)}
                                  className="p-1 text-slate-400 hover:text-[#FF5400]"
                                  title="Move down"
                                >
                                  <ArrowDown className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => swapLayoutColumn(col, idx)}
                                  className="p-1 text-slate-400 hover:text-[#FF5400]"
                                  title="Swap column"
                                >
                                  <ArrowLeftRight className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedSection((prev) => (prev === sec ? null : sec))
                                  }
                                  className={`ml-1 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors ${
                                    isOpen
                                      ? 'bg-[#FF5400] text-white'
                                      : 'text-[#FF5400] hover:bg-[#F9E2E1]'
                                  }`}
                                  title={isOpen ? `Minimize ${SECTION_LABELS[sec]}` : `Edit ${SECTION_LABELS[sec]}`}
                                >
                                  <span>{isOpen ? 'Done' : 'Edit'}</span>
                                  {isOpen ? (
                                    <ChevronUp className="w-3 h-3" />
                                  ) : (
                                    <ChevronDown className="w-3 h-3" />
                                  )}
                                </button>
                              </div>
                            </div>
                            {isOpen && (
                              <div className="px-2.5 pb-3 border-t border-slate-100">
                                <SectionAccordionForm section={sec} doc={doc} onChange={commitDoc} />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}

                  {unplacedSections.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-1">
                        Other Sections
                      </div>
                      {unplacedSections.map((sec) => {
                        const enabled = doc.enabledSections.includes(sec);
                        const isOpen = expandedSection === sec;
                        return (
                          <div
                            key={sec}
                            className={`rounded-xl border transition-colors ${
                              isOpen
                                ? 'border-[#FF5400]/50 bg-[#F9E2E1]/20 shadow-xs'
                                : 'border-slate-200 bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center justify-between px-2.5 py-2 text-xs">
                              <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={enabled}
                                  onChange={() => toggleSection(sec)}
                                  className="accent-indigo-600 w-3.5 h-3.5"
                                />
                                {SECTION_LABELS[sec]}
                              </label>
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedSection((prev) => (prev === sec ? null : sec))
                                }
                                className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors ${
                                  isOpen
                                    ? 'bg-[#FF5400] text-white'
                                    : 'text-[#FF5400] hover:bg-[#F9E2E1]'
                                }`}
                              >
                                <span>{isOpen ? 'Done' : 'Edit'}</span>
                                {isOpen ? (
                                  <ChevronUp className="w-3 h-3" />
                                ) : (
                                  <ChevronDown className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                            {isOpen && (
                              <div className="px-2.5 pb-3 border-t border-slate-100">
                                <SectionAccordionForm section={sec} doc={doc} onChange={commitDoc} />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* AI TAILOR & SKILLS EXTRACTOR */}
              {activeTab === 'AI_TAILOR' && (
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Target Role (optional)
                    </label>
                    <input
                      type="text"
                      value={targetRoleInput}
                      onChange={(e) => setTargetRoleInput(e.target.value)}
                      placeholder={doc.personal.title || 'e.g. Senior Frontend Engineer'}
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Paste Job Description
                    </label>
                    <textarea
                      rows={5}
                      value={jdInput}
                      onChange={(e) => setJdInput(e.target.value)}
                      placeholder="Paste the job posting here to tailor your summary, bullets, and extract missing ATS skills..."
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/25 leading-relaxed"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleRunTailor}
                    disabled={tailorLoading || !jdInput.trim()}
                    className="w-full py-2 px-3 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                  >
                    {tailorLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : null}
                    {tailorLoading ? 'Analyzing JD & Tailoring...' : 'Tailor Resume & Extract Skills'}
                  </button>

                  {tailorResult && (
                    <div className="space-y-3 pt-1">
                      {/* Extracted Missing Skills */}
                      {tailorResult.extractedSkills && tailorResult.extractedSkills.length > 0 && (
                        <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-slate-800">
                              Extracted JD Skills ({tailorResult.extractedSkills.length})
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                commitDoc({
                                  ...doc,
                                  skills: Array.from(
                                    new Set([...doc.skills, ...tailorResult.extractedSkills!])
                                  ),
                                  updatedAt: new Date().toISOString(),
                                });
                                setTailorResult((prev) =>
                                  prev ? { ...prev, extractedSkills: [] } : null
                                );
                              }}
                              className="text-[10px] font-bold text-indigo-600 hover:underline"
                            >
                              + Add All
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {tailorResult.extractedSkills.slice(0, 14).map((sk) => (
                              <button
                                key={sk}
                                type="button"
                                onClick={() => {
                                  commitDoc({
                                    ...doc,
                                    skills: Array.from(new Set([...doc.skills, sk])),
                                    updatedAt: new Date().toISOString(),
                                  });
                                  setTailorResult((prev) =>
                                    prev
                                      ? {
                                          ...prev,
                                          extractedSkills: (prev.extractedSkills || []).filter(
                                            (x) => x !== sk
                                          ),
                                        }
                                      : null
                                  );
                                }}
                                className="px-2 py-0.5 rounded-md bg-white border border-indigo-200 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-50"
                              >
                                + {sk}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tailoring Suggestions */}
                      {Array.isArray(tailorResult.tailoring?.suggestions) &&
                        tailorResult.tailoring.suggestions.length > 0 && (
                          <div className="space-y-2">
                            <div className="text-[11px] font-bold text-slate-800">
                              AI Tailoring Suggestions
                            </div>
                            {tailorResult.tailoring.suggestions.map((sug: any, i: number) => (
                              <div
                                key={sug.id || i}
                                className="p-2.5 rounded-xl border border-indigo-200 bg-indigo-50/35 space-y-1.5"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-700">
                                    {sug.section || 'Resume'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const sec = String(sug.section || '').toLowerCase();
                                      if (sec === 'summary' && sug.suggested) {
                                        commitDoc({
                                          ...doc,
                                          personal: { ...doc.personal, summary: sug.suggested },
                                          updatedAt: new Date().toISOString(),
                                        });
                                      } else if (sec === 'experience' && sug.suggested && doc.experience[0]) {
                                        commitDoc({
                                          ...doc,
                                          experience: doc.experience.map((e, idx) =>
                                            idx === 0 ? { ...e, bullets: sug.suggested } : e
                                          ),
                                          updatedAt: new Date().toISOString(),
                                        });
                                      } else if (sec === 'skills' && sug.suggested) {
                                        const added = String(sug.suggested)
                                          .split(/[,•\n]+/)
                                          .map((s: string) => s.trim())
                                          .filter(Boolean);
                                        commitDoc({
                                          ...doc,
                                          skills: Array.from(new Set([...doc.skills, ...added])),
                                          updatedAt: new Date().toISOString(),
                                        });
                                      }
                                    }}
                                    className="px-2 py-0.5 rounded bg-indigo-600 text-white text-[10px] font-bold hover:bg-indigo-700"
                                  >
                                    Apply
                                  </button>
                                </div>
                                <div className="text-[11px] text-slate-700 leading-snug">
                                  {sug.suggested || sug.reason}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                    </div>
                  )}
                </div>
              )}

              {/* ATS CHECK */}
              {activeTab === 'ATS' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#F9E2E1]/70 border border-[#FF5400]/25 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-black">ATS Readiness Score</div>
                      <div className="text-[11px] text-[#FF5400] mt-0.5">
                        {atsReport.score >= 80
                          ? 'Strong parser & recruiter alignment'
                          : 'Complete remaining checks to boost score'}
                      </div>
                    </div>
                    <div className="text-2xl font-extrabold text-[#FF5400]">{atsReport.score}%</div>
                  </div>
                  <div className="space-y-2">
                    {atsReport.checks.map((c, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-white text-xs"
                      >
                        {c.ok ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <div className="font-semibold text-slate-800">{c.label}</div>
                          <div className="text-[10px] text-slate-500">{c.pts} pts</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}

        {/* Expansive Paper Canvas */}
        <main
          ref={canvasRef}
          className="flex-1 bg-slate-100/90 overflow-auto flex flex-col items-center py-6 px-4 relative"
        >
          {/* Contextual B / I / U Popover (only appears when text is selected) */}
          {selectionPos && (
            <div
              style={{ top: selectionPos.top, left: selectionPos.left, transform: 'translateX(-50%)' }}
              className="print:hidden absolute z-30 px-1.5 py-1 rounded-xl bg-slate-900 text-white shadow-lg flex items-center gap-0.5"
            >
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  execFormat('bold');
                }}
                className="p-1.5 rounded-lg hover:bg-white/15"
                title="Bold"
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  execFormat('italic');
                }}
                className="p-1.5 rounded-lg hover:bg-white/15"
                title="Italic"
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  execFormat('underline');
                }}
                className="p-1.5 rounded-lg hover:bg-white/15"
                title="Underline"
              >
                <Underline className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* A4 Sheet */}
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'top center',
              marginBottom: zoom < 1 ? `-${Math.round((1 - zoom) * 1123)}px` : 32,
            }}
          >
            <div
              id="jobmerge-resume-sheet"
              className="w-[794px] min-h-[1123px] bg-white shadow-xl border border-slate-200/80 overflow-hidden"
            >
              <UnifiedResumeRenderer
                doc={doc}
                template={activeTemplate}
                editable
                onChange={commitDoc}
                onEditSection={(sec) => {
                  setActiveTab('SECTIONS');
                  setDrawerOpen(true);
                  setExpandedSection(sec);
                }}
              />
            </div>
          </div>

          {/* Quiet Bottom-Right Floating Zoom Pill */}
          <div className="print:hidden fixed bottom-20 md:bottom-5 right-4 md:right-6 z-20 px-2 py-1 rounded-full bg-white/95 backdrop-blur border border-slate-200 shadow-md flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setManualZoom(true);
                setZoom((z) => Math.max(0.35, Number((z - 0.1).toFixed(2))));
              }}
              className="p-1.5 rounded-full text-slate-600 hover:bg-slate-100"
              title="Zoom out"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setManualZoom(false)}
              className="px-2 text-[11px] font-bold text-slate-700 hover:text-[#FF5400]"
              title="Auto-fit zoom"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => {
                setManualZoom(true);
                setZoom((z) => Math.min(1.2, Number((z + 0.1).toFixed(2))));
              }}
              className="p-1.5 rounded-full text-slate-600 hover:bg-slate-100"
              title="Zoom in"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
