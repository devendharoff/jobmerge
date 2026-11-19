// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, Pause, ChevronDown, ChevronRight, Menu, X as LucideX, Star } from "lucide-react";

let i = [{
    id: "award-01",
    source: "Copyfolio",
    title: "TOP COPYWRITER",
    organization: "Copyfolio Directory",
    year: "2025",
    statsLabel: "Top 1% Rated",
    percentage: "97%"
  }, {
    id: "award-02",
    source: "The Copy Club",
    title: "FEATURED WRITER",
    organization: "The Copy Club",
    year: "2024",
    statsLabel: "Editor’s Choice",
    percentage: "92%"
  }, {
    id: "award-03",
    source: "Clutch",
    title: "CLIENT CHOICE AWARD",
    organization: "Clutch.co",
    year: "2024",
    statsLabel: "Global Winner",
    percentage: "100%"
  }, {
    id: "award-04",
    source: "Freelancer Awards",
    title: "EXCELLENCE IN COPYWRITING",
    organization: "Freelancer Awards 2025",
    year: "2025",
    statsLabel: "Gold Trophy",
    percentage: "89%"
  }, {
    id: "award-05",
    source: "Upwork",
    title: "TOP RATED PLUS WRITER",
    organization: "Upwork",
    year: "2024-2025",
    statsLabel: "100% Success",
    percentage: "95%"
  }];
  export default (function () {
    let [e, n] = useState("award-03");
    return <section id="awards-section" className="relative flex flex-col items-start w-full bg-[#161F1C] p-[5px] box-border text-[#161F1C] select-none">{<style dangerouslySetInnerHTML={{
        __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Oswald:wght@400;500;600;700&display=swap');
        .font-oswald { font-family: 'Oswald', sans-serif; }
        .font-inter-tight { font-family: 'Inter Tight', sans-serif; }
      `
      }} />}{<motion.div id="awards-top-row" initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: !1,
        amount: .2
      }} transition={{
        duration: .7,
        ease: [.22, 1, .36, 1]
      }} className="flex flex-col justify-center items-center w-full p-[32px_20px] sm:p-[40px_24px] md:p-[48px_32px] gap-[16px] sm:gap-[24px] md:gap-[32px] bg-[#F2F9DA] rounded-[16px] box-border mb-[5px] text-center">{<span id="awards-eyebrow" className="w-full font-oswald font-medium text-[18px] sm:text-[21px] leading-[31px] tracking-[-0.04em] text-[#161F1C] text-center uppercase">AWARDS</span>}{<h2 id="awards-heading" className="w-full font-oswald font-medium text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.04] tracking-[-0.04em] text-[#161F1C] text-center">Awards & Recognition</h2>}</motion.div>}{<div id="awards-list-container" className="flex flex-col items-stretch w-full gap-[5px]">{i.map((s, i) => {
          let r = e === s.id;
          return <motion.div initial={{
            opacity: 0,
            x: i % 2 == 0 ? -90 : 90
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: !1,
            amount: .15
          }} transition={{
            duration: .85,
            delay: .08 * i,
            ease: [.22, 1, .36, 1]
          }} onMouseEnter={() => n(s.id)} className="relative w-full cursor-pointer group">{r ? <div className="relative w-full flex flex-col items-center">{<div className="relative w-full flex flex-col items-center">{<div className="relative w-[96%] sm:w-[97%] md:w-[98%] h-[56px] sm:h-[68px] md:h-[78px] bg-[#BAEB7E] rounded-t-[10px] flex items-center justify-center overflow-hidden border-t border-x border-[#161F1C]/20 shadow-inner">{<div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">{<span className="font-oswald font-black text-[70px] sm:text-[92px] md:text-[110px] text-[#161F1C] opacity-95 tracking-[-0.06em] scale-y-110 leading-none">{s.percentage || "100%"}</span>}</div>}{<div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/10 pointer-events-none" />}</div>}{<div className="relative w-full z-20">{<div className="absolute -top-[16px] left-0 w-[24px] sm:w-[32px] h-[16px] z-10" style={{
                    background: "linear-gradient(135deg, #a3d463 0%, #161F1C 100%)",
                    clipPath: "polygon(100% 0, 0 100%, 100% 100%)"
                  }} />}{<div className="absolute -top-[16px] right-0 w-[24px] sm:w-[32px] h-[16px] z-10" style={{
                    background: "linear-gradient(225deg, #a3d463 0%, #161F1C 100%)",
                    clipPath: "polygon(0 0, 0 100%, 100% 100%)"
                  }} />}{<div className="relative w-full h-[88px] sm:h-[96px] md:h-[104px] bg-[#F8F8EF] shadow-2xl flex flex-row items-center justify-between px-6 sm:px-12 md:px-16 rounded-[12px] border-b-2 border-[#BAEB7E]" style={{
                    clipPath: "polygon(0% 0%, 100% 0%, 98.5% 100%, 1.5% 100%)"
                  }}>{<div className="flex items-center min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight font-medium text-[16px] sm:text-[18px] text-[#161F1C] tracking-tight">{s.source}</span>}</div>}{<div className="flex-1 flex justify-center items-center text-center px-2">{<span className="font-oswald font-bold text-[22px] sm:text-[28px] md:text-[36px] text-[#161F1C] tracking-[-0.03em] uppercase leading-none">{s.title}</span>}</div>}{<div className="flex items-center justify-end min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight italic font-normal text-[15px] sm:text-[17px] text-[#161F1C] text-right">{s.organization}</span>}</div>}</div>}</div>}</div>}</div> : <div className="flex flex-row items-center justify-between w-full h-[88px] sm:h-[96px] md:h-[104px] px-6 sm:px-12 md:px-16 bg-[#F8F8EF] rounded-[12px] border border-transparent hover:border-[#161F1C]/15 transition-all duration-300 shadow-sm">{<div className="flex items-center min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight font-normal text-[15px] sm:text-[17px] md:text-[18px] text-[#161F1C]/80 tracking-tight">{s.source}</span>}</div>}{<div className="flex-1 flex justify-center items-center text-center px-2">{<span className="font-oswald font-medium text-[20px] sm:text-[26px] md:text-[32px] text-[#161F1C] tracking-[-0.03em] uppercase leading-none group-hover:tracking-wider transition-all duration-300">{s.title}</span>}</div>}{<div className="flex items-center justify-end min-w-[120px] sm:min-w-[160px]">{<span className="font-inter-tight font-normal text-[14px] sm:text-[16px] md:text-[17px] text-[#161F1C]/60 text-right">{s.organization}</span>}</div>}</div>}</motion.div>;
        })}</div>}</section>;
  });