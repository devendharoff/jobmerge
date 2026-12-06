import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Zap, ArrowRight, FileText, Compass, Star, BarChart3,
  X, Bot, Code2, Sparkles, CheckCircle2, Map, Briefcase, Bookmark
} from 'lucide-react';
import { UserProfile } from '../../types';
import { WaterButton } from '../ui/WaterButton';

interface UnifiedDashboardHubProps {
  userProfile: UserProfile;
  onNavigateToResumeStudio: () => void;
  onNavigateToAutoApply: () => void;
  onNavigateToRoadmap: () => void;
  onNavigateToPortfolios?: () => void;
  onNavigateToProfile?: () => void;
  onNavigateToSaved?: () => void;
  onNavigateToScoreChecker?: () => void;
  onNavigateToReadmeStudio?: () => void;
  onOpenPricing?: () => void;
}

function computeProfileCompleteness(profile: UserProfile): number {
  if (typeof profile.profileCompleteness === 'number' && profile.profileCompleteness > 0) {
    return profile.profileCompleteness;
  }
  let score = 30;
  if (profile.name && profile.name.trim() !== '' && profile.name !== 'Candidate') score += 15;
  if (profile.role && profile.role.trim() !== '') score += 15;
  if (profile.skills && profile.skills.length >= 3) score += 15;
  if (profile.skills && profile.skills.length >= 6) score += 10;
  if (profile.resumeText && profile.resumeText.length > 50) score += 15;
  return Math.min(100, Math.max(30, score));
}

