// @ts-nocheck
import React from 'react';
import { useEffect, useState } from "react";
import InteractiveGrid from "./InteractiveGrid";

const techStack = [
  { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26", color: "#E34F26" },
  { name: "CSS3", icon: "https://cdn.simpleicons.org/css/1572B6", color: "#1572B6" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E", color: "#F7DF1E" },
  { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6", color: "#3178C6" },
  { name: "React.js", icon: "https://cdn.simpleicons.org/react/61DAFB", color: "#61DAFB" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF", color: "#FFFFFF" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933", color: "#339933" },
  { name: "Express.js", icon: "https://cdn.simpleicons.org/express/FFFFFF", color: "#FFFFFF" },
  { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/3FCF8E", color: "#3FCF8E" },
  { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1", color: "#4169E1" },
  { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4", color: "#06B6D4" },
  { name: "WordPress", icon: "https://cdn.simpleicons.org/wordpress/21759B", color: "#21759B" },
  { name: "Shopify", icon: "https://cdn.simpleicons.org/shopify/7AB55C", color: "#7AB55C" },
  { name: "OpenAI", icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2310A37F'%3E%3Cpath d='M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7944.7944 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.47 4.47 0 0 1-.5355-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3401 8.6156a4.485 4.485 0 0 1 2.3655-1.9728V12.2a.7759.7759 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.34 8.6156zm16.0963 3.8558L12.5936 9.1029l2.02-1.1638a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.7944.7944 0 0 0-.3976-.6859zm2.0107-3.0231l-.142-.0852-4.7735-2.7582a.7712.7712 0 0 0-.7854 0L8.904 9.973V7.6358a.0804.0804 0 0 1 .0332-.0615l4.84-2.796a4.4992 4.4992 0 0 1 6.6763 4.661zm-12.641-4.8034a4.4707 4.4707 0 0 1 3.5358-.3597l-.142.0805-4.7783 2.7581a.7944.7944 0 0 0-.3927.6813v6.7369l-2.02-1.1686a.071.071 0 0 1-.038-.052V7.7408a4.504 4.504 0 0 1 3.8352-4.1032z'/%3E%3C/svg%3E", color: "#10A37F" },
  { name: "WhatsApp", icon: "https://cdn.simpleicons.org/whatsapp/25D366", color: "#25D366" },
  { name: "Vercel", icon: "https://cdn.simpleicons.org/vercel/FFFFFF", color: "#FFFFFF" },
  { name: "Netlify", icon: "https://cdn.simpleicons.org/netlify/00C7B7", color: "#00C7B7" },
];

const techImages = techStack.map((tech) => ({ src: tech.icon }));

export default function SkillsSection() {
  const [cols, setCols] = useState(6);
  const [rows, setRows] = useState(3);
  const [gap, setGap] = useState(14);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 480) {
        setCols(3);
        setRows(6);
        setGap(8);
      } else if (w < 768) {
        setCols(4);
        setRows(5);
        setGap(10);
      } else {
        setCols(6);
        setRows(3);
        setGap(14);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="skills" className="relative w-full min-h-[70vh] bg-black text-white px-4 sm:px-8 md:px-16 lg:px-24 py-16 overflow-hidden select-none border-t border-white/10">
      <div className="relative z-10 flex flex-col items-center max-w-7xl mx-auto space-y-10">
        
        {/* Tag Label */}
        <div className="relative flex items-center justify-center gap-4 mb-2">
          <div className="w-10 h-px bg-white/20" />
          <span className="text-[10px] uppercase tracking-[0.45em] text-white/40 font-mono font-medium">
            ✦ Core Competencies
          </span>
          <div className="w-10 h-px bg-white/20" />
        </div>

        {/* Headline */}
        <div className="text-center space-y-3">
          <h2
            className="font-black tracking-tight leading-none text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.1)]"
            style={{ fontSize: "clamp(32px, 5vw, 68px)" }}
          >
            <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Skills & Tech Stack
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-white/60 font-mono uppercase tracking-widest max-w-md mx-auto">
            {techStack.length} Technologies · Modern Tech Ecosystem
          </p>
        </div>

        {/* Interactive Grid Container (Desktop & Tablet) */}
        <div className="w-full max-w-4xl mx-auto min-h-[280px] sm:min-h-[380px] md:min-h-[420px]">
          <InteractiveGrid
            images={techImages}
            columns={cols}
            rows={rows}
            gap={gap}
            rounded={16}
            cardFill="rgba(15, 15, 20, 0.85)"
            cardBorder="rgba(255, 255, 255, 0.2)"
            shadow={false}
            glow={false}
            logoScale={4}
          />
        </div>

        {/* Mobile-Friendly Tech Badge List */}
        <div className="w-full max-w-4xl mx-auto grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-4 sm:hidden">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-zinc-900/80 border border-white/10 backdrop-blur-md hover:border-white/30 transition-all duration-300"
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="w-5 h-5 object-contain"
                loading="lazy"
              />
              <span className="text-xs font-mono font-medium text-white/80 truncate">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
