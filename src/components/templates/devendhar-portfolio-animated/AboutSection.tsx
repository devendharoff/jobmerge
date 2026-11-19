// @ts-nocheck
import React from 'react';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { Code2, Server, Bot, Layout, Cpu } from 'lucide-react';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const expertiseCategories = [
  {
    icon: Code2,
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'],
    color: 'from-purple-500/20 to-pink-500/10',
    borderColor: 'border-purple-500/30',
  },
  {
    icon: Server,
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Supabase', 'PostgreSQL'],
    color: 'from-blue-500/20 to-indigo-500/10',
    borderColor: 'border-blue-500/30',
  },
  {
    icon: Bot,
    title: 'AI & Automation',
    skills: [
      'OpenAI Integration',
      'AI Chatbots',
      'WhatsApp Automation',
      'AI Agents',
      'AI Workflow Automation',
      'CRM Automation',
    ],
    color: 'from-emerald-500/20 to-teal-500/10',
    borderColor: 'border-emerald-500/30',
  },
  {
    icon: Layout,
    title: 'CMS & Platforms',
    skills: ['WordPress', 'Shopify'],
    color: 'from-amber-500/20 to-orange-500/10',
    borderColor: 'border-amber-500/30',
  },
  {
    icon: Cpu,
    title: 'Core Capabilities',
    skills: [
      'Responsive UI/UX',
      'SEO Optimization',
      'Performance Optimization',
      'Authentication Systems',
      'Dashboard Development',
      'API Integrations',
      'Deployment & Hosting',
    ],
    color: 'from-cyan-500/20 to-blue-500/10',
    borderColor: 'border-cyan-500/30',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-28 overflow-hidden select-none"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 pointer-events-none opacity-40">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt="3D Moon Icon"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain filter drop-shadow-xl"
          />
        </FadeIn>
      </div>

      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 pointer-events-none opacity-40">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt="3D Lego Icon"
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain filter drop-shadow-xl"
          />
        </FadeIn>
      </div>

      {/* Center Content Stack */}
      <div className="relative z-10 flex flex-col items-center max-w-6xl mx-auto w-full">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,12vw,160px)]">
            About me
          </h2>
        </FadeIn>

        <div className="h-8 sm:h-12" />

        {/* Animated Paragraph */}
        <FadeIn delay={0.2} y={30} className="flex justify-center w-full max-w-4xl">
          <AnimatedText
            text="Hi, I'm Devender, a Full-Stack Web Developer and UI/UX-focused Product Builder. I specialize in designing and developing premium websites, SaaS platforms, AI-powered applications, dashboards, and modern digital experiences. My approach combines clean design, scalable architecture, and high performance to solve real business problems for startups, founders, agencies, and businesses."
          />
        </FadeIn>

        <div className="h-16 sm:h-20" />

        {/* Core Expertise Header */}
        <FadeIn delay={0.3} y={20} className="w-full text-center mb-10 sm:mb-12">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-[#B600A8]">
            Technical Arsenal
          </span>
          <h3 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-wide text-white mt-2 hero-heading">
            Core Expertise
          </h3>
        </FadeIn>

        {/* Core Expertise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full mb-16">
          {expertiseCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <FadeIn key={cat.title} delay={0.35 + idx * 0.08} y={30}>
                <div
                  className={`h-full p-6 sm:p-7 rounded-3xl bg-gradient-to-br ${cat.color} backdrop-blur-md border ${cat.borderColor} flex flex-col justify-between hover:border-white/40 transition-all duration-300 group hover:-translate-y-1 shadow-lg`}
                >
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-3 rounded-2xl bg-white/10 text-white group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-white">
                        {cat.title}
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-xl bg-black/40 text-gray-200 border border-white/10 hover:border-white/30 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Contact Button */}
        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
};
