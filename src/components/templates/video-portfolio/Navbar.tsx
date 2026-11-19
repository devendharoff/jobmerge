// @ts-nocheck
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Mail, MessageSquare, Menu as MenuIcon, X, Sparkles } from "lucide-react";

const EMAIL = "devendhargopagoni@gmail.com";
const WHATSAPP_URL = "https://wa.me/917569949639";
const TELEGRAM_URL = "https://t.me/+917569949639";
const GITHUB_URL = "https://github.com/devendharoff";

interface NavItem {
  label: string;
  targetId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "HOME", targetId: "hero-section" },
  { label: "FEATURED", targetId: "featured-work" },
  { label: "PROJECTS", targetId: "projects-section" },
  { label: "VENTURES", targetId: "ventures" },
  { label: "CONTACT", targetId: "contact-section" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const target = id === "hero-section" ? 0 : document.getElementById(id);
    if (!target && target !== 0) return;

    const lenis = (window as any).__lenis;
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(target, { offset: -60, duration: 1.2 });
      return;
    }

    if (target === 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      (target as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Top Fixed Header Navbar */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-black/85 backdrop-blur-md border-b border-white/10 py-3 sm:py-3.5 shadow-lg shadow-black/40"
            : "bg-transparent py-4 sm:py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <button
            type="button"
            onClick={() => scrollTo("hero-section")}
            className="flex items-center gap-3 cursor-pointer group focus:outline-none"
            aria-label="Devender Portfolio Home"
          >
            <div className="relative">
              <img
                src="/portfolios/video-portfolio/avatar-logo.jpg"
                alt="Devender"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-white/20 group-hover:border-yellow-400 transition-colors shadow-md"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-black rounded-full" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-black text-sm sm:text-base text-white tracking-widest uppercase group-hover:text-yellow-400 transition-colors">
                DEVENDER.
              </span>
              <span className="text-[9px] font-mono tracking-wider text-zinc-400 uppercase hidden sm:inline">
                FULL-STACK &bull; UI/UX
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest uppercase text-zinc-300">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.targetId}
                type="button"
                onClick={() => scrollTo(item.targetId)}
                className="hover:text-yellow-400 transition-colors cursor-pointer py-1 relative group"
              >
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-yellow-400 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact-section"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact-section");
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-yellow-400 hover:bg-yellow-300 text-black text-xs font-black uppercase tracking-wider transition-all duration-200 active:scale-95 shadow-md shadow-yellow-400/10 cursor-pointer"
            >
              <span>LET'S TALK</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white cursor-pointer transition-all active:scale-90"
          >
            {mobileOpen ? <X className="w-5 h-5 text-yellow-400" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-8 px-6 md:hidden select-none"
          >
            {/* Nav Links */}
            <nav className="flex flex-col gap-2 pt-4">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.targetId}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.4 }}
                  onClick={() => scrollTo(item.targetId)}
                  className="flex items-center justify-between py-3.5 border-b border-white/10 text-white hover:text-yellow-400 text-2xl font-black uppercase tracking-tight text-left transition-colors cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-yellow-400/80">0{idx + 1}</span>
                </motion.button>
              ))}
            </nav>

            {/* Quick Contacts at the bottom */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 block mb-2">
                GET IN TOUCH
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-yellow-400 text-black font-extrabold text-xs tracking-wider uppercase shadow-md active:scale-95 transition-transform"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>EMAIL ME</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 border border-white/15 text-white font-bold text-xs tracking-wider uppercase active:scale-95 transition-transform"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WHATSAPP</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
