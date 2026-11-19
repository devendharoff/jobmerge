// @ts-nocheck
"use client";

import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
function Comp_N({
  targetNumber: e,
  prefix: r = "",
  suffix: l = "",
  title: o
}) {
  let [x, c] = useState(e),
    p = useRef(null),
    m = framerMotion.useInView(p, {
      once: !1,
      amount: .5
    });
  return <div ref={p} initial={{
    opacity: 0,
    y: 30
  }} animate={m ? {
    opacity: 1,
    y: 0
  } : {
    opacity: 0,
    y: 30
  }} transition={{
    duration: .7,
    ease: [.215, .61, .355, 1]
  }} onMouseEnter={() => {
    let t = 0,
      s = e / 30;
    c(0);
    let i = setInterval(() => {
      (t += s) >= e ? (c(e), clearInterval(i)) : c(Math.floor(t));
    }, 40);
  }} onMouseLeave={() => {
    c(e);
  }} className="relative flex items-center justify-center cursor-pointer select-none py-2 px-1 transition-transform duration-300 hover:scale-105">{<div className="text-[80px] sm:text-[100px] md:text-[115px] xl:text-[130px] font-bold leading-none tracking-[-2.6px] uppercase text-[rgba(10,10,10,0.10)] transition-colors duration-300 hover:text-[rgba(10,10,10,0.18)]">{r}{x}{l}</div>}{<div className="absolute inset-0 flex items-center justify-center text-center text-[#0A0A0A] font-['Geist',sans-serif] text-[16px] sm:text-[20px] xl:text-[24px] font-medium leading-[150%] tracking-[-0.72px] uppercase pointer-events-none px-2">{o}</div>}</div>;
}
export default function Section03_About() {
  let e = useRef(null),
    r = framerMotion.useInView(e, {
      once: !1,
      amount: .2
    }),
    [l, o] = useState(!1);
  return <section ref={e} className="w-full min-h-screen bg-[#EAE9DE] text-[#0A0A0A] py-[60px] md:py-[80px] px-[24px] md:px-[48px] xl:px-[64px] flex items-center justify-center font-['Geist',sans-serif] overflow-hidden">{<link rel="preconnect" href="https://fonts.googleapis.com" />}{<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />}{<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />}{<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap');
      `}</img>}{<div className="w-full flex flex-col lg:flex-row items-stretch justify-between gap-[40px] md:gap-[60px] lg:gap-[80px] xl:gap-[120px] 2xl:gap-[180px]">{<div initial={{
        opacity: 0,
        x: -60
      }} animate={r ? {
        opacity: 1,
        x: 0
      } : {
        opacity: 0,
        x: -60
      }} transition={{
        duration: .8,
        ease: [.16, 1, .3, 1]
      }} className="w-full lg:w-[280px] xl:w-[320px] 2xl:w-[360px] shrink-0 py-[10px] lg:py-[40px] pb-0 lg:pb-[32px] flex flex-col justify-between items-start self-stretch">{<div className="relative inline-flex items-center justify-center px-3 py-1.5 text-[#0A0A0A] text-[14px] sm:text-[16px] font-medium tracking-[-0.48px] uppercase select-none">{<span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#0A0A0A]" />}{<span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#0A0A0A]" />}{<span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#0A0A0A]" />}{<span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#0A0A0A]" />}ABOUT ME</div>}{<div className="flex flex-col items-start gap-[28px] xl:gap-[32px] self-stretch mt-[40px] lg:mt-auto">{<div initial={{
            scale: .9,
            opacity: 0
          }} animate={r ? {
            scale: 1,
            opacity: 1
          } : {
            scale: .9,
            opacity: 0
          }} transition={{
            duration: .8,
            delay: .2
          }} className="w-[200px] h-[205px] xl:w-[225px] xl:h-[230px] overflow-hidden shadow-lg">{<video src="https://cdn.jiro.build/Nathaniel/All%20Images/about%20video.mp4" autoPlay={!0} loop={!0} muted={!0} playsInline={!0} className="w-full h-full object-cover" />}</div>}{<div className="flex items-center gap-[16px] xl:gap-[20px] self-stretch group cursor-pointer" onMouseEnter={() => o(!0)} onMouseLeave={() => o(!1)}>{<span className="text-[#0A0A0A] text-[22px] sm:text-[26px] lg:text-[28px] xl:text-[32px] font-medium leading-[150%] tracking-[-0.96px] uppercase transition-colors duration-300 group-hover:text-[#EB3F18] whitespace-nowrap">MORE ABOUT ME</span>}{<div className="w-[40px] h-[40px] xl:w-[48px] xl:h-[48px] shrink-0 relative flex items-center justify-center">{<img src={l ? "https://cdn.jiro.build/Nathaniel/All%20SVG/color%20right%20up.svg" : "https://cdn.jiro.build/Nathaniel/All%20SVG/color%20right.svg"} alt="Arrow Icon" className="w-full h-full transition-transform duration-300 transform group-hover:scale-110" />}</div>}</div>}</div>}</div>}{<div initial={{
        opacity: 0,
        x: 60
      }} animate={r ? {
        opacity: 1,
        x: 0
      } : {
        opacity: 0,
        x: 60
      }} transition={{
        duration: .8,
        delay: .1,
        ease: [.16, 1, .3, 1]
      }} className="flex flex-col items-start gap-[30px] lg:gap-[40px] flex-1 w-full self-stretch justify-between">{<div className="flex flex-col items-start gap-[20px] lg:gap-[24px] self-stretch">{<p initial={{
            y: 35,
            opacity: 0
          }} whileInView={{
            y: 0,
            opacity: 1
          }} viewport={{
            once: !1,
            amount: .2
          }} transition={{
            duration: .85,
            ease: [.16, 1, .3, 1]
          }} className="text-[20px] sm:text-[24px] lg:text-[28px] xl:text-[32px] 2xl:text-[35px] font-medium leading-[150%] tracking-[-0.96px] uppercase text-[#0A0A0A]">{<span className="text-[#EB3F18] mr-2">SINCE 2015,</span>}{<span className="mr-2">I'VE DEDICATED MYSELF TO TRANSFORMING MOMENTS INTO</span>}{<span className="text-[rgba(10,10,10,0.40)] hover:text-[#0A0A0A] transition-colors duration-300 cursor-pointer mr-2">ENGAGING VISUAL STORIES</span>}{<span>WITH CREATIVITY AND PRECISION.</span>}</p>}{<p initial={{
            y: 35,
            opacity: 0
          }} whileInView={{
            y: 0,
            opacity: 1
          }} viewport={{
            once: !1,
            amount: .2
          }} transition={{
            duration: .85,
            delay: .15,
            ease: [.16, 1, .3, 1]
          }} className="text-[20px] sm:text-[24px] lg:text-[28px] xl:text-[32px] 2xl:text-[35px] font-medium leading-[150%] tracking-[-0.96px] uppercase text-[#0A0A0A]">{<span className="text-[#EB3F18] mr-2">MY AIM IS SIMPLE:</span>}{<span className="mr-2">TO EVOKE REAL EMOTIONS, TELL IMPACTFUL STORIES, AND</span>}{<span className="text-[rgba(10,10,10,0.40)] hover:text-[#0A0A0A] transition-colors duration-300 cursor-pointer mr-2">CRAFT VISUALS</span>}{<span className="mr-2">THAT CONNECT. WHETHER IT'S A BRAND FILM, EVENT RECAP, OR</span>}{<span className="text-[rgba(10,10,10,0.40)] hover:text-[#0A0A0A] transition-colors duration-300 cursor-pointer mr-2">PERSONAL PROJECT</span>}{<span className="mr-2">, I TACKLE EACH FRAME WITH</span>}{<span className="text-[rgba(10,10,10,0.40)] hover:text-[#0A0A0A] transition-colors duration-300 cursor-pointer mr-2">ENTHUSIASM</span>}{<span>AND CREATIVITY.</span>}</p>}</div>}{<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] lg:gap-x-[60px] xl:gap-x-[80px] gap-y-[20px] lg:gap-y-[30px] w-full mt-[20px] lg:mt-[40px]">{<Comp_N targetNumber={15} suffix="+" title="YEARS OF EXPERIENCE" />}{<Comp_N targetNumber={150} suffix="+" title="COMPLETED PROJECTS" />}{<Comp_N targetNumber={9} suffix="K+" title="REPEATED CLIENTS" />}{<Comp_N targetNumber={98} suffix="%" title="CLIENT SATISFACTION" />}</div>}</div>}</div>}</section>;
}