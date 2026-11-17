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
  Info,
  CheckCircle2,
  ArrowRight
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
  const [selectedTemplate, setSelectedTemplate] = useState<ReadmeTemplate>(() => getTemplateById('holo-card'));
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [isFetchingGitHub, setIsFetchingGitHub] = useState(false);
  const [fetchSuccess, setFetchSuccess] = useState<string | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'sections' | 'skills' | 'projects' | 'architecture'>('profile');

  // Default Profile Data
  const [profile, setProfile] = useState<ReadmeProfileData>(() => ({
    username: initialUserData?.github?.replace(/https?:\/\/github\.com\/?/, '') || 'octocat',
    fullName: initialUserData?.name || 'Alex Chen',
    title: initialUserData?.title || 'Senior Full-Stack & AI Systems Engineer',
    bio: initialUserData?.bio || 'Passionate software craftsman building resilient, high-throughput cloud architectures and intuitive interfaces.',
    company: 'Tech Innovators Inc.',
    location: 'San Francisco, CA',
    avatarUrl: '',
    skills: initialUserData?.skills?.length ? initialUserData.skills : [
      'TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'TailwindCSS', 
      'PostgreSQL', 'Docker', 'AWS', 'Redis', 'GraphQL', 'Git'
    ],
    currentFocus: 'Distributed microservices and autonomous LLM agents',
    learning: 'Rust, WebAssembly & Deep Learning Systems',
    achievements: [
      'Architected high-throughput data processing pipeline handling 10M+ daily events',
      'Open-source contributor with 2,500+ stars across developer toolkits',
      'Reduced p99 API latency by 45% via Redis multi-tier caching'
    ],
    projects: [
      {
        id: '1',
        name: 'Nexus Cloud Engine',
        description: 'High-performance cloud-native workflow orchestrator for microservices and real-time streaming.',
        url: 'https://github.com/octocat/nexus-engine',
        tech: ['TypeScript', 'Go', 'Redis', 'Docker']
      },
      {
        id: '2',
        name: 'Agentic Canvas Studio',
        description: 'Interactive visual workflow canvas for generative AI multi-agent orchestration.',
        url: 'https://github.com/octocat/agentic-canvas',
        tech: ['React', 'Next.js', 'TailwindCSS', 'Python']
      }
    ],
    architectureDiagram: {
      enabled: true,
      repoName: 'Nexus Cloud Engine',
      explanation: 'Edge-distributed event processing pipeline with caching and fault-tolerant queue fallbacks.',
      mermaidSyntax: `graph LR
  Client[Web Client] --> CDN[Cloudflare Edge]
  CDN --> Gateway[API Gateway]
  Gateway --> Service[Core Microservice]
  Service --> Cache[(Redis Cache)]
  Service --> DB[(PostgreSQL)]`
    },
    socials: {
      github: initialUserData?.github || 'https://github.com/octocat',
      linkedin: initialUserData?.linkedin || 'https://linkedin.com/in/octocat',
      portfolio: initialUserData?.portfolio || 'https://jobmerge.com',
      email: initialUserData?.email || 'dev@example.com',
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

  // Fetch Public GitHub Data
  const handleFetchGitHub = async () => {
    if (!profile.username) return;
    setIsFetchingGitHub(true);
    setFetchError(null);
    setFetchSuccess(null);

    try {
      const cleanUser = profile.username.trim();
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`);
      if (!res.ok) {
        throw new Error(`GitHub user "${cleanUser}" not found (${res.status})`);
      }
      const data = await res.json();

      // Fetch top repos
      let repoProjects: any[] = [];
      try {
        const repoRes = await fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=4`);
        if (repoRes.ok) {
          const reposData = await repoRes.json();
          if (Array.isArray(reposData)) {
            repoProjects = reposData.map((r: any) => ({
              id: String(r.id),
              name: r.name,
              description: r.description || 'Public open-source repository.',
              url: r.html_url,
              tech: [r.language].filter(Boolean)
            }));
          }
        }
      } catch (err) {
        console.warn('Could not fetch repos', err);
      }

      setProfile(prev => ({
        ...prev,
        username: data.login,
        fullName: data.name || prev.fullName,
        bio: data.bio || prev.bio,
        company: data.company || prev.company,
        location: data.location || prev.location,
        avatarUrl: data.avatar_url || prev.avatarUrl,
        socials: {
          ...prev.socials,
          github: data.html_url,
          portfolio: data.blog || prev.socials.portfolio,
          twitter: data.twitter_username ? `https://twitter.com/${data.twitter_username}` : prev.socials.twitter
        },
        projects: repoProjects.length > 0 ? repoProjects : prev.projects
      }));

      setFetchSuccess(`Successfully synced @${data.login}'s GitHub data!`);
      setTimeout(() => setFetchSuccess(null), 3500);
    } catch (err: any) {
      setFetchError(err.message || 'Failed to fetch GitHub profile.');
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

  // New Skill Input state
  const [newSkill, setNewSkill] = useState('');
  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    if (!profile.skills.includes(newSkill.trim())) {
      setProfile(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
    }
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove)
    }));
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-200 flex flex-col font-sans">
      {/* Top Navigation & Action Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0d1117]/90 backdrop-blur-md px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {onNavigateHome && (
            <button 
              onClick={onNavigateHome}
              className="text-xs text-slate-400 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-slate-800 transition-colors"
            >
              ← Back
            </button>
          )}
          <div className="flex items-center gap-2">
            <span 
              className="p-2 rounded-xl text-white shadow-lg transition-all"
              style={{ 
                backgroundColor: selectedTheme.color,
                boxShadow: `0 0 15px ${selectedTheme.glowColor}`
              }}
            >
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white tracking-tight">GitHub README Studio</h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {README_TEMPLATES.length} Skins
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Active Skin: <strong className="text-white">{selectedTemplate.label}</strong> • Palette: <strong style={{ color: selectedTheme.color }}>{selectedTheme.name}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Global Controls & Theme Quick Picker */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* GitHub Username Sync Field */}
          <div className="flex items-center bg-slate-900 border border-slate-700/80 rounded-xl overflow-hidden shadow-inner">
            <div className="pl-3 pr-2 py-1.5 text-slate-400 flex items-center gap-1.5 text-xs font-mono">
              <Github className="w-3.5 h-3.5" />
              <span>@</span>
            </div>
            <input 
              type="text"
              value={profile.username}
              onChange={(e) => setProfile(prev => ({ ...prev, username: e.target.value }))}
              placeholder="github-username"
              className="bg-transparent py-1.5 pr-2 text-xs text-white placeholder-slate-500 w-28 focus:outline-none font-mono"
            />
            <button
              onClick={handleFetchGitHub}
              disabled={isFetchingGitHub}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs text-white border-l border-slate-700/80 font-medium flex items-center gap-1 disabled:opacity-50 transition-colors"
              title="Sync public GitHub repos, avatar & bio"
            >
              <RefreshCw className={`w-3 h-3 ${isFetchingGitHub ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Sync</span>
            </button>
          </div>

          {/* Template Catalog Modal Opener */}
          <button
            onClick={() => setIsTemplateModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all shadow-sm"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>Templates</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-900 text-slate-400 border border-slate-800">
              {README_TEMPLATES.length}
            </span>
          </button>

          {/* Theme Palette Dropdown */}
          <div className="relative">
            <select
              value={selectedTheme.id}
              onChange={(e) => setSelectedTheme(getThemeById(e.target.value))}
              className="appearance-none pl-7 pr-7 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 focus:outline-none transition-all cursor-pointer"
            >
              {README_THEMES.map(theme => (
                <option key={theme.id} value={theme.id}>
                  {theme.name}
                </option>
              ))}
            </select>
            <span 
              className="w-2.5 h-2.5 rounded-full absolute left-2.5 top-1/2 -translate-y-1/2"
              style={{ backgroundColor: selectedTheme.color }}
            ></span>
            <ChevronDown className="w-3 h-3 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Resume Integration Shortcut */}
          {onOpenResumeBuilder && (
            <button
              onClick={onOpenResumeBuilder}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all"
              title="Open JobMerge Resume Builder"
            >
              <FileText className="w-3 h-3 text-emerald-400" />
              <span>Resume Hub</span>
            </button>
          )}
        </div>
      </header>

      {/* Notifications */}
      {fetchSuccess && (
        <div className="bg-emerald-500/10 border-b border-emerald-500/20 px-6 py-2 text-xs text-emerald-400 flex items-center gap-2">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{fetchSuccess}</span>
        </div>
      )}
      {fetchError && (
        <div className="bg-rose-500/10 border-b border-rose-500/20 px-6 py-2 text-xs text-rose-400 flex items-center gap-2">
          <Info className="w-3.5 h-3.5" />
          <span>{fetchError}</span>
        </div>
      )}

      {/* Main Workspace Split Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side: Configuration Controls */}
        <aside className="w-full lg:w-[420px] xl:w-[460px] border-r border-slate-800/80 bg-[#090d16] flex flex-col overflow-hidden">
          {/* Section Navigation Tabs */}
          <div className="p-2 border-b border-slate-800 flex items-center gap-1 overflow-x-auto scrollbar-none bg-slate-950/60">
            {[
              { id: 'profile', label: 'Identity' },
              { id: 'sections', label: 'Sections' },
              { id: 'skills', label: 'Tech Stack' },
              { id: 'projects', label: 'Projects' },
              { id: 'architecture', label: 'Architecture' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id 
                    ? 'bg-slate-800 text-white font-semibold' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Configuration Form Panels */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar">
            {/* Identity Panel */}
            {activeTab === 'profile' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Full Name</label>
                  <input 
                    type="text" 
                    value={profile.fullName} 
                    onChange={e => setProfile(p => ({ ...p, fullName: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Professional Title / Punchline</label>
                  <input 
                    type="text" 
                    value={profile.title} 
                    onChange={e => setProfile(p => ({ ...p, title: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Bio Summary</label>
                  <textarea 
                    rows={3}
                    value={profile.bio} 
                    onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500 leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">Company / Role</label>
                    <input 
                      type="text" 
                      value={profile.company} 
                      onChange={e => setProfile(p => ({ ...p, company: e.target.value }))}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">Location</label>
                    <input 
                      type="text" 
                      value={profile.location} 
                      onChange={e => setProfile(p => ({ ...p, location: e.target.value }))}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Current Focus</label>
                  <input 
                    type="text" 
                    value={profile.currentFocus} 
                    onChange={e => setProfile(p => ({ ...p, currentFocus: e.target.value }))}
                    placeholder="e.g. Next.js, Cloud-native pipelines"
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Social Profiles</h4>
                  <div className="space-y-2">
                    <input 
                      type="text" 
                      placeholder="LinkedIn URL"
                      value={profile.socials.linkedin || ''} 
                      onChange={e => setProfile(p => ({ ...p, socials: { ...p.socials, linkedin: e.target.value } }))}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                    <input 
                      type="text" 
                      placeholder="Portfolio / Website URL"
                      value={profile.socials.portfolio || ''} 
                      onChange={e => setProfile(p => ({ ...p, socials: { ...p.socials, portfolio: e.target.value } }))}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                    <input 
                      type="email" 
                      placeholder="Public Contact Email"
                      value={profile.socials.email || ''} 
                      onChange={e => setProfile(p => ({ ...p, socials: { ...p.socials, email: e.target.value } }))}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Sections Toggle Panel */}
            {activeTab === 'sections' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <p className="text-xs text-slate-400 mb-2">
                  Toggle which modules appear in your synchronized README document:
                </p>
                {[
                  { id: 'header', label: 'Header Hero Banner', desc: 'Styled title card with follower count' },
                  { id: 'about', label: 'About & Career Focus', desc: 'Summary narrative and current goals' },
                  { id: 'skills', label: 'Tech Stack Badges', desc: 'Theme-colored shields.io badges' },
                  { id: 'stats', label: 'GitHub Telemetry & Stats', desc: 'Activity cards, streaks, languages' },
                  { id: 'projects', label: 'Featured Deployments', desc: 'Highlighted projects and tech tags' },
                  { id: 'architecture', label: 'Mermaid Architecture Diagram', desc: 'System diagram for key repositories' },
                  { id: 'highlights', label: 'Milestones & Impact', desc: 'Quantified achievements and metrics' },
                  { id: 'connect', label: 'Connect & Socials Footer', desc: 'High-contrast social badges' },
                ].map(sec => {
                  const isEnabled = profile.enabledSections[sec.id as ReadmeSectionId];
                  return (
                    <div 
                      key={sec.id}
                      onClick={() => toggleSection(sec.id as ReadmeSectionId)}
                      className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        isEnabled 
                          ? 'bg-slate-900/90 border-slate-700' 
                          : 'bg-slate-950/40 border-slate-800/60 opacity-60'
                      }`}
                    >
                      <div>
                        <h4 className="text-xs font-semibold text-white">{sec.label}</h4>
                        <p className="text-[11px] text-slate-400">{sec.desc}</p>
                      </div>
                      <div className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                        isEnabled ? 'bg-indigo-600' : 'bg-slate-700'
                      }`}>
                        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                          isEnabled ? 'translate-x-4' : 'translate-x-0'
                        }`} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Skills Panel */}
            {activeTab === 'skills' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex gap-2">
                  <input 
                    type="text"
                    value={newSkill}
                    onChange={e => setNewSkill(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') handleAddSkill(); }}
                    placeholder="Add technology (e.g. Next.js, Rust)..."
                    className="flex-1 px-3 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={handleAddSkill}
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {profile.skills.map(skill => (
                    <span 
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-slate-700 text-slate-200 group"
                    >
                      <span>{skill}</span>
                      <button 
                        onClick={() => handleRemoveSkill(skill)}
                        className="text-slate-500 hover:text-rose-400 transition-colors"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                {/* Popular Skill Suggestions */}
                <div className="pt-3 border-t border-slate-800">
                  <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-2">
                    Quick Add Suggestions:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Go', 'Rust', 'Kubernetes', 'AWS', 'GraphQL', 'Supabase', 'Redis', 'Python'].map(suggestion => (
                      <button
                        key={suggestion}
                        disabled={profile.skills.includes(suggestion)}
                        onClick={() => {
                          if (!profile.skills.includes(suggestion)) {
                            setProfile(p => ({ ...p, skills: [...p.skills, suggestion] }));
                          }
                        }}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 disabled:opacity-40 transition-colors"
                      >
                        + {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Projects Panel */}
            {activeTab === 'projects' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {profile.projects.map((proj, idx) => (
                  <div key={proj.id} className="p-3.5 rounded-xl border border-slate-800 bg-slate-900/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">Project #{idx + 1}</span>
                      <button
                        onClick={() => setProfile(p => ({ ...p, projects: p.projects.filter(item => item.id !== proj.id) }))}
                        className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input 
                      type="text"
                      placeholder="Project Name"
                      value={proj.name}
                      onChange={e => {
                        const val = e.target.value;
                        setProfile(p => ({
                          ...p,
                          projects: p.projects.map(item => item.id === proj.id ? { ...item, name: val } : item)
                        }));
                      }}
                      className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                    <textarea 
                      rows={2}
                      placeholder="Project narrative or impact..."
                      value={proj.description}
                      onChange={e => {
                        const val = e.target.value;
                        setProfile(p => ({
                          ...p,
                          projects: p.projects.map(item => item.id === proj.id ? { ...item, description: val } : item)
                        }));
                      }}
                      className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                    <input 
                      type="text"
                      placeholder="Project URL (e.g. GitHub link)"
                      value={proj.url}
                      onChange={e => {
                        const val = e.target.value;
                        setProfile(p => ({
                          ...p,
                          projects: p.projects.map(item => item.id === proj.id ? { ...item, url: val } : item)
                        }));
                      }}
                      className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                ))}

                <button
                  onClick={() => {
                    const newProj = {
                      id: String(Date.now()),
                      name: 'New Featured Project',
                      description: 'Architected scalable software solution solving complex problems.',
                      url: `https://github.com/${profile.username}/new-project`,
                      tech: ['TypeScript', 'Node.js']
                    };
                    setProfile(p => ({ ...p, projects: [...p.projects, newProj] }));
                  }}
                  className="w-full py-2 border border-dashed border-slate-700 hover:border-indigo-500 rounded-xl text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Another Project</span>
                </button>
              </div>
            )}

            {/* Architecture Diagram Panel */}
            {activeTab === 'architecture' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-semibold text-white">Enable Mermaid Diagram</span>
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
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Repository / Service Name</label>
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
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">System Explanation</label>
                  <input 
                    type="text"
                    value={profile.architectureDiagram?.explanation || ''}
                    onChange={e => setProfile(p => ({
                      ...p,
                      architectureDiagram: {
                        ...(p.architectureDiagram || { enabled: true, repoName: '', mermaidSyntax: '' }),
                        explanation: e.target.value
                      }
                    }))}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1.5">Mermaid Graph Syntax</label>
                  <textarea 
                    rows={6}
                    value={profile.architectureDiagram?.mermaidSyntax || ''}
                    onChange={e => setProfile(p => ({
                      ...p,
                      architectureDiagram: {
                        ...(p.architectureDiagram || { enabled: true, repoName: '', explanation: '' }),
                        mermaidSyntax: e.target.value
                      }
                    }))}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl font-mono text-xs text-slate-300 focus:outline-none focus:border-indigo-500 leading-relaxed"
                  />
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Right Side: Master Visual & Markdown Preview */}
        <main className="flex-1 p-4 lg:p-6 overflow-hidden">
          <ReadmePreview 
            profile={profile}
            template={selectedTemplate}
            theme={selectedTheme}
          />
        </main>
      </div>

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
