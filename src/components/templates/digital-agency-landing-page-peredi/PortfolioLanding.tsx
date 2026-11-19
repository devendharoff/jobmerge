// @ts-nocheck
"use client";

import React, { useState } from "react";
import { 
  ArrowRight, 
  ExternalLink, 
  Star, 
  CheckCircle2, 
  Mail, 
  Sparkles, 
  Menu, 
  X, 
  ChevronRight,
  Send,
  Calendar,
  Award,
  TrendingUp,
  FolderGit2
} from "lucide-react";

export default function PortfolioLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [formSubmitted, setFormSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0d14] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#0a0d14]/80 backdrop-blur-md border-b border-slate-800/80 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-black text-white text-base shadow-sm">
              P
            </div>
            <span className="font-extrabold text-base tracking-tight text-white">Peredi</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-300">
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-sm hover:shadow-indigo-500/20 transition-all"
            >
              Get In Touch
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 border-t border-slate-800 mt-3">
            <a href="#work" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-sm font-semibold text-slate-300">Work</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-sm font-semibold text-slate-300">About</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-sm font-semibold text-slate-300">Services</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-sm font-semibold text-slate-300">Contact</a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 max-w-6xl mx-auto overflow-hidden">
        <div className="space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Available for Select Projects</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            Digital Agency Landing Page - Peredi
          </h1>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            A seven-section dark digital agency landing page template whose case-study images shatter into tiles that pull toward the cursor, plus a count-up stat headline, hover-expanding service rows, and a testimonial carousel that types out each quote. Suited to branding consultancies and creative studios.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="#work"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-200 text-slate-900 font-bold text-sm shadow-md transition-all flex items-center gap-2"
            >
              <span>Explore Selected Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-bold text-sm transition-all"
            >
              Book Consultation
            </a>
          </div>

          <div className="pt-8 flex items-center gap-8 text-xs text-slate-400">
            <div>
              <strong className="block text-2xl font-black text-white">50+</strong>
              <span>Projects Delivered</span>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <div>
              <strong className="block text-2xl font-black text-white">5.0★</strong>
              <span>Client Satisfaction</span>
            </div>
            <div className="w-px h-8 bg-slate-800" />
            <div>
              <strong className="block text-2xl font-black text-white">100%</strong>
              <span>On-Time Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work Gallery */}
      <section id="work" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800/80">
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Portfolio</span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">Featured Case Studies</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Flagship Brand Launch",
              category: "Creative Direction",
              impact: "+140% Conversions"
            },
            {
              title: "Editorial Digital Redesign",
              category: "UI/UX & Systems",
              impact: "2.4M Unique Readers"
            },
            {
              title: "Next-Gen Client Platform",
              category: "Product & Strategy",
              impact: "Award Winning Design"
            },
            {
              title: "Commercial Studio Showcase",
              category: "Visual Identity",
              impact: "Featured on Behance"
            }
          ].map((project, idx) => (
            <div
              key={idx}
              className="group bg-slate-900/60 rounded-2xl border border-slate-800 hover:border-indigo-500/50 p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-video w-full rounded-xl bg-slate-800/80 mb-5 overflow-hidden flex items-center justify-center text-slate-600 group-hover:text-indigo-400 transition-colors">
                <FolderGit2 className="w-10 h-10" />
              </div>
              <span className="text-xs font-bold text-indigo-400">{project.category}</span>
              <h3 className="text-xl font-extrabold text-white mt-1 mb-2 group-hover:text-indigo-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-xs font-semibold text-emerald-400">
                Key Result: {project.impact}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 max-w-6xl mx-auto border-t border-slate-800/80">
        <div className="max-w-xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Get In Touch</span>
          <h2 className="text-3xl font-black text-white">Let's build something extraordinary.</h2>
          <p className="text-sm text-slate-400">
            Have a project in mind or want to collaborate? Send a message and let's discuss details.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setFormSubmitted(true);
            }}
            className="pt-6 space-y-3 text-left"
          >
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
            />
            <textarea
              rows={4}
              placeholder="Tell me about your project..."
              required
              className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-indigo-500 resize-none"
            />
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {formSubmitted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Message Sent Successfully!</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800/80 px-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Peredi. All rights reserved. Built with modern React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}