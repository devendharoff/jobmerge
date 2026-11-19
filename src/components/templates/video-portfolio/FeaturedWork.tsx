// @ts-nocheck
"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface FeaturedProject {
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    title: "Personal Portfolio",
    category: "Full-Stack Portfolio",
    description: "Modern, high-performance portfolio website showcasing work, skills, and services with premium UI/UX, smooth animations, and fast performance.",
    image: "/portfolios/video-portfolio/images/projects/personalportfolio.jpg",
    link: "https://devendhargopagoni.netlify.app/",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "NoMoreDMS",
    category: "SaaS Platform",
    description: "Platform designed to eliminate unnecessary direct messages by giving creators and professionals a central hub to share links, resources, and products.",
    image: "/portfolios/video-portfolio/images/projects/nomoredms.png",
    link: "https://nomoredms.vercel.app/",
    tags: ["Next.js", "Supabase", "Node.js", "Tailwind"],
  },
  {
    title: "EduCalc",
    category: "Educational Web App",
    description: "An educational web platform helping students access academic calculation tools and learning utilities through a clean and responsive interface.",
    image: "/portfolios/video-portfolio/images/projects/educalc.png",
    link: "https://educalc-expert0509.vercel.app/",
    tags: ["React", "Next.js", "TypeScript", "Math Engines"],
  },
  {
    title: "PostLearn",
    category: "Learning Platform",
    description: "Modern interactive learning platform focused on delivering educational content through an intuitive, engaging interface.",
    image: "/portfolios/video-portfolio/images/projects/postlearn.png",
    link: "https://postlearn-lake.vercel.app/",
    tags: ["React", "Tailwind CSS", "UI/UX", "API"],
  },
  {
    title: "Cozy Cafe Website",
    category: "Food & Hospitality",
    description: "Bespoke cafe website featuring online menus, ambiance galleries, interactive location maps, and table reservation flows.",
    image: "/portfolios/video-portfolio/images/projects/cozy-cafe.png",
    link: "https://cozy-cafa1.netlify.app/",
    tags: ["Hospitality", "Web Design", "Animations"],
  },
  {
    title: "Maatoori Akshith Portfolio",
    category: "Client Branding",
    description: "Personal portfolio website built for a creative client to establish a strong digital presence with modern animations and video reels.",
    image: "/portfolios/video-portfolio/images/projects/maatoori-akshith.jpg",
    link: "https://maatoori-akshith.netlify.app/",
    tags: ["Video Showcase", "Framer Motion", "Reels"],
  },
];

const FeaturedWork = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 200,
  });

  return (
    <section
      ref={containerRef}
      id="featured-work"
      className="relative w-full bg-black text-white py-20 sm:py-32 px-4 sm:px-8 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-yellow-500/5 blur-[160px] rounded-full pointer-events-none" />

      {/* Header: Responsive Title & Subtitle */}
      <div className="max-w-7xl mx-auto mb-12 sm:mb-20 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 border-b border-white/10 pb-8 sm:pb-12">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-yellow-400">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>SELECTED PORTFOLIO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-[6.5rem] font-black uppercase tracking-tight leading-[0.95] text-white">
            Featured <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-white">
              Work
            </span>
          </h2>
        </div>

        <p className="text-xs sm:text-sm font-medium text-zinc-400 max-w-md leading-relaxed uppercase tracking-wider">
          A selection of passionately crafted web platforms, SaaS products, and digital experiences built for forward-thinking clients and users.
        </p>
      </div>

      {/* Projects Responsive Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        {FEATURED_PROJECTS.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-zinc-950/70 border border-white/10 hover:border-yellow-400/40 rounded-3xl p-5 sm:p-6 transition-all duration-300 hover:shadow-[0_0_40px_rgba(250,204,21,0.08)] flex flex-col justify-between"
          >
            {/* Image Preview Box */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-zinc-900 border border-white/5">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

              {/* Number Badge */}
              <div className="absolute top-3 left-3 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full border border-white/15 text-[11px] font-mono font-bold text-yellow-400">
                0{index + 1}
              </div>

              {/* Live Link Button */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3.5 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-black font-bold text-xs rounded-full shadow-lg transition-transform duration-200 group-hover:scale-105 cursor-pointer"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Project Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-yellow-400/90 font-bold">
                  {project.category}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-yellow-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="pt-2 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-mono text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedWork;
