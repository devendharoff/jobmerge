// @ts-nocheck
"use client";

import React, { useRef } from "react";
import { ArrowUpRight, Mail, Sparkles, Send } from "lucide-react";

const PORTFOLIO_URL = "https://devendhargopagoni.netlify.app/";
const EMAIL_ADDRESS = "devendhargopagoni@gmail.com";

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="contact-section"
      ref={sectionRef}
      className="relative w-full bg-black text-white py-24 sm:py-36 px-4 sm:px-8 md:px-12 lg:px-20 overflow-hidden border-t border-white/10"
    >
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[350px] bg-yellow-500/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono tracking-[0.3em] uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>HAVE A PROJECT IN MIND?</span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-[7.5rem] font-black uppercase tracking-tight text-white leading-none">
          LET'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">TALK.</span>
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-xl leading-relaxed">
          Whether you need a high-converting web application, a modern SaaS dashboard, or a complete digital redesign, I'm ready to bring your vision to life.
        </p>

        {/* Email CTA */}
        <div className="pt-4">
          <a
            href={`mailto:${EMAIL_ADDRESS}`}
            className="group inline-flex items-center gap-3 text-lg sm:text-2xl md:text-3xl font-extrabold text-white hover:text-yellow-400 transition-colors border-b-2 border-white/20 hover:border-yellow-400 pb-2"
          >
            <Mail className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />
            <span className="font-mono">{EMAIL_ADDRESS}</span>
          </a>
        </div>

        {/* Quick action buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noreferrer"
            className="px-6 sm:px-8 py-3.5 rounded-full bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>VIEW PORTFOLIO</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href="https://nomoredms.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="px-6 sm:px-8 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white border border-white/20 hover:border-white/40 font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
          >
            <span>CHECK NOMOREDMS</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
