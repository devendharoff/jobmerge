// @ts-nocheck
"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, Globe, Layers } from "lucide-react";

interface ProjectItem {
  name: string;
  href: string | null;
  role: string;
  kind: string;
  note: string;
  image?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    name: "Personal Portfolio",
    href: "https://devendhargopagoni.netlify.app/",
    role: "React • Next.js • TypeScript",
    kind: "Live",
    note: "Modern portfolio website showcasing work, skills, and services with premium UI/UX, smooth animations, and fast performance.",
    image: "/portfolios/video-portfolio/images/projects/personalportfolio.jpg",
  },
  {
    name: "NoMoreDMS",
    href: "https://nomoredms.vercel.app/",
    role: "React • Next.js • Node.js • Supabase",
    kind: "Live",
    note: "Platform eliminating repetitive DMs by giving creators and professionals a central hub to share links, resources, and digital products.",
    image: "/portfolios/video-portfolio/images/projects/nomoredms.png",
  },
  {
    name: "EduCalc",
    href: "https://educalc-expert0509.vercel.app/",
    role: "React • Next.js • TypeScript",
    kind: "Live",
    note: "Educational platform giving students access to academic tools through a clean and responsive interface.",
    image: "/portfolios/video-portfolio/images/projects/educalc.png",
  },
  {
    name: "PostLearn",
    href: "https://postlearn-lake.vercel.app/",
    role: "React • Next.js",
    kind: "Live",
    note: "Modern learning platform focused on delivering educational content through an intuitive, engaging interface.",
    image: "/portfolios/video-portfolio/images/projects/postlearn.png",
  },
  {
    name: "Cozy Cafe Website",
    href: "https://cozy-cafa1.netlify.app/",
    role: "Food & Hospitality Website",
    kind: "Live",
    note: "Bespoke cafe website featuring online menus, ambiance galleries, and table reservation flows.",
    image: "/portfolios/video-portfolio/images/projects/cozy-cafe.png",
  },
  {
    name: "Maatoori Akshith Portfolio",
    href: "https://maatoori-akshith.netlify.app/",
    role: "Client Portfolio Website",
    kind: "Live",
    note: "Personal portfolio website built for a client to establish a strong digital presence with modern animations.",
    image: "/portfolios/video-portfolio/images/projects/maatoori-akshith.jpg",
  },
  {
    name: "TeamZ",
    href: "https://teamz09.netlify.app/",
    role: "Corporate / Business Website",
    kind: "Live",
    note: "Corporate website designed to present company services professionally with clean sections and contact forms.",
    image: "/portfolios/video-portfolio/images/projects/teamz.png",
  },
];

const VENTURES: ProjectItem[] = [
  {
    name: "Corporate & Business Websites",
    role: "Professional Brand Presence",
    href: "https://devendhargopagoni.netlify.app/",
    kind: "Capability",
    note: "Custom business websites designed with clean sections, service presentations, and SEO best practices.",
  },
  {
    name: "SaaS Platforms & Admin Dashboards",
    role: "Scalable Application Architecture",
    href: "https://nomoredms.vercel.app/",
    kind: "Capability",
    note: "Web apps with user authentication, resource management, database integration, and high performance.",
  },
  {
    name: "AI Applications & Workflow Automation",
    role: "OpenAI • Chatbots • WhatsApp & CRM",
    href: null,
    kind: "Capability",
    note: "AI agents, smart chatbots, automated CRM pipelines, and intelligent API workflows.",
  },
  {
    name: "High-Converting Landing Pages",
    role: "UI/UX & Performance Optimization",
    href: null,
    kind: "Capability",
    note: "Fast-loading landing pages built to solve real business problems and transform ideas into production applications.",
  },
];

const Row = ({ item, index }: { item: ProjectItem; index: number }) => {
  const hasLink = Boolean(item.href);
  const Wrapper = hasLink ? "a" : "div";
  const wrapperProps = hasLink
    ? { href: item.href as string, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <li className="pj-row list-none">
      <Wrapper
        className={`group block w-full p-4 sm:p-6 bg-zinc-950/60 hover:bg-zinc-900/80 border border-white/10 hover:border-yellow-400/40 rounded-2xl transition-all duration-300 ${
          hasLink ? "cursor-pointer hover:shadow-[0_0_30px_rgba(250,204,21,0.06)]" : ""
        }`}
        {...wrapperProps}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <span className="font-mono text-xs sm:text-sm font-bold text-yellow-400 shrink-0">
              {String(index + 1).padStart(2, "0")}
            </span>

            {item.image && (
              <div className="w-16 h-12 sm:w-24 sm:h-16 rounded-xl overflow-hidden bg-zinc-900 border border-white/10 shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            )}

            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-base sm:text-lg text-white group-hover:text-yellow-400 transition-colors truncate">
                  {item.name}
                </h4>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/5 border border-white/10 text-zinc-400 uppercase">
                  {item.kind}
                </span>
              </div>
              <p className="font-mono text-xs text-yellow-400/80 font-medium">
                {item.role}
              </p>
              <p className="text-xs text-zinc-400 line-clamp-1">
                {item.note}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
            {hasLink ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 group-hover:bg-yellow-400 group-hover:text-black text-white text-xs font-bold transition-all">
                <span>View</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            ) : (
              <span className="w-2 h-2 rounded-full bg-white/20" />
            )}
          </div>
        </div>
      </Wrapper>
    </li>
  );
};

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const rows = sectionRef.current?.querySelectorAll(".pj-row") ?? [];
      gsap.from(rows, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects-section"
      ref={sectionRef}
      className="relative w-full bg-black text-white py-20 px-4 sm:px-8 md:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      {/* Primary Projects Section */}
      <div className="mb-8 sm:mb-12 border-b border-white/10 pb-6">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-yellow-400 block mb-2">
          PROJECTS ARCHIVE
        </span>
        <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
          Selected Deployments
        </h2>
      </div>

      <ul className="space-y-4 mb-20 p-0">
        {PROJECTS.map((p, i) => (
          <Row key={p.name} item={p} index={i} />
        ))}
      </ul>

      {/* Ventures & Capabilities Section */}
      <div id="ventures" className="mb-8 sm:mb-12 border-b border-white/10 pb-6">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-yellow-400 block mb-2">
          WHAT I BUILD
        </span>
        <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
          Products &amp; Solutions
        </h2>
      </div>

      <ul className="space-y-4 p-0">
        {VENTURES.map((v, i) => (
          <Row key={v.name} item={v} index={i} />
        ))}
      </ul>
    </section>
  );
}
