import React, { useState, useEffect, useMemo } from 'react';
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
  Info
} from 'lucide-react';
import { ReadmeProfileData, ReadmeTemplate, ReadmeTheme } from '../../types/readmeStudio';
import { README_TEMPLATES, getTemplateById } from '../../data/readmeTemplates';
import { README_THEMES, getThemeById } from '../../data/readmeThemes';
import { generateReadmeMarkdown, renderReadmeToHtml } from '../../utils/readmeMarkdownGenerator';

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
}

export function ReadmeStudio({ initialUserData, onNavigateHome, onOpenResumeBuilder }: ReadmeStudioProps) {
  // Default Sample User: Anthony Fu (as shown in the official reference screenshot)
  const [profile, setProfile] = useState<ReadmeProfileData>(() => ({
    username: initialUserData?.github?.replace(/https?:\/\/github\.com\/?/, '') || 'antfu',
    fullName: initialUserData?.name || 'Anthony Fu',
    title: initialUserData?.title || 'Frontend or full-stack engineer',
    bio: initialUserData?.bio || 'A ship in harbor is safe, but that is not what ships are built for.',
    company: '@vercel | @nuxt',
    location: 'Gifu, Japan',
    avatarUrl: 'https://avatars.githubusercontent.com/u/11247099?v=4',
    followers: 40761,
    following: 38,
    totalContributions: 3984,
    totalStars: 66816,
    totalRepos: 258,
    languages: [
      { name: 'TypeScript', color: '#3178c6', percentage: 72 },
      { name: 'JavaScript', color: '#f7df1e', percentage: 14 },
      { name: 'Vue', color: '#41b883', percentage: 9 },
      { name: 'Markdown', color: '#083fa1', percentage: 5 }
    ],
    skills: initialUserData?.skills?.length ? initialUserData.skills : [
      'TypeScript', 'JavaScript', 'Vue', 'Next.js', 'Vite', 'Nuxt', 'Node.js', 'TailwindCSS'
    ],
    currentFocus: 'Vite ecosystem, unplugin tooling, and elegant developer experience',
    learning: 'WebAssembly, Rust & Performance Compiler Optimizations',
    achievements: [
      'Core team member of Vue, Vite, and Nuxt',
      'Over 66,000 GitHub stars across open source projects',
      'Top 0.01% global GitHub contributor with 4K+ contributions annually'
    ],
    projects: [
      {
        id: '1',
        name: 'vite',
        description: 'Next generation frontend tooling. It is fast!',
        url: 'https://github.com/vitejs/vite',
        stars: 71200,
        forks: 6200,
        language: 'TypeScript',
        tech: ['TypeScript', 'Rollup', 'ESBuild']
      },
      {
        id: '2',
        name: 'slidev',
        description: 'Presentation slides for developers powered by Vite & Vue.',
        url: 'https://github.com/slidevjs/slidev',
        stars: 32400,
        forks: 1400,
        language: 'TypeScript',
        tech: ['Vue', 'Vite', 'Markdown']
      }
    ],
    architectureDiagram: {
      enabled: true,
      repoName: 'Slidev Reactive Compiler',
      explanation: 'Live hot module replacement and markdown-to-slide AST transformer.',
      mermaidSyntax: `graph LR
  Markdown[Slide Markdown] --> Parser[Unified AST Parser]
  Parser --> HMR[Vite HMR Engine]
  HMR --> Web[Browser Canvas]`
    },
    socials: {
      github: initialUserData?.github ? (initialUserData.github.startsWith('http') ? initialUserData.github : `https://${initialUserData.github}`) : (initialUserData?.name ? '' : 'https://github.com/antfu'),
      linkedin: initialUserData?.linkedin ? (initialUserData.linkedin.startsWith('http') ? initialUserData.linkedin : `https://${initialUserData.linkedin}`) : (initialUserData?.name ? '' : 'https://linkedin.com/in/antfu'),
      portfolio: initialUserData?.portfolio || (initialUserData?.name ? '' : 'https://antfu.me'),
      email: initialUserData?.email || (initialUserData?.name ? '' : 'anthonyfu117@hotmail.com'),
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
  }));

  // Selected Template & Theme (Default to 100% clean, free and unwatermarked)
  const [selectedTemplate, setSelectedTemplate] = useState<ReadmeTemplate>(() => 
    README_TEMPLATES.find(t => t.id === 'everything-hub') || README_TEMPLATES[0]
  );
  const [selectedTheme, setSelectedTheme] = useState<ReadmeTheme>(() => 
    getThemeById('neon')
  );

  const previewContainerRef = React.useRef<HTMLDivElement>(null);

  // Auto-scroll preview window to top when selected template changes so user sees header immediately
  useEffect(() => {
    previewContainerRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedTemplate.id]);

  // Filter States
  const [activeFilter, setActiveFilter] = useState<string>('free');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [colorMode, setColorMode] = useState<'dark' | 'light'>('dark');
  const [sortOption, setSortOption] = useState<'featured' | 'saves' | 'alpha'>('featured');
  const [usernameInput, setUsernameInput] = useState<string>('antfu');
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [fetchNotice, setFetchNotice] = useState<string | null>(null);
  const [previewTab, setPreviewTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState<boolean>(false);
  const [savedTemplates, setSavedTemplates] = useState<Record<string, boolean>>({});
  const [showFeedback, setShowFeedback] = useState<boolean>(true);

  // Fetch Public GitHub Data
  const handleFetchProfile = async (targetUser: string) => {
    const cleanUser = targetUser.trim().replace(/^@+/, '');
    if (!cleanUser) return;
    setIsFetching(true);
    setFetchNotice(null);

    try {
      // 1. Call our Next.js backend proxy route (bypasses browser CORS & aggregates full profile stats)
      const res = await fetch(`/api/readme-profile?username=${encodeURIComponent(cleanUser)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.ok && data.profile) {
          const p = data.profile;
          const mdMap = data.markdownMap || {};

          setProfile(prev => ({
            ...prev,
            username: p.username || cleanUser,
            fullName: p.fullName || cleanUser,
            title: p.bio ? (p.bio.length > 55 ? 'Software Engineer' : p.bio) : prev.title,
            bio: p.bio || `Developer building and shipping software with ${p.languages?.[0]?.name || 'modern tools'}.`,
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
        setProfile(prev => ({
          ...prev,
          username: u.login,
          fullName: u.name || u.login,
          bio: u.bio || prev.bio,
          company: u.company || prev.company,
          location: u.location || prev.location,
          avatarUrl: u.avatar_url,
          followers: u.followers,
          totalRepos: u.public_repos,
          socials: {
            ...prev.socials,
            github: u.html_url,
            portfolio: u.blog || prev.socials.portfolio
          }
        }));
        setFetchNotice(`✓ Synced @${cleanUser} from GitHub`);
        setTimeout(() => setFetchNotice(null), 4000);
      } else {
        setFetchNotice(`User @${cleanUser} not found`);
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

  // Toggle Save
  const toggleSaveTemplate = (templateId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedTemplates(prev => ({ ...prev, [templateId]: !prev[templateId] }));
  };

  // Filter & sort templates list
  const filteredTemplates = useMemo(() => {
    let list = README_TEMPLATES.filter(tmpl => {
      const matchSearch = 
        tmpl.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tmpl.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tmpl.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!matchSearch) return false;

      if (activeFilter === 'free') return true;
      if (activeFilter === 'featured' || activeFilter === 'pro') return (tmpl.saves || 0) >= 10 || tmpl.category === 'recruiter';
      if (activeFilter === 'animated') return !!tmpl.animated || tmpl.category === 'creative';
      if (activeFilter === 'hiring') return tmpl.category === 'recruiter' || tmpl.id.includes('recruiter');
      if (activeFilter === 'open-source') return tmpl.category === 'open-source' || tmpl.id.includes('oss');
      if (activeFilter === 'creative') return tmpl.category === 'creative';
      if (activeFilter === 'technical') return tmpl.category === 'technical';
      if (activeFilter === 'reference') return tmpl.category === 'reference' || tmpl.category === 'recruiter';
      if (activeFilter === 'community') return tmpl.source === 'community' || tmpl.id.startsWith('community-');
      if (activeFilter === 'terminal') return tmpl.id.includes('terminal') || tmpl.id.includes('neofetch') || tmpl.category === 'open-source';
      if (activeFilter === 'warm') return ['sunset', 'summer', 'autumn', 'satan', 'hellfire'].includes(tmpl.theme || '');
      if (activeFilter === 'saved') return !!savedTemplates[tmpl.id];

      return true;
    });

    if (sortOption === 'saves') {
      list = [...list].sort((a, b) => (b.saves || 0) - (a.saves || 0));
    } else if (sortOption === 'alpha') {
      list = [...list].sort((a, b) => a.label.localeCompare(b.label));
    }

    return list;
  }, [searchQuery, activeFilter, savedTemplates, sortOption]);

  // When activeFilter changes, automatically select the first matching template if current is not in the list
  useEffect(() => {
    if (filteredTemplates.length > 0 && !filteredTemplates.some(t => t.id === selectedTemplate.id)) {
      setSelectedTemplate(filteredTemplates[0]);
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

  return (
    <div className="min-h-screen bg-[#f2f0ed] text-[#121413] flex flex-col font-sans selection:bg-[#15803d]/20 selection:text-[#15803d]">
      {/* Top Banner Navigation */}
      {onNavigateHome && (
        <div className="bg-[#e9e6e1] border-b border-[#d8d4cd] px-6 py-2 flex items-center justify-between text-xs">
          <button 
            onClick={onNavigateHome}
            className="text-slate-600 hover:text-slate-900 font-medium flex items-center gap-1 cursor-pointer"
          >
            ← Back to JobMerge
          </button>
          <span className="text-slate-500 font-mono">JobMerge README Studio</span>
        </div>
      )}

      {/* Main Container */}
      <div className="max-w-[1340px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
        
        {/* HERO SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-2">
          {/* Left Title & Tagline */}
          <div className="lg:col-span-7 space-y-2.5">
            <h1 className="text-4xl sm:text-[46px] font-bold tracking-tight text-[#121413] leading-[1.12]">
              Your next README starts here.
            </h1>
            <p className="text-[15px] text-[#5e635f] font-normal">
              Choose a look. Make it yours with your GitHub profile.
            </p>
            <div className="pt-1">
              <button 
                type="button"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#e7f4eb] text-[#15803d] border border-[#15803d]/30 hover:bg-[#d8eedf] transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>How it works · 2 min</span>
              </button>
            </div>
          </div>

          {/* Right Input Widget */}
          <div className="lg:col-span-5 space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#121413] block">
                GitHub username
              </label>
              {fetchNotice && (
                <span className="text-[11px] font-semibold text-[#15803d] flex items-center gap-1 animate-fade-in">
                  {fetchNotice}
                </span>
              )}
            </div>
            <div className="bg-white border border-[#10271a]/20 rounded-2xl p-1.5 flex items-center shadow-xs focus-within:border-[#15803d] focus-within:ring-2 focus-within:ring-[#15803d]/20 transition-all">
              <span className="text-[#15803d] font-bold pl-3 pr-2 text-sm select-none">@</span>
              <input 
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleFetchProfile(usernameInput);
                }}
                placeholder="your-username"
                className="flex-1 bg-transparent py-2 px-1 text-sm text-[#121413] placeholder-[#9ca3af] focus:outline-none font-mono"
              />
              <button
                type="button"
                onClick={() => handleFetchProfile(usernameInput)}
                disabled={isFetching}
                className="bg-[#15803d] hover:bg-[#126e34] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs disabled:opacity-50 cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                {isFetching ? <RefreshCw className="w-3 h-3 animate-spin" /> : null}
                <span>{isFetching ? 'Syncing...' : 'Personalize previews'}</span>
              </button>
            </div>
            <p className="text-[11.5px] text-[#5e635f]">
              Uses public GitHub profile data. No sign-in required to preview.
            </p>
          </div>
        </div>

        {/* PROFILE STRIP CARD */}
        <div className="bg-white border border-[#10271a]/12 rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3.5">
            <img 
              src={profile.avatarUrl} 
              alt={profile.fullName} 
              className="w-11 h-11 rounded-full object-cover bg-slate-200 border border-slate-200"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://avatars.githubusercontent.com/u/11247099?v=4';
              }}
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-[#121413]">
                  Sample profile · {profile.fullName}
                </span>
              </div>
              <div className="text-xs text-[#5e635f] flex items-center gap-1.5 mt-0.5">
                <span>@{profile.username}</span>
                <span>·</span>
                <span>{profile.location || 'Remote'}</span>
                <span>·</span>
                <a 
                  href={profile.socials.github || `https://github.com/${profile.username}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[#15803d] font-bold hover:underline flex items-center gap-0.5"
                >
                  GitHub <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 sm:gap-10 text-xs font-semibold text-[#121413]">
            <div>
              <span className="font-black text-sm">{profile.totalRepos ?? 258}</span>{' '}
              <span className="text-[#5e635f] font-normal">repositories</span>
            </div>
            <div>
              <span className="font-black text-sm">{((profile.followers || 40800) / 1000).toFixed(1)}K</span>{' '}
              <span className="text-[#5e635f] font-normal">followers</span>
            </div>
            <div>
              <span className="font-black text-sm">{((profile.totalContributions || 4000) / 1000).toFixed(0)}K</span>{' '}
              <span className="text-[#5e635f] font-normal">contributions</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#5e635f]">Add to your README</span>
            {onOpenResumeBuilder && (
              <button
                onClick={onOpenResumeBuilder}
                className="px-3.5 py-1.5 bg-[#f6faf7] hover:bg-[#eaf4ec] border border-[#15803d]/30 text-[#15803d] rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
              >
                <span>+ Import resume</span>
              </button>
            )}
          </div>
        </div>

        {/* DUAL WORKSPACE: TEMPLATES DRAWER (LEFT) + LIVE PREVIEW MOCKUP (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

          {/* LEFT COLUMN: TEMPLATES CATALOG */}
          <div className="lg:col-span-5 bg-white border border-[#10271a]/12 rounded-3xl p-5 shadow-xs space-y-4">
            
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-[#121413]">Templates</h2>
              <span className="text-xs text-[#5e635f]">
                {filteredTemplates.length} of {README_TEMPLATES.length} · <span className="text-[#15803d] font-bold hover:underline cursor-pointer">Share your README</span>
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates..."
                className="w-full pl-9 pr-3 py-2 bg-[#f6faf7] border border-[#10271a]/12 rounded-xl text-xs text-[#121413] placeholder-slate-400 focus:outline-none focus:border-[#15803d]"
              />
            </div>

            {/* Filter Pills: Row 1 */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: 'All templates' },
                { id: 'free', label: 'Free templates' },
                { id: 'featured', label: 'Featured' },
                { id: 'animated', label: 'Animated' },
                { id: 'hiring', label: 'Hiring' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    activeFilter === f.id
                      ? 'bg-[#15803d] text-white shadow-xs'
                      : 'bg-[#f4f2ee] text-[#5e635f] hover:text-[#121413] hover:bg-[#eae7e1]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Filter Pills: Row 2 */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'open-source', label: 'Open source' },
                { id: 'creative', label: 'Creative' },
                { id: 'technical', label: 'Technical' },
                { id: 'reference', label: 'Reference' },
                { id: 'community', label: 'Community' },
                { id: 'saved', label: 'Saved' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    activeFilter === f.id
                      ? 'bg-[#15803d] text-white shadow-xs font-semibold'
                      : 'bg-[#f4f2ee] text-[#5e635f] hover:text-[#121413] hover:bg-[#eae7e1]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Filter Pills: Row 3 (Themes & Palette dots) */}
            <div className="flex items-center justify-between pt-1 border-t border-[#f0ede8] gap-2 flex-wrap sm:flex-nowrap">
              <div className="flex items-center gap-1.5 flex-wrap sm:flex-nowrap">
                {/* Dark / Light Toggle */}
                <button
                  onClick={() => setColorMode('dark')}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    colorMode === 'dark'
                      ? 'bg-[#121413] text-white font-bold shadow-xs'
                      : 'bg-[#f4f2ee] text-[#5e635f] hover:text-black'
                  }`}
                >
                  Dark
                </button>
                <button
                  onClick={() => setColorMode('light')}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    colorMode === 'light'
                      ? 'bg-[#121413] text-white font-bold shadow-xs'
                      : 'bg-[#f4f2ee] text-[#5e635f] hover:text-black'
                  }`}
                >
                  Light
                </button>

                {/* Terminal / Warm Quick Filters */}
                <button
                  onClick={() => setActiveFilter(activeFilter === 'terminal' ? 'all' : 'terminal')}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    activeFilter === 'terminal'
                      ? 'bg-[#15803d] text-white font-bold shadow-xs'
                      : 'bg-[#f4f2ee] text-[#5e635f] hover:text-black'
                  }`}
                >
                  Terminal
                </button>
                <button
                  onClick={() => setActiveFilter(activeFilter === 'warm' ? 'all' : 'warm')}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    activeFilter === 'warm'
                      ? 'bg-[#15803d] text-white font-bold shadow-xs'
                      : 'bg-[#f4f2ee] text-[#5e635f] hover:text-black'
                  }`}
                >
                  Warm
                </button>

                {/* 20 Theme Color Palette Dots */}
                <div className="flex items-center gap-1 pl-1 max-w-[140px] sm:max-w-[200px] overflow-x-auto py-1 custom-scrollbar">
                  {README_THEMES.map(t => (
                    <button
                      key={t.id}
                      title={`${t.name} (${t.category})`}
                      onClick={() => setSelectedTheme(t)}
                      style={{ backgroundColor: t.color }}
                      className={`w-3.5 h-3.5 rounded-full shrink-0 transition-transform cursor-pointer ${
                        selectedTheme.id === t.id ? 'ring-2 ring-offset-1 ring-slate-800 scale-125' : 'opacity-80 hover:opacity-100 hover:scale-110'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Sort dropdown */}
              <div className="text-[11px] text-[#5e635f] flex items-center gap-1 shrink-0 ml-auto sm:ml-0">
                <span>Sort</span>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as any)}
                  className="bg-transparent font-bold text-[#121413] border-none focus:outline-none cursor-pointer text-[11px] p-0 pr-1 hover:text-[#15803d]"
                >
                  <option value="featured">Featured</option>
                  <option value="saves">Most saved</option>
                  <option value="alpha">Alphabetical</option>
                </select>
              </div>
            </div>

            {/* Green Callout Box */}
            <div className="bg-[#159650]/8 border border-dashed border-[#159650]/40 rounded-xl p-3 text-xs text-[#121413] leading-relaxed">
              <span className="font-bold text-[#15803d]">Find templates like my current README</span>{' '}
              <span className="text-[#5e635f]">Enter your GitHub username above and we'll read your profile README.</span>
            </div>

            {/* Templates Cards Grid (2-columns) */}
            <div className="grid grid-cols-2 gap-3 max-h-[580px] overflow-y-auto pr-1 custom-scrollbar">
              {filteredTemplates.map(tmpl => {
                const isSelected = selectedTemplate.id === tmpl.id;
                const isSaved = !!savedTemplates[tmpl.id];

                return (
                  <div
                    key={tmpl.id}
                    onClick={() => setSelectedTemplate(tmpl)}
                    className={`rounded-2xl border transition-all cursor-pointer overflow-hidden flex flex-col justify-between group ${
                      isSelected 
                        ? 'border-[#15803d] ring-2 ring-[#15803d]/30 shadow-md bg-[#faf8f5]' 
                        : 'border-[#10271a]/12 hover:border-slate-400 bg-white'
                    }`}
                  >
                    {/* Template Thumbnail Preview */}
                    <div className="relative h-28 bg-[#0d1117] overflow-hidden flex items-center justify-center">
                      {/* Active Preview Badge */}
                      {isSelected && (
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-black tracking-wide uppercase bg-[#15803d] text-white shadow-md z-10 flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" />
                          <span>Active</span>
                        </div>
                      )}
                      {/* Fallback card underneath if image is loading, blocked or offline */}
                      <div className="absolute inset-0 bg-gradient-to-b from-[#161b22] to-[#0d1117] p-2.5 flex flex-col justify-between select-none">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">{tmpl.category}</span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-800 rounded mt-2" />
                          <div className="h-1.5 w-3/4 bg-slate-800/60 rounded" />
                        </div>
                        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
                          <span className="truncate">{tmpl.id}</span>
                          {tmpl.animated && <span className="text-emerald-400 font-sans">⚡ animated</span>}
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
                      <button
                        onClick={(e) => toggleSaveTemplate(tmpl.id, e)}
                        className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-all z-10 cursor-pointer shadow-xs ${
                          isSaved 
                            ? 'bg-[#15803d] text-white' 
                            : 'bg-black/70 hover:bg-black/90 text-white backdrop-blur-xs'
                        }`}
                      >
                        {isSaved ? 'Saved' : 'Save'}
                      </button>
                    </div>

                    {/* Metadata */}
                    <div className="p-3 space-y-1">
                      <h4 className="text-xs font-bold text-[#121413] group-hover:text-[#15803d] transition-colors truncate">
                        {tmpl.label}
                      </h4>
                      <p className="text-[11px] text-[#5e635f] line-clamp-1 leading-snug">
                        {tmpl.description}
                      </p>
                      <div className="flex items-center gap-1.5 pt-1 text-[10px] text-slate-500 flex-wrap">
                        <span className={`px-1.5 py-0.5 rounded font-bold ${tmpl.pricing === 'paid' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-[#e7f4eb] text-[#15803d]'}`}>
                          {tmpl.pricing === 'paid' ? 'Pro' : 'Free'}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-[#f4f2ee] text-[#5e635f] font-medium truncate max-w-[65px]">
                          {tmpl.category}
                        </span>
                        {tmpl.saves !== undefined && tmpl.saves > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-[#f4f2ee] text-[#5e635f] font-mono">
                            {tmpl.saves}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: MAIN STAGE & LIVE PREVIEW MOCKUP */}
          <div className="lg:col-span-7 bg-white border border-[#10271a]/12 rounded-3xl p-6 shadow-xs space-y-5">
            
            {/* Header Stage */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-bold tracking-tight text-[#121413]">
                    {selectedTemplate.label}
                  </h3>
                  <button
                    onClick={(e) => toggleSaveTemplate(selectedTemplate.id, e)}
                    className="px-2.5 py-0.5 rounded-full text-xs font-bold border border-slate-300 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                  >
                    {savedTemplates[selectedTemplate.id] ? 'Saved' : 'Save'}
                  </button>
                </div>
                <p className="text-sm font-semibold text-[#5e635f] mt-0.5">
                  {selectedTemplate.description}
                </p>
                <div className="flex items-center gap-3 text-xs mt-1">
                  <span className="text-[#15803d] font-bold hover:underline cursor-pointer">
                    Template details
                  </span>
                  <span>·</span>
                  <span className="text-[#15803d] font-bold hover:underline cursor-pointer">
                    100% Free · Instant code export →
                  </span>
                </div>
                <p className="text-[11px] text-[#15803d] font-semibold mt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#15803d] shrink-0" />
                  <span>Previewing template <strong>{selectedTemplate.label}</strong> · Personalized for <strong>@{profile.username}</strong></span>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col items-end gap-1.5">
                <span className="text-[11px] text-[#5e635f] font-mono">
                  {selectedTemplate.pricing === 'paid' ? 'Pro · Sample profile' : 'Free · Sample profile'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyMarkdown}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-800 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                  <button
                    onClick={handleDownloadReadme}
                    className="bg-[#15803d] hover:bg-[#126e34] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1"
                  >
                    <span>Use this template →</span>
                  </button>
                </div>
              </div>
            </div>

            {/* THE MOCKUP FRAME (DYNAMIC LIGHT / DARK GITHUB WINDOW) */}
            <div className={`rounded-2xl border overflow-hidden shadow-2xl transition-colors duration-200 ${
              colorMode === 'dark'
                ? 'border-slate-800 bg-[#0d1117] text-slate-200'
                : 'border-slate-300 bg-white text-slate-900'
            }`}>
              
              {/* Window Header */}
              <div className={`px-4 py-3 border-b flex items-center justify-between ${
                colorMode === 'dark'
                  ? 'bg-[#161b22] border-slate-800/80'
                  : 'bg-[#f6f8fa] border-slate-200'
              }`}>
                <div className="flex items-center gap-3">
                  {/* macOS 3 dots */}
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                  </div>
                  {/* Repo title */}
                  <div className={`flex items-center gap-2 text-xs font-mono pl-2 ${
                    colorMode === 'dark' ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    <Github className="w-3.5 h-3.5 opacity-70" />
                    <img 
                      src={profile.avatarUrl} 
                      alt="" 
                      className="w-4 h-4 rounded-full object-cover" 
                    />
                    <span>{profile.username}</span>
                    <span className="opacity-40">/</span>
                    <span className={`font-semibold ${colorMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>README.md</span>
                    <span className="hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-sans font-bold border border-emerald-500/20">
                      {selectedTemplate.label}
                    </span>
                  </div>
                </div>

                {/* Preview / Code switch */}
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <div className={`flex items-center rounded-lg p-0.5 border ${
                    colorMode === 'dark'
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-slate-100 border-slate-200'
                  }`}>
                    <button
                      onClick={() => setPreviewTab('preview')}
                      className={`px-3 py-1 rounded text-xs transition-colors cursor-pointer ${
                        previewTab === 'preview' 
                          ? (colorMode === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-xs') 
                          : (colorMode === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
                      }`}
                    >
                      Preview
                    </button>
                    <button
                      onClick={() => setPreviewTab('code')}
                      className={`px-3 py-1 rounded text-xs transition-colors cursor-pointer ${
                        previewTab === 'code' 
                          ? (colorMode === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-slate-900 shadow-xs') 
                          : (colorMode === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
                      }`}
                    >
                      Code
                    </button>
                  </div>
                  <span className={`font-mono tracking-widest cursor-pointer ${
                    colorMode === 'dark' ? 'text-slate-500 hover:text-white' : 'text-slate-400 hover:text-slate-900'
                  }`}>···</span>
                </div>
              </div>

              {/* Window Content */}
              <div 
                ref={previewContainerRef}
                className={`p-6 sm:p-8 space-y-7 max-h-[660px] overflow-y-auto custom-scrollbar font-sans ${
                  colorMode === 'dark' ? 'text-slate-200' : 'text-slate-800'
                }`}
              >
                {previewTab === 'code' ? (
                  <pre className={`font-mono text-xs leading-relaxed p-4 rounded-xl border overflow-x-auto whitespace-pre-wrap ${
                    colorMode === 'dark' 
                      ? 'bg-slate-950 border-slate-800/80 text-slate-300' 
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}>
                    <code>{activeMarkdown}</code>
                  </pre>
                ) : (
                  <div 
                    className={`space-y-6 leading-relaxed [&_img]:max-w-full [&_img]:rounded-xl [&_picture]:block [&_table]:w-full [&_table]:border-collapse [&_table]:my-3 [&_td]:border [&_td]:p-3.5 [&_h1]:text-2xl [&_h1]:font-black [&_h1]:my-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:border-b [&_h2]:pb-2 [&_h2]:mt-6 [&_h2]:mb-3 [&_h3]:text-base [&_h3]:font-bold [&_h3]:my-2 [&_a]:text-emerald-500 [&_a]:hover:underline [&_p]:my-2 [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:italic ${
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
        <div className="bg-white border border-[#10271a]/12 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6 mt-8">
          <div className="text-center space-y-1.5">
            <h3 className="text-2xl font-bold tracking-tight text-[#121413]">
              Questions, answered
            </h3>
            <p className="text-xs sm:text-sm text-[#5e635f]">
              Everything you need to know about customizing and previewing your GitHub profile README.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3 pt-4">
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
                className="group border border-[#10271a]/10 rounded-2xl p-4 sm:p-5 transition-all open:bg-[#f6faf7]"
              >
                <summary className="font-bold text-sm text-[#121413] flex items-center justify-between cursor-pointer list-none select-none">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="text-xs text-[#5e635f] mt-3 leading-relaxed border-t border-[#10271a]/8 pt-3">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>

      </div>

      {/* FLOATING FEEDBACK PILL */}
      {showFeedback && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-white border border-[#10271a]/20 shadow-xl rounded-full pl-4 pr-3 py-2 text-xs font-bold text-[#121413] hover:shadow-2xl transition-all">
          <MessageSquare className="w-3.5 h-3.5 text-[#15803d]" />
          <span>Feedback</span>
          <button 
            type="button"
            onClick={() => setShowFeedback(false)}
            className="w-4 h-4 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 ml-1 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
}
export default ReadmeStudio;
