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
  GitFork,
  BookOpen,
  CheckCircle2
} from 'lucide-react';
import { ReadmeProfileData, ReadmeTemplate, ReadmeTheme } from '../../types/readmeStudio';
import { generateReadmeMarkdown } from '../../utils/readmeMarkdownGenerator';
import { WaterButton } from '../ui/WaterButton';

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

  const username = profile.username || 'octocat';
  const name = profile.fullName || username;
  const isTerminal = template.id.includes('terminal') || template.category === 'open-source';

  return (
    <div 
      className="flex flex-col h-full rounded-2xl border bg-[#0d1117] overflow-hidden shadow-2xl transition-all"
      style={{ 
        borderColor: theme.border,
        boxShadow: `0 12px 40px -10px ${theme.glowColor}`
      }}
    >
      {/* Top GitHub Repository Header Bar */}
      <div 
        className="flex flex-wrap items-center justify-between px-5 py-3.5 border-b bg-[#161b22]/90 backdrop-blur-md gap-3"
        style={{ borderColor: theme.border }}
      >
        <div className="flex items-center gap-2 text-xs font-mono">
          <Github className="w-4 h-4 text-slate-400" />
          <span className="text-slate-400">{username}</span>
          <span className="text-slate-600">/</span>
          <span className="font-semibold text-white flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
            README.md
          </span>
          <span 
            className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-semibold border"
            style={{ 
              backgroundColor: theme.badgeBg, 
              color: theme.color,
              borderColor: theme.border
            }}
          >
            {template.label} • {theme.name}
          </span>
        </div>

        {/* View Switcher & Action Buttons */}
        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800">
            <WaterButton
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'preview'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview</span>
            </WaterButton>
            <WaterButton
              onClick={() => setActiveTab('markdown')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'markdown'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Raw .md</span>
            </WaterButton>
          </div>

          <WaterButton
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              copied 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700 hover:border-slate-600'
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </WaterButton>

          <WaterButton
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white shadow-md transition-all hover:brightness-110"
            style={{ 
              backgroundColor: theme.color,
              boxShadow: `0 4px 14px ${theme.glowColor}`
            }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </WaterButton>
        </div>
      </div>

      {/* Main Preview Container */}
      <div 
        className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar" 
        style={{ backgroundColor: theme.bgDark }}
      >
        {activeTab === 'markdown' ? (
          <div className="relative font-mono text-xs">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800 text-slate-500 text-[11px]">
              <span>Lines: {markdownContent.split('\n').length} | Characters: {markdownContent.length}</span>
              <span>Markdown GFM formatted</span>
            </div>
            <pre className="p-5 rounded-xl bg-[#090d13] border border-slate-800/80 text-slate-300 leading-relaxed overflow-x-auto whitespace-pre-wrap selection:bg-indigo-500 selection:text-white">
              <code>{markdownContent}</code>
            </pre>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
            {/* 1. Header Banner & Identity Stage */}
            {profile.enabledSections.header && (
              <div className="space-y-4">
                {isTerminal ? (
                  <div 
                    className="p-5 rounded-2xl border font-mono text-xs space-y-2 shadow-lg"
                    style={{ backgroundColor: theme.cardBg, borderColor: theme.border, color: theme.color }}
                  >
                    <div className="flex items-center gap-2 text-slate-500 pb-2 border-b border-slate-800/80">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                      <span className="ml-2 text-slate-400">~/terminal — bash — 80x24</span>
                    </div>
                    <p><span className="text-emerald-400">$</span> whoami</p>
                    <p className="text-white font-bold text-base"># &gt; {name} ({profile.title || 'Software Engineer'})</p>
                    <p className="text-slate-400"># &gt; Location: {profile.location || 'Remote'} · Repos: {profile.totalRepos || 0} · Stars: {profile.totalStars || 0}</p>
                  </div>
                ) : (
                  <div 
                    className="relative p-6 sm:p-8 rounded-3xl border text-center overflow-hidden shadow-xl"
                    style={{ 
                      backgroundColor: theme.cardBg, 
                      borderColor: theme.border,
                      boxShadow: `0 8px 30px -5px ${theme.glowColor}`
                    }}
                  >
                    {/* Glowing background ambient gradient */}
                    <div 
                      className="absolute inset-0 opacity-15 pointer-events-none"
                      style={{ 
                        background: `radial-gradient(circle at 50% 30%, ${theme.color}, transparent 70%)` 
                      }}
                    />

                    {/* Avatar with theme ring */}
                    <div className="relative inline-block mb-3.5">
                      <div 
                        className="p-1 rounded-full border-2 transition-all shadow-lg"
                        style={{ borderColor: theme.color }}
                      >
                        <img 
                          src={profile.avatarUrl || `https://github.com/${username}.png`} 
                          alt={name} 
                          className="w-24 h-24 rounded-full object-cover bg-slate-800"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://github.com/octocat.png';
                          }}
                        />
                      </div>
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-1.5">
                      {name}
                    </h1>
                    <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: theme.color }}>
                      {profile.title || 'Full-Stack Software Engineer & Open Source Creator'}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400 mt-2.5">
                      {profile.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" /> {profile.location}
                        </span>
                      )}
                      {profile.company && (
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5 text-slate-500" /> {profile.company}
                        </span>
                      )}
                    </div>

                    {/* GitSkins Signature 4-Box Telemetry Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-6 pt-5 border-t border-slate-800/80">
                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/70">
                        <div className="text-lg font-black text-white">{(profile.followers || 0).toLocaleString()}</div>
                        <div className="text-[11px] font-medium text-slate-400">Followers</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/70">
                        <div className="text-lg font-black text-white">{(profile.totalRepos || 0).toLocaleString()}</div>
                        <div className="text-[11px] font-medium text-slate-400">Repositories</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/70">
                        <div className="text-lg font-black text-white" style={{ color: theme.color }}>
                          {(profile.totalStars || 0).toLocaleString()}
                        </div>
                        <div className="text-[11px] font-medium text-slate-400">Stars</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/70">
                        <div className="text-lg font-black text-emerald-400">
                          {(profile.totalContributions || 0).toLocaleString()}
                        </div>
                        <div className="text-[11px] font-medium text-slate-400">Contributions</div>
                      </div>
                    </div>

                    {/* Language distribution bar if available */}
                    {profile.languages && profile.languages.length > 0 && (
                      <div className="mt-5 space-y-2 text-left">
                        <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                          <span>Primary Languages</span>
                          <span>{profile.languages.length} tracked</span>
                        </div>
                        <div className="h-2 w-full rounded-full overflow-hidden flex bg-slate-900 border border-slate-800">
                          {profile.languages.map(lang => (
                            <div 
                              key={lang.name}
                              style={{ 
                                width: `${lang.percentage}%`,
                                backgroundColor: lang.color || theme.color 
                              }}
                              title={`${lang.name}: ${lang.percentage}%`}
                            />
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-3 pt-1">
                          {profile.languages.slice(0, 5).map(lang => (
                            <span key={lang.name} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color || theme.color }} />
                              <span>{lang.name}</span>
                              <span className="text-slate-500 font-mono text-[10px]">{lang.percentage}%</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 2. About Me Section */}
            {profile.enabledSections.about && (
              <div 
                className="p-6 rounded-2xl border space-y-3.5 shadow-md"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                    About Me
                  </h3>
                </div>

                {profile.bio && (
                  <p className="text-sm text-slate-300 leading-relaxed italic border-l-2 pl-3 py-1" style={{ borderColor: theme.color }}>
                    "{profile.bio}"
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 pt-1">
                  {profile.currentFocus && (
                    <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800">
                      <span className="text-[10px] uppercase font-mono text-slate-500 block">Current Focus</span>
                      <strong className="text-white text-xs">{profile.currentFocus}</strong>
                    </div>
                  )}
                  {profile.learning && (
                    <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800">
                      <span className="text-[10px] uppercase font-mono text-slate-500 block">Currently Exploring</span>
                      <strong className="text-white text-xs">{profile.learning}</strong>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 3. Tech Stack & Proficiencies Badges */}
            {profile.enabledSections.skills && profile.skills.length > 0 && (
              <div 
                className="p-6 rounded-2xl border space-y-4 shadow-md"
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
                      className="inline-flex items-center px-3.5 py-1.5 rounded-xl text-xs font-bold text-white border shadow-sm transition-all hover:scale-105"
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

            {/* 4. GitHub Telemetry Cards */}
            {profile.enabledSections.stats && (
              <div 
                className="p-6 rounded-2xl border space-y-4 shadow-md"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                  GitHub Telemetry & Activity
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl border bg-slate-950/60 border-slate-800 text-center space-y-1">
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Stats Telemetry</span>
                    <div className="text-2xl font-black text-white">A+ Rank</div>
                    <p className="text-xs" style={{ color: theme.color }}>Live sync with @{username}</p>
                  </div>
                  <div className="p-4 rounded-xl border bg-slate-950/60 border-slate-800 text-center space-y-1">
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Commit Streak</span>
                    <div className="text-2xl font-black" style={{ color: theme.color }}>🔥 Active</div>
                    <p className="text-xs text-slate-400">Continuous velocity</p>
                  </div>
                  <div className="p-4 rounded-xl border bg-slate-950/60 border-slate-800 text-center space-y-1">
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Top Languages</span>
                    <div className="text-sm text-slate-200 font-semibold pt-1">
                      {profile.languages?.slice(0, 3).map(l => l.name).join(' · ') || 'TypeScript · Python · C'}
                    </div>
                  </div>
                </div>

                {/* Contribution graph simulation matrix */}
                <div className="p-4 rounded-xl border bg-slate-950/60 border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>Contribution Graph Velocity</span>
                    <span className="text-emerald-400 font-bold">{profile.totalContributions || 0} commits / year</span>
                  </div>
                  <div className="h-10 flex items-end justify-between gap-1 pt-1">
                    {[30, 60, 45, 80, 55, 90, 75, 100, 65, 85, 70, 95, 40, 60, 85, 100].map((h, i) => (
                      <div 
                        key={i} 
                        className="flex-1 rounded-t transition-all hover:opacity-100"
                        style={{ 
                          height: `${h}%`, 
                          backgroundColor: theme.color, 
                          opacity: 0.35 + (h / 160) 
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 5. Featured / Pinned Projects */}
            {profile.enabledSections.projects && profile.projects.length > 0 && (
              <div 
                className="p-6 rounded-2xl border space-y-4 shadow-md"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                  Featured & Pinned Repositories
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                  {profile.projects.map(proj => (
                    <div 
                      key={proj.id}
                      className="p-4 rounded-xl border bg-slate-950/60 border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                            <span>{proj.name}</span>
                          </h4>
                          {proj.url && (
                            <a 
                              href={proj.url} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="text-slate-500 hover:text-white transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                          {proj.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                        <div className="flex items-center gap-3">
                          {proj.stars !== undefined && (
                            <span className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-amber-400" />
                              <span>{proj.stars.toLocaleString()}</span>
                            </span>
                          )}
                          {proj.language && (
                            <span className="flex items-center gap-1 text-slate-300">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }} />
                              <span>{proj.language}</span>
                            </span>
                          )}
                        </div>
                        {proj.tech.length > 0 && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                            {proj.tech[0]}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Architecture Diagram */}
            {profile.enabledSections.architecture && profile.architectureDiagram?.enabled && (
              <div 
                className="p-6 rounded-2xl border space-y-3 shadow-md"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.color }}></span>
                  System Architecture: {profile.architectureDiagram.repoName}
                </h3>
                {profile.architectureDiagram.explanation && (
                  <p className="text-xs text-slate-400">
                    {profile.architectureDiagram.explanation}
                  </p>
                )}
                <div className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-slate-300 border border-slate-800 overflow-x-auto whitespace-pre">
                  <code>{profile.architectureDiagram.mermaidSyntax}</code>
                </div>
              </div>
            )}

            {/* 7. Connect & Socials */}
            {profile.enabledSections.connect && (
              <div 
                className="p-6 rounded-2xl border text-center space-y-3 shadow-md"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
              >
                <h4 className="text-sm font-bold text-white">Let's Connect & Collaborate</h4>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  {profile.socials.github && (
                    <span className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-white border border-slate-700">
                      GitHub
                    </span>
                  )}
                  {profile.socials.linkedin && (
                    <span className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#0077b5] text-white">
                      LinkedIn
                    </span>
                  )}
                  {profile.socials.portfolio && (
                    <span 
                      className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white"
                      style={{ backgroundColor: theme.color }}
                    >
                      Portfolio
                    </span>
                  )}
                  {profile.socials.email && (
                    <span className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white">
                      Email
                    </span>
                  )}
                </div>
                <div className="pt-2 text-[11px] text-slate-500">
                  Crafted with JobMerge README Studio • Skin: <strong style={{ color: theme.color }}>{theme.name}</strong> • Template: <strong className="text-slate-300">{template.label}</strong>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
