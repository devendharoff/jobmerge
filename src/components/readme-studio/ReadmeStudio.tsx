import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Github, 
  FileText, 
  Download, 
  Copy, 
  Check, 
  Palette, 
  Layers, 
  Code2, 
  RefreshCw, 
  Sliders, 
  User, 
  Plus, 
  Trash2, 
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Info,
  CheckCircle2,
  ArrowRight,
  Search,
  BookOpen,
  Star,
  Users,
  GitPullRequest,
  HelpCircle,
  Flame,
  Zap,
  Briefcase
} from 'lucide-react';
import { ReadmeProfileData, ReadmeTemplate, ReadmeTheme, ReadmeSectionId } from '../../types/readmeStudio';
import { README_THEMES, getThemeById } from '../../data/readmeThemes';
import { README_TEMPLATES, getTemplateById } from '../../data/readmeTemplates';
import { ReadmePreview } from './ReadmePreview';
import { ReadmeTemplateModal } from './ReadmeTemplateModal';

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
  const [selectedTheme, setSelectedTheme] = useState<ReadmeTheme>(() => getThemeById('github-dark'));
  const [selectedTemplate, setSelectedTemplate] = useState<ReadmeTemplate>(() => getTemplateById('showcase') || README_TEMPLATES[0]);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [isFetchingGitHub, setIsFetchingGitHub] = useState(false);
  const [fetchSuccess, setFetchSuccess] = useState<string | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [inputUsername, setInputUsername] = useState<string>(
    initialUserData?.github?.replace(/https?:\/\/github\.com\/?/, '') || 'octocat'
  );
  const [activeTab, setActiveTab] = useState<'profile' | 'sections' | 'skills' | 'projects' | 'architecture'>('profile');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Profile Data State
  const [profile, setProfile] = useState<ReadmeProfileData>(() => ({
    username: initialUserData?.github?.replace(/https?:\/\/github\.com\/?/, '') || 'octocat',
    fullName: initialUserData?.name || 'The Octocat',
    title: initialUserData?.title || 'Full Stack Engineer & Open Source Creator',
    bio: initialUserData?.bio || 'Building useful developer tools and shipping in public. Passionate about performant web systems and clean architectures.',
    company: 'GitHub / Independent',
    location: 'San Francisco, CA',
    avatarUrl: 'https://avatars.githubusercontent.com/u/583231?v=4',
    followers: 12450,
    following: 9,
    totalContributions: 3820,
    totalStars: 42100,
    totalRepos: 18,
    languages: [
      { name: 'TypeScript', color: '#3178c6', percentage: 54 },
      { name: 'Ruby', color: '#701516', percentage: 22 },
      { name: 'Python', color: '#3572A5', percentage: 14 },
      { name: 'Go', color: '#00ADD8', percentage: 10 }
    ],
    skills: initialUserData?.skills?.length ? initialUserData.skills : [
      'TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'TailwindCSS', 
      'PostgreSQL', 'Docker', 'AWS', 'Redis', 'GraphQL', 'Git'
    ],
    currentFocus: 'Full-stack platforms, cloud microservices and high-contrast UI systems',
    learning: 'Rust, WebAssembly & Autonomous Agents',
    achievements: [
      'Architected distributed event streaming platform handling 10M+ daily events',
      'Creator of multiple open-source utilities with 2,500+ GitHub stars',
      'Reduced median bundle size by 40% using code splitting and modern bundling'
    ],
    projects: [
      {
        id: '1',
        name: 'Spoon-Knife',
        description: 'This repo is for forking, experimenting, and mastering GitHub workflows.',
        url: 'https://github.com/octocat/Spoon-Knife',
        stars: 12500,
        forks: 142000,
        language: 'HTML',
        tech: ['HTML', 'Git', 'Workflow']
      },
      {
        id: '2',
        name: 'Hello-World',
        description: 'First public demo repository for onboarding, testing, and contribution graphs.',
        url: 'https://github.com/octocat/Hello-World',
        stars: 2500,
        forks: 1800,
        language: 'Markdown',
        tech: ['Markdown', 'OpenSource']
      }
    ],
    architectureDiagram: {
      enabled: true,
      repoName: 'Spoon-Knife Architecture',
      explanation: 'High-level deployment model across edge CDN and distributed services.',
      mermaidSyntax: `graph LR
  Client[Web Client] --> Edge[Edge CDN / Proxy]
  Edge --> Gateway[API Gateway]
  Gateway --> Service[Core Microservice]
  Service --> Cache[(Redis Cache)]
  Service --> DB[(PostgreSQL)]`
    },
    socials: {
      github: initialUserData?.github || 'https://github.com/octocat',
      linkedin: initialUserData?.linkedin || 'https://linkedin.com/in/octocat',
      portfolio: initialUserData?.portfolio || 'https://jobmerge.com',
      email: initialUserData?.email || 'octocat@github.com',
      twitter: 'https://twitter.com/octocat'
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

  // Automatic Data Fetch on User Query
  const fetchGitHubDetails = async (targetUsername: string) => {
    const cleanUser = (targetUsername || '').trim();
    if (!cleanUser) return;

    setIsFetchingGitHub(true);
    setFetchError(null);
    setFetchSuccess(null);

    try {
      // 1. Try GitSkins onboarding API first (provides rich pre-calculated stats + templates)
      const res = await fetch(`https://www.gitskins.com/api/onboarding/templates?username=${encodeURIComponent(cleanUser)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.ok && data.profile) {
          const p = data.profile;

          // Build markdown map for fast 1-click template changing
          const mdMap: Record<string, string> = {};
          if (Array.isArray(data.templates)) {
            data.templates.forEach((t: any) => {
              if (t.id && t.markdown) {
                mdMap[t.id] = t.markdown;
              }
            });
          }

          // Build project items from pinned repos
          const pinned: any[] = (p.pinnedRepos || []).map((repo: any, idx: number) => ({
            id: String(idx + 1),
            name: repo.name,
            description: repo.description || 'Open source repository.',
            url: repo.url,
            stars: repo.stars,
            forks: repo.forks,
            language: repo.language,
            tech: [repo.language].filter(Boolean)
          }));

          setProfile(prev => ({
            ...prev,
            username: cleanUser,
            fullName: p.name || cleanUser,
            bio: p.bio || prev.bio,
            company: p.company || prev.company,
            location: p.location || prev.location,
            avatarUrl: p.avatarUrl || `https://github.com/${cleanUser}.png`,
            followers: p.followers || prev.followers,
            following: p.following || prev.following,
            totalContributions: p.totalContributions || prev.totalContributions,
            totalStars: p.totalStars || prev.totalStars,
            totalRepos: p.totalRepos || prev.totalRepos,
            languages: p.languages || prev.languages,
            projects: pinned.length > 0 ? pinned : prev.projects,
            markdownMap: mdMap,
            socials: {
              ...prev.socials,
              github: `https://github.com/${cleanUser}`,
            }
          }));

          setFetchSuccess(`Successfully synced all GitHub data for @${cleanUser}!`);
          setTimeout(() => setFetchSuccess(null), 4000);
          setIsFetchingGitHub(false);
          return;
        }
      }

      // 2. Fallback to public GitHub REST API
      const ghRes = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`);
      if (!ghRes.ok) {
        throw new Error(`GitHub user "${cleanUser}" not found (${ghRes.status})`);
      }
      const ghUser = await ghRes.json();

      let repoProjects: any[] = [];
      try {
        const repoRes = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=6`);
        if (repoRes.ok) {
          const reposData = await repoRes.json();
          if (Array.isArray(reposData)) {
            repoProjects = reposData.map((r: any) => ({
              id: String(r.id),
              name: r.name,
              description: r.description || 'Open source project repository.',
              url: r.html_url,
              stars: r.stargazers_count,
              forks: r.forks_count,
              language: r.language,
              tech: [r.language].filter(Boolean)
            }));
          }
        }
      } catch (e) {}

      setProfile(prev => ({
        ...prev,
        username: ghUser.login,
        fullName: ghUser.name || ghUser.login,
        bio: ghUser.bio || prev.bio,
        company: ghUser.company || prev.company,
        location: ghUser.location || prev.location,
        avatarUrl: ghUser.avatar_url || prev.avatarUrl,
        followers: ghUser.followers || prev.followers,
        following: ghUser.following || prev.following,
        totalRepos: ghUser.public_repos || prev.totalRepos,
        socials: {
          ...prev.socials,
          github: ghUser.html_url,
          portfolio: ghUser.blog || prev.socials.portfolio,
          twitter: ghUser.twitter_username ? `https://twitter.com/${ghUser.twitter_username}` : prev.socials.twitter
        },
        projects: repoProjects.length > 0 ? repoProjects : prev.projects
      }));

      setFetchSuccess(`Synced @${ghUser.login} from GitHub.`);
      setTimeout(() => setFetchSuccess(null), 4000);
    } catch (err: any) {
      setFetchError(err.message || 'Failed to sync GitHub profile.');
      setTimeout(() => setFetchError(null), 4000);
    } finally {
      setIsFetchingGitHub(false);
    }
  };

  // Section toggle helper
  const toggleSection = (sectionId: ReadmeSectionId) => {
    setProfile(prev => ({
      ...prev,
      enabledSections: {
        ...prev.enabledSections,
        [sectionId]: !prev.enabledSections[sectionId]
      }
    }));
  };

  // FAQ data
  const faqs = [
    {
      q: 'Is README Studio completely free to use?',
      a: 'Yes. Preview every README template and theme skin with full live telemetry for free, without needing any credit card or subscription.'
    },
    {
      q: 'Do I need to authenticate or give GitHub permissions to preview?',
      a: 'No! You can type any public GitHub username (or click any example like torvalds or shadcn) to preview their real repositories, languages, and contribution velocity instantly.'
    },
    {
      q: 'How does 1-click theme changing work?',
      a: 'All 20 color themes (Dracula, Neon Cyberpunk, Matrix, GitHub Dark, Aurora, Hellfire, etc.) are synchronized with your SVGs, shields badges, and stats telemetry cards. Clicking any theme re-renders the preview instantly.'
    },
    {
      q: 'Can I export this README and publish it to my profile?',
      a: 'Yes! Simply click "Copy Markdown" to copy the full GitHub Flavored Markdown to your clipboard, or click "Download" to save a README.md file ready to commit to your special username/username profile repo.'
    },
    {
      q: 'Do the stats and activity metrics stay up to date on GitHub?',
      a: 'Yes. The telemetry cards in your generated README are dynamic SVG services that automatically recalculate and refresh in real-time as you push new commits, earn stars, and gain followers.'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Templates', count: README_TEMPLATES.length },
    { id: 'creative', label: 'Creative & Holo', count: README_TEMPLATES.filter(t => t.category === 'creative').length },
    { id: 'technical', label: 'Technical & Architecture', count: README_TEMPLATES.filter(t => t.category === 'technical').length },
    { id: 'recruiter', label: 'Recruiter-Ready', count: README_TEMPLATES.filter(t => t.category === 'recruiter').length },
    { id: 'open-source', label: 'Open Source & OSS', count: README_TEMPLATES.filter(t => t.category === 'open-source').length },
  ];

  const filteredTemplates = README_TEMPLATES.filter(t => 
    selectedCategory === 'all' || t.category === selectedCategory
  );

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0d131f]/95 backdrop-blur-md px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {onNavigateHome && (
            <button 
              onClick={onNavigateHome}
              className="text-xs text-slate-400 hover:text-white px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer"
            >
              ← Back to JobMerge
            </button>
          )}
          <div className="flex items-center gap-2.5">
            <span 
              className="p-2 rounded-xl text-white shadow-lg transition-all"
              style={{ 
                backgroundColor: selectedTheme.color,
                boxShadow: `0 0 16px ${selectedTheme.glowColor}`
              }}
            >
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white tracking-tight">GitHub README Studio</h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {README_TEMPLATES.length} Live Skins
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Active Skin: <strong className="text-white">{selectedTemplate.label}</strong> · Theme: <strong style={{ color: selectedTheme.color }}>{selectedTheme.name}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Right Top Actions */}
        <div className="flex items-center gap-2">
          {onOpenResumeBuilder && (
            <button
              onClick={onOpenResumeBuilder}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              <span>Import Resume</span>
            </button>
          )}
          <button
            onClick={() => setIsTemplateModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30 transition-all cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Browse All {README_TEMPLATES.length} Skins</span>
          </button>
        </div>
      </nav>

      {/* Notifications Toast */}
      {fetchSuccess && (
        <div className="bg-emerald-500/15 border-b border-emerald-500/30 px-6 py-2.5 text-xs text-emerald-300 flex items-center justify-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{fetchSuccess}</span>
        </div>
      )}
      {fetchError && (
        <div className="bg-rose-500/15 border-b border-rose-500/30 px-6 py-2.5 text-xs text-rose-300 flex items-center justify-center gap-2 animate-in fade-in">
          <Info className="w-4 h-4 text-rose-400" />
          <span>{fetchError}</span>
        </div>
      )}

      {/* MASTER HERO & USERNAME INPUT STAGE */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-[#0b1220] via-[#090d16] to-[#070b12] py-10 px-6 text-center">
        {/* Ambient Glow Backdrop */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] opacity-20 pointer-events-none rounded-full blur-3xl transition-all duration-700"
          style={{ background: `radial-gradient(circle, ${selectedTheme.color}, transparent 70%)` }}
        />

        <div className="relative max-w-4xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 border border-slate-700/60 text-slate-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>From one username. To your complete GitHub personal brand.</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Turn your GitHub profile into a <br className="hidden sm:inline" />
            <span 
              className="bg-clip-text text-transparent bg-gradient-to-r transition-all duration-500"
              style={{ backgroundImage: `linear-gradient(to right, #ffffff, ${selectedTheme.color})` }}
            >
              unified, recruiter-ready skin
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Type any public GitHub username to fetch real repositories, languages, stars, and contribution velocity — then transform it into any of our 69+ curated templates with 1 click.
          </p>

          {/* Big Sleek Search Bar */}
          <div className="max-w-xl mx-auto pt-2">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                fetchGitHubDetails(inputUsername);
              }}
              className="relative flex items-center p-1.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all"
            >
              <div className="pl-4 pr-2 text-slate-500 flex items-center gap-2 font-mono text-sm">
                <Github className="w-4 h-4 text-slate-400" />
                <span>github.com/</span>
              </div>
              <input 
                type="text"
                value={inputUsername}
                onChange={(e) => setInputUsername(e.target.value)}
                placeholder="username"
                className="flex-1 bg-transparent py-2 px-1 text-sm text-white placeholder-slate-500 focus:outline-none font-mono font-medium"
              />
              <button
                type="submit"
                disabled={isFetchingGitHub}
                className="px-5 py-2.5 rounded-xl font-bold text-xs text-white shadow-lg transition-all flex items-center gap-1.5 disabled:opacity-50 cursor-pointer hover:brightness-110"
                style={{ 
                  backgroundColor: selectedTheme.color,
                  boxShadow: `0 4px 16px ${selectedTheme.glowColor}`
                }}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isFetchingGitHub ? 'animate-spin' : ''}`} />
                <span>{isFetchingGitHub ? 'Transforming…' : 'Transform'}</span>
              </button>
            </form>

            {/* Quick Example User Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-3 text-xs text-slate-400">
              <span className="text-[11px] text-slate-500">Quick explore:</span>
              {['octocat', 'torvalds', 'shadcn', 'gaearon'].map((user) => (
                <button
                  key={user}
                  type="button"
                  onClick={() => {
                    setInputUsername(user);
                    fetchGitHubDetails(user);
                  }}
                  className={`px-2.5 py-1 rounded-lg border text-xs font-mono transition-all cursor-pointer ${
                    profile.username.toLowerCase() === user.toLowerCase()
                      ? 'bg-slate-800 text-white border-indigo-500'
                      : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  @{user}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1-CLICK THEME DNA BAR */}
      <section className="border-b border-slate-800 bg-[#080d17] py-3.5 px-6 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 shrink-0 uppercase tracking-wider">
            <Palette className="w-3.5 h-3.5 text-indigo-400" />
            <span>Themes (20 Skins):</span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {README_THEMES.map((th) => {
              const isSelected = selectedTheme.id === th.id;
              return (
                <button
                  key={th.id}
                  onClick={() => setSelectedTheme(th)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-slate-800 text-white shadow-md ring-1 ring-white/20' 
                      : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-slate-800/80'
                  }`}
                  style={isSelected ? { borderColor: th.color } : {}}
                >
                  <span 
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm transition-transform"
                    style={{ 
                      backgroundColor: th.color,
                      transform: isSelected ? 'scale(1.25)' : 'scale(1)'
                    }} 
                  />
                  <span>{th.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* HORIZONTAL TEMPLATE SELECTOR CAROUSEL (1-Click Change) */}
      <section className="border-b border-slate-800/80 bg-[#0a101d] py-4 px-6">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                Featured Templates
              </span>
              <span className="text-xs text-slate-500">
                Click any card to preview with your live GitHub data
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedCategory === c.id 
                      ? 'bg-indigo-600 text-white shadow-xs' 
                      : 'text-slate-400 hover:text-white bg-slate-900 border border-slate-800'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 pt-1">
            {filteredTemplates.slice(0, 6).map((tmpl) => {
              const isSelected = selectedTemplate.id === tmpl.id;
              return (
                <div
                  key={tmpl.id}
                  onClick={() => setSelectedTemplate(tmpl)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-800/90 border-indigo-500 ring-1 ring-indigo-500 shadow-lg'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-mono uppercase text-slate-500">
                        {tmpl.category}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-white truncate">{tmpl.label}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-tight">
                      {tmpl.description}
                    </p>
                  </div>
                  <div className="mt-2 pt-2 border-t border-slate-800 text-[10px] font-semibold text-indigo-400 flex items-center justify-between">
                    <span>{isSelected ? 'Active' : 'Select'}</span>
                    <span>→</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAIN WORKSPACE: STUDIO CONTROLS + PREVIEW STAGE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-6">
        {/* Left Side: Modular Section Controls */}
        <aside className="w-full lg:w-[380px] xl:w-[420px] shrink-0 flex flex-col rounded-2xl border border-slate-800 bg-[#0d131f] shadow-xl overflow-hidden">
          <div className="p-3.5 border-b border-slate-800 bg-slate-900/60 flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-1.5 uppercase tracking-wider">
              <Sliders className="w-3.5 h-3.5 text-indigo-400" />
              Customize Sections
            </span>
            <span className="text-[11px] text-slate-500 font-mono">Live Sync</span>
          </div>

          <div className="p-2 border-b border-slate-800/80 flex items-center gap-1 overflow-x-auto scrollbar-none bg-[#090d16]">
            {[
              { id: 'profile', label: 'Identity' },
              { id: 'sections', label: 'Toggles' },
              { id: 'skills', label: 'Skills' },
              { id: 'projects', label: 'Projects' },
              { id: 'architecture', label: 'Architecture' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-slate-800 text-white font-semibold' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar max-h-[620px]">
            {/* Identity Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={profile.fullName} 
                    onChange={e => setProfile(p => ({ ...p, fullName: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Professional Title</label>
                  <input 
                    type="text" 
                    value={profile.title} 
                    onChange={e => setProfile(p => ({ ...p, title: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Bio Summary</label>
                  <textarea 
                    rows={3}
                    value={profile.bio} 
                    onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500 leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="font-semibold text-slate-300 block mb-1">Company</label>
                    <input 
                      type="text" 
                      value={profile.company} 
                      onChange={e => setProfile(p => ({ ...p, company: e.target.value }))}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-300 block mb-1">Location</label>
                    <input 
                      type="text" 
                      value={profile.location} 
                      onChange={e => setProfile(p => ({ ...p, location: e.target.value }))}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Current Focus</label>
                  <input 
                    type="text" 
                    value={profile.currentFocus} 
                    onChange={e => setProfile(p => ({ ...p, currentFocus: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Section Toggles Tab */}
            {activeTab === 'sections' && (
              <div className="space-y-2.5">
                {[
                  { id: 'header', label: 'Header Hero Banner', desc: 'Avatar, name, 4-stat metrics' },
                  { id: 'about', label: 'About & Career Focus', desc: 'Personal bio and current goals' },
                  { id: 'skills', label: 'Tech Stack Badges', desc: 'Theme-colored shields.io badges' },
                  { id: 'stats', label: 'GitHub Telemetry & Stats', desc: 'Streak, languages, velocity' },
                  { id: 'projects', label: 'Featured Repositories', desc: 'Pinned repos, stars, language tags' },
                  { id: 'architecture', label: 'Mermaid System Diagram', desc: 'Architecture flowchart' },
                  { id: 'connect', label: 'Social & Recruiter Links', desc: 'LinkedIn, GitHub, Email, Portfolio' }
                ].map(sec => {
                  const isEnabled = profile.enabledSections[sec.id as ReadmeSectionId];
                  return (
                    <div 
                      key={sec.id}
                      onClick={() => toggleSection(sec.id as ReadmeSectionId)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        isEnabled 
                          ? 'bg-slate-900/90 border-slate-700' 
                          : 'bg-slate-950/40 border-slate-800/60 opacity-60'
                      }`}
                    >
                      <div>
                        <h5 className="text-xs font-semibold text-white">{sec.label}</h5>
                        <p className="text-[11px] text-slate-400">{sec.desc}</p>
                      </div>
                      <div className={`w-8 h-4.5 rounded-full p-0.5 transition-colors ${
                        isEnabled ? 'bg-indigo-600' : 'bg-slate-700'
                      }`}>
                        <div className={`w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                          isEnabled ? 'translate-x-3.5' : 'translate-x-0'
                        }`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Skills Tab */}
            {activeTab === 'skills' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-400">Add or manage tech stack badges:</p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.skills.map(skill => (
                    <span 
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-900 border border-slate-700 text-slate-200"
                    >
                      <span>{skill}</span>
                      <button 
                        onClick={() => setProfile(p => ({ ...p, skills: p.skills.filter(s => s !== skill) }))}
                        className="text-slate-500 hover:text-rose-400 transition-colors"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <span className="text-[11px] text-slate-500 font-mono block mb-1.5">Quick add:</span>
                  <div className="flex flex-wrap gap-1">
                    {['Go', 'Rust', 'Kubernetes', 'AWS', 'PostgreSQL', 'Redis', 'Python', 'TailwindCSS'].map(s => (
                      <button
                        key={s}
                        disabled={profile.skills.includes(s)}
                        onClick={() => {
                          if (!profile.skills.includes(s)) {
                            setProfile(p => ({ ...p, skills: [...p.skills, s] }));
                          }
                        }}
                        className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 disabled:opacity-30"
                      >
                        + {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div className="space-y-3">
                {profile.projects.map((proj, idx) => (
                  <div key={proj.id} className="p-3 rounded-xl border border-slate-800 bg-slate-900/60 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">Repo #{idx + 1}: {proj.name}</span>
                      <span className="text-[11px] text-amber-400">⭐ {proj.stars || 0}</span>
                    </div>
                    <input 
                      type="text"
                      value={proj.name}
                      onChange={e => {
                        const val = e.target.value;
                        setProfile(p => ({
                          ...p,
                          projects: p.projects.map(item => item.id === proj.id ? { ...item, name: val } : item)
                        }));
                      }}
                      className="w-full px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                    />
                    <textarea 
                      rows={2}
                      value={proj.description}
                      onChange={e => {
                        const val = e.target.value;
                        setProfile(p => ({
                          ...p,
                          projects: p.projects.map(item => item.id === proj.id ? { ...item, description: val } : item)
                        }));
                      }}
                      className="w-full px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Architecture Diagram Tab */}
            {activeTab === 'architecture' && (
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="font-semibold text-white">Include Architecture Diagram</span>
                  <input 
                    type="checkbox"
                    checked={profile.architectureDiagram?.enabled ?? true}
                    onChange={e => setProfile(p => ({
                      ...p,
                      architectureDiagram: {
                        ...(p.architectureDiagram || { repoName: '', explanation: '', mermaidSyntax: '' }),
                        enabled: e.target.checked
                      }
                    }))}
                    className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
                  />
                </div>
                <div>
                  <label className="text-slate-300 block mb-1">Service / Repo Name</label>
                  <input 
                    type="text"
                    value={profile.architectureDiagram?.repoName || ''}
                    onChange={e => setProfile(p => ({
                      ...p,
                      architectureDiagram: {
                        ...(p.architectureDiagram || { enabled: true, explanation: '', mermaidSyntax: '' }),
                        repoName: e.target.value
                      }
                    }))}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-slate-300 block mb-1">Mermaid Syntax</label>
                  <textarea 
                    rows={5}
                    value={profile.architectureDiagram?.mermaidSyntax || ''}
                    onChange={e => setProfile(p => ({
                      ...p,
                      architectureDiagram: {
                        ...(p.architectureDiagram || { enabled: true, repoName: '', explanation: '' }),
                        mermaidSyntax: e.target.value
                      }
                    }))}
                    className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl font-mono text-slate-300"
                  />
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Right Side: The Master Preview Frame */}
        <div className="flex-1 min-h-[700px] flex flex-col">
          <ReadmePreview 
            profile={profile}
            template={selectedTemplate}
            theme={selectedTheme}
          />
        </div>
      </main>

      {/* QUESTIONS, ANSWERED (FAQ SECTION) */}
      <section className="border-t border-slate-800 bg-[#060a12] py-14 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">FAQ</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Questions, answered</h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Everything you need to know about GitHub README skins, live data sync, and dynamic templates.
            </p>
          </div>

          <div className="space-y-3 pt-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen 
                      ? 'bg-slate-900/90 border-slate-700' 
                      : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm font-bold text-white">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Template Catalog Modal */}
      <ReadmeTemplateModal 
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        selectedTemplateId={selectedTemplate.id}
        onSelectTemplate={(tmpl) => setSelectedTemplate(tmpl)}
        currentTheme={selectedTheme}
      />
    </div>
  );
}
export default ReadmeStudio;