export default function UnifiedDashboardHub({
  userProfile,
  onNavigateToResumeStudio,
  onNavigateToAutoApply,
  onNavigateToRoadmap,
  onNavigateToPortfolios,
  onNavigateToProfile,
  onNavigateToSaved,
  onNavigateToScoreChecker,
  onNavigateToReadmeStudio,
  onOpenPricing
}: UnifiedDashboardHubProps) {
  const [isViewAllModalOpen, setIsViewAllModalOpen] = useState(false);

  const firstName = useMemo(() => {
    if (!userProfile?.name) return 'Devender';
    const trimmed = userProfile.name.trim();
    if (!trimmed || trimmed === 'Candidate') return 'Devender';
    return trimmed.split(' ')[0];
  }, [userProfile?.name]);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'GOOD MORNING';
    if (hour >= 12 && hour < 17) return 'GOOD AFTERNOON';
    if (hour >= 17 && hour < 21) return 'GOOD EVENING';
    return 'WELCOME BACK';
  }, []);

  const completionPercentage = useMemo(() => {
    return computeProfileCompleteness(userProfile);
  }, [userProfile]);

  const progressMetrics = useMemo(() => {
    let savedJobs = 0;
    let roadmapsViewed = 0;
    let jobsExplored = 0;
    try {
      if (typeof window !== 'undefined') {
        const savedRaw = localStorage.getItem('jobmerge_saved_jobs');
        if (savedRaw) {
          const parsed = JSON.parse(savedRaw);
          if (Array.isArray(parsed)) savedJobs = parsed.length;
        }
        const roadmapRaw = localStorage.getItem('jobmerge_viewed_roadmaps');
        if (roadmapRaw) {
          const parsed = JSON.parse(roadmapRaw);
          if (Array.isArray(parsed)) roadmapsViewed = parsed.length;
        }
        const appliedRaw = localStorage.getItem('jobmerge_applied_jobs');
        if (appliedRaw) {
          const parsed = JSON.parse(appliedRaw);
          if (Array.isArray(parsed)) jobsExplored = parsed.length;
        }
      }
    } catch (_) {}
    return {
      jobsExplored: jobsExplored > 0 ? `${jobsExplored}+` : '0',
      savedJobs,
      roadmapsViewed
    };
  }, []);

  const ringSize = 92;
  const strokeWidth = 8;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionPercentage / 100) * circumference;

  const studioCards = [
    {
      num: '01',
      tag: 'RESUME STUDIO',
      title: 'ATS-SAFE RESUME BUILDER',
      desc: 'Parser-tested single-column templates with instant AI bullet tailoring.',
      icon: FileText,
      accentBg: 'bg-[#F9E2E1]',
      onClick: onNavigateToResumeStudio,
    },
    {
      num: '02',
      tag: 'AUTOPLAY ENGINE',
      title: '1-CLICK PORTAL AUTO-APPLY',
      desc: 'Autofill repetitive forms across 50+ hiring portals with Chrome sync.',
      icon: Zap,
      accentBg: 'bg-[#EBEAE6]',
      onClick: onNavigateToAutoApply,
    },
    {
      num: '03',
      tag: 'PORTFOLIO STUDIO',
      title: 'INTERACTIVE WEB PORTFOLIOS',
      desc: '22 curated developer & designer templates ready to vibe-code fast.',
      icon: Star,
      accentBg: 'bg-[#F9E2E1]',
      onClick: onNavigateToPortfolios || onNavigateToResumeStudio,
    },
    {
      num: '04',
      tag: 'GITHUB README',
      title: 'PROFILE README GENERATOR',
      desc: 'Build visual GitHub profile skins with tech badges and clean Markdown.',
      icon: Code2,
      accentBg: 'bg-[#EBEAE6]',
      onClick: onNavigateToReadmeStudio || onNavigateToResumeStudio,
    },
    {
      num: '05',
      tag: 'CAREER ROADMAPS',
      title: 'ROLE SKILL TREE TRACKER',
      desc: 'Step-by-step milestone paths for engineering, product, and design.',
      icon: Map,
      accentBg: 'bg-[#F9E2E1]',
      onClick: onNavigateToRoadmap,
    },
    {
      num: '06',
      tag: 'ATS SCANNER',
      title: 'RESUME SCORE & GAP AUDIT',
      desc: 'Deterministic 0–100 ATS score check against your target job posting.',
      icon: CheckCircle2,
      accentBg: 'bg-[#EBEAE6]',
      onClick: onNavigateToScoreChecker || onNavigateToResumeStudio,
    },
  ];

  return (
    <div className="relative w-full max-w-7xl mx-auto space-y-8 text-black pb-10">
      {/* ===================================================================== */}
      {/* 1. TWO26 EDITORIAL MASTHEAD BAND */}
      {/* ===================================================================== */}
      <motion.section
        aria-label="Welcome"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl bg-[#F9E2E1] border border-black/10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/10 text-[11px] font-bold uppercase tracking-[0.14em] text-black">
              <span className="w-2 h-2 rounded-full bg-[#FF5400]" />
              Career Workspace
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-black text-white text-[11px] font-semibold -rotate-2">
              ATS Ready
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FF5400] text-white text-[11px] font-semibold rotate-1">
              6 Active Studios
            </span>
          </div>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-black leading-[0.95]"
            style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
          >
            {greeting}, <span className="text-[#FF5400]">{firstName}</span>.
            <br />
            LET&apos;S SHIP YOUR NEXT ROLE.
          </h1>

          <p className="text-sm sm:text-base text-[#5c5652] font-medium max-w-xl">
            Every resume, portfolio, README, and application pipeline lives in one structured workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <WaterButton
            onClick={() => setIsViewAllModalOpen(true)}
            className="group inline-flex items-center gap-2.5 pl-5 pr-2.5 py-2.5 min-h-[46px] bg-black hover:bg-[#FF5400] text-white text-xs sm:text-sm font-bold rounded-full  transition-all cursor-pointer"
          >
            <span>All Studios</span>
            <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </WaterButton>
        </div>
      </motion.section>

      {/* ===================================================================== */}
      {/* 2. SELECTED STUDIOS — TWO26 3-COLUMN GRID WITH CLIP-PATH REVEALS */}
      {/* ===================================================================== */}
      <section aria-label="Career Studios Grid" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF5400]">
              01 — Workspace Modules
            </p>
            <h2
              className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-black mt-0.5"
              style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
            >
              SELECTED STUDIOS
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#5c5652] hidden sm:inline">
            Click any module to launch
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {studioCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.num}
                onClick={card.onClick}
                initial={{ opacity: 0, clipPath: 'inset(8% 0% 8% 0% round 24px)', y: 14 }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)', y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group bg-white rounded-3xl border border-black/10 hover:border-[#FF5400] p-5 sm:p-6 flex flex-col justify-between gap-5 cursor-pointer transition-all hover:-translate-y-1 "
              >
                {/* Top Preview Header Strip */}
                <div className={`rounded-2xl ${card.accentBg} border border-black/5 p-4 flex items-center justify-between`}>
                  <span
                    className="text-3xl font-extrabold text-black leading-none"
                    style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
                  >
                    {card.num}
                  </span>
                  <div className="w-11 h-11 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#FF5400] group-hover:bg-[#FF5400] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Body */}
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF5400]">
                    {card.tag}
                  </p>
                  <h3
                    className="text-2xl font-extrabold uppercase tracking-tight text-black group-hover:text-[#FF5400] transition-colors leading-tight"
                    style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5c5652] leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                {/* Footer Action Row */}
                <div className="pt-3 border-t border-black/10 flex items-center justify-between">
                  <span className="text-xs font-bold text-black">Open Module</span>
                  <span className="w-8 h-8 rounded-full bg-black group-hover:bg-[#FF5400] text-white flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. EDITORIAL 2-COLUMN SPLIT: READINESS DECK (5) + PIPELINE & UPGRADE (7) */}
      {/* ===================================================================== */}
      <section aria-label="Progress and Quick Actions" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Dark Anchor Card: Profile Readiness */}
        <div className="lg:col-span-5 bg-black text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 border border-black">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#FF5400]" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#EBEAE6]">
                Profile Readiness
              </span>
            </div>
            <WaterButton
              onClick={onNavigateToProfile}
              className="text-xs font-bold text-[#FF5400] hover:text-white inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Edit Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </WaterButton>
          </div>

          <div className="flex items-center gap-5">
            <div className="relative flex items-center justify-center shrink-0" style={{ width: ringSize, height: ringSize }}>
              <svg className="-rotate-90" width={ringSize} height={ringSize}>
                <circle
                  cx={ringSize / 2}
                  cy={ringSize / 2}
                  r={radius}
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                <circle
                  cx={ringSize / 2}
                  cy={ringSize / 2}
                  r={radius}
                  stroke="#FF5400"
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <span className="absolute text-lg font-extrabold text-white">
                {completionPercentage}%
              </span>
            </div>

            <div className="space-y-1.5">
              <h3
                className="text-2xl font-extrabold uppercase tracking-tight text-white leading-none"
                style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
              >
                CAREER READY
              </h3>
              <p className="text-xs text-[#EBEAE6]/75 leading-relaxed">
                Keep your skills, experience, and resume synced for higher match scores.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/15">
            <div onClick={onNavigateToAutoApply} className="cursor-pointer group">
              <Briefcase className="w-4 h-4 text-[#FF5400]" />
              <p className="text-xl font-extrabold text-white mt-1 tabular-nums group-hover:text-[#FF5400] transition-colors">
                {progressMetrics.jobsExplored}
              </p>
              <p className="text-[11px] text-[#EBEAE6]/70">Applied</p>
            </div>

            <div onClick={onNavigateToSaved || onNavigateToProfile} className="cursor-pointer group">
              <Bookmark className="w-4 h-4 text-[#FF5400]" />
              <p className="text-xl font-extrabold text-white mt-1 tabular-nums group-hover:text-[#FF5400] transition-colors">
                {progressMetrics.savedJobs}
              </p>
              <p className="text-[11px] text-[#EBEAE6]/70">Saved</p>
            </div>

            <div onClick={onNavigateToRoadmap} className="cursor-pointer group">
              <Compass className="w-4 h-4 text-[#FF5400]" />
              <p className="text-xl font-extrabold text-white mt-1 tabular-nums group-hover:text-[#FF5400] transition-colors">
                {progressMetrics.roadmapsViewed}
              </p>
              <p className="text-[11px] text-[#EBEAE6]/70">Roadmaps</p>
            </div>
          </div>
        </div>

        {/* Right Card: Orange-Red Accent Upgrade & Quick Links */}
        <div className="lg:col-span-7 bg-[#FF5400] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 relative z-10">
            <div className="space-y-2 max-w-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white text-[11px] font-bold uppercase tracking-[0.14em]">
                Pro Accelerator
              </span>
              <h3
                className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-[0.98]"
                style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
              >
                UNLOCK UNLIMITED AI TAILORING &amp; PRIORITY AUTO-APPLY
              </h3>
              <p className="text-xs sm:text-sm text-[#EBEAE6] leading-relaxed">
                Access all 99+ ATS templates, unlimited resume audits, and multi-portal Chrome automation.
              </p>
            </div>

            {/* Layered Geometric Brand Emblem */}
            <div className="w-16 h-16 rounded-2xl bg-black border border-white/15 flex items-center justify-center shrink-0">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FF5400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
              </svg>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/25 relative z-10">
            <div className="flex flex-wrap gap-2">
              <WaterButton
                onClick={onNavigateToScoreChecker || onNavigateToResumeStudio}
                className="px-4 py-2 rounded-full bg-white/15 hover:bg-white text-white hover:text-black text-xs font-bold transition-colors cursor-pointer"
              >
                ATS Score Check
              </WaterButton>
              <WaterButton
                onClick={onNavigateToPortfolios || onNavigateToResumeStudio}
                className="px-4 py-2 rounded-full bg-white/15 hover:bg-white text-white hover:text-black text-xs font-bold transition-colors cursor-pointer"
              >
                Portfolio Library
              </WaterButton>
            </div>

            <WaterButton
              onClick={onOpenPricing}
              className="group inline-flex items-center gap-2 pl-5 pr-2 py-2 min-h-[44px] bg-black hover:bg-white text-white hover:text-black text-xs sm:text-sm font-bold rounded-full  transition-all cursor-pointer"
            >
              <span>Go Premium</span>
              <span className="w-7 h-7 rounded-full bg-[#FF5400] text-white flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </WaterButton>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* VIEW ALL TOOLS MODAL */}
      {/* ===================================================================== */}
      {isViewAllModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsViewAllModalOpen(false)}
        >
          <div
            className="bg-[#EBEAE6] rounded-3xl border border-black/15 max-w-2xl w-full p-6  space-y-5 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-black/10">
              <div>
                <h3
                  className="text-2xl font-extrabold uppercase tracking-tight text-black"
                  style={{ fontFamily: '"Barlow Condensed", Inter, sans-serif' }}
                >
                  All Career Studios &amp; Tools
                </h3>
                <p className="text-xs text-[#5c5652]">Explore every tool available in your JobMerge suite.</p>
              </div>
              <WaterButton
                onClick={() => setIsViewAllModalOpen(false)}
                className="p-2 text-black/60 hover:text-black rounded-full bg-white border border-black/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </WaterButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[60vh] overflow-y-auto pr-1">
              {studioCards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    onClick={() => { setIsViewAllModalOpen(false); item.onClick(); }}
                    className="p-4 rounded-2xl bg-white border border-black/10 hover:border-[#FF5400] transition-all cursor-pointer flex items-start gap-3"
                  >
                    <div className="p-2.5 rounded-xl bg-[#F9E2E1] text-[#FF5400] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-black">{item.title}</h4>
                      <p className="text-xs text-[#5c5652] mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
