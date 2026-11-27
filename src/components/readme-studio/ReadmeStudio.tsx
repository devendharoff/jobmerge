import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Play, 
  Search, 
  ExternalLink, 
  FileText, 
  Check, 
  Copy, 
  Download, 
  ChevronDown, 
  BookOpen, 
  Github, 
  MessageSquare, 
  X, 
  Sparkles, 
  Star, 
  Users, 
  GitFork,
  ArrowRight,
  Bookmark,
  RefreshCw,
  Info,
  Layers,
  Eye,
  Code2,
  SlidersHorizontal,
  Zap
} from 'lucide-react';
import { ReadmeProfileData, ReadmeTemplate, ReadmeTheme } from '../../types/readmeStudio';
import { README_TEMPLATES, getTemplateById } from '../../data/readmeTemplates';
import { README_THEMES, getThemeById } from '../../data/readmeThemes';
import { generateReadmeMarkdown, renderReadmeToHtml } from '../../utils/readmeMarkdownGenerator';
import { WaterButton } from '../ui/WaterButton';

interface ReadmeStudioProps {
  initialUserData?: {
    name?: string;
    email?: string;
    title?: string;
    skills?: string[];
    bio?: string;
    portfolio?: string;
    linkedin?: string;
    github?: string;
  };
  onNavigateHome?: () => void;
  onOpenResumeBuilder?: () => void;
  onUpdateGithubUsername?: (username: string) => void;
}

// Clean and extract a bare GitHub username from URL or handle
function parseGithubUsername(raw?: string): string {
  if (!raw) return '';
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.)?github\.com\//i, '')
    .replace(/^@+/, '')
    .replace(/\/.*$/, '')
    .trim();
}

