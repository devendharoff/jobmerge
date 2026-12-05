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
    <section className="bg-white rounded-3xl border border-black/10 p-6 sm:p-10 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9E2E1] border border-[#FF5400]/30 text-black text-[11px] font-bold uppercase tracking-[0.14em]">
            <Zap className="w-3.5 h-3.5 text-[#FF5400]" />
            <span>AutoPlay Pipeline</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl font-normal text-black tracking-tight leading-[1.1]"
            style={{ fontFamily: '"Source Serif 4", ui-serif, Georgia, serif' }}
          >
            One-Click Tailoring &amp;{" "}
            <em className="italic text-[#FF5400]">Automated Submissions</em>
          </h2>

          <p className="text-sm sm:text-base text-[#5c5652] leading-relaxed">
            Sync your JobMerge profile with our Chrome Extension to autofill repetitive forms across 50+ hiring portals while keeping every application tailored.
          </p>

          <Link
            href="/?tab=AutoApply"
            className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-black hover:bg-[#FF5400] text-white text-sm font-bold shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#FF5400] group-hover:text-white transition-colors" />
            <span>Launch AutoPlay</span>
            <span className="w-7 h-7 rounded-full bg-[#FF5400] group-hover:bg-black text-white flex items-center justify-center transition-colors">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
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
              className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-black/10 bg-[#EBEAE6]/50 hover:bg-white hover:border-[#FF5400] hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-black text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {item.company[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-black truncate">{item.role}</p>
                  <p className="text-xs text-[#5c5652] truncate">
                    {item.company} · via {item.portal}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F9E2E1] text-black border border-[#FF5400]/25 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5400]" />
                {item.status}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
