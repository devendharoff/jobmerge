// @ts-nocheck
'use client';

import React from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface Project {
  title: string;
  description: string;
  image: string;
}

const PROJECTS: Project[] = [
  {
    title: 'evr',
    description: 'From idea to millions raised for a web3 AI product',
    image: 'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  },
  {
    title: 'Automation Machines',
    description: 'Streamlining industrial automation processes',
    image:
      'https://motionsites.ai/assets/hero-automation-machines-preview-DlTveRIN.gif',
  },
  {
    title: 'xPortfolio',
    description: 'Modern portfolio management platform',
    image:
      'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  },
];

const ProjectCard: React.FC<{ project: Project; index: number }> = ({
  project,
}) => {
  const { ref, inView } = useInViewAnimation<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`flex flex-col transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Offset Text Header */}
      <div className="ml-6 md:ml-28 mb-5">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#051A24] tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm md:text-base text-[#051A24]/70 mt-1 font-mono">
          {project.description}
        </p>
      </div>

      {/* Showcase Image / GIF */}
      <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-slate-950">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-auto max-h-[640px] object-cover transition-transform duration-700 hover:scale-[1.01]"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="w-full max-w-[1200px] mx-auto px-6 py-16">
      <div className="flex flex-col gap-16 md:gap-24">
        {PROJECTS.map((p, idx) => (
          <ProjectCard key={p.title} project={p} index={idx} />
        ))}
      </div>
    </section>
  );
};