export function ReadmeStudio({ 
  initialUserData, 
  onNavigateHome, 
  onOpenResumeBuilder,
  onUpdateGithubUsername
}: ReadmeStudioProps) {

  // Priority 1: initialUserData.github -> Priority 2: localStorage -> Priority 3: empty string "" (Never hardcoded antfu)
  const initialUsername = useMemo(() => {
    const fromProfile = parseGithubUsername(initialUserData?.github);
    if (fromProfile) return fromProfile;
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('jobmerge_readme_github_username');
        if (saved && saved.trim()) return saved.trim();
      } catch {}
    }
    return '';
  }, [initialUserData?.github]);

  // Profile data initialized with real JobMerge user data
  const [profile, setProfile] = useState<ReadmeProfileData>(() => {
    const resolvedUser = initialUsername;
    const name = initialUserData?.name || (resolvedUser ? resolvedUser : 'Developer');
    const title = initialUserData?.title || 'Software Engineer';
    const bio = initialUserData?.bio || 'Building scalable applications and contributing to open source.';
    const userSkills = initialUserData?.skills?.length 
      ? initialUserData.skills 
      : ['TypeScript', 'JavaScript', 'React', 'Node.js', 'Next.js', 'TailwindCSS'];

    return {
      username: resolvedUser,
      fullName: name,
      title: title,
      bio: bio,
      company: '',
      location: 'Remote',
      avatarUrl: resolvedUser 
        ? `https://github.com/${resolvedUser}.png` 
        : (initialUserData?.name 
            ? `https://ui-avatars.com/api/?name=${encodeURIComponent(initialUserData.name)}&background=4f46e5&color=fff&bold=true` 
            : 'https://avatars.githubusercontent.com/u/9919?v=4'),
      followers: 0,
      following: 0,
      totalContributions: 0,
      totalStars: 0,
      totalRepos: 0,
      languages: [
        { name: 'TypeScript', color: '#3178c6', percentage: 65 },
        { name: 'JavaScript', color: '#f7df1e', percentage: 25 },
        { name: 'React', color: '#61dafb', percentage: 10 }
      ],
      skills: userSkills,
      currentFocus: 'Building modern web applications and developer tools',
      learning: 'Cloud Architecture & Distributed Systems',
      achievements: [
        'Active open source developer and community contributor',
        'Built full-stack applications with modern web technologies'
      ],
      projects: [],
      architectureDiagram: {
        enabled: true,
        repoName: 'App Architecture',
        explanation: 'Reactive front-end data flow with scalable cloud services.',
        mermaidSyntax: `graph LR
  Client[React Web Client] --> API[Next.js API Routes]
  API --> DB[Cloud Database]`
      },
      socials: {
        github: resolvedUser ? `https://github.com/${resolvedUser}` : (initialUserData?.github || ''),
        linkedin: initialUserData?.linkedin || '',
        portfolio: initialUserData?.portfolio || '',
        email: initialUserData?.email || '',
        twitter: ''
      },
      enabledSections: {
        header: true,
        about: true,
        skills: true,
        projects: true,
        stats: true,
        heatmap: true,
        architecture: true,
        highlights: true,
        connect: true
      },
      statsConfig: {
        showStatsCard: true,
        showStreak: true,
        showTopLanguages: true,
        showHeatmap: true,
        compactStats: true
      }
    };
  });

  // Selected Template & Theme
  const [selectedTemplate, setSelectedTemplate] = useState<ReadmeTemplate>(() => 
    README_TEMPLATES.find(t => t.id === 'everything-hub') || README_TEMPLATES[0]
  );
  const [selectedTheme, setSelectedTheme] = useState<ReadmeTheme>(() => 
    getThemeById('neon')
  );

  const previewContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll preview window to top when selected template changes
  useEffect(() => {
    previewContainerRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedTemplate.id]);

  // Filter & Layout States
  const [activeFilter, setActiveFilter] = useState<string>('free');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [colorMode, setColorMode] = useState<'dark' | 'light'>('dark');
  const [sortOption, setSortOption] = useState<'featured' | 'saves' | 'alpha'>('featured');
  
  // The input field starts with the user's real GitHub username or empty string (never pre-filled with another person)
  const [usernameInput, setUsernameInput] = useState<string>(initialUsername);
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [fetchNotice, setFetchNotice] = useState<string | null>(null);
  const [previewTab, setPreviewTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState<boolean>(false);
  const [savedTemplates, setSavedTemplates] = useState<Record<string, boolean>>({});
  const [showFeedback, setShowFeedback] = useState<boolean>(true);

  // Mobile Segmented Tab: 'templates' or 'preview'
  const [mobileTab, setMobileTab] = useState<'templates' | 'preview'>('templates');

  // Fetch Public GitHub Data and update profile
  const handleFetchProfile = async (targetUser: string) => {
    const cleanUser = parseGithubUsername(targetUser);
    if (!cleanUser) {
      setFetchNotice('Please enter a GitHub username');
      setTimeout(() => setFetchNotice(null), 3000);
      return;
    }
    setIsFetching(true);
    setFetchNotice(null);

    try {
      // 1. Call Next.js backend proxy route (bypasses browser CORS & aggregates full profile stats)
      const res = await fetch(`/api/readme-profile?username=${encodeURIComponent(cleanUser)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.ok && data.profile) {
          const p = data.profile;
          const mdMap = data.markdownMap || {};

          // Persist to localStorage and propagate to JobMerge user profile
          try {
            localStorage.setItem('jobmerge_readme_github_username', cleanUser);
          } catch {}
          onUpdateGithubUsername?.(cleanUser);

          setProfile(prev => ({
            ...prev,
            username: p.username || cleanUser,
            fullName: p.fullName || prev.fullName || cleanUser,
            title: p.bio ? (p.bio.length > 55 ? prev.title : p.bio) : prev.title,
            bio: p.bio || prev.bio,
            company: p.company || prev.company,
            location: p.location || prev.location,
            avatarUrl: p.avatarUrl || `https://github.com/${cleanUser}.png`,
            followers: p.followers ?? prev.followers,
            totalContributions: p.totalContributions ?? prev.totalContributions,
            totalStars: p.totalStars ?? prev.totalStars,
            totalRepos: p.totalRepos ?? prev.totalRepos,
            languages: p.languages?.length ? p.languages : prev.languages,
            skills: p.languages?.length ? p.languages.map((l: any) => l.name) : prev.skills,
            projects: p.pinnedRepos?.length ? p.pinnedRepos : prev.projects,
            markdownMap: mdMap,
            socials: {
              ...prev.socials,
              github: `https://github.com/${cleanUser}`,
              portfolio: p.socials?.portfolio || prev.socials.portfolio
            }
          }));

          setFetchNotice(`✓ Synced @${cleanUser} (${p.totalRepos} repos, ${(p.totalStars || 0).toLocaleString()} stars)`);
          setTimeout(() => setFetchNotice(null), 4000);
          setIsFetching(false);
          return;
        }
      }

      // 2. Direct GitHub API Fallback
      const ghRes = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`);
      if (ghRes.ok) {
        const u = await ghRes.json();
        try {
          localStorage.setItem('jobmerge_readme_github_username', cleanUser);
        } catch {}
        onUpdateGithubUsername?.(cleanUser);

        setProfile(prev => ({
          ...prev,
          username: u.login,
          fullName: u.name || prev.fullName || u.login,
          bio: u.bio || prev.bio,
          company: u.company || prev.company,
          location: u.location || prev.location,
          avatarUrl: u.avatar_url || `https://github.com/${cleanUser}.png`,
          followers: u.followers ?? prev.followers,
          totalRepos: u.public_repos ?? prev.totalRepos,
          socials: {
            ...prev.socials,
            github: u.html_url,
            portfolio: u.blog || prev.socials.portfolio
          }
        }));
        setFetchNotice(`✓ Synced @${cleanUser} from GitHub`);
        setTimeout(() => setFetchNotice(null), 4000);
      } else {
        setFetchNotice(`User @${cleanUser} not found on GitHub`);
        setTimeout(() => setFetchNotice(null), 4000);
      }
    } catch (err) {
      console.error(err);
      setFetchNotice(`Could not fetch @${cleanUser}`);
      setTimeout(() => setFetchNotice(null), 4000);
    } finally {
      setIsFetching(false);
    }
  };

  // Auto-sync real GitHub data on mount if user has a GitHub username configured
  useEffect(() => {
    if (initialUsername) {
      handleFetchProfile(initialUsername);
    }
  }, [initialUsername]);

  // Toggle Save
  const toggleSaveTemplate = (templateId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedTemplates(prev => ({ ...prev, [templateId]: !prev[templateId] }));
  };

  // Filter & sort templates list
  const filteredTemplates = useMemo(() => {
    let list = [...README_TEMPLATES];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(t => 
        t.label.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q)
      );
    }

    // Category / tag filters
    if (activeFilter === 'free') {
      list = list.filter(t => t.pricing === 'free');
    } else if (activeFilter === 'animated') {
      list = list.filter(t => t.animated);
    } else if (activeFilter === 'featured') {
      list = list.filter(t => (t.saves || 0) > 3 || t.id.includes('community') || t.id === 'everything-hub');
    } else if (activeFilter === 'hiring') {
      list = list.filter(t => t.category === 'recruiter' || t.description.toLowerCase().includes('hiring') || t.label.toLowerCase().includes('recruiter'));
    } else if (activeFilter === 'open-source') {
      list = list.filter(t => t.category === 'open-source');
    } else if (activeFilter === 'creative') {
      list = list.filter(t => t.category === 'creative');
    } else if (activeFilter === 'technical') {
      list = list.filter(t => t.category === 'technical');
    } else if (activeFilter === 'reference') {
      list = list.filter(t => t.category === 'reference');
    } else if (activeFilter === 'community') {
      list = list.filter(t => t.id.startsWith('community-'));
    } else if (activeFilter === 'saved') {
      list = list.filter(t => savedTemplates[t.id]);
    } else if (activeFilter === 'terminal') {
      list = list.filter(t => t.id.includes('terminal') || t.theme === 'terminal' || t.category === 'technical');
    } else if (activeFilter === 'warm') {
      list = list.filter(t => t.theme === 'warm' || t.theme === 'autumn' || t.theme === 'summer');
    }

    // Sorting
    if (sortOption === 'saves') {
      list.sort((a, b) => (b.saves || 0) - (a.saves || 0));
    } else if (sortOption === 'alpha') {
      list.sort((a, b) => a.label.localeCompare(b.label));
    }

    return list;
  }, [activeFilter, searchQuery, sortOption, savedTemplates]);

  // Keep selected template synchronized when filtering
  useEffect(() => {
    if (filteredTemplates.length > 0 && !filteredTemplates.some(t => t.id === selectedTemplate.id)) {
      if (activeFilter !== 'all') {
        setSelectedTemplate(filteredTemplates[0]);
      }
    }
  }, [activeFilter, filteredTemplates, selectedTemplate.id]);

  // Markdown generation
  const activeMarkdown = useMemo(() => {
    return generateReadmeMarkdown(profile, selectedTemplate, selectedTheme);
  }, [profile, selectedTemplate, selectedTheme]);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(activeMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDownloadReadme = () => {
    const blob = new Blob([activeMarkdown], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSelectTemplate = (tmpl: ReadmeTemplate) => {
    setSelectedTemplate(tmpl);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobileTab('preview');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans selection:bg-indigo-500/20 selection:text-indigo-600 w-full overflow-x-hidden">
      
      {/* Top Banner Navigation */}
      {onNavigateHome && (
        <header className="bg-white border-b border-slate-200/80 px-4 sm:px-6 py-3 flex items-center justify-between text-xs shadow-2xs sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
              <span>Workspace • README Studio</span>
            </span>
          </div>
          <WaterButton 
            onClick={onNavigateHome}
            className="text-slate-500 hover:text-indigo-600 font-semibold flex items-center gap-1.5 cursor-pointer transition-colors min-h-[36px] px-2"
          >
            ← Back to Dashboard
          </WaterButton>
        </header>
      )}

      {/* Main Container */}
      <main className="max-w-[1360px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-5 sm:space-y-6">
        
        {/* HERO SECTION - Wide Editorial 2-Line Architecture */}
        <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Title & Tagline */}
            <div className="lg:col-span-7 space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>JobMerge Developer Studio</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 leading-tight">
                Design your signature GitHub README.
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                Choose from 78 production-ready themes, sync your real public repos and telemetry in one click, and export clean Markdown.
              </p>
            </div>

            {/* Right Input Widget - Zero Hardcoded Username */}
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 block">
                  GitHub Username
                </label>
                {fetchNotice && (
                  <span className="text-[11px] font-bold text-indigo-600 flex items-center gap-1 animate-fade-in">
                    {fetchNotice}
                  </span>
                )}
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-1.5 flex items-center shadow-xs focus-within:bg-white focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
                <span className="text-indigo-600 font-bold pl-3 pr-2 text-sm select-none font-mono">@</span>
                <input 
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleFetchProfile(usernameInput);
                  }}
                  placeholder="your-github-username"
                  className="flex-1 min-w-0 bg-transparent py-2 px-1 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none font-mono"
                />
                <WaterButton
                  type="button"
                  onClick={() => handleFetchProfile(usernameInput)}
                  disabled={isFetching}
                  className="min-h-[40px] bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-3.5 sm:px-4 py-2 rounded-xl transition-all shadow-xs disabled:opacity-50 cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  {isFetching ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>{isFetching ? 'Syncing...' : (profile.username ? 'Re-sync' : 'Personalize')}</span>
                </WaterButton>
              </div>
              <p className="text-[11px] text-slate-500">
                {profile.username 
                  ? `Connected to @${profile.username}. Telemetry auto-refreshes.`
                  : 'Enter your GitHub username to link public repos, stats, and streaks.'}
              </p>
            </div>
          </div>
        </section>

        {/* PROFILE STRIP CARD - Uses Real JobMerge User Data */}
        <section className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Identity Column */}
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="relative shrink-0">
                <img 
                  src={profile.avatarUrl} 
                  alt={profile.fullName} 
                  className="w-12 h-12 rounded-full object-cover bg-slate-100 border-2 border-indigo-100 shadow-2xs"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://avatars.githubusercontent.com/u/9919?v=4';
                  }}
                />
                <span className={`w-3 h-3 rounded-full border-2 border-white absolute bottom-0 right-0 shadow-2xs ${profile.username ? 'bg-emerald-500' : 'bg-slate-300'}`} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-black text-sm text-slate-900 truncate">
                    {profile.fullName}
                  </span>
                  {profile.username ? (
                    <span className="text-[11px] font-semibold text-slate-500 font-mono">
                      @{profile.username}
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      GitHub Not Linked
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5 flex-wrap">
                  <span className="truncate max-w-[180px]">{profile.title || 'Developer'}</span>
                  <span>·</span>
                  <span>{profile.location || 'Remote'}</span>
                  {profile.username && (
                    <>
                      <span>·</span>
                      <a 
                        href={`https://github.com/${profile.username}`} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-indigo-600 font-bold hover:underline inline-flex items-center gap-0.5"
                      >
                        GitHub <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar & Action Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              {profile.username ? (
                <div className="grid grid-cols-3 divide-x divide-slate-200 text-xs text-slate-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200/60 text-center">
                  <div className="px-3">
                    <span className="font-black text-sm text-slate-900 block">{profile.totalRepos ?? 0}</span>
                    <span className="text-[10px] text-slate-500 font-medium">repos</span>
                  </div>
                  <div className="px-3">
                    <span className="font-black text-sm text-slate-900 block">{((profile.followers || 0) / 1000).toFixed(1)}K</span>
                    <span className="text-[10px] text-slate-500 font-medium">followers</span>
                  </div>
                  <div className="px-3">
                    <span className="font-black text-sm text-slate-900 block">{((profile.totalContributions || 0) / 1000).toFixed(0)}K</span>
                    <span className="text-[10px] text-slate-500 font-medium">commits</span>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-500 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-dashed border-slate-200 flex items-center gap-2">
                  <Info className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                  <span>Enter username above to sync live telemetry</span>
                </div>
              )}

              {onOpenResumeBuilder && (
                <WaterButton
                  onClick={onOpenResumeBuilder}
                  className="min-h-[44px] px-4 py-2.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 text-indigo-700 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open Resume Studio</span>
                </WaterButton>
              )}
            </div>
          </div>
        </section>

        {/* MOBILE SEGMENTED CONTROL (<lg screens) */}
        <div className="lg:hidden flex rounded-xl bg-slate-200/70 p-1 text-xs font-bold shadow-inner">
          <WaterButton
            onClick={() => setMobileTab('templates')}
            className={`flex-1 min-h-[42px] py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
              mobileTab === 'templates'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Templates ({filteredTemplates.length})</span>
          </WaterButton>
          <WaterButton
            onClick={() => setMobileTab('preview')}
            className={`flex-1 min-h-[42px] py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
              mobileTab === 'preview'
                ? 'bg-white text-indigo-600 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Live Preview</span>
            <span className={`w-2 h-2 rounded-full ${profile.username ? 'bg-emerald-500' : 'bg-amber-400'}`} />
          </WaterButton>
        </div>

        {/* DUAL WORKSPACE: TEMPLATES DRAWER (LEFT) + LIVE PREVIEW MOCKUP (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

          {/* LEFT COLUMN: TEMPLATES CATALOG */}
          <div className={`lg:col-span-5 bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4 ${
            mobileTab === 'templates' ? 'block' : 'hidden lg:block'
          }`}>
            
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                <h2 className="text-base sm:text-lg font-black tracking-tight text-slate-900">Templates Catalog</h2>
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {filteredTemplates.length} of {README_TEMPLATES.length} · <span className="text-indigo-600 font-bold">100% Free</span>
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by role, framework, or style..."
                className="w-full min-h-[42px] pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
              />
            </div>

            {/* Filter Pills: Row 1 */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: 'All' },
                { id: 'free', label: 'Free' },
                { id: 'featured', label: 'Featured' },
                { id: 'animated', label: 'Animated' },
                { id: 'hiring', label: 'Hiring' },
                { id: 'open-source', label: 'Open Source' },
                { id: 'creative', label: 'Creative' },
                { id: 'technical', label: 'Technical' },
                { id: 'saved', label: 'Saved' },
              ].map(f => (
                <WaterButton
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`min-h-[34px] px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeFilter === f.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </WaterButton>
              ))}
            </div>

            {/* Theme Controls & Swatches */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1 text-[11px] text-slate-500">
                  <SlidersHorizontal className="w-3 h-3 text-slate-400" /> Palette & Theme
                </span>
                
                {/* Sort dropdown */}
                <div className="flex items-center gap-1 text-[11px] text-slate-500">
                  <span>Sort</span>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as any)}
                    className="bg-transparent font-bold text-slate-900 border-none focus:outline-none cursor-pointer hover:text-indigo-600"
                  >
                    <option value="featured">Featured</option>
                    <option value="saves">Most saved</option>
                    <option value="alpha">Alphabetical</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                {/* Dark / Light Toggle */}
                <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80 shrink-0">
                  <WaterButton
                    onClick={() => setColorMode('dark')}
                    className={`min-h-[30px] px-2.5 py-1 rounded text-[11px] font-bold transition-all cursor-pointer ${
                      colorMode === 'dark' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Dark
                  </WaterButton>
                  <WaterButton
                    onClick={() => setColorMode('light')}
                    className={`min-h-[30px] px-2.5 py-1 rounded text-[11px] font-bold transition-all cursor-pointer ${
                      colorMode === 'light' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Light
                  </WaterButton>
                </div>

                {/* 20 Theme Color Palette Swatches */}
                <div className="flex items-center gap-1.5 overflow-x-auto touch-pan-x py-1 pl-1 max-w-[200px] sm:max-w-[260px] custom-scrollbar">
                  {README_THEMES.map(t => (
                    <WaterButton
                      key={t.id}
                      title={`${t.name} (${t.category})`}
                      onClick={() => setSelectedTheme(t)}
                      style={{ backgroundColor: t.color }}
                      className={`w-4 h-4 rounded-full shrink-0 transition-transform cursor-pointer ${
                        selectedTheme.id === t.id ? 'ring-2 ring-offset-1 ring-slate-900 scale-125' : 'opacity-80 hover:opacity-100 hover:scale-110'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Template Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pr-1 custom-scrollbar">
              {filteredTemplates.map(tmpl => {
                const isSelected = selectedTemplate.id === tmpl.id;
                const isSaved = !!savedTemplates[tmpl.id];

                return (
                  <div
                    key={tmpl.id}
                    onClick={() => handleSelectTemplate(tmpl)}
                    className={`rounded-2xl border transition-all cursor-pointer overflow-hidden flex flex-col justify-between group ${
                      isSelected 
                        ? 'border-indigo-600 ring-2 ring-indigo-500/25 shadow-md bg-indigo-50/15' 
                        : 'border-slate-200/90 hover:border-indigo-300 bg-white hover:shadow-xs'
                    }`}
                  >
                    {/* Thumbnail Preview Area */}
                    <div className="relative h-28 sm:h-32 bg-[#0d1117] overflow-hidden flex items-center justify-center">
                      {isSelected && (
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-black tracking-wide uppercase bg-indigo-600 text-white shadow-md z-10 flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" />
                          <span>Active</span>
                        </div>
                      )}

                      {/* Fallback card display */}
                      <div className="absolute inset-0 bg-gradient-to-b from-[#161b22] to-[#0d1117] p-2.5 flex flex-col justify-between select-none">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">{tmpl.category}</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-800 rounded mt-2" />
                          <div className="h-1.5 w-3/4 bg-slate-800/60 rounded" />
                        </div>
                        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
                          <span className="truncate">{tmpl.id}</span>
                          {tmpl.animated && <span className="text-indigo-400 font-sans">⚡ animated</span>}
                        </div>
                      </div>

                      {tmpl.previewAsset && (
                        <img 
                          src={tmpl.previewAsset.startsWith('http') ? tmpl.previewAsset : `https://www.gitskins.com${tmpl.previewAsset}`} 
                          alt={tmpl.label}
                          className="absolute inset-0 w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                          onError={(e) => {
                            (e.currentTarget as HTMLElement).style.display = 'none';
                          }}
                        />
                      )}

                      {/* Save Button */}
                      <WaterButton
                        onClick={(e) => toggleSaveTemplate(tmpl.id, e)}
                        className={`min-h-[28px] absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all z-10 cursor-pointer shadow-xs ${
                          isSaved 
                            ? 'bg-indigo-600 text-white' 
                            : 'bg-black/70 hover:bg-black/90 text-white backdrop-blur-xs'
                        }`}
                      >
                        {isSaved ? 'Saved' : 'Save'}
                      </WaterButton>
                    </div>

                    {/* Metadata Card Footer */}
                    <div className="p-3 space-y-1">
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                        {tmpl.label}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1 leading-snug">
                        {tmpl.description}
                      </p>
                      <div className="flex items-center justify-between pt-1 text-[10px] text-slate-500">
                        <span className="px-1.5 py-0.5 rounded font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Free
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium truncate max-w-[80px]">
                          {tmpl.category}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: MAIN STAGE & LIVE PREVIEW MOCKUP */}
          <div className={`lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-6 shadow-xs space-y-5 ${
            mobileTab === 'preview' ? 'block' : 'hidden lg:block'
          }`}>
            
            {/* Header Stage & Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 truncate">
                    {selectedTemplate.label}
                  </h3>
                  <WaterButton
                    onClick={(e) => toggleSaveTemplate(selectedTemplate.id, e)}
                    className="min-h-[28px] px-2.5 py-0.5 rounded-full text-xs font-bold border border-slate-300 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                  >
                    {savedTemplates[selectedTemplate.id] ? 'Saved' : 'Save'}
                  </WaterButton>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                  {selectedTemplate.description}
                </p>
                <p className="text-[11px] text-indigo-700 font-semibold mt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0" />
                  <span className="truncate">
                    {profile.username 
                      ? <>Personalized for <strong>@{profile.username}</strong></> 
                      : <>Previewing template <strong>{selectedTemplate.label}</strong></>}
                  </span>
                </p>
              </div>

              {/* Action Buttons - Fully Touch-Optimized (44px min-height) */}
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 shrink-0 w-full sm:w-auto">
                <WaterButton
                  onClick={handleCopyMarkdown}
                  className="min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-800 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                </WaterButton>
                <WaterButton
                  onClick={handleDownloadReadme}
                  className="min-h-[44px] bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download README</span>
                </WaterButton>
              </div>
            </div>

            {/* THE MOCKUP FRAME (DYNAMIC LIGHT / DARK GITHUB WINDOW) */}
            <div className={`rounded-2xl border overflow-hidden shadow-2xl transition-colors duration-200 w-full max-w-full ${
              colorMode === 'dark'
                ? 'border-slate-800 bg-[#0d1117] text-slate-200'
                : 'border-slate-300 bg-white text-slate-900'
            }`}>
              
              {/* Window Header - Responsive & Truncated */}
              <div className={`px-3 sm:px-4 py-2.5 sm:py-3 border-b flex items-center justify-between gap-2 min-w-0 ${
                colorMode === 'dark'
                  ? 'bg-[#161b22] border-slate-800/80'
                  : 'bg-[#f6f8fa] border-slate-200'
              }`}>
                {/* Left Title Group */}
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  {/* macOS 3 dots */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#ff5f56]" />
                    <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#ffbd2e]" />
                    <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  {/* Repo path */}
                  <div className={`flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-mono min-w-0 ${
                    colorMode === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    <Github className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    <span className="truncate max-w-[100px] sm:max-w-[160px]">
                      {profile.username || 'profile'}
                    </span>
                    <span className="opacity-40">/</span>
                    <span className={`font-semibold shrink-0 ${colorMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>README.md</span>
                  </div>
                </div>

                {/* Right Switch: Preview / Code */}
                <div className="flex items-center gap-2 shrink-0">
                  <div className={`flex items-center rounded-lg p-0.5 border ${
                    colorMode === 'dark'
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-slate-100 border-slate-200'
                  }`}>
                    <WaterButton
                      onClick={() => setPreviewTab('preview')}
                      className={`min-h-[28px] px-2.5 py-0.5 rounded text-xs font-bold transition-colors cursor-pointer ${
                        previewTab === 'preview' 
                          ? (colorMode === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-xs') 
                          : (colorMode === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
                      }`}
                    >
                      Preview
                    </WaterButton>
                    <WaterButton
                      onClick={() => setPreviewTab('code')}
                      className={`min-h-[28px] px-2.5 py-0.5 rounded text-xs font-bold transition-colors cursor-pointer ${
                        previewTab === 'code' 
                          ? (colorMode === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-xs') 
                          : (colorMode === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
                      }`}
                    >
                      Code
                    </WaterButton>
                  </div>
                </div>
              </div>

              {/* Window Content: Markdown / Code Stage */}
              <div 
                ref={previewContainerRef}
                className={`p-4 sm:p-7 space-y-6 max-h-[660px] overflow-y-auto overflow-x-hidden custom-scrollbar font-sans w-full max-w-full ${
                  colorMode === 'dark' ? 'text-slate-200' : 'text-slate-800'
                }`}
              >
                {previewTab === 'code' ? (
                  <pre className={`font-mono text-xs leading-relaxed p-4 rounded-xl border overflow-x-auto whitespace-pre-wrap break-all ${
                    colorMode === 'dark' 
                      ? 'bg-slate-950 border-slate-800/80 text-slate-300' 
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}>
                    <code>{activeMarkdown}</code>
                  </pre>
                ) : (
                  <div 
                    className={`space-y-6 leading-relaxed break-words overflow-x-hidden w-full max-w-full [&_img]:max-w-full [&_img]:w-full [&_img]:h-auto [&_img]:object-contain [&_picture]:block [&_picture]:w-full [&_picture]:max-w-full [&_svg]:max-w-full [&_svg]:h-auto [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_table]:my-3 [&_td]:border [&_td]:p-3 [&_h1]:text-xl sm:[&_h1]:text-2xl [&_h1]:font-black [&_h1]:my-4 [&_h2]:text-lg sm:[&_h2]:text-xl [&_h2]:font-bold [&_h2]:border-b [&_h2]:pb-2 [&_h2]:mt-6 [&_h2]:mb-3 [&_h3]:text-sm sm:[&_h3]:text-base [&_h3]:font-bold [&_h3]:my-2 [&_a]:text-indigo-500 [&_a]:hover:underline [&_p]:my-2 [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:italic ${
                      colorMode === 'dark'
                        ? 'text-slate-200 [&_td]:border-slate-800 [&_td]:bg-slate-900/30 [&_h1]:text-white [&_h2]:text-white [&_h2]:border-slate-800 [&_h3]:text-white [&_hr]:border-slate-800 [&_blockquote]:border-slate-700 [&_blockquote]:text-slate-400'
                        : 'text-slate-800 [&_td]:border-slate-200 [&_td]:bg-slate-50/60 [&_h1]:text-slate-950 [&_h2]:text-slate-900 [&_h2]:border-slate-200 [&_h3]:text-slate-900 [&_hr]:border-slate-200 [&_blockquote]:border-slate-300 [&_blockquote]:text-slate-600'
                    }`}
                    dangerouslySetInnerHTML={{ __html: renderReadmeToHtml(activeMarkdown, colorMode === 'dark') }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* QUESTIONS, ANSWERED (ACCORDION FAQ) */}
        <section className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-8 shadow-xs space-y-6 mt-6 sm:mt-8">
          <div className="text-center space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              Questions, answered
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Everything you need to know about customizing and previewing your GitHub profile README.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3 pt-2 sm:pt-4">
            {[
              {
                q: 'Is JobMerge README Studio free?',
                a: 'Yes. Preview every README and portfolio template for free, with no credit card required. Personalize any template with your real GitHub data instantly.'
              },
              {
                q: 'Do I need to sign in to try it?',
                a: 'No. Type any public GitHub username to preview. You can copy the code or export the full README without signing in.'
              },
              {
                q: 'Does it change my GitHub profile automatically?',
                a: 'No. It generates clean, optimized GitHub Flavored Markdown (GFM) that you can paste directly into your special username/username profile repository.'
              },
              {
                q: 'Do the stats and telemetry stay up to date?',
                a: 'Yes. Stat cards in your README are live dynamic SVG images that automatically refresh as your contributions and stars grow.'
              }
            ].map((faq, idx) => (
              <details 
                key={idx} 
                className="group border border-slate-200/80 rounded-xl p-4 sm:p-5 hover:border-indigo-200 open:bg-indigo-50/20 open:border-indigo-200 transition-all"
              >
                <summary className="font-bold text-xs sm:text-sm text-slate-900 flex items-center justify-between cursor-pointer list-none select-none">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180 shrink-0" />
                </summary>
                <p className="text-xs text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

      </main>

      {/* FLOATING FEEDBACK PILL */}
      {showFeedback && (
        <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 bg-white border border-slate-200 shadow-xl rounded-full pl-3.5 pr-2.5 py-2 text-xs font-bold text-slate-800 hover:shadow-2xl hover:border-indigo-300 transition-all cursor-pointer">
          <MessageSquare className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span>Feedback</span>
          <WaterButton 
            type="button"
            onClick={() => setShowFeedback(false)}
            className="w-4 h-4 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 ml-1 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </WaterButton>
        </div>
      )}
    </div>
  );
}

export default ReadmeStudio;
