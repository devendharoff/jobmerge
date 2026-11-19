// @ts-nocheck
import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import { ProjectItem } from '../types';
import { X, ExternalLink, Maximize2, CheckCircle2, Globe } from 'lucide-react';

const projectsData: ProjectItem[] = [
  {
    id: '01',
    number: '01',
    name: 'Personal Portfolio',
    category: 'Personal',
    liveUrl: 'https://devendhargopagoni.netlify.app/',
    col1Image1: '/portfolios/devendhar-portfolio-animated/assets/personalportfolio.jpg',
    col1Image2: '/portfolios/devendhar-portfolio-animated/assets/personalportfolio.jpg',
    col2Image: '/portfolios/devendhar-portfolio-animated/assets/personalportfolio.jpg',
    description:
      'A modern portfolio website showcasing my work, skills, and services built with cutting-edge UI/UX standards, smooth fluid animations, and high performance.',
    features: [
      'Premium UI/UX Design',
      'Smooth animations',
      'Fully responsive',
      'Fast loading',
      'SEO optimized',
      'Modern typography',
      'Project showcase',
      'Interactive Contact section',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: '02',
    number: '02',
    name: 'NoMoreDMS',
    category: 'SaaS',
    liveUrl: 'https://nomoredms.vercel.app/',
    col1Image1: '/portfolios/devendhar-portfolio-animated/assets/nomoredms.png',
    col1Image2: '/portfolios/devendhar-portfolio-animated/assets/nomoredms.png',
    col2Image: '/portfolios/devendhar-portfolio-animated/assets/nomoredms.png',
    description:
      'NoMoreDMS is a platform designed to eliminate unnecessary direct messages by giving creators, businesses, and professionals a single place to share resources, links, digital products, and important information. Instead of asking "Check DM" repeatedly, users can access everything from one organized platform.',
    features: [
      'Modern dashboard',
      'Resource management',
      'Creator profile',
      'Responsive interface',
      'Authentication',
      'Clean UI',
      'Fast performance',
      'Scalable architecture',
    ],
    techStack: ['React', 'Next.js', 'Node.js', 'Supabase'],
  },
  {
    id: '03',
    number: '03',
    name: 'EduCalc',
    category: 'Web App',
    liveUrl: 'https://educalc-expert0509.vercel.app/',
    col1Image1: '/portfolios/devendhar-portfolio-animated/assets/educalc.png',
    col1Image2: '/portfolios/devendhar-portfolio-animated/assets/educalc.png',
    col2Image: '/portfolios/devendhar-portfolio-animated/assets/educalc.png',
    description:
      'EduCalc is an educational platform that helps students access academic tools through a clean and responsive interface.',
    features: [
      'Responsive design',
      'Student-friendly UI',
      'Fast performance',
      'Modern landing page',
      'Clean navigation',
      'Mobile optimized',
    ],
    techStack: ['React', 'Next.js', 'TypeScript'],
  },
  {
    id: '04',
    number: '04',
    name: 'PostLearn',
    category: 'Web App',
    liveUrl: 'https://postlearn-lake.vercel.app/',
    col1Image1: '/portfolios/devendhar-portfolio-animated/assets/postlearn.png',
    col1Image2: '/portfolios/devendhar-portfolio-animated/assets/postlearn.png',
    col2Image: '/portfolios/devendhar-portfolio-animated/assets/postlearn.png',
    description:
      'PostLearn is a modern learning platform focused on delivering educational content through an intuitive and engaging interface.',
    features: [
      'Premium landing page',
      'Learning-focused layout',
      'Responsive design',
      'Modern UI',
      'Performance optimized',
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: '05',
    number: '05',
    name: 'Cozy Cafe Website',
    category: 'Hospitality',
    liveUrl: 'https://cozy-cafa1.netlify.app/',
    col1Image1: '/portfolios/devendhar-portfolio-animated/assets/cozy-cafe.png',
    col1Image2: '/portfolios/devendhar-portfolio-animated/assets/cozy-cafe.png',
    col2Image: '/portfolios/devendhar-portfolio-animated/assets/cozy-cafe.png',
    description:
      'A bespoke cafe website featuring online menus, ambiance galleries, and table reservation flows.',
    features: [
      'Interactive Cafe Menu',
      'Ambiance Showcase',
      'Table Reservation Flow',
      'Responsive Design',
      'Fast Performance',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: '06',
    number: '06',
    name: 'Maatoori Akshith Portfolio',
    category: 'Client',
    liveUrl: 'https://maatoori-akshith.netlify.app/',
    col1Image1: '/portfolios/devendhar-portfolio-animated/assets/maatoori-akshith.jpg',
    col1Image2: '/portfolios/devendhar-portfolio-animated/assets/maatoori-akshith.jpg',
    col2Image: '/portfolios/devendhar-portfolio-animated/assets/maatoori-akshith.jpg',
    description:
      'A personal portfolio website built for a client to establish a strong digital presence with custom branding and project showcases.',
    features: [
      'Personal branding',
      'Responsive layout',
      'Modern animations',
      'Contact section',
      'Project showcase',
      'Performance optimized',
    ],
    techStack: ['React', 'Next.js', 'TypeScript'],
  },
  {
    id: '07',
    number: '07',
    name: 'TeamZ',
    category: 'Client',
    liveUrl: 'https://teamz09.netlify.app/',
    col1Image1: '/portfolios/devendhar-portfolio-animated/assets/teamz.png',
    col1Image2: '/portfolios/devendhar-portfolio-animated/assets/teamz.png',
    col2Image: '/portfolios/devendhar-portfolio-animated/assets/teamz.png',
    description:
      'A corporate/business website designed to present company services professionally with responsive layouts and lead generation contact forms.',
    features: [
      'Business-focused UI',
      'Responsive design',
      'Clean sections',
      'Service presentation',
      'Contact forms',
      'SEO-friendly',
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS'],
  },
];

interface CardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  onSelectImage: (src: string, title: string) => void;
  onOpenProject: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<CardProps> = ({
  project,
  index,
  totalCards,
  onSelectImage,
  onOpenProject,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="h-[85vh] sticky top-20 sm:top-24 md:top-28 flex items-center justify-center mb-10 select-none"
    >
      <motion.div
        style={{
          scale,
          top: `${index * 24}px`,
        }}
        className="w-full h-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA]/20 bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden backdrop-blur-lg"
      >
        {/* Top Row Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#D7E2EA]/15">
          {/* Left: Number + Category + Project Name */}
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <span className="font-black text-[clamp(2rem,5vw,4.5rem)] text-[#0C0C0C] bg-[#D7E2EA] px-3 sm:px-4 py-1 rounded-2xl leading-none">
              {project.number}
            </span>
            <div className="flex flex-col">
              <div className="flex items-center space-x-2">
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#B600A8]">
                  {project.category}
                </span>
                <span className="text-[#D7E2EA]/30">•</span>
                <div className="flex gap-1.5 flex-wrap">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-xs font-mono uppercase bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-lg sm:text-2xl md:text-3xl font-extrabold uppercase text-[#D7E2EA] tracking-wide mt-0.5">
                {project.name}
              </h3>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider transition-colors border border-white/15"
            >
              <span>Live Site</span>
              <Globe className="w-3.5 h-3.5" />
            </a>
            <LiveProjectButton onClick={() => onOpenProject(project)} />
          </div>
        </div>

        {/* Bottom Row: About Project Info + Main Preview */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 mt-4 flex-1 h-full min-h-0">
          {/* Left Column (42% width): About This Project & Key Features */}
          <div className="w-full lg:w-[42%] flex flex-col justify-between p-5 sm:p-6 rounded-[30px] sm:rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-md shrink-0 space-y-4 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B600A8]">
                  About This Project
                </span>
                <span className="text-[10px] font-mono uppercase bg-white/10 px-2 py-0.5 rounded text-gray-300">
                  {project.category}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light mb-4">
                {project.description}
              </p>

              {/* Key Features Highlights */}
              <div className="space-y-2 mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                  Key Highlights:
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {project.features.slice(0, 3).map((feature) => (
                    <div key={feature} className="flex items-center space-x-2 text-xs text-gray-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B600A8] shrink-0" />
                      <span className="truncate">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Info Bar: Tech Stack & Live Link */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 mt-auto">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] sm:text-xs font-mono uppercase bg-black/40 border border-white/10 px-2 py-0.5 rounded text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:text-[#B600A8] transition-colors"
              >
                <span>Visit Live</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#B600A8]" />
              </a>
            </div>
          </div>

          {/* Right Column (58% width): Main Preview Screenshot */}
          <div
            onClick={() => onSelectImage(project.col2Image, `${project.name} - Main Preview`)}
            className="w-full lg:w-[58%] relative overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[50px] group cursor-pointer border border-white/10 bg-zinc-900 h-full min-h-[240px]"
          >
            <img
              src={project.col2Image}
              alt={`${project.name} main preview`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                <Maximize2 className="w-4 h-4 text-white" />
                <span className="text-xs uppercase font-medium text-white tracking-wider">
                  Expand Preview
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [activeImage, setActiveImage] = useState<{ src: string; title: string } | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 select-none"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-16 sm:mb-20 md:mb-28">
          <h2 className="hero-heading font-black uppercase text-[clamp(3rem,12vw,160px)] leading-none tracking-tight">
            Projects
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-medium max-w-xl mx-auto mt-4 uppercase tracking-widest">
            Selected Work &amp; Live Digital Products
          </p>
        </FadeIn>

        {/* Sticky Stacking Cards */}
        <div className="space-y-12">
          {projectsData.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              totalCards={projectsData.length}
              onSelectImage={(src, title) => setActiveImage({ src, title })}
              onOpenProject={(proj) => setActiveProject(proj)}
            />
          ))}
        </div>
      </div>

      {/* Image Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg">
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 p-3 text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <img
              src={activeImage.src}
              alt={activeImage.title}
              className="max-h-[80vh] w-auto object-contain rounded-2xl shadow-2xl border border-white/10"
            />
            <p className="mt-4 text-sm font-medium uppercase tracking-widest text-[#D7E2EA]">
              {activeImage.title}
            </p>
          </div>
        </div>
      )}

      {/* Live Project Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-2xl bg-[#141414] border border-[#2A2A2A] rounded-3xl p-6 sm:p-8 text-[#D7E2EA] shadow-2xl overflow-hidden my-auto"
          >
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <span className="text-xs uppercase font-semibold tracking-widest text-[#B600A8]">
              {activeProject.category} Project
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide my-1 hero-heading">
              {activeProject.name}
            </h3>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 my-3">
              {activeProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-3 py-1 rounded-full bg-white/10 text-gray-200 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-gray-300 my-4">
              {activeProject.description}
            </p>

            {/* Features List */}
            <div className="my-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Key Features &amp; Highlights:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeProject.features.map((feat) => (
                  <div key={feat} className="flex items-center space-x-2 text-xs sm:text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-[#B600A8] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Preview Thumbnails */}
            <div className="grid grid-cols-3 gap-2 my-5">
              <img
                src={activeProject.col1Image1}
                alt="Preview 1"
                className="h-24 sm:h-28 w-full object-cover rounded-xl border border-white/10"
              />
              <img
                src={activeProject.col1Image2}
                alt="Preview 2"
                className="h-24 sm:h-28 w-full object-cover rounded-xl border border-white/10"
              />
              <img
                src={activeProject.col2Image}
                alt="Preview 3"
                className="h-24 sm:h-28 w-full object-cover rounded-xl border border-white/10"
              />
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end space-x-3 pt-2 border-t border-white/10">
              <button
                onClick={() => setActiveProject(null)}
                className="px-5 py-2.5 rounded-full border border-gray-600 text-xs uppercase tracking-wider text-gray-300 hover:bg-white/10 cursor-pointer"
              >
                Close
              </button>
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-2.5 rounded-full text-xs uppercase tracking-wider text-white font-semibold flex items-center space-x-2 cursor-pointer shadow-lg hover:brightness-110 transition-all"
                style={{
                  background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                }}
              >
                <span>Visit Live Application</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
