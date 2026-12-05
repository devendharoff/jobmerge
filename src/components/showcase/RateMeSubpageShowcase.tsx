"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const METRICS = [
  { label: "ATS Parseability", score: 96 },
  { label: "Keyword Alignment", score: 92 },
  { label: "Quantified Impact", score: 89 },
  { label: "Action-Verb Strength", score: 95 },
];

export default function RateMeSubpageShowcase() {
  return (
    <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Explanation */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9E2E1] border border-[#FF5400]/35/80 text-[#FF5400] text-[11px] font-bold uppercase tracking-[0.14em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Live Score Breakdown</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-normal text-slate-900 tracking-tight leading-[1.1]"
            style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
          >
            Know What Recruiters See{" "}
            <em className="italic text-[#FF5400]">Before You Apply</em>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Rate Me audits your resume against deterministic ATS rules and target job descriptions—highlighting missing keywords and weak bullets instantly.
          </p>

          <Link
            href="/?tab=ResumeScoreChecker"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF5400] hover:bg-[#e04800] text-white text-sm font-bold shadow-md shadow-[#FF5400]/20 transition-all"
          >
            <span>Check Your Score Free</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Right: Animated Score Card */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#FF5400]/25 bg-gradient-to-br from-indigo-50/50 via-white to-slate-50 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Sample ATS Audit
                </p>
                <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                  Senior Frontend Engineer
                </h3>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#FF5400] text-white shadow-md shadow-[#FF5400]/25">
                <span className="text-2xl font-extrabold tracking-tight">94</span>
                <span className="text-xs font-medium text-indigo-100">/ 100 ATS</span>
              </div>
            </div>

            <div className="space-y-4">
              {METRICS.map((m, idx) => (
                <div key={m.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>{m.label}</span>
                    <span className="text-[#FF5400] font-bold">{m.score}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${m.score}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        delay: 0.15 + idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-[#FF5400] to-indigo-400"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 rounded-xl px-3.5 py-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Ready for Workday, Greenhouse, Lever &amp; Taleo parsers</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
