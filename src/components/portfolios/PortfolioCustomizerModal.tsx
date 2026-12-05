'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  Sparkles,
  Image as ImageIcon,
  Video as VideoIcon,
  Upload,
  RotateCcw,
  Save,
  ExternalLink,
  Copy,
  Check,
  Monitor,
  Tablet,
  Smartphone,
  MousePointerClick,
  FileText,
  Lock,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { PortfolioTemplate } from '../../data/portfoliosData';
import { WaterButton } from '../ui/WaterButton';

interface DiscoveredTextSlot {
  id: string;
  originalText: string;
  maxLength: number;
}

interface DiscoveredMediaSlot {
  id: string;
  mediaType: 'image' | 'video';
  originalSrc: string;
  currentSrc: string;
  alt?: string;
}

interface DiscoveredLinkSlot {
  id: string;
  label: string;
  originalHref: string;
  currentHref: string;
  textSlotId?: string | null;
}

interface PortfolioCustomizerModalProps {
  portfolio: PortfolioTemplate;
  theme?: 'dark' | 'light';
  isSignedIn?: boolean;
  onClose: () => void;
  onAuthRequired?: (message?: string) => void;
}

const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_VIDEO_BYTES = 4 * 1024 * 1024; // 4 MB

export function PortfolioCustomizerModal({
  portfolio,
  theme = 'dark',
  isSignedIn = false,
  onClose,
  onAuthRequired,
}: PortfolioCustomizerModalProps) {
  const isDark = theme === 'dark';
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const [sidebarTab, setSidebarTab] = useState<'resume' | 'media' | 'links' | 'publish'>('resume');
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [editMode, setEditMode] = useState<boolean>(true);

  const [textSlots, setTextSlots] = useState<DiscoveredTextSlot[]>([]);
  const [mediaSlots, setMediaSlots] = useState<DiscoveredMediaSlot[]>([]);
  const [linkSlots, setLinkSlots] = useState<DiscoveredLinkSlot[]>([]);
  const [textOverrides, setTextOverrides] = useState<Record<string, string>>({});
  const [mediaOverrides, setMediaOverrides] = useState<Record<string, string>>({});
  const [linkOverrides, setLinkOverrides] = useState<Record<string, string>>({});

  const [resumeInput, setResumeInput] = useState<string>('');
  const [usernameSlug, setUsernameSlug] = useState<string>('');
  const [portfolioTitle, setPortfolioTitle] = useState<string>(portfolio.name);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Active media slot being swapped in the Swap Modal
  const [activeSwapSlot, setActiveSwapSlot] = useState<DiscoveredMediaSlot | null>(null);
  const [customMediaUrl, setCustomMediaUrl] = useState<string>('');

  // Active text slot being edited via click-to-edit
  const [activeTextSlot, setActiveTextSlot] = useState<{
    id: string;
    originalText: string;
    draftText: string;
  } | null>(null);

  // Active link/button slot being edited via click-to-edit
  const [activeLinkSlot, setActiveLinkSlot] = useState<{
    id: string;
    label: string;
    originalHref: string;
    draftHref: string;
    textSlotId?: string | null;
    originalText?: string | null;
    draftText?: string | null;
  } | null>(null);

  const iframeSrc = portfolio.previewUrl || `/portfolios/${portfolio.slug}/index.html`;

  const postToIframe = useCallback((payload: Record<string, any>) => {
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.postMessage(payload, '*');
    }
  }, []);

  // Pre-fill resume input from saved local profile if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem('jobmerge_user_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.resumeText) {
          setResumeInput(parsed.resumeText);
        } else if (parsed?.name) {
          const summary = [
            `Name: ${parsed.name}`,
            parsed.role ? `Role: ${parsed.role}` : '',
            Array.isArray(parsed.skills) && parsed.skills.length ? `Skills: ${parsed.skills.join(', ')}` : '',
          ]
            .filter(Boolean)
            .join('\n');
          if (summary) setResumeInput(summary);
        }
        if (parsed?.name && !usernameSlug) {
          const clean = String(parsed.name)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
          if (clean.length >= 3) setUsernameSlug(`${clean}-${portfolio.slug.slice(0, 10)}`);
        }
      }
    } catch {}
  }, [portfolio.slug]);

  // Load previously saved customization for this user + template
  useEffect(() => {
    if (!isSignedIn) return;
    fetch(`/api/portfolios/user?template=${encodeURIComponent(portfolio.slug)}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.success && Array.isArray(json.data) && json.data.length > 0) {
          const latest = json.data[0];
          if (latest.resume_input) setResumeInput(latest.resume_input);
          if (latest.username_slug) {
            setUsernameSlug(latest.username_slug);
            setPublishedUrl(`${window.location.origin}/p/${latest.username_slug}`);
          }
          if (latest.title) setPortfolioTitle(latest.title);
          if (latest.text_slots) setTextOverrides(latest.text_slots);
          if (latest.media_overrides) setMediaOverrides(latest.media_overrides);
          if (latest.link_overrides) setLinkOverrides(latest.link_overrides);
          postToIframe({
            type: 'HYDRATE_PORTFOLIO',
            textSlots: latest.text_slots || {},
            mediaOverrides: latest.media_overrides || {},
            linkOverrides: latest.link_overrides || {},
          });
        }
      })
      .catch(() => {});
  }, [isSignedIn, portfolio.slug, postToIframe]);

  // Listen to messages from portfolio-bridge.js inside iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'BRIDGE_READY' || data.type === 'TEMPLATE_SLOTS_UPDATED') {
        if (Array.isArray(data.textSlots)) setTextSlots(data.textSlots);
        if (Array.isArray(data.mediaSlots)) setMediaSlots(data.mediaSlots);
        if (Array.isArray(data.linkSlots)) setLinkSlots(data.linkSlots);

        if (data.type === 'BRIDGE_READY') {
          postToIframe({ type: 'SET_EDIT_MODE', enabled: editMode });
          if (
            Object.keys(textOverrides).length > 0 ||
            Object.keys(mediaOverrides).length > 0 ||
            Object.keys(linkOverrides).length > 0
          ) {
            postToIframe({
              type: 'HYDRATE_PORTFOLIO',
              textSlots: textOverrides,
              mediaOverrides,
              linkOverrides,
            });
          }
        }
      } else if (data.type === 'MEDIA_CLICKED') {
        setActiveSwapSlot({
          id: data.slotId,
          mediaType: data.mediaType === 'video' ? 'video' : 'image',
          originalSrc: data.originalSrc,
          currentSrc: data.currentSrc,
          alt: data.alt || '',
        });
        setCustomMediaUrl(mediaOverrides[data.slotId] || '');
      } else if (data.type === 'LINK_CLICKED') {
        setActiveLinkSlot({
          id: data.slotId,
          label: data.label || 'Button / Link',
          originalHref: data.originalHref || '',
          draftHref: data.currentHref || data.originalHref || '',
          textSlotId: data.textSlotId || null,
          originalText: data.originalText || null,
          draftText: data.currentText || data.originalText || null,
        });
      } else if (data.type === 'TEXT_CLICKED') {
        setActiveTextSlot({
          id: data.slotId,
          originalText: data.originalText || '',
          draftText: data.currentText || data.originalText || '',
        });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [editMode, mediaOverrides, textOverrides, linkOverrides, postToIframe]);

  useEffect(() => {
    postToIframe({ type: 'SET_EDIT_MODE', enabled: editMode });
  }, [editMode, postToIframe]);

  const handleGenerateContent = async () => {
    if (!isSignedIn) {
      onAuthRequired?.('Sign in to rewrite portfolio content with AI.');
      return;
    }
    if (resumeInput.trim().length < 20) {
      setStatusMsg({ type: 'error', text: 'Please enter at least 20 characters about your resume or experience.' });
      return;
    }
    if (textSlots.length === 0) {
      setStatusMsg({
        type: 'error',
        text: 'Template bridge is not ready yet on this template. Wait a moment or reload the preview.',
      });
      return;
    }

    setIsGenerating(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/portfolios/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: resumeInput,
          templateSlug: portfolio.slug,
          slots: textSlots,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setStatusMsg({ type: 'error', text: json.error || 'AI generation failed.' });
        return;
      }

      setTextOverrides(json.textSlots);
      postToIframe({ type: 'UPDATE_TEXT_SLOTS', textSlots: json.textSlots });
      setStatusMsg({
        type: 'success',
        text: `Rewrote ${Object.keys(json.textSlots).length} text blocks without altering animations!`,
      });
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Network error while generating content.' });
    } finally {
      setIsGenerating(false);
    }
  };

  const applyMediaSwap = (slotId: string, newUrl: string | null) => {
    const next = { ...mediaOverrides };
    if (newUrl) {
      next[slotId] = newUrl;
    } else {
      delete next[slotId];
    }
    setMediaOverrides(next);
    postToIframe({ type: 'UPDATE_MEDIA_SLOTS', mediaOverrides: next });
    setActiveSwapSlot(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!activeSwapSlot) return;
    const file = e.target.files?.[0];
    if (!file) return;

    if (!isSignedIn) {
      onAuthRequired?.('Sign in to upload custom images or videos.');
      return;
    }

    const isVideo = activeSwapSlot.mediaType === 'video';
    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    const maxLabel = isVideo ? '4 MB' : '2 MB';

    if (file.size > maxBytes) {
      setStatusMsg({
        type: 'error',
        text: `${isVideo ? 'Video' : 'Image'} is too large (${(file.size / (1024 * 1024)).toFixed(2)} MB). Maximum allowed is ${maxLabel}.`,
      });
      return;
    }

    setIsUploading(true);
    setStatusMsg(null);
    try {
      const signRes = await fetch('/api/portfolios/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mediaType: activeSwapSlot.mediaType,
          contentType: file.type,
          fileSize: file.size,
          slotId: activeSwapSlot.id,
        }),
      });
      const signJson = await signRes.json();
      if (!signRes.ok || !signJson.success) {
        setStatusMsg({ type: 'error', text: signJson.error || 'Could not start upload.' });
        return;
      }

      const uploadRes = await fetch(signJson.signedUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      });

      if (!uploadRes.ok) {
        setStatusMsg({ type: 'error', text: 'Direct upload to storage failed.' });
        return;
      }

      applyMediaSwap(activeSwapSlot.id, signJson.publicUrl);
      setStatusMsg({
        type: 'success',
        text: `${isVideo ? 'Video' : 'Image'} swapped successfully!`,
      });
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Upload error.' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSavePortfolio = async () => {
    if (!isSignedIn) {
      onAuthRequired?.('Sign in to save and publish your portfolio link.');
      return;
    }

    setIsSaving(true);
    setStatusMsg(null);
    const effectiveSlug =
      usernameSlug.trim().length >= 3
        ? usernameSlug.trim()
        : `${portfolio.slug.slice(0, 14)}-${Date.now().toString().slice(-4)}`;
    if (!usernameSlug.trim()) setUsernameSlug(effectiveSlug);
    try {
      const res = await fetch('/api/portfolios/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username_slug: effectiveSlug,
          template_slug: portfolio.slug,
          title: portfolioTitle,
          resume_input: resumeInput,
          text_slots: textOverrides,
          media_overrides: mediaOverrides,
          link_overrides: linkOverrides,
          is_published: true,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setStatusMsg({ type: 'error', text: json.error || 'Could not save portfolio.' });
        return;
      }

      const url = `${window.location.origin}/p/${json.data.username_slug}`;
      setPublishedUrl(url);
      setStatusMsg({ type: 'success', text: 'Portfolio saved & live!' });
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err?.message || 'Failed to save portfolio.' });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-0 sm:p-3"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full h-full max-w-[98vw] max-h-[97vh] flex flex-col rounded-none sm:rounded-2xl border overflow-hidden shadow-2xl ${
          isDark ? 'bg-[#0a0d14] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Top Bar */}
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-3 border-b shrink-0 ${
            isDark ? 'bg-[#0f1422] border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <WaterButton
              type="button"
              onClick={onClose}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                isDark ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              ← Back
            </WaterButton>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold truncate">
                Customize: {portfolio.name}
              </h2>
              <p className={`text-[11px] truncate ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                AI rewrites content only • Click any image or video in the preview to swap
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSavePortfolio}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white cursor-pointer"
            >
              {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              <span>{isSaving ? 'Saving...' : 'Save'}</span>
            </button>

            <div
              className={`flex items-center gap-1 p-1 rounded-lg border ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => setEditMode(false)}
                className={`px-3 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  !editMode
                    ? 'bg-[#FF5400] text-white'
                    : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Preview
              </button>
              <button
                type="button"
                onClick={() => setEditMode(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  editMode
                    ? 'bg-emerald-600 text-white'
                    : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MousePointerClick className="w-3.5 h-3.5" />
                <span>Edit Template</span>
              </button>
            </div>

            <div
              className={`hidden md:flex items-center gap-1 p-1 rounded-lg border ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`p-1.5 rounded ${viewport === 'desktop' ? 'bg-[#FF5400] text-white' : 'text-slate-400'}`}
                title="Desktop"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewport('tablet')}
                className={`p-1.5 rounded ${viewport === 'tablet' ? 'bg-[#FF5400] text-white' : 'text-slate-400'}`}
                title="Tablet"
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`p-1.5 rounded ${viewport === 'mobile' ? 'bg-[#FF5400] text-white' : 'text-slate-400'}`}
                title="Mobile"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 cursor-pointer"
              aria-label="Close customizer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Split Body */}
        <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
          {/* Left Editor Panel (hidden in Preview mode) */}
          {editMode && (
          <div
            className={`w-full lg:w-[390px] shrink-0 border-b lg:border-b-0 lg:border-r flex flex-col min-h-0 ${
              isDark ? 'bg-[#0f131f] border-slate-800' : 'bg-slate-50/70 border-slate-200'
            }`}
          >
            {/* Sidebar Tabs */}
            <div className={`grid grid-cols-4 gap-1 p-2 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setSidebarTab('resume')}
                className={`py-2 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
                  sidebarTab === 'resume'
                    ? 'bg-[#FF5400] text-white'
                    : isDark
                    ? 'text-slate-400 hover:bg-slate-800'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>AI Text</span>
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab('media')}
                className={`py-2 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
                  sidebarTab === 'media'
                    ? 'bg-[#FF5400] text-white'
                    : isDark
                    ? 'text-slate-400 hover:bg-slate-800'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Media</span>
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab('links')}
                className={`py-2 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
                  sidebarTab === 'links'
                    ? 'bg-[#FF5400] text-white'
                    : isDark
                    ? 'text-slate-400 hover:bg-slate-800'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                <span>Links</span>
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab('publish')}
                className={`py-2 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
                  sidebarTab === 'publish'
                    ? 'bg-[#FF5400] text-white'
                    : isDark
                    ? 'text-slate-400 hover:bg-slate-800'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Link</span>
              </button>
            </div>

            {/* Status Banner */}
            {statusMsg && (
              <div
                className={`mx-3 mt-3 px-3 py-2 rounded-xl text-xs font-semibold flex items-start gap-2 border ${
                  statusMsg.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                }`}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{statusMsg.text}</span>
              </div>
            )}

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {sidebarTab === 'resume' && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider opacity-75">
                      Your Resume / Experience
                    </label>
                    <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Paste your resume, bio, projects, and skills. Gemini will rewrite only the text slots (
                      {textSlots.length} detected) while keeping every animation intact.
                    </p>
                    <textarea
                      value={resumeInput}
                      onChange={(e) => setResumeInput(e.target.value)}
                      rows={10}
                      placeholder="e.g. I am Alex Rivera, a Full-Stack Engineer with 4 years of experience in React, Next.js, and Node.js. Built..."
                      className={`w-full rounded-xl border p-3 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#FF5400] ${
                        isDark
                          ? 'bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500'
                          : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                      }`}
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <WaterButton
                      type="button"
                      onClick={handleGenerateContent}
                      disabled={isGenerating}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-[#FF5400] hover:bg-[#F9E2E1]0 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Rewriting Content...</span>
                        </>
                      ) : (
                        <>
                          {!isSignedIn && <Lock className="w-3.5 h-3.5 text-amber-300" />}
                          <Sparkles className="w-4 h-4" />
                          <span>Rewrite Content with AI</span>
                        </>
                      )}
                    </WaterButton>

                    {Object.keys(textOverrides).length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setTextOverrides({});
                          postToIframe({ type: 'UPDATE_TEXT_SLOTS', textSlots: {} });
                        }}
                        className={`p-2.5 rounded-xl border text-xs font-bold cursor-pointer ${
                          isDark ? 'border-slate-700 text-slate-300 hover:bg-slate-800' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                        title="Reset text to original"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Direct Text Slot List (Fallback for any animated/layered text) */}
                  <div className="pt-3 border-t border-slate-800/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                        Editable Text Blocks ({textSlots.length})
                      </span>
                      <button
                        type="button"
                        onClick={() => postToIframe({ type: 'REQUEST_SLOTS' })}
                        className="text-[11px] font-bold text-[#FF5400] hover:underline cursor-pointer"
                      >
                        Rescan Page
                      </button>
                    </div>
                    {textSlots.length === 0 ? (
                      <p className="text-[11px] opacity-60">
                        Waiting for template to finish loading... Click &ldquo;Rescan Page&rdquo; if needed.
                      </p>
                    ) : (
                      <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                        {textSlots.slice(0, 60).map((slot) => {
                          const currentVal = textOverrides[slot.id] ?? slot.originalText;
                          const isEdited = Boolean(textOverrides[slot.id]);
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() =>
                                setActiveTextSlot({
                                  id: slot.id,
                                  originalText: slot.originalText,
                                  draftText: currentVal,
                                })
                              }
                              className={`w-full text-left px-2.5 py-2 rounded-lg border text-[11px] flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                                isDark
                                  ? 'bg-slate-900/70 border-slate-800 hover:border-emerald-500/60'
                                  : 'bg-white border-slate-200 hover:border-emerald-400'
                              }`}
                            >
                              <span className="truncate flex-1">{currentVal}</span>
                              <span className={`text-[10px] font-bold shrink-0 ${isEdited ? 'text-emerald-400' : 'opacity-50'}`}>
                                {isEdited ? 'Edited' : 'Edit'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}

              {sidebarTab === 'media' && (
                <div className="space-y-3">
                  <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Click any image or video directly inside the preview, or select one below to swap. Limits:{' '}
                    <strong>2 MB max</strong> per image, <strong>4 MB max</strong> per video.
                  </p>

                  {mediaSlots.length === 0 ? (
                    <div className="text-xs opacity-60 py-6 text-center">
                      No swappable images or videos detected yet.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {mediaSlots.map((slot) => {
                        const isOverridden = Boolean(mediaOverrides[slot.id]);
                        return (
                          <div
                            key={slot.id}
                            onClick={() => {
                              setActiveSwapSlot(slot);
                              setCustomMediaUrl(mediaOverrides[slot.id] || '');
                            }}
                            className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                              isDark
                                ? 'bg-slate-900/70 border-slate-800 hover:border-[#FF5400]/60'
                                : 'bg-white border-slate-200 hover:border-[#FF5400]/70'
                            }`}
                          >
                            <div className="w-14 h-10 rounded-lg overflow-hidden bg-slate-800 shrink-0 flex items-center justify-center">
                              {slot.mediaType === 'video' ? (
                                <VideoIcon className="w-5 h-5 text-[#FF5400]" />
                              ) : (
                                <img
                                  src={mediaOverrides[slot.id] || slot.originalSrc}
                                  alt={slot.alt || slot.id}
                                  className="w-full h-full object-cover"
                                />
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold truncate">
                                  {slot.mediaType === 'video' ? 'Video Slot' : 'Image Slot'} ({slot.id})
                                </span>
                                {isOverridden && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                                    Swapped
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] opacity-60 truncate">{slot.alt || slot.originalSrc}</p>
                            </div>
                            <span className="text-[11px] font-bold text-[#FF5400] shrink-0">Swap</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {sidebarTab === 'links' && (
                <div className="space-y-3">
                  <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Click any social icon, contact link, or button in the preview—or edit its destination URL below (Instagram, WhatsApp, GitHub, LinkedIn, Email, etc.).
                  </p>

                  {linkSlots.length === 0 ? (
                    <div className="text-xs opacity-60 py-6 text-center">
                      No external/social links detected yet.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {linkSlots.map((slot) => {
                        const isOverridden = Boolean(linkOverrides[slot.id]);
                        return (
                          <div
                            key={slot.id}
                            onClick={() => {
                              const txtSlot = slot.textSlotId
                                ? textSlots.find((t) => t.id === slot.textSlotId)
                                : null;
                              setActiveLinkSlot({
                                id: slot.id,
                                label: slot.label,
                                originalHref: slot.originalHref,
                                draftHref: linkOverrides[slot.id] || slot.currentHref || slot.originalHref,
                                textSlotId: slot.textSlotId || null,
                                originalText: txtSlot ? txtSlot.originalText : null,
                                draftText: txtSlot ? textOverrides[txtSlot.id] || txtSlot.originalText : null,
                              });
                            }}
                            className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                              isDark
                                ? 'bg-slate-900/70 border-slate-800 hover:border-amber-500/60'
                                : 'bg-white border-slate-200 hover:border-amber-400'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold truncate">{slot.label}</span>
                                {isOverridden && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold">
                                    Updated
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] opacity-60 truncate">
                                {linkOverrides[slot.id] || slot.originalHref}
                              </p>
                            </div>
                            <span className="text-[11px] font-bold text-amber-400 shrink-0">Edit</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {sidebarTab === 'publish' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider opacity-75">Portfolio Title</label>
                    <input
                      type="text"
                      value={portfolioTitle}
                      onChange={(e) => setPortfolioTitle(e.target.value)}
                      className={`w-full rounded-xl border px-3 py-2 text-xs ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider opacity-75">
                      Your Public Link Slug
                    </label>
                    <div className="flex items-center rounded-xl border overflow-hidden border-slate-700">
                      <span className={`px-3 py-2 text-xs font-mono ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                        /p/
                      </span>
                      <input
                        type="text"
                        value={usernameSlug}
                        onChange={(e) => setUsernameSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                        placeholder="your-name"
                        className={`flex-1 px-3 py-2 text-xs focus:outline-none ${
                          isDark ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <WaterButton
                    type="button"
                    onClick={handleSavePortfolio}
                    disabled={isSaving}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    <span>{isSaving ? 'Saving...' : 'Save & Publish Preview Link'}</span>
                  </WaterButton>

                  {publishedUrl && (
                    <div
                      className={`p-3 rounded-xl border space-y-2 ${
                        isDark ? 'bg-slate-900 border-slate-800' : 'bg-emerald-50 border-emerald-200'
                      }`}
                    >
                      <p className="text-[11px] font-bold text-emerald-400">Your live portfolio link:</p>
                      <div className="flex items-center gap-2">
                        <input
                          readOnly
                          value={publishedUrl}
                          className="flex-1 text-xs bg-transparent font-mono truncate focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(publishedUrl);
                            setCopiedLink(true);
                            setTimeout(() => setCopiedLink(false), 2000);
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 text-white cursor-pointer"
                          title="Copy link"
                        >
                          {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <a
                          href={publishedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-[#FF5400] text-white"
                          title="Open live portfolio"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          )}

          {/* Right Live Preview Iframe */}
          <div className={`flex-1 flex items-center justify-center p-2 sm:p-4 overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-slate-200/70'}`}>
            <div
              className={`h-full transition-all duration-300 rounded-xl overflow-hidden shadow-2xl border ${
                isDark ? 'border-slate-800 bg-black' : 'border-slate-300 bg-white'
              } ${
                viewport === 'desktop' ? 'w-full' : viewport === 'tablet' ? 'w-[768px] max-w-full' : 'w-[390px] max-w-full'
              }`}
            >
              <iframe
                ref={iframeRef}
                src={iframeSrc}
                title={portfolio.name}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Click-to-Swap Media Popover Modal */}
      {activeSwapSlot && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setActiveSwapSlot(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-2xl border p-5 space-y-4 shadow-2xl ${
              isDark ? 'bg-[#121623] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold flex items-center gap-2">
                {activeSwapSlot.mediaType === 'video' ? (
                  <VideoIcon className="w-4 h-4 text-[#FF5400]" />
                ) : (
                  <ImageIcon className="w-4 h-4 text-[#FF5400]" />
                )}
                <span>Swap {activeSwapSlot.mediaType === 'video' ? 'Video (Max 4 MB)' : 'Image (Max 2 MB)'}</span>
              </h3>
              <button
                type="button"
                onClick={() => setActiveSwapSlot(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Option 1: Original Site Media */}
              <div
                className={`rounded-xl border p-3 space-y-2.5 ${
                  isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                  1. Original Template
                </span>
                <div className="aspect-video rounded-lg overflow-hidden bg-black flex items-center justify-center">
                  {activeSwapSlot.mediaType === 'video' ? (
                    <video src={activeSwapSlot.originalSrc} controls muted className="w-full h-full object-cover" />
                  ) : (
                    <img src={activeSwapSlot.originalSrc} alt="Original" className="w-full h-full object-cover" />
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => applyMediaSwap(activeSwapSlot.id, null)}
                  className={`w-full py-2 rounded-lg text-xs font-bold border cursor-pointer ${
                    isDark ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  Use Original
                </button>
              </div>

              {/* Option 2: User Upload */}
              <div
                className={`rounded-xl border p-3 space-y-2.5 flex flex-col justify-between ${
                  isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5400]">
                  2. Your Upload
                </span>
                <label className="aspect-video rounded-lg border-2 border-dashed border-[#FF5400]/40 hover:border-[#FF5400] flex flex-col items-center justify-center gap-1.5 p-3 text-center cursor-pointer transition-colors">
                  {isUploading ? (
                    <Loader2 className="w-6 h-6 animate-spin text-[#FF5400]" />
                  ) : (
                    <Upload className="w-6 h-6 text-[#FF5400]" />
                  )}
                  <span className="text-xs font-bold">
                    {isUploading ? 'Uploading...' : `Upload ${activeSwapSlot.mediaType === 'video' ? 'MP4/WebM' : 'Image'}`}
                  </span>
                  <span className="text-[10px] opacity-60">
                    Max {activeSwapSlot.mediaType === 'video' ? '4 MB' : '2 MB'}
                  </span>
                  <input
                    type="file"
                    accept={activeSwapSlot.mediaType === 'video' ? 'video/mp4,video/webm' : 'image/jpeg,image/png,image/webp,image/gif'}
                    onChange={handleFileUpload}
                    disabled={isUploading}
                    className="hidden"
                  />
                </label>

                <div className="flex items-center gap-1.5">
                  <input
                    type="url"
                    value={customMediaUrl}
                    onChange={(e) => setCustomMediaUrl(e.target.value)}
                    placeholder="Or paste HTTPS URL..."
                    className={`flex-1 rounded-lg border px-2.5 py-1.5 text-[11px] ${
                      isDark ? 'bg-slate-950 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                  <button
                    type="button"
                    disabled={!customMediaUrl.trim()}
                    onClick={() => applyMediaSwap(activeSwapSlot.id, customMediaUrl.trim())}
                    className="px-2.5 py-1.5 rounded-lg bg-[#FF5400] disabled:opacity-50 text-white text-[11px] font-bold cursor-pointer"
                  >
                    Swap
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Click-to-Edit Text Popover Modal */}
      {activeTextSlot && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setActiveTextSlot(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl border p-5 space-y-4 shadow-2xl ${
              isDark ? 'bg-[#121623] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>Edit Text ({activeTextSlot.id})</span>
              </h3>
              <button
                type="button"
                onClick={() => setActiveTextSlot(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold opacity-70">Your Text</span>
                <span className="opacity-60 tabular-nums">
                  {activeTextSlot.draftText.length} / {Math.max(activeTextSlot.originalText.length, 1)} original chars
                </span>
              </div>
              <textarea
                autoFocus
                rows={4}
                value={activeTextSlot.draftText}
                onChange={(e) =>
                  setActiveTextSlot((prev) => (prev ? { ...prev, draftText: e.target.value } : null))
                }
                className={`w-full rounded-xl border p-3 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                }`}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = { ...textOverrides };
                  delete next[activeTextSlot.id];
                  setTextOverrides(next);
                  postToIframe({ type: 'UPDATE_TEXT_SLOTS', textSlots: next });
                  setActiveTextSlot(null);
                }}
                className={`px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                  isDark ? 'border-slate-700 text-slate-300 hover:bg-slate-800' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Reset to Original
              </button>

              <button
                type="button"
                onClick={() => {
                  const trimmed = activeTextSlot.draftText.trim();
                  const next = { ...textOverrides };
                  if (trimmed && trimmed !== activeTextSlot.originalText) {
                    next[activeTextSlot.id] = activeTextSlot.draftText;
                  } else {
                    delete next[activeTextSlot.id];
                  }
                  setTextOverrides(next);
                  postToIframe({ type: 'UPDATE_TEXT_SLOTS', textSlots: next });
                  setActiveTextSlot(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
              >
                Apply Text
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Click-to-Edit Button / Link URL Modal */}
      {activeLinkSlot && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setActiveLinkSlot(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl border p-5 space-y-4 shadow-2xl ${
              isDark ? 'bg-[#121623] border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-amber-400" />
                <span>Edit Button / Link ({activeLinkSlot.label})</span>
              </h3>
              <button
                type="button"
                onClick={() => setActiveLinkSlot(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold opacity-75">
                  Destination URL (Instagram, WhatsApp `https://wa.me/...`, `mailto:...`, GitHub, etc.)
                </label>
                <input
                  type="url"
                  autoFocus
                  value={activeLinkSlot.draftHref}
                  onChange={(e) =>
                    setActiveLinkSlot((prev) => (prev ? { ...prev, draftHref: e.target.value } : null))
                  }
                  placeholder="https://..."
                  className={`w-full rounded-xl border px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                    isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              {activeLinkSlot.textSlotId && activeLinkSlot.draftText !== null && (
                <div className="space-y-1">
                  <label className="text-[11px] font-bold opacity-75">Button / Link Text</label>
                  <input
                    type="text"
                    value={activeLinkSlot.draftText || ''}
                    onChange={(e) =>
                      setActiveLinkSlot((prev) => (prev ? { ...prev, draftText: e.target.value } : null))
                    }
                    className={`w-full rounded-xl border px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                      isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const nextLinks = { ...linkOverrides };
                  delete nextLinks[activeLinkSlot.id];
                  setLinkOverrides(nextLinks);
                  postToIframe({ type: 'UPDATE_LINK_SLOTS', linkOverrides: nextLinks });

                  if (activeLinkSlot.textSlotId) {
                    const nextText = { ...textOverrides };
                    delete nextText[activeLinkSlot.textSlotId];
                    setTextOverrides(nextText);
                    postToIframe({ type: 'UPDATE_TEXT_SLOTS', textSlots: nextText });
                  }
                  setActiveLinkSlot(null);
                }}
                className={`px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                  isDark ? 'border-slate-700 text-slate-300 hover:bg-slate-800' : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Reset to Original
              </button>

              <button
                type="button"
                onClick={() => {
                  const trimmedHref = activeLinkSlot.draftHref.trim();
                  const nextLinks = { ...linkOverrides };
                  if (trimmedHref && trimmedHref !== activeLinkSlot.originalHref) {
                    nextLinks[activeLinkSlot.id] = trimmedHref;
                  } else {
                    delete nextLinks[activeLinkSlot.id];
                  }
                  setLinkOverrides(nextLinks);
                  postToIframe({ type: 'UPDATE_LINK_SLOTS', linkOverrides: nextLinks });

                  if (activeLinkSlot.textSlotId && activeLinkSlot.draftText !== null && activeLinkSlot.draftText !== undefined) {
                    const trimmedTxt = activeLinkSlot.draftText.trim();
                    const nextText = { ...textOverrides };
                    if (trimmedTxt && trimmedTxt !== activeLinkSlot.originalText) {
                      nextText[activeLinkSlot.textSlotId] = activeLinkSlot.draftText;
                    } else {
                      delete nextText[activeLinkSlot.textSlotId];
                    }
                    setTextOverrides(nextText);
                    postToIframe({ type: 'UPDATE_TEXT_SLOTS', textSlots: nextText });
                  }
                  setActiveLinkSlot(null);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                Apply Link
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
