// @ts-nocheck
import React from 'react';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';
import { ArrowUp, Mail, Github, Linkedin, Globe } from 'lucide-react';

interface FooterSectionProps {
  onOpenContact: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenContact }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] text-[#D7E2EA] px-6 md:px-10 py-16 sm:py-24 border-t border-white/10 relative select-none"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <FadeIn delay={0} y={20}>
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#B600A8]">
              Have a project or idea in mind?
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight hero-heading mt-2">
              Let&apos;s Build Together
            </h2>
          </FadeIn>

          <FadeIn delay={0.2} y={20}>
            <ContactButton onClick={onOpenContact} />
          </FadeIn>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-8 border-t border-white/10 text-xs sm:text-sm uppercase tracking-wider text-gray-400 gap-6">
          <div className="flex items-center space-x-6">
            <a
              href="https://devendhargopagoni.netlify.app/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors flex items-center gap-2"
            >
              <Globe className="w-4 h-4 text-[#B600A8]" />
              <span>devendhargopagoni.netlify.app</span>
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="https://devendhargopagoni.netlify.app/"
              target="_blank"
              rel="noreferrer"
              aria-label="Live Portfolio"
              className="hover:text-white transition-colors p-2.5 bg-white/5 rounded-full border border-white/10 hover:border-white/30"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="hover:text-white transition-colors p-2.5 bg-white/5 rounded-full border border-white/10 hover:border-white/30"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="hover:text-white transition-colors p-2.5 bg-white/5 rounded-full border border-white/10 hover:border-white/30"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <span>&copy; {new Date().getFullYear()} Devender. All rights reserved.</span>
            <button
              onClick={scrollToTop}
              className="p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
