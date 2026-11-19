// @ts-nocheck
'use client';

import React from 'react';

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import CardBadge3D from "./CardBadge3D";

export default function FrontendDeveloperSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [showCard, setShowCard] = useState(false);

  return (
    <motion.section
      ref={ref}
      id="frontend"
      className="relative w-full min-h-screen bg-black text-white overflow-hidden flex flex-col items-start px-6 md:px-20 pt-16 md:pt-28 select-none"
    >
      <div className="relative z-10 max-w-2xl">
        <div className="flex items-center mb-6">
          <span className="inline-block overflow-hidden whitespace-nowrap text-[11px] tracking-[0.3em] uppercase text-white/60 font-mono">
            ✦ Available for work |
          </span>
        </div>

        <div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.85, y: 50 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold leading-[1.05] tracking-tight text-white text-[clamp(44px,7vw,92px)]"
          >
            Full-Stack
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, x: -80, rotate: -4 }}
            animate={inView ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 0, x: -80, rotate: -4 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold leading-[1.05] tracking-tight text-white/70 text-[clamp(44px,7vw,92px)] mb-6"
          >
            & UI/UX Builder
          </motion.h1>
        </div>

        <p className="relative text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-medium tracking-wide text-zinc-300">
          Hi, I am <strong className="text-white font-bold">Devender</strong>. I specialize in designing and developing premium websites, SaaS platforms, AI-powered applications, dashboards, and modern digital experiences that solve real business problems.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 max-w-xl">
          {["React.js", "Next.js", "TypeScript", "Node.js", "Supabase", "Tailwind CSS", "OpenAI AI Agents", "PostgreSQL"].map((tech) => (
            <div
              key={tech}
              className="relative px-4 py-2 rounded-2xl text-xs font-medium text-white/90 bg-white/5 backdrop-blur-xl border border-white/10"
            >
              <span className="relative z-10">{tech}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            onClick={() => setShowCard((s) => !s)}
            className="inline-flex items-center gap-2 border border-orange-500 text-orange-400 px-6 py-3 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-orange-500 hover:text-black transition-all duration-200 rounded-full cursor-pointer"
          >
            {showCard ? "Hide 3D Card" : "Show 3D Card"}
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 text-xs uppercase font-bold hover:bg-white hover:text-black rounded-full transition"
          >
            Contact Devender
          </a>
        </div>
      </div>

      {/* 3D ID CARD MODAL */}
      <AnimatePresence>
        {showCard && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full my-8 z-30"
          >
            <CardBadge3D />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
