'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Check, 
  ChevronDown, 
  Flame, 
  Zap, 
  ShieldAlert, 
  Clock, 
  Calendar, 
  Mail, 
  ExternalLink, 
  Compass,
  Award,
  TrendingUp,
  Target,
  FileText,
  Volume2,
  VolumeX
} from 'lucide-react';

export default function View_honey_growth_portfolio() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [sprintStep, setSprintStep] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('hello@withhoney.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const poolRules = [
    { num: '01', rule: 'HAVE A POINT OF VIEW.', desc: 'Lukewarm opinions build lukewarm brands. Stand for something polarizing.' },
    { num: '02', rule: 'TAKE NO PRISONERS.', desc: 'Compete to dominate, not just to participate in industry roll calls.' },
    { num: '03', rule: "IF YOU CAN'T BE ORIGINAL, BE BETTER THAN ORIGINAL.", desc: 'Execution and taste trump raw novelty nine days out of ten.' },
    { num: '04', rule: "DON'T TAKE NO SHIT.", desc: 'Guard the integrity of the work fiercely. Say no to committees.' },
    { num: '05', rule: 'GREATNESS IS GOOD COMPOUNDED OVER TIME.', desc: 'Relentless two-week sprints create unstoppable momentum.' },
    { num: '06', rule: 'CHARGE A LOT BUT GIVE THEM MORE THAN THEY PAY FOR.', desc: 'Outrageous value creates lifelong brand zealots.' },
    { num: '07', rule: "IT'S NOT CREATIVE UNLESS YOU DO SOMETHING THAT SCARES YOU.", desc: 'Comfort zones are where enterprise campaigns go to die.' },
    { num: '08', rule: "IF YOU AREN'T PISSING SOMEONE OFF, YOU'RE DOING IT WRONG.", desc: 'Safe work is invisible work. Make the timid clutch their pearls.' },
    { num: '09', rule: 'ALL CRITICISMS MUST BE ACCOMPANIED BY SUGGESTIONS.', desc: 'Tearing things down is cheap. Propose the better architecture.' },
    { num: '10', rule: "BE YOUR CLIENT'S MOST LOYAL CUSTOMER.", desc: 'We only take on products we genuinely use and obsess over.' },
    { num: '11', rule: 'TAKE YOUR WORK SERIOUSLY, YOURSELF LESS SO.', desc: 'Ego is poison. Craft is sacred.' },
    { num: '12', rule: "NEVER ADVERTISE ANYTHING YOU WOULDN'T WANT YOUR KID TO BUY.", desc: 'Ethics and swagger are not mutually exclusive.' },
    { num: '13', rule: "THERE'S POETRY IN EVERYTHING, FIND IT.", desc: 'From backend logs to checkout buttons, elevate the mundane.' },
    { num: '14', rule: 'DRESS BETTER THAN YOUR COMPETITION.', desc: 'Aesthetic discipline in your software signals discipline in everything.' },
    { num: '15', rule: 'INTERESTING PEOPLE ARE INTERESTED.', desc: 'Stay insatiably curious about culture, history, and human desire.' },
  ];

  const sprintPhases = [
    { phase: 'Phase 01', name: 'The Rendezvous', desc: 'Every other Friday we convene to review previous sprint metrics, dissect conversion bottlenecks, and lock down the next high-leverage objective.' },
    { phase: 'Phase 02', name: 'The Silence', desc: 'No check-in fatigue or death-by-Slack. We retreat into subterranean focus mode, engineering the design systems, copy, and growth loops.' },
    { phase: 'Phase 03', name: 'The Exhibition', desc: 'We unveil interactive, live production builds—not static PowerPoint mockups. Real software, tested and benchmarked.' },
    { phase: 'Phase 04', name: 'The Alterations & Ship', desc: 'Laser precision polish, final performance audits, and immediate deployment into your production stack.' },
  ];

  const faqs = [
    {
      q: 'How much we talking?',
      a: 'Price can vary between the cost of a luxury trip to Tahiti and a Rolls Royce Ghost depending entirely on scope and velocity requirements. You pay your tab in three clean installments: Day One, Day Thirty, and Day Sixty. We deliver outrageous work and we expect to be paid accordingly and promptly.'
    },
    {
      q: 'Do you do one-off projects?',
      a: 'Only if they make us weak in the knees. If a project has the potential to redefine an industry or set a global standard, our doors are open.'
    },
    {
      q: 'Why wouldn’t this be a fit?',
      a: 'We don’t work well with enterprises with no backbones, bureaucratic approval committees of fourteen people, or anyone looking for A5 Wagyu for the price of a drive-thru burger.'
    },
    {
      q: 'Why two-week sprints instead of annual retainers?',
      a: 'Annual agency contracts incentivize laziness and billable hour padding. Two-week sprints hold our feet to the fire and deliver tangible, deployable assets every fourteen days without fail.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#07090e] text-[#F3F4F6] selection:bg-[#E5A93C] selection:text-black font-sans antialiased overflow-x-hidden">
      {/* Top Ambient Glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-[#E5A93C]/10 via-transparent to-transparent blur-[120px] pointer-events-none -z-10" />

      {/* Navigation */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#07090e]/80 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black tracking-tight text-white flex items-center">
              honey<span className="text-[#E5A93C] ml-0.5 font-serif text-3xl leading-none">—</span>
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase tracking-widest bg-[#E5A93C]/10 text-[#E5A93C] border border-[#E5A93C]/20">
              Growth Wing
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-widest uppercase text-zinc-400">
            <a href="#about" className="hover:text-[#E5A93C] transition-colors">About</a>
            <a href="#services" className="hover:text-[#E5A93C] transition-colors">Services</a>
            <a href="#process" className="hover:text-[#E5A93C] transition-colors">Process</a>
            <a href="#philosophy" className="hover:text-[#E5A93C] transition-colors">Philosophy</a>
            <a href="#rules" className="hover:text-[#E5A93C] transition-colors">Pool Rules</a>
            <a href="#faq" className="hover:text-[#E5A93C] transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Mute ambient audio" : "Enable ambient audio"}
              className="p-2 rounded-full border border-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#E5A93C]" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setModalOpen(true)}
              className="relative group px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-widest font-bold bg-[#E5A93C] text-black hover:bg-[#ffbe4d] transition-all transform active:scale-95 shadow-[0_0_25px_rgba(229,169,60,0.3)] hover:shadow-[0_0_35px_rgba(229,169,60,0.5)]"
            >
              Hire Us
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pt-16 sm:pt-24 pb-32">
        {/* Chapter 01: Hero */}
        <section id="about" className="relative mb-36">
          <div className="flex items-center gap-2 mb-6 text-xs font-mono text-[#E5A93C] tracking-widest uppercase">
            <span>[ 01 / 09 ]</span>
            <span className="w-8 h-[1px] bg-[#E5A93C]/40" />
            <span>Escape Velocity</span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[104px] font-black tracking-tight leading-[0.92] text-white uppercase max-w-5xl mb-10">
            Move like a <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
              startup
            </span>{' '}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5A93C] via-[#FFD066] to-[#E5A93C] font-serif italic normal-case font-normal">
              even if you aren't one.
            </span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 border-t border-white/[0.08]">
            <div className="lg:col-span-4">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-2">Partners in Crime</span>
              <p className="text-sm font-mono text-zinc-400 uppercase leading-relaxed">
                A hyper-nimble, fully-embedded design and growth wing that challenges enterprises to build, market, and innovate at the speed and tenacity of a startup.
              </p>
            </div>
            <div className="lg:col-span-8 flex flex-col justify-between">
              <p className="text-xl sm:text-2xl text-zinc-300 font-light leading-relaxed max-w-2xl mb-8">
                Something is lost when startups make the transition to enterprise. What they gain in capital and headcount, they lose in creativity, agility, and chutzpah. Honey exists to inject that feral startup energy directly into your brand.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setModalOpen(true)}
                  className="px-6 py-3.5 rounded-full bg-white text-black font-bold text-sm tracking-wide flex items-center gap-2 hover:bg-zinc-200 transition-colors"
                >
                  <span>Start a 2-Week Sprint</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={copyEmail}
                  className="px-6 py-3.5 rounded-full border border-white/20 text-white font-mono text-xs uppercase tracking-wider hover:border-white/50 transition-colors flex items-center gap-2"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Mail className="w-4 h-4 text-zinc-400" />}
                  <span>{copiedEmail ? 'Email Copied' : 'hello@withhoney.com'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Client Logos / Enterprise Clout */}
          <div className="mt-20 pt-10 border-t border-white/[0.06]">
            <span className="text-[11px] font-mono tracking-widest uppercase text-zinc-500 block mb-6">
              Battle-Tested With Billion-Dollar Enterprises & Disruptors
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {['STRIPE', 'AIRBNB', 'NIKE LABS', 'VERCEL', 'PRADA GROUP', 'HYPERION'].map((brand, i) => (
                <div key={i} className="text-center font-mono font-bold tracking-widest text-sm text-zinc-400 border border-white/5 py-4 rounded-xl bg-white/[0.02]">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chapter 02: Services */}
        <section id="services" className="mb-36">
          <div className="flex items-center gap-2 mb-6 text-xs font-mono text-[#E5A93C] tracking-widest uppercase">
            <span>[ 02 / 09 ]</span>
            <span className="w-8 h-[1px] bg-[#E5A93C]/40" />
            <span>Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6 max-w-4xl">
            We write, design, and build for billion dollar brands.
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl mb-12">
            Landing pages that make your customers weak in the knees. Design worthy of a museum wall. Copy that reads like poetry and sells like Ogilvy. UX/UI as sticky as hot tar in North Carolina. Paid ads that sell like a Florida snow cone vendor on the hottest day of July.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Brand Strategy', desc: 'Category-defining narratives, product architecture, and repositioning plays that leave competitors flat-footed.' },
              { title: 'High-Velocity Campaigns', desc: 'Multi-touch advertising engines that give Don Draper a run for his money. Viral, memorable, and ruthlessly calculated.' },
              { title: 'Provocative Copywriting', desc: 'Copy that sells without the corporate robotic mush. Words that trigger visceral emotion and direct transaction.' },
              { title: 'Art & Creative Direction', desc: 'Bespoke visual identities, custom typography, cinematic 3D renders, and editorial guidelines that command respect.' },
              { title: 'Next-Gen Web Architecture', desc: 'Ultra-fast Next.js / Tailwind platforms tuned for 100/100 Core Web Vitals, fluid micro-interactions, and conversion.' },
              { title: 'Growth & Monetization Loops', desc: 'Paid acquisition funnels, checkout optimization, and retention mechanics that turn one-time buyers into zealots.' },
            ].map((s, idx) => (
              <div 
                key={idx}
                className="group relative p-8 rounded-2xl bg-zinc-900/40 border border-white/[0.07] hover:border-[#E5A93C]/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-xs font-mono text-[#E5A93C] mb-4">0{idx + 1} //</div>
                <h3 className="text-xl font-bold uppercase text-white mb-3 group-hover:text-[#E5A93C] transition-colors">
                  {s.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Chapter 03: Process (Easy as 1, 2, 3) */}
        <section id="process" className="mb-36">
          <div className="flex items-center gap-2 mb-6 text-xs font-mono text-[#E5A93C] tracking-widest uppercase">
            <span>[ 03 / 09 ]</span>
            <span className="w-8 h-[1px] bg-[#E5A93C]/40" />
            <span>Sprint Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4">
            It’s not a deal with the devil.
          </h2>
          <p className="text-sm font-mono text-zinc-400 mb-12">
            (Our process is as straightforward as 1… 2… 3…)
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-4xl font-black font-serif italic text-[#E5A93C] mb-4 block">1.</span>
                <h3 className="text-2xl font-bold uppercase text-white mb-4">One Problem</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  We don’t solve ten problems poorly. We overwhelm the single biggest wolf threatening your market share with disproportionate creative force.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 text-xs font-mono text-zinc-500">
                SCOPE LOCK // 100% FOCUS
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-b from-[#E5A93C]/10 to-transparent border border-[#E5A93C]/30 flex flex-col justify-between shadow-[0_0_30px_rgba(229,169,60,0.1)]">
              <div>
                <span className="text-4xl font-black font-serif italic text-[#E5A93C] mb-4 block">2.</span>
                <h3 className="text-2xl font-bold uppercase text-white mb-4">Two Weeks</h3>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  We work in fourteen-day sprints. We move at the speed of a jackrabbit in moon boots, giving us ample room to engineer magic and ship real results.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#E5A93C]/20 text-xs font-mono text-[#E5A93C]">
                FERAL VELOCITY // SHIP RAPIDLY
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-4xl font-black font-serif italic text-[#E5A93C] mb-4 block">3.</span>
                <h3 className="text-2xl font-bold uppercase text-white mb-4">Three Months</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  No 12-month handcuffs. We ask for a simple 90-day engagement. We are confident you’ll be so overwhelmed with value, you’ll re-up quarter after quarter.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 text-xs font-mono text-zinc-500">
                QUARTERLY RE-UP // ZERO LOCK-IN
              </div>
            </div>
          </div>

          {/* Interactive 4-Phase Sprint Selector */}
          <div className="mt-16 p-8 rounded-2xl bg-black/60 border border-white/10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#E5A93C] block mb-6">
              The 14-Day Cycle In Detail
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {sprintPhases.map((sp, idx) => (
                <button
                  key={idx}
                  onClick={() => setSprintStep(idx)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    sprintStep === idx
                      ? 'bg-[#E5A93C]/10 border-[#E5A93C] text-white'
                      : 'bg-zinc-900/40 border-white/5 text-zinc-400 hover:border-white/20'
                  }`}
                >
                  <span className="text-[10px] font-mono uppercase block text-[#E5A93C]">{sp.phase}</span>
                  <span className="text-sm font-bold block">{sp.name}</span>
                </button>
              ))}
            </div>
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-xs font-mono text-[#E5A93C] uppercase block mb-1">
                {sprintPhases[sprintStep].phase} // {sprintPhases[sprintStep].name}
              </span>
              <p className="text-base text-zinc-300 leading-relaxed">
                {sprintPhases[sprintStep].desc}
              </p>
            </div>
          </div>
        </section>

        {/* Chapter 04: Philosophy */}
        <section id="philosophy" className="mb-36">
          <div className="flex items-center gap-2 mb-6 text-xs font-mono text-[#E5A93C] tracking-widest uppercase">
            <span>[ 04 / 09 ]</span>
            <span className="w-8 h-[1px] bg-[#E5A93C]/40" />
            <span>The Thesis</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-6 leading-tight">
                Goliath meet David.<br />
                David meet Goliath.
              </h2>
              <p className="text-zinc-300 text-lg leading-relaxed mb-6">
                We’ve always wondered what would happen if David and Goliath set aside their differences and got into business together. Our hunch is they’d make a hell of a lot of money.
              </p>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                Agencies romance you like a rising Hollywood starlet. Rolling out the red carpet with grand promises of global adoration and 22-minute standing ovations. As the ink dries, effort evaporates into thin air. You spend weeks treading through "R&D" hell while budgets die on the vine. We built Honey as the antidote to agency bureaucracy.
              </p>
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-white/10 font-mono text-xs text-[#E5A93C]">
                “It’s not creative unless it sells.” — David Ogilvy
              </div>
            </div>

            <div className="relative p-10 rounded-3xl bg-gradient-to-br from-zinc-900 to-black border border-white/10 flex flex-col justify-center min-h-[400px]">
              <div className="text-8xl font-serif italic text-white/5 absolute top-6 right-8 select-none">
                Honey
              </div>
              <span className="text-xs font-mono text-[#E5A93C] tracking-widest uppercase mb-4">The Law of the Jungle</span>
              <h3 className="text-3xl font-black text-white uppercase mb-4">
                Sell Beautifully.
              </h3>
              <p className="text-zinc-300 text-base leading-relaxed mb-6">
                Every piece of work we produce is built like a Ferrari. It’s engineered with the sole intention to win. It just so happens to look gorgeous too. We move like a jaguar that hasn’t eaten in days—that smells blood.
              </p>
              <div className="flex items-center gap-3 text-xs font-mono text-zinc-500">
                <Flame className="w-4 h-4 text-[#E5A93C]" />
                <span>RELENTLESS EXECUTION // PROLIFIC OUTPUT</span>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 07: The 15 Pool Rules */}
        <section id="rules" className="mb-36">
          <div className="flex items-center gap-2 mb-6 text-xs font-mono text-[#E5A93C] tracking-widest uppercase">
            <span>[ 07 / 09 ]</span>
            <span className="w-8 h-[1px] bg-[#E5A93C]/40" />
            <span>Ethos & Code</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white mb-4">
            The Honey Pool Rules
          </h2>
          <p className="text-zinc-400 text-sm max-w-2xl mb-12">
            At every public pool, you can find a sun-faded sign with rules to keep things from getting out of hand. These are our 15 non-negotiable rules for creating iconic work:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {poolRules.map((rule, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-xl bg-zinc-900/30 border border-white/[0.06] hover:border-[#E5A93C]/40 transition-all hover:bg-zinc-900/50"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-[#E5A93C]">{rule.num}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
                </div>
                <h3 className="text-sm font-black uppercase text-white tracking-wide mb-2">
                  {rule.rule}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Chapter 08: Story of Greek Fire */}
        <section className="mb-36 p-8 sm:p-14 rounded-3xl bg-gradient-to-br from-zinc-900/80 via-[#0a0d16] to-[#07090e] border border-white/10 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-6 text-xs font-mono text-[#E5A93C] tracking-widest uppercase">
            <span>[ 08 / 09 ]</span>
            <span className="w-8 h-[1px] bg-[#E5A93C]/40" />
            <span>The Legend</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
            Kill Them With Sweetness.
          </h2>

          <div className="max-w-3xl space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            <p>
              In 678 AD, a Saracen Fleet of over 100 warships set sail for the storied walls of Constantinople. Upon arrival, they were greeted by a dozen pitiful looking watercrafts making up the Byzantine Navy.
            </p>
            <p>
              By the time the fleet caught the sun glinting off the bronze tubes on the prows of the Byzantine vessels, it was too late. Thousands of gallons of molten fire sprang atop the fleet, engulfing their ships in a fiery hellscape. It was no ordinary fire—it was wet fire that spread along the ocean's surface and adhered to wood like glue. History received its first glimpse of Byzantine secret weapon: <span className="text-[#E5A93C] font-semibold">Greek Fire</span>.
            </p>
            <p className="text-zinc-400 italic">
              Throughout history, historians agreed on a few ingredients: sulfur, quicklime, petroleum... and Honey. When you work with us, you wield an unfair technological and creative advantage your competitors cannot decode.
            </p>
          </div>
        </section>

        {/* Chapter 09: FAQ */}
        <section id="faq" className="mb-36">
          <div className="flex items-center gap-2 mb-6 text-xs font-mono text-[#E5A93C] tracking-widest uppercase">
            <span>[ 09 / 09 ]</span>
            <span className="w-8 h-[1px] bg-[#E5A93C]/40" />
            <span>Clarity</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-10">
            You’ve got questions. We’ve got answers.
          </h2>

          <div className="space-y-4 max-w-3xl">
            {faqs.map((f, idx) => (
              <div 
                key={idx}
                className="border border-white/10 rounded-2xl overflow-hidden bg-zinc-900/20"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between text-base sm:text-lg font-bold text-white hover:text-[#E5A93C] transition-colors"
                >
                  <span>{f.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${activeFaq === idx ? 'rotate-180 text-[#E5A93C]' : 'text-zinc-500'}`} />
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-6 text-zinc-300 text-sm leading-relaxed border-t border-white/[0.04] pt-4">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Closing Banner */}
        <section className="text-center py-20 px-6 rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 relative">
          <span className="text-xs font-mono uppercase tracking-widest text-[#E5A93C] block mb-4">
            Where Do I Sign?
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white mb-6">
            Ready to move like a startup?
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-base mb-8">
            Tell us the biggest wolf plaguing your enterprise. We will schedule a 20-minute rendezvous, scope the target, and deploy within 7 days.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#E5A93C] text-black font-black uppercase tracking-widest text-sm hover:bg-[#ffc859] transition-all shadow-[0_0_30px_rgba(229,169,60,0.3)] hover:scale-105"
            >
              Hire Us Immediately
            </button>
            <button
              onClick={copyEmail}
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 text-white font-mono uppercase text-xs tracking-wider hover:border-white transition-colors"
            >
              {copiedEmail ? 'Email Copied!' : 'hello@withhoney.com'}
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] py-12 px-6 bg-[#05070a]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold">honey—</span>
            <span>© 2026 Honey Growth Studio. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter / X</a>
            <button onClick={copyEmail} className="hover:text-white transition-colors">hello@withhoney.com</button>
          </div>
        </div>
      </footer>

      {/* Hire Us Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg p-8 rounded-3xl bg-[#0c0f17] border border-[#E5A93C]/30 text-white shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white font-mono text-sm"
            >
              ✕ [ESC]
            </button>
            <span className="text-xs font-mono uppercase tracking-widest text-[#E5A93C] block mb-2">The Rendezvous</span>
            <h3 className="text-2xl font-black uppercase mb-4">Request a 2-Week Sprint</h3>
            <p className="text-sm text-zinc-400 mb-6">
              Share your details and the challenge at hand. We review sprint capacity every 48 hours.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Sprint request received! We will be in touch within 24 hours.'); setModalOpen(false); }} className="space-y-4">
              <div>
                <label className="text-[11px] font-mono text-zinc-400 uppercase block mb-1">Your Name</label>
                <input required placeholder="Elon, Satya, Jensen" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-sm focus:border-[#E5A93C] focus:outline-none" />
              </div>
              <div>
                <label className="text-[11px] font-mono text-zinc-400 uppercase block mb-1">Company / Enterprise</label>
                <input required placeholder="Acme Corp" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-sm focus:border-[#E5A93C] focus:outline-none" />
              </div>
              <div>
                <label className="text-[11px] font-mono text-zinc-400 uppercase block mb-1">Work Email</label>
                <input type="email" required placeholder="name@enterprise.com" className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-sm focus:border-[#E5A93C] focus:outline-none" />
              </div>
              <div>
                <label className="text-[11px] font-mono text-zinc-400 uppercase block mb-1">The Problem to Overwhelm</label>
                <textarea rows={3} required placeholder="Conversion drop-off, brand repositioning, new product launch..." className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 text-sm focus:border-[#E5A93C] focus:outline-none resize-none" />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#E5A93C] text-black font-black uppercase text-xs tracking-widest hover:bg-[#ffc859] transition-colors"
              >
                Submit Sprint Brief →
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
