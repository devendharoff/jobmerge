// @ts-nocheck
"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-zinc-950 text-zinc-400 border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <h3 className="font-display font-black text-2xl text-white tracking-wider uppercase">
              DEVENDER
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
              Full-Stack Web Developer &amp; UI/UX Product Builder. Turning complex concepts into robust, production-ready digital applications.
            </p>
            <div className="flex items-center gap-3 pt-2 text-white/60">
              <a
                href="https://github.com/devendharoff"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-colors"
                title="GitHub"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              </a>
              <a
                href="https://www.linkedin.com/in/devender-goud-033875338/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-colors"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a
                href="https://www.instagram.com/connects.ai"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-colors"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-white">
              EXPLORE PROJECTS
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a href="https://devendhargopagoni.netlify.app/" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors flex items-center gap-1.5">
                  <span>Personal Portfolio</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </li>
              <li>
                <a href="https://nomoredms.vercel.app/" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors flex items-center gap-1.5">
                  <span>NoMoreDMS</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </li>
              <li>
                <a href="https://educalc-expert0509.vercel.app/" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors flex items-center gap-1.5">
                  <span>EduCalc</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </li>
              <li>
                <a href="https://postlearn-lake.vercel.app/" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors flex items-center gap-1.5">
                  <span>PostLearn</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-white">
              CLIENT WORK
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a href="https://maatoori-akshith.netlify.app/" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors flex items-center gap-1.5">
                  <span>Maatoori Akshith Portfolio</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </li>
              <li>
                <a href="https://teamz09.netlify.app/" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors flex items-center gap-1.5">
                  <span>TeamZ Corporate Web</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </li>
              <li>
                <a href="#contact-section" className="text-yellow-400 hover:underline">
                  Get in Touch →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Devender. All rights reserved.</p>
          <p className="font-mono text-[11px]">Designed &amp; Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
