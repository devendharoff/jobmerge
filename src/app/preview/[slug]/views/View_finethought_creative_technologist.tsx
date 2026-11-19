'use client';

import React, { useState } from 'react';
import { 
  Terminal, 
  Code2, 
  Layers, 
  ExternalLink, 
  Check, 
  Copy, 
  X, 
  Monitor, 
  Cpu, 
  Play, 
  Pause,
  ArrowUpRight,
  Globe,
  Briefcase,
  User,
  Mail
} from 'lucide-react';

export default function View_finethought_creative_technologist() {
  const [activeTab, setActiveTab] = useState<'home' | 'arthur' | 'profile' | 'contact'>('home');
  const [showProfileDrawer, setShowProfileDrawer] = useState(false);
  const [showContactDrawer, setShowContactDrawer] = useState(false);
  const [isPlayingCinemagraph, setIsPlayingCinemagraph] = useState(true);
  const [activeProject, setActiveProject] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const projects = [
    {
      title: 'Arthur G',
      platform: 'WooCommerce + Next.js',
      agency: 'Latitude Group',
      tech: 'Next.js + PHP + Headless API',
      year: '2025',
      desc: 'High-end furniture brand e-commerce rebuild featuring custom product configurator, dynamic materials preview, fluid scroll animations, and headless WooCommerce architecture.',
      image: '/portfolios/finethought-creative-technologist/arthur-g.jpg',
      url: 'https://arthurg.com.au'
    },
    {
      title: 'Assembly Talent',
      platform: 'WordPress + Headless React',
      agency: 'Latitude Group',
      tech: 'React + WP REST API + Tailwind',
      year: '2024',
      desc: 'Bespoke talent representation agency directory with real-time filtering, instant media reels, and high-performance serverless deployments.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      url: '#'
    },
    {
      title: 'Monolith Design Atelier',
      platform: 'Shopify Plus + Liquid',
      agency: 'Direct Client',
      tech: 'Shopify Plus + Hydrogen + WebGL',
      year: '2024',
      desc: 'Architectural hardware and luxury fixtures web boutique with interactive 3D model inspector and global multi-currency checkout.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      url: '#'
    },
    {
      title: 'Creative Lab Victoria',
      platform: 'WebGL + Three.js',
      agency: 'Personal Research',
      tech: 'Three.js + GLSL Shaders + Audio API',
      year: '2023',
      desc: 'Experimental procedural generative audio visualizer driven by Web Audio API frequency analysis and custom GLSL vertex distortion.',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
      url: '#'
    }
  ];

  const devSkills = ['Next.js / React', 'HTML5 / SCSS', 'PHP', 'Liquid', 'JavaScript', 'TypeScript', 'WebGL / Three.js'];
  const cmsSkills = ['WordPress', 'WooCommerce', 'Sanity', 'Craft CMS', 'Shopify Plus'];
  const desSkills = ['Figma', 'Adobe XD', 'Webflow', 'Photoshop', 'Illustrator'];
  const admSkills = ['GitHub', 'Trello', 'Asana', 'Slack', 'CI/CD Pipelines'];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('nathan@finethought.com.au');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0e1117] text-[#c9d1d9] font-mono selection:bg-[#0070f3] selection:text-white antialiased flex flex-col">
      {/* Browser Tab Header */}
      <div className="bg-[#161b22] border-b border-[#30363d] px-4 pt-3 flex items-center justify-between select-none">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 text-xs rounded-t-lg border-t border-x flex items-center gap-2 transition-colors ${
              activeTab === 'home'
                ? 'bg-[#0e1117] border-[#30363d] text-white font-bold'
                : 'bg-transparent border-transparent text-[#8b949e] hover:text-[#c9d1d9]'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#4ade80]" />
            <span>//--- Fine Thought ---//</span>
          </button>

          <button
            onClick={() => { setActiveTab('arthur'); setActiveProject(0); }}
            className={`px-4 py-2 text-xs rounded-t-lg border-t border-x flex items-center gap-2 transition-colors ${
              activeTab === 'arthur'
                ? 'bg-[#0e1117] border-[#30363d] text-white font-bold'
                : 'bg-transparent border-transparent text-[#8b949e] hover:text-[#c9d1d9]'
            }`}
          >
            <Terminal className="w-3 h-3 text-[#58a6ff]" />
            <span>preview-arthur-g.tsx</span>
          </button>

          <button
            onClick={() => setShowProfileDrawer(true)}
            className="px-4 py-2 text-xs rounded-t-lg border-t border-x border-transparent text-[#8b949e] hover:text-[#c9d1d9] flex items-center gap-2"
          >
            <User className="w-3 h-3 text-[#d2a8ff]" />
            <span>profile.scope</span>
          </button>

          <button
            onClick={() => setShowContactDrawer(true)}
            className="px-4 py-2 text-xs rounded-t-lg border-t border-x border-transparent text-[#8b949e] hover:text-[#c9d1d9] flex items-center gap-2"
          >
            <Mail className="w-3 h-3 text-[#7ee787]" />
            <span>contact.sh</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-xs text-[#8b949e] pb-2">
          <span>PORT: 3001</span>
          <span>● ONLINE</span>
        </div>
      </div>

      {/* Status Notice Banner */}
      <div className="bg-[#1f242c] border-b border-[#30363d] px-6 py-2 flex items-center justify-between text-xs text-[#8b949e]">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#f0883e] animate-pulse" />
          <span className="text-[#e6edf3]">NOTICE:</span>
          <span>I am currently employed full-time and am selective with freelance engagements.</span>
        </div>
        <button 
          onClick={() => setShowContactDrawer(true)}
          className="text-[#58a6ff] hover:underline hidden md:inline-block"
        >
          Partner inquiry →
        </button>
      </div>

      {/* Main Grid View */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Persona & Technical Scope */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
          <div>
            <div className="text-xs text-[#8b949e] mb-2">// start .scope-header</div>
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-none mb-3">
              Web engineer<br />
              <span className="text-[#58a6ff]">& creative coder</span>
            </h1>

            <div className="inline-block px-2.5 py-1 rounded bg-[#161b22] border border-[#30363d] text-xs text-[#4ade80] mb-6">
              [ Fine Thought ] // Victoria, Australia
            </div>

            <p className="text-sm text-[#8b949e] leading-relaxed mb-6 font-sans">
              The creative persona of <strong className="text-white">Nathan Leigh Davis</strong> — a creative technologist & front-end web engineer based in Victoria (AU). Specialized in craft-led web architecture, custom Shopify & WooCommerce engineering, fluid micro-interactions, and headless CMS integrations.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowProfileDrawer(true)}
                className="px-4 py-2 rounded bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-bold transition-colors flex items-center gap-2"
              >
                <span>→ View profile</span>
              </button>
              <button
                onClick={() => setShowContactDrawer(true)}
                className="px-4 py-2 rounded bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-xs text-white transition-colors flex items-center gap-2"
              >
                <span>→ Contact me</span>
              </button>
            </div>
          </div>

          {/* Technical Skills Matrices */}
          <div className="space-y-6 pt-6 border-t border-[#30363d]">
            <div className="text-xs text-[#8b949e]">// start .scope-skills</div>

            <div>
              <span className="text-xs font-bold text-white block mb-2">DEV SKILLS:</span>
              <div className="flex flex-wrap gap-1.5">
                {devSkills.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 rounded text-[11px] bg-[#161b22] border border-[#30363d] text-[#79c0ff]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-white block mb-2">CMS & E-COMMERCE:</span>
              <div className="flex flex-wrap gap-1.5">
                {cmsSkills.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 rounded text-[11px] bg-[#161b22] border border-[#30363d] text-[#7ee787]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-white block mb-2">DESIGN & PROTOTYPING:</span>
              <div className="flex flex-wrap gap-1.5">
                {desSkills.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 rounded text-[11px] bg-[#161b22] border border-[#30363d] text-[#d2a8ff]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-white block mb-2">WORKFLOW & TOOLING:</span>
              <div className="flex flex-wrap gap-1.5">
                {admSkills.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 rounded text-[11px] bg-[#161b22] border border-[#30363d] text-[#ffa657]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="text-xs text-[#8b949e] pt-4">
            <span>© 2026 // Fine Thought · Nathan Leigh Davis</span>
          </div>
        </div>

        {/* Right Column: Interactive Project Preview & Cinemagraph */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <div className="text-xs text-[#8b949e] flex items-center justify-between">
            <span>// start .scope-projects</span>
            <span>[{activeProject + 1} / {projects.length}]</span>
          </div>

          {/* Featured Preview Screen */}
          <div className="relative rounded-xl border border-[#30363d] bg-[#161b22] overflow-hidden shadow-2xl flex flex-col">
            {/* Window Topbar */}
            <div className="px-4 py-2.5 bg-[#0e1117] border-b border-[#30363d] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                <span className="text-[#8b949e] ml-2 text-[11px] font-mono">
                  {projects[activeProject].title.toLowerCase().replace(/\s+/g, '-')}.prod
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-[#4ade80]">● {projects[activeProject].year}</span>
              </div>
            </div>

            {/* Project Image & Cinemagraph */}
            <div className="relative aspect-video w-full bg-black overflow-hidden group">
              <img 
                src={projects[activeProject].image} 
                alt={projects[activeProject].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1117] via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className="text-xs text-[#58a6ff] uppercase tracking-wider block font-bold">
                    {projects[activeProject].agency}
                  </span>
                  <h3 className="text-2xl font-black text-white">
                    {projects[activeProject].title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={projects[activeProject].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded bg-black/60 border border-white/20 text-white hover:bg-black transition-colors"
                    title="Visit site"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Project Meta Bar */}
            <div className="p-5 border-t border-[#30363d] space-y-3">
              <div className="flex flex-wrap items-center justify-between text-xs gap-2">
                <span className="text-white font-bold">{projects[activeProject].platform}</span>
                <span className="text-[#8b949e] font-mono">{projects[activeProject].tech}</span>
              </div>
              <p className="text-xs text-[#8b949e] font-sans leading-relaxed">
                {projects[activeProject].desc}
              </p>
            </div>
          </div>

          {/* Project Selector List */}
          <div className="space-y-2">
            <span className="text-xs text-[#8b949e] block mb-1">// select project</span>
            {projects.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setActiveProject(idx)}
                className={`w-full text-left p-3.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                  activeProject === idx
                    ? 'bg-[#1f242c] border-[#58a6ff] text-white'
                    : 'bg-[#161b22] border-[#30363d] text-[#8b949e] hover:border-[#8b949e] hover:text-[#c9d1d9]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[#58a6ff] font-bold">0{idx + 1}</span>
                  <span className="font-bold text-white">{p.title}</span>
                  <span className="hidden sm:inline text-[#8b949e]">({p.platform})</span>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-[11px] text-[#4ade80]">{p.year}</span>
                  <span>→</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Profile Drawer */}
      {showProfileDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xl h-full bg-[#161b22] border-l border-[#30363d] p-8 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#30363d]">
                <div className="text-xs text-[#8b949e]">// start .scope-profile</div>
                <button
                  onClick={() => setShowProfileDrawer(false)}
                  className="p-1 rounded text-[#8b949e] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2 className="text-3xl font-black text-white mb-2">Nathan Leigh Davis</h2>
              <span className="text-xs text-[#58a6ff] block mb-6">Creative Technologist & Front-End Engineer</span>

              <div className="space-y-4 text-xs font-sans text-[#c9d1d9] leading-relaxed">
                <p>
                  Hi, I’m Nate. For over a decade I have been operating at the intersection of graphic design, digital typography, and modern front-end engineering.
                </p>
                <p>
                  My work focuses on crafting websites with intense aesthetic fidelity, ultra-clean codebases, and seamless responsiveness. I collaborate closely with leading Australian and global design studios (including Latitude Group) to transform complex Figma design systems into living web experiences.
                </p>
                <p>
                  Core philosophy: clean semantics, zero superfluous bundle weight, hardware-accelerated scroll physics, and interfaces that feel effortless to touch.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#30363d]">
                <h3 className="text-xs font-bold text-white mb-3 font-mono">// HARDWARE & DEV ENVIRONMENT</h3>
                <ul className="text-xs space-y-2 text-[#8b949e] font-mono">
                  <li>• Apple MacBook Pro M3 Max</li>
                  <li>• Cursor / VS Code with Monokai Pro & JetBrains Mono</li>
                  <li>• Terminal: Warp / Zsh + Starship prompt</li>
                  <li>• Hosting: Vercel / Cloudflare Workers / Fly.io</li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-[#30363d] flex items-center justify-between">
              <button
                onClick={handleCopyEmail}
                className="text-xs text-[#58a6ff] hover:underline flex items-center gap-1.5"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#4ade80]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Email copied!' : 'nathan@finethought.com.au'}</span>
              </button>
              <button
                onClick={() => setShowProfileDrawer(false)}
                className="px-4 py-2 rounded bg-[#21262d] text-white text-xs border border-[#30363d]"
              >
                Close [ESC]
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Drawer */}
      {showContactDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg h-full bg-[#161b22] border-l border-[#30363d] p-8 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#30363d]">
                <div className="text-xs text-[#8b949e]">// start .scope-contact</div>
                <button
                  onClick={() => setShowContactDrawer(false)}
                  className="p-1 rounded text-[#8b949e] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2 className="text-2xl font-black text-white mb-2">Initiate Transmission</h2>
              <p className="text-xs text-[#8b949e] font-sans mb-6">
                Seeking to partner with forward-thinking design studios, creative directors, and brands on selective commissions.
              </p>

              <form 
                onSubmit={(e) => { 
                  e.preventDefault(); 
                  alert('Transmission sent. Nate will reply shortly.'); 
                  setShowContactDrawer(false); 
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs text-[#8b949e] block mb-1">// your_name</label>
                  <input required placeholder="Alex Mercer" className="w-full px-3.5 py-2.5 rounded bg-[#0e1117] border border-[#30363d] text-xs text-white focus:border-[#58a6ff] focus:outline-none" />
                </div>
                <div>
                  <label className="text-xs text-[#8b949e] block mb-1">// email_address</label>
                  <input type="email" required placeholder="alex@studio.design" className="w-full px-3.5 py-2.5 rounded bg-[#0e1117] border border-[#30363d] text-xs text-white focus:border-[#58a6ff] focus:outline-none" />
                </div>
                <div>
                  <label className="text-xs text-[#8b949e] block mb-1">// project_scope</label>
                  <textarea rows={4} required placeholder="Web engineering, headless CMS, creative coding..." className="w-full px-3.5 py-2.5 rounded bg-[#0e1117] border border-[#30363d] text-xs text-white focus:border-[#58a6ff] focus:outline-none resize-none" />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-bold transition-colors"
                >
                  ./send_message.sh →
                </button>
              </form>
            </div>

            <div className="pt-8 border-t border-[#30363d] text-xs text-[#8b949e]">
              <span>Direct: </span>
              <button onClick={handleCopyEmail} className="text-[#58a6ff] hover:underline">
                nathan@finethought.com.au
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
