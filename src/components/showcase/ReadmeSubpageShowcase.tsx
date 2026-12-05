"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Code2, Copy, GitBranch, Sparkles, Star } from "lucide-react";

const STACK_BADGES = ["TypeScript", "Next.js", "React", "Node.js", "Tailwind", "PostgreSQL"];

export default function ReadmeSubpageShowcase() {
  return (
    <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-10 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9E2E1] border border-[#FF5400]/30 text-black text-[11px] font-bold uppercase tracking-[0.14em]">
            <Code2 className="w-3.5 h-3.5 text-[#FF5400]" />
            <span>GitHub README Studio</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-normal text-black tracking-tight leading-[1.1]"
            style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
          >
            Turn Your GitHub Profile Into a{" "}
            <em className="italic text-[#FF5400]">Visual Portfolio</em>
          </h2>

          <p className="text-sm sm:text-base text-[#5c5652] leading-relaxed">
            Pick a curated README theme, customize your tech stack badges, bio, and pinned projects, and copy clean Markdown in one click.
          </p>

          <Link
            href="/?tab=ReadmeStudio"
            className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-black hover:bg-[#FF5400] text-white text-sm font-bold shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#FF5400] group-hover:text-white transition-colors" />
            <span>Open README Studio</span>
            <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* Right: Animated GitHub README Preview Card */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-black/15 bg-[#0d1117] text-slate-100 p-6 sm:p-7 space-y-5 shadow-xl"
          >
            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400">
                  username / README.md
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF5400]/20 border border-[#FF5400]/40 text-[#ffb399] text-[11px] font-semibold">
                <Copy className="w-3 h-3" />
                Copy Markdown
              </span>
            </div>

            {/* Rendered Profile Preview */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Hi there, I&apos;m Alex Chen 👋
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Full-Stack Engineer building AI developer tools &amp; fast web apps.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {STACK_BADGES.map((tech, idx) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.1 + idx * 0.06 }}
                    className="px-2.5 py-1 rounded-md bg-slate-800/90 border border-slate-700 text-xs font-mono text-[#ffb399]"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-slate-400">Total Stars</p>
                    <p className="text-base font-bold text-white mt-0.5">1.4k</p>
                  </div>
                  <Star className="w-4 h-4 text-amber-400" />
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-slate-400">Contributions</p>
                    <p className="text-base font-bold text-white mt-0.5">982</p>
                  </div>
                  <GitBranch className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
