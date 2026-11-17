import React, { useState } from 'react';
import { 
  Eye, 
  Code2, 
  Copy, 
  Check, 
  Download, 
  ExternalLink, 
  Github, 
  Sparkles, 
  Terminal,
  MapPin,
  Briefcase,
  Star,
  Layers
} from 'lucide-react';
import { ReadmeProfileData, ReadmeTemplate, ReadmeTheme } from '../../types/readmeStudio';
import { generateReadmeMarkdown, generateSkillBadge } from '../../utils/readmeMarkdownGenerator';

interface ReadmePreviewProps {
  profile: ReadmeProfileData;
  template: ReadmeTemplate;
  theme: ReadmeTheme;
}

export function ReadmePreview({ profile, template, theme }: ReadmePreviewProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'markdown'>('preview');
  const [copied, setCopied] = useState(false);

  const markdownContent = generateReadmeMarkdown(profile, template, theme);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error('Failed to copy', e);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  const isTerminal = template.id.includes('terminal') || template.category === 'open-source';

  return (
    <div 
      className="flex flex-col h-full rounded-2xl border bg-[#0d1117] overflow-hidden shadow-2xl transition-all"
      style={{ borderColor: theme.border }}
    >
      {/* Top Preview Action Bar */}
      <div 
        className="flex flex-wrap items-center justify-between p-3.5 border-b bg-slate-900/80 gap-3"
        style={{ borderColor: theme.border }}
      >
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-slate-800">
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'preview'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Visual Preview</span>
          </button>
          <button
            onClick={() => setActiveTab('markdown')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'markdown'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Raw Markdown</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              copied 
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700 hover:border-slate-600'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Markdown'}</span>
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white shadow-lg transition-all"
            style={{ 
              backgroundColor: theme.color,
              boxShadow: `0 4px 14px ${theme.glowColor}`
            }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download README.md</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar" style={{ backgroundColor: theme.bgDark }}>
        {activeTab === 'markdown' ? (
          <div className="relative font-mono text-xs">
            <pre className="p-5 rounded-xl bg-slate-950/90 border border-slate-800/80 text-slate-300 leading-relaxed overflow-x-auto whitespace-pre-wrap selection:bg-indigo-500 selection:text-white">
              <code>{markdownContent}</code>
            </pre>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
            {/* Header Preview */}
            {profile.enabledSections.header && (
              <div>
                {isTerminal ? (
                  <div className="p-4 rounded-xl border font-mono text-xs space-y-1" style={{ backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.color }}>
                    <div className="flex items-center gap-2 text-slate-500 pb-2 border-b border-slate-800">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                      <span className="ml-2">terminal — bash</span>
                    </div>
                    <p className="pt-2"><span className="text-emerald-400">$</span> whoami</p>
                    <p className="text-white font-bold text-sm"># &gt; {profile.fullName || profile.username} | {profile.title}</p>
                    <p className="text-slate-400"># &gt; Location: {profile.location || 'Remote'} | Status: Active Developer</p>
                  </div>
                ) : (
                  <div className="text-center space-y-3 pb-6 border-b" style={{ borderColor: theme.border }}>
                    <div 
                      className="relative p-6 rounded-2xl border text-center overflow-hidden"
                      style={{ 
                        backgroundColor: theme.cardBg, 
                        borderColor: theme.border,
                        boxShadow: `0 8px 32px ${theme.glowColor}`
                      }}
                    >
                      <div className="inline-block p-1 rounded-full border-2 mb-3" style={{ borderColor: theme.color }}>
                        <img 
                          src={profile.avatarUrl || `https://github.com/${profile.username || 'octocat'}.png`} 
                          alt="Avatar" 
                          className="w-20 h-20 rounded-full object-cover bg-slate-800"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                      <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">
                        {profile.fullName || profile.username || 'Your Name'}
                      </h1>
                      <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: theme.color }}>
                        {profile.title || 'Full Stack Software Engineer'}
                      </p>
                      {profile.location && (
                        <p className="text-xs text-slate-400 mt-1 flex items-center justify-center gap-1">
                          <MapPin className="w-3 h-3" /> {profile.location}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* About Preview */}
            {profile.enabledSections.about && (
              <div 
                className="p-5 rounded-2xl border space-y-3"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                  About Me
                </h3>
                {profile.bio && (
                  <p className="text-sm text-slate-300 leading-relaxed italic border-l-2 pl-3 py-1" style={{ borderColor: theme.color }}>
                    "{profile.bio}"
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 pt-2">
                  {profile.company && (
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                      <span>Role: <strong className="text-white">{profile.company}</strong></span>
                    </div>
                  )}
                  {profile.currentFocus && (
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                      <span>Focus: <strong className="text-white">{profile.currentFocus}</strong></span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Skills Badges Preview */}
            {profile.enabledSections.skills && profile.skills.length > 0 && (
              <div 
                className="p-5 rounded-2xl border space-y-3"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                  Tech Stack & Tooling
                </h3>
                <div className="flex flex-wrap gap-2 pt-1">
                  {profile.skills.map(skill => (
                    <span 
                      key={skill}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold text-white border shadow-sm transition-transform hover:-translate-y-0.5"
                      style={{ 
                        backgroundColor: theme.badgeBg,
                        borderColor: theme.border,
                        borderLeftWidth: '3px',
                        borderLeftColor: theme.color 
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stats Telemetry Cards Preview */}
            {profile.enabledSections.stats && (
              <div 
                className="p-5 rounded-2xl border space-y-4"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                  GitHub Telemetry
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {profile.statsConfig.showStatsCard && (
                    <div className="p-4 rounded-xl border bg-slate-950/60 border-slate-800 text-center space-y-2">
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">GitHub Stats Card</span>
                      <div className="text-2xl font-black text-white">A+ Rank</div>
                      <p className="text-xs" style={{ color: theme.color }}>Synchronized with @{profile.username || 'user'}</p>
                    </div>
                  )}
                  {profile.statsConfig.showStreak && (
                    <div className="p-4 rounded-xl border bg-slate-950/60 border-slate-800 text-center space-y-2">
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Commit Streak</span>
                      <div className="text-2xl font-black" style={{ color: theme.color }}>🔥 Active</div>
                      <p className="text-xs text-slate-400">Streak telemetry badge enabled</p>
                    </div>
                  )}
                  {profile.statsConfig.showTopLanguages && (
                    <div className="p-4 rounded-xl border bg-slate-950/60 border-slate-800 text-center space-y-2">
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Top Languages</span>
                      <div className="text-xs text-slate-300 font-semibold space-y-1">
                        <div>TypeScript • Python • React</div>
                        <div className="text-[11px] text-slate-500">Live Repo Breakdown</div>
                      </div>
                    </div>
                  )}
                </div>

                {profile.statsConfig.showHeatmap && (
                  <div className="p-4 rounded-xl border bg-slate-950/60 border-slate-800 text-center space-y-1">
                    <span className="text-xs font-mono text-slate-400">Activity Graph Telemetry Matrix</span>
                    <div className="h-10 flex items-end justify-center gap-1 pt-2">
                      {[40, 65, 30, 80, 50, 95, 70, 85, 45, 90, 60, 100].map((h, i) => (
                        <div 
                          key={i} 
                          className="w-4 rounded-t transition-all"
                          style={{ height: `${h}%`, backgroundColor: theme.color, opacity: 0.3 + (h / 150) }}
                        ></div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Featured Projects Preview */}
            {profile.enabledSections.projects && profile.projects.length > 0 && (
              <div 
                className="p-5 rounded-2xl border space-y-3"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                  Featured Deployments & Projects
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {profile.projects.map(proj => (
                    <div 
                      key={proj.id}
                      className="p-4 rounded-xl border bg-slate-950/40 border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <h4 className="text-sm font-semibold text-white flex items-center justify-between">
                          <span>{proj.name}</span>
                          {proj.url && <ExternalLink className="w-3.5 h-3.5 text-slate-400" />}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                          {proj.description}
                        </p>
                      </div>
                      {proj.tech.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-slate-800/60">
                          {proj.tech.map(t => (
                            <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Connect / Socials Preview */}
            {profile.enabledSections.connect && (
              <div 
                className="p-5 rounded-2xl border text-center space-y-3"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h4 className="text-sm font-bold text-white">Let's Connect & Collaborate</h4>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {profile.socials.github && (
                    <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-white border border-slate-700">
                      GitHub
                    </span>
                  )}
                  {profile.socials.linkedin && (
                    <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#0077b5] text-white">
                      LinkedIn
                    </span>
                  )}
                  {profile.socials.portfolio && (
                    <span 
                      className="px-3 py-1 rounded-lg text-xs font-semibold text-white"
                      style={{ backgroundColor: theme.color }}
                    >
                      Portfolio
                    </span>
                  )}
                  {profile.socials.email && (
                    <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-600 text-white">
                      Email
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
