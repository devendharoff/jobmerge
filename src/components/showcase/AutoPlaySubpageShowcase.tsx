"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Sparkles, Zap } from "lucide-react";

const QUEUE_ITEMS = [
  { company: "Stripe", role: "Frontend Engineer", portal: "Greenhouse", status: "Submitted" },
  { company: "Linear", role: "Product Engineer", portal: "Lever", status: "Tailored 96%" },
  { company: "Vercel", role: "Full-Stack Engineer", portal: "Ashby", status: "Autofilled" },
  { company: "Figma", role: "UI Systems Engineer", portal: "Workday", status: "Interview Invite" },
];

export default function AutoPlaySubpageShowcase() {
  return (
    <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-[#4f46e5] text-[11px] font-bold uppercase tracking-[0.14em]">
            <Zap className="w-3.5 h-3.5" />
            <span>AutoPlay Pipeline</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-normal text-slate-900 tracking-tight leading-[1.1]"
            style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
          >
            One-Click Tailoring &amp;{" "}
            <em className="italic text-[#4f46e5]">Automated Submissions</em>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Sync your JobMerge profile with our Chrome Extension to autofill repetitive forms across 50+ hiring portals while keeping every application tailored.
          </p>

          <Link
            href="/?tab=AutoApply"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4f46e5] hover:bg-[#4338ca] text-white text-sm font-bold shadow-md shadow-indigo-500/20 transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Launch AutoPlay</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Right: Animated Queue Feed */}
        <div className="lg:col-span-7 space-y-3">
          {QUEUE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-indigo-200 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#4f46e5] text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {item.company[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{item.role}</p>
                  <p className="text-xs text-slate-500 truncate">
                    {item.company} · via {item.portal}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-[#4f46e5] border border-indigo-100 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {item.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
