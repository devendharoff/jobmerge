// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
let s = {
    hidden: {
      opacity: 1
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: .012,
        delayChildren: .15
      }
    }
  },
  n = {
    hidden: {
      opacity: 0,
      y: 15
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 24,
        stiffness: 150
      }
    }
  },
  l = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: .8,
        ease: [.16, 1, .3, 1],
        delay: .3
      }
    }
  },
  r = "Ready to supercharge your social reach and forge real, lasting brand connections with your target audience?".split(" ");
export default function Section10_Works() {
  let [e, o] = React.useState(!1),
    [c, x] = React.useState(!1);
  return <section id="cta" className="w-full bg-[#FFFFFF] py-0 select-none overflow-hidden flex flex-col items-center">{<style dangerouslySetInnerHTML={{
      __html: `
        @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@100..900&family=Geist:wght@100..900&family=Inter:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap');
        .font-shoulders { font-family: "Big Shoulders Display", sans-serif !important; }
        .font-geist { font-family: "Geist", sans-serif !important; }
        .font-sans { font-family: "Inter", sans-serif !important; }
        .font-mono { font-family: "JetBrains Mono", monospace !important; }
      `
    }} />}{<div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 flex flex-col lg:flex-row gap-0 lg:gap-[36px]">{<div className="hidden lg:flex w-[186px] flex-shrink-0 border-r border-[rgba(0,0,0,0.10)]" />}{<div className="flex flex-col items-start xl:w-[1090px] w-full py-[96px] lg:py-[120px]">{<h2 variants={s} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-120px"
        }} className="w-full text-[28px] sm:text-[38px] lg:text-[48px] font-medium leading-[1.3] sm:leading-[1.25] lg:leading-[1.12] tracking-[-1.44px] font-geist text-left relative">{<div className="float-left flex items-center gap-[12px] h-[28px] sm:h-[36px] lg:h-[40px] mr-[48px] sm:mr-[72px] select-none">{<div className="w-[12px] h-[12px] rounded-full bg-[rgba(0,0,0,0.15)] flex-shrink-0 animate-pulse" />}{<span className="text-[18px] sm:text-[24px] font-medium tracking-[-0.24px] font-geist leading-none text-[#000000]">CTA</span>}</div>}{r.map((e, a) => <span className="inline-block whitespace-nowrap mr-[0.25em] text-[#000000]">{e.split("").map((e, a) => <span variants={n} className="inline-block">{e}</span>)}</span>)}</h2>}{<div variants={l} initial="hidden" whileInView="visible" viewport={{
          once: !0,
          margin: "-100px"
        }} className="w-full xl:w-[1090px] p-2 sm:p-[16px] border border-black/[0.10] rounded-[32px] mt-[48px]">{<div id="cta-cards-row" className="w-full flex flex-col md:flex-row items-stretch gap-[16px]">{<div id="cta-left-card" onMouseEnter={() => o(!0)} onMouseLeave={() => {
              o(!1), x(!1);
            }} onMouseDown={() => x(!0)} onMouseUp={() => x(!1)} className="relative flex-1 min-h-[440px] rounded-[24px] overflow-hidden bg-black p-6 sm:p-8 lg:p-[32px] flex flex-col justify-end group cursor-pointer">{<div className="absolute inset-0 transition-transform duration-700 ease-[0.16,1,0.3,1] pointer-events-none" style={{
                backgroundImage: "url('https://cdn.jiro.build/Jahid/Random/Benjamen/All%20Images/CTA%20left%20card%20BG.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                transform: c ? "scale(1.08)" : e ? "scale(1.04)" : "scale(1)"
              }} />}{<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />}{<div className="relative z-10 w-full flex flex-row items-end justify-between gap-4 mt-auto">{<div className="flex flex-col items-start max-w-[300px] select-none">{<span className="text-white font-extrabold text-[40px] sm:text-[52px] lg:text-[64px] leading-none uppercase tracking-[0.64px]" style={{
                    fontFamily: '"Big Shoulders Display", sans-serif'
                  }}>Let's Grow</span>}{<span className="text-white/90 font-extrabold text-[32px] sm:text-[42px] lg:text-[52px] leading-[130%] sm:leading-[140%] uppercase tracking-[0.52px] mt-1" style={{
                    fontFamily: '"Big Shoulders Display", sans-serif'
                  }}>Your Brand</span>}{<span className="text-white/80 font-extrabold text-[26px] sm:text-[34px] lg:text-[42px] leading-[130%] sm:leading-[140%] uppercase tracking-[0.42px] mt-1 flex items-center" style={{
                    fontFamily: '"Big Shoulders Display", sans-serif'
                  }}>Together{<span className="text-white animate-pulse font-extrabold ml-[3px]">.</span>}</span>}</div>}{<div className="flex-shrink-0">{<div className="w-[56px] h-[56px] rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:scale-105 active:scale-95">{<div className="relative overflow-hidden w-[28px] h-[28px] sm:w-[32px] sm:h-[32px]">{<img src="https://cdn.jiro.build/Jahid/Random/Benjamen/All%20SVG/arrow-up-right.svg" alt="Arrow Up Right" animate={{
                        x: e ? [0, 24, -24, 0] : 0,
                        y: e ? [0, -24, 24, 0] : 0,
                        opacity: e ? [1, 0, 0, 1] : 1
                      }} transition={{
                        duration: .45,
                        ease: [.16, 1, .3, 1]
                      }} className="w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] brightness-0 invert group-hover:invert-0 transition-all duration-300" referrerPolicy="no-referrer" />}</div>}</div>}</div>}</div>}</div>}{<div id="cta-right-card" className="flex-1 min-h-[440px] p-6 sm:p-8 lg:p-[32px] rounded-[24px] bg-[#F4F4F4] flex flex-col justify-between gap-[36px] items-start">{<div className="flex flex-col items-start self-stretch w-full select-none">{<span className="text-black/60 font-extrabold text-[28px] sm:text-[36px] lg:text-[42px] leading-[130%] sm:leading-[140%] uppercase tracking-[0.42px]" style={{
                  fontFamily: '"Big Shoulders Display", sans-serif'
                }}>Why Work</span>}{<span className="text-black font-extrabold text-[40px] sm:text-[52px] lg:text-[64px] leading-none uppercase tracking-[0.64px] mt-1" style={{
                  fontFamily: '"Big Shoulders Display", sans-serif'
                }}>With Me?</span>}</div>}{<div id="cta-tags-row" className="w-full flex flex-wrap gap-[12px] md:gap-[10px] items-center content-center max-w-[473px]">{["Strategic Approach", "Creative Content", "Data Driven", "Audience Engagement", "Growth Focused", "Results That Matter", "Easy to Work With", "100% SEO Optimized", "Consistent & Reliable"].map((e, a) => <div className={((...e) => e.filter(Boolean).join(" "))("flex px-3 py-2 sm:px-[12px] sm:py-[8px] justify-center items-center rounded-[8px] bg-white text-black font-geist select-none border border-black/5 cursor-default transition-all duration-300", "hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:-translate-y-[1px] active:translate-y-0")}>{<span className="text-center font-medium text-[14px] sm:text-[16px] tracking-[-0.128px] text-black">{e}</span>}</div>)}</div>}</div>}</div>}</div>}</div>}</div>}</section>;
}